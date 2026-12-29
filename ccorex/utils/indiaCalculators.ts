// India calculators (ccorex.com/in/tools). Pure functions, no Vue, so scripts/check-india-calculators.ts
// can test them. Statutory figures follow DeepHR's India rate tables (deepcorex origin/main,
// DeepHR_Newham/DeepHRPort/backend/src/statutory/in/rates.js, as of Dec 2026) and were re-checked
// against public sources on 2026-12-09. When a rate changes, change it here and in DeepHR.

const r2 = (n: number) => Math.round(n * 100) / 100
const pos = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0)

// ── RA (running account) bill ─────────────────────────────────────────────────

export interface RaLine { description: string; unit: string; orderQty: number; rate: number; previousQty: number; thisQty: number }
export interface RaSettings {
  gstRate: number // % on the taxable value of this bill, e.g. 18
  tdsRate: number // % income-tax TDS on contractor payments, on the value excluding GST (1 individual/HUF, 2 others)
  retentionRate: number // % held back from this bill's value
  advanceRecoveryRate: number // % of this bill's value recovered against a mobilisation advance
  gstTdsRate: number // % GST TDS under s.51 CGST Act (government deductors), on the taxable value; 0 if not applicable
  otherDeductions: number // ₹, e.g. material issued, penalties
}
export interface RaLineResult {
  cumulativeQty: number; previousValue: number; thisValue: number; cumulativeValue: number
  overOrder: boolean; balanceQty: number
}
export interface RaResult {
  lines: RaLineResult[]
  previousValue: number; thisValue: number; cumulativeValue: number; orderValue: number
  gst: number; invoiceTotal: number
  tds: number; retention: number; advanceRecovery: number; gstTds: number; otherDeductions: number
  totalDeductions: number; netPayable: number
  linesOverOrder: number
}

export function raBill(lines: RaLine[], s: RaSettings): RaResult {
  const out = lines.map((l) => {
    const rate = pos(l.rate); const prev = pos(l.previousQty); const now = pos(l.thisQty); const ord = pos(l.orderQty)
    const cumulativeQty = r2(prev + now)
    return {
      cumulativeQty,
      previousValue: r2(prev * rate), thisValue: r2(now * rate), cumulativeValue: r2(cumulativeQty * rate),
      overOrder: ord > 0 && cumulativeQty > ord + 1e-9, balanceQty: r2(ord - cumulativeQty)
    }
  })
  const sum = (k: 'previousValue' | 'thisValue' | 'cumulativeValue') => r2(out.reduce((a, l) => a + l[k], 0))
  const thisValue = sum('thisValue')
  const gst = r2(thisValue * pos(s.gstRate) / 100)
  const tds = r2(thisValue * pos(s.tdsRate) / 100)
  const retention = r2(thisValue * pos(s.retentionRate) / 100)
  const advanceRecovery = r2(thisValue * pos(s.advanceRecoveryRate) / 100)
  const gstTds = r2(thisValue * pos(s.gstTdsRate) / 100)
  const otherDeductions = r2(pos(s.otherDeductions))
  const invoiceTotal = r2(thisValue + gst)
  const totalDeductions = r2(tds + retention + advanceRecovery + gstTds + otherDeductions)
  return {
    lines: out,
    previousValue: sum('previousValue'), thisValue, cumulativeValue: sum('cumulativeValue'),
    orderValue: r2(lines.reduce((a, l) => a + pos(l.orderQty) * pos(l.rate), 0)),
    gst, invoiceTotal, tds, retention, advanceRecovery, gstTds, otherDeductions, totalDeductions,
    netPayable: r2(invoiceTotal - totalDeductions),
    linesOverOrder: out.filter((l) => l.overOrder).length
  }
}

// ── PF and ESI ────────────────────────────────────────────────────────────────
// EPF wage ceiling: ₹15,000 until the Gazette notification S.O. 5109(E) of 17 Sep 2026 raised it to
// ₹25,000 for EPF, EPS and EDLI. ESI: 0.75% / 3.25% up to ₹21,000 gross (₹25,000 for persons with
// disability), employee share nil at an average daily wage of ₹176 or less, each share rounded up.

export const EPF_RATES = { employee: 0.12, employer: 0.12, eps: 0.0833, edli: 0.005, admin: 0.005, epsMaxAge: 58 }
export const EPF_CEILING_NEW = 25000
export const EPF_CEILING_OLD = 15000
export const ESI_RATES = { employee: 0.0075, employer: 0.0325, ceiling: 21000, ceilingDisability: 25000, dailyExempt: 176, daysForDaily: 26 }

export interface PfEsiInput {
  basicDa: number // PF wages: Basic + DA for the month
  gross: number // gross wages for ESI
  ceiling: 15000 | 25000
  onActualWages?: boolean // employer and employee contribute on full Basic+DA (EPS, EDLI, admin stay capped)
  age58OrOver?: boolean
  disability?: boolean
}
export interface PfEsiResult {
  pfBasis: number; epsBasis: number
  employeePf: number; employerEpf: number; eps: number; edli: number; adminCharges: number
  esiCovered: boolean; esiEmployeeExempt: boolean; esiEmployee: number; esiEmployer: number
  employeeTotal: number; employerTotal: number
}

export function pfEsi(i: PfEsiInput): PfEsiResult {
  const wages = pos(i.basicDa); const ceiling = i.ceiling
  const pfBasis = i.onActualWages ? wages : Math.min(wages, ceiling)
  const capped = Math.min(wages, ceiling)
  const employeePf = Math.round(pfBasis * EPF_RATES.employee)
  const employerAll = Math.round(pfBasis * EPF_RATES.employer)
  const eps = i.age58OrOver ? 0 : Math.round(capped * EPF_RATES.eps)
  const employerEpf = Math.max(employerAll - eps, 0)
  const edli = Math.round(capped * EPF_RATES.edli)
  const adminCharges = Math.round(capped * EPF_RATES.admin)

  const gross = pos(i.gross)
  const esiCeiling = i.disability ? ESI_RATES.ceilingDisability : ESI_RATES.ceiling
  const esiCovered = gross > 0 && gross <= esiCeiling
  const esiEmployeeExempt = esiCovered && gross / ESI_RATES.daysForDaily <= ESI_RATES.dailyExempt
  const ceil = (n: number) => Math.ceil(n - 1e-9)
  const esiEmployee = esiCovered && !esiEmployeeExempt ? ceil(gross * ESI_RATES.employee) : 0
  const esiEmployer = esiCovered ? ceil(gross * ESI_RATES.employer) : 0

  return {
    pfBasis, epsBasis: capped, employeePf, employerEpf, eps, edli, adminCharges,
    esiCovered, esiEmployeeExempt, esiEmployee, esiEmployer,
    employeeTotal: employeePf + esiEmployee,
    employerTotal: employerEpf + eps + edli + adminCharges + esiEmployer
  }
}

// ── Gratuity ──────────────────────────────────────────────────────────────────
// Code on Social Security, 2020 (in force 21 Nov 2025), carrying over the Payment of Gratuity Act
// formula: 15 days' wages per completed year (a part year of more than six months counts), daily
// wage = monthly wages ÷ 26, ceiling ₹20,00,000. Eligible after 5 years' continuous service, or
// after 1 year for a fixed-term employee (pro rata). "Wages" are Basic + DA + retaining allowance;
// if excluded allowances exceed half of total remuneration, the excess counts as wages.

export const GRATUITY = { daysPerYear: 15, monthDays: 26, ceiling: 2000000, minYears: 5, minYearsFixedTerm: 1 }

export interface GratuityInput {
  basicDa: number // last drawn Basic + DA (+ retaining allowance), monthly
  totalRemuneration?: number // last month's total pay, to apply the 50% wages rule; 0 to skip
  joined: string // YYYY-MM-DD
  left: string // YYYY-MM-DD
  fixedTerm?: boolean
  deathOrDisablement?: boolean // no minimum service
}
export interface GratuityResult {
  valid: boolean
  years: number; months: number; days: number; countedYears: number
  wages: number; addedBy50Rule: number
  eligible: boolean; reason?: string
  raw: number; amount: number; capped: boolean
}

export function serviceLength(joined: string, left: string) {
  const a = new Date(`${joined}T00:00:00Z`); const b = new Date(`${left}T00:00:00Z`)
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || b < a) return null
  // Count the last working day as served.
  const end = new Date(b.getTime() + 86400000)
  let years = end.getUTCFullYear() - a.getUTCFullYear()
  let months = end.getUTCMonth() - a.getUTCMonth()
  let days = end.getUTCDate() - a.getUTCDate()
  if (days < 0) { months -= 1; days += new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)).getUTCDate() }
  if (months < 0) { years -= 1; months += 12 }
  return { years, months, days }
}

export function gratuity(i: GratuityInput): GratuityResult {
  const svc = serviceLength(i.joined, i.left)
  const base = pos(i.basicDa)
  const total = pos(i.totalRemuneration ?? 0)
  const addedBy50Rule = total > 0 && total - base > total / 2 ? r2(total - base - total / 2) : 0
  const wages = r2(base + addedBy50Rule)
  if (!svc) return { valid: false, years: 0, months: 0, days: 0, countedYears: 0, wages, addedBy50Rule, eligible: false, raw: 0, amount: 0, capped: false }
  const extra = svc.months > 6 || (svc.months === 6 && svc.days > 0) ? 1 : 0
  const countedYears = svc.years + extra
  const min = i.deathOrDisablement ? 0 : i.fixedTerm ? GRATUITY.minYearsFixedTerm : GRATUITY.minYears
  const eligible = svc.years >= min
  const raw = r2(wages * GRATUITY.daysPerYear / GRATUITY.monthDays * countedYears)
  const amount = eligible ? Math.min(raw, GRATUITY.ceiling) : 0
  return {
    valid: true, ...svc, countedYears, wages, addedBy50Rule, eligible,
    reason: eligible ? undefined : `Service of ${svc.years} years ${svc.months} months is under the ${min}-year minimum`,
    raw, amount: r2(amount), capped: eligible && raw > GRATUITY.ceiling
  }
}

// ── Professional tax ──────────────────────────────────────────────────────────
// Copied from DeepHR (origin/main). monthly: slabs on monthly gross, optional February amount;
// half_yearly: slabs on half-yearly income (monthly gross × 6), whole amount in the due months;
// annual: slabs on annual income, a monthly amount with a different last-month (March) amount.

interface Slab { upTo: number | null; amount: number; lastMonthAmount?: number }
interface PtRule { slabs: Slab[]; febAmount?: number }
export interface PtState {
  name: string; type: 'monthly' | 'half_yearly' | 'annual'
  slabs?: Slab[]; febAmount?: number; months?: number[]; belowNextRupee?: boolean
  byGender?: { female: PtRule; default: PtRule }
  note?: string
}

export const PT_STATES: Record<string, PtState> = {
  KA: { name: 'Karnataka', type: 'monthly', slabs: [{ upTo: 24999, amount: 0 }, { upTo: null, amount: 200 }], febAmount: 300 },
  MH: { name: 'Maharashtra', type: 'monthly', byGender: {
    female: { slabs: [{ upTo: 25000, amount: 0 }, { upTo: null, amount: 200 }], febAmount: 300 },
    default: { slabs: [{ upTo: 7500, amount: 0 }, { upTo: 10000, amount: 175 }, { upTo: null, amount: 200 }], febAmount: 300 }
  } },
  WB: { name: 'West Bengal', type: 'monthly', slabs: [{ upTo: 10000, amount: 0 }, { upTo: 15000, amount: 110 }, { upTo: 25000, amount: 130 }, { upTo: 40000, amount: 150 }, { upTo: null, amount: 200 }] },
  TS: { name: 'Telangana', type: 'monthly', slabs: [{ upTo: 15000, amount: 0 }, { upTo: 20000, amount: 150 }, { upTo: null, amount: 200 }] },
  AP: { name: 'Andhra Pradesh', type: 'monthly', slabs: [{ upTo: 15000, amount: 0 }, { upTo: 20000, amount: 150 }, { upTo: null, amount: 200 }] },
  GJ: { name: 'Gujarat', type: 'monthly', slabs: [{ upTo: 12000, amount: 0 }, { upTo: null, amount: 200 }] },
  AS: { name: 'Assam', type: 'monthly', slabs: [{ upTo: 10000, amount: 0 }, { upTo: 15000, amount: 150 }, { upTo: 25000, amount: 180 }, { upTo: null, amount: 208 }] },
  PB: { name: 'Punjab', type: 'monthly', slabs: [{ upTo: 20833, amount: 0 }, { upTo: null, amount: 200 }] },
  TN: { name: 'Tamil Nadu', type: 'half_yearly', months: [9, 3], note: 'Greater Chennai Corporation slabs (circular of 20 Jan 2025). Other local bodies in Tamil Nadu set their own and may differ.',
    slabs: [{ upTo: 21000, amount: 0 }, { upTo: 30000, amount: 180 }, { upTo: 45000, amount: 425 }, { upTo: 60000, amount: 930 }, { upTo: 75000, amount: 1025 }, { upTo: null, amount: 1250 }] },
  KL: { name: 'Kerala', type: 'half_yearly', months: [8, 2], belowNextRupee: true,
    slabs: [{ upTo: 11999, amount: 0 }, { upTo: 17999, amount: 320 }, { upTo: 29999, amount: 450 }, { upTo: 44999, amount: 600 }, { upTo: 99999, amount: 750 }, { upTo: 124999, amount: 1000 }, { upTo: null, amount: 1250 }] },
  MP: { name: 'Madhya Pradesh', type: 'annual', slabs: [{ upTo: 225000, amount: 0, lastMonthAmount: 0 }, { upTo: 300000, amount: 125, lastMonthAmount: 125 }, { upTo: 400000, amount: 166, lastMonthAmount: 174 }, { upTo: null, amount: 208, lastMonthAmount: 212 }] },
  OD: { name: 'Odisha', type: 'annual', slabs: [{ upTo: 159999, amount: 0, lastMonthAmount: 0 }, { upTo: 300000, amount: 125, lastMonthAmount: 125 }, { upTo: null, amount: 200, lastMonthAmount: 300 }] },
  BR: { name: 'Bihar', type: 'annual', slabs: [{ upTo: 300000, amount: 0, lastMonthAmount: 0 }, { upTo: 500000, amount: 83, lastMonthAmount: 87 }, { upTo: 1000000, amount: 166, lastMonthAmount: 174 }, { upTo: null, amount: 208, lastMonthAmount: 212 }] },
  JH: { name: 'Jharkhand', type: 'annual', slabs: [{ upTo: 300000, amount: 0, lastMonthAmount: 0 }, { upTo: 500000, amount: 100, lastMonthAmount: 100 }, { upTo: 800000, amount: 150, lastMonthAmount: 150 }, { upTo: 1000000, amount: 175, lastMonthAmount: 175 }, { upTo: null, amount: 208, lastMonthAmount: 212 }] }
}
export const NO_PT_STATES: Record<string, string> = {
  DL: 'Delhi', HR: 'Haryana', UP: 'Uttar Pradesh', UK: 'Uttarakhand', RJ: 'Rajasthan', HP: 'Himachal Pradesh',
  JK: 'Jammu and Kashmir', LA: 'Ladakh', GA: 'Goa', AR: 'Arunachal Pradesh', CH: 'Chandigarh'
}
// Financial-year order of months, April to March.
export const FY_MONTHS = [4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3]

function slabFor(slabs: Slab[], value: number, belowNextRupee = false) {
  for (const s of slabs) {
    if (s.upTo === null) return s
    if (belowNextRupee ? value < s.upTo + 1 : value <= s.upTo) return s
  }
  return slabs[slabs.length - 1]!
}

export function professionalTax(state: string, monthlyGross: number, month: number, female = false): number {
  const gross = pos(monthlyGross)
  if (NO_PT_STATES[state]) return 0
  const st = PT_STATES[state]
  if (!st) return 0
  const rules: PtRule = st.byGender ? (female ? st.byGender.female : st.byGender.default) : { slabs: st.slabs!, febAmount: st.febAmount }
  if (st.type === 'monthly') {
    const slab = slabFor(rules.slabs, gross)
    if (slab.amount === 0) return 0
    return month === 2 && rules.febAmount != null ? rules.febAmount : slab.amount
  }
  if (st.type === 'half_yearly') {
    const slab = slabFor(rules.slabs, gross * 6, !!st.belowNextRupee)
    return (st.months ?? [9, 3]).includes(month) ? slab.amount : 0
  }
  const slab = slabFor(rules.slabs, gross * 12)
  return month === 3 ? (slab.lastMonthAmount ?? slab.amount) : slab.amount
}

export function professionalTaxYear(state: string, monthlyGross: number, female = false) {
  const months = FY_MONTHS.map((m) => ({ month: m, amount: professionalTax(state, monthlyGross, m, female) }))
  return { months, total: months.reduce((a, m) => a + m.amount, 0) }
}

// ── Material reconciliation (cement / steel) ─────────────────────────────────────────
// Theoretical consumption = Σ work quantity × coefficient. Consumed = issued − returned − stock at site.
// Within ± permissible variation: no recovery. Above the upper limit: excess recovered at issue rate × penal multiple.
// Below the lower limit: flagged (many contracts treat it as a quality issue).
export interface RecoLine { description: string; unit: string; workQty: number; coefficient: number }
export interface RecoInput { lines: RecoLine[]; issued: number; returned: number; atSite: number; variationPct: number; issueRate: number; penalMultiple: number }
export function materialReconciliation(i: RecoInput) {
  const lines = i.lines.map((l) => ({ ...l, theoretical: r2(pos(l.workQty) * pos(l.coefficient)) }))
  const theoretical = r2(lines.reduce((s, l) => s + l.theoretical, 0))
  const consumed = r2(pos(i.issued) - pos(i.returned) - pos(i.atSite))
  const upper = r2(theoretical * (1 + pos(i.variationPct) / 100))
  const lower = r2(theoretical * (1 - pos(i.variationPct) / 100))
  const excess = r2(Math.max(0, consumed - upper))
  const shortfall = r2(Math.max(0, lower - consumed))
  const variancePct = theoretical > 0 ? r2(((consumed - theoretical) / theoretical) * 100) : 0
  const recovery = r2(excess * pos(i.issueRate) * pos(i.penalMultiple))
  return { lines, theoretical, consumed, upper, lower, excess, shortfall, variancePct, recovery, status: excess > 0 ? 'excess' : shortfall > 0 ? 'short' : 'ok' as 'excess' | 'short' | 'ok' }
}
// Cement for nominal mixes: dry volume 1.54 × cement share × 1,440 kg/cum ÷ 50 kg a bag.
export const cementBagsPerCum = (parts: number) => r2(((1.54 / parts) * 1440) / 50)

// ── Price escalation (10CC-type price variation) ─────────────────────────────────────
// V = W × X% × (Li − Lo) ÷ Lo for each component, where W = (work done − exclusions) × share of the bill
// that is variable (85% where the contract keeps 15% for profit and overheads).
export interface EscComponent { name: string; pct: number; base: number; current: number }
export interface EscInput { workDone: number; exclusions: number; variablePct: number; components: EscComponent[] }
export function priceEscalation(i: EscInput) {
  const w = r2(Math.max(0, pos(i.workDone) - pos(i.exclusions)) * pos(i.variablePct) / 100)
  const components = i.components.map((c) => {
    const change = c.base > 0 ? (c.current - c.base) / c.base : 0
    return { ...c, changePct: r2(change * 100), amount: r2(w * (pos(c.pct) / 100) * change) }
  })
  const total = r2(components.reduce((s, c) => s + c.amount, 0))
  const pctSum = r2(i.components.reduce((s, c) => s + pos(c.pct), 0))
  return { w, components, total, pctSum }
}

// ── MSME delayed payment (MSMED Act s.15–16; Income-tax Act 2025 s.37(2)(g), was 43B(h)) ───
// Due: agreed days (at most 45) from acceptance, or 15 days with no written agreement.
// Interest: compound with monthly rests at three times the RBI bank rate.
const day = 86400000
const parseD = (s: string) => { const d = new Date(`${s}T00:00:00Z`); return Number.isNaN(d.getTime()) ? null : d }
const fyOf = (d: Date) => (d.getUTCMonth() >= 3 ? d.getUTCFullYear() : d.getUTCFullYear() - 1)
const fyLabel = (y: number) => `FY ${y}-${String((y + 1) % 100).padStart(2, '0')}`
export interface MsmeInput { amount: number; accepted: string; agreedDays: number; paid: string; bankRatePct: number }
export function msmePayment(i: MsmeInput) {
  const acc = parseD(i.accepted); const paid = parseD(i.paid)
  if (!acc || !paid || paid < acc) return { valid: false as const }
  const allowedDays = i.agreedDays > 0 ? Math.min(Math.round(i.agreedDays), 45) : 15
  const due = new Date(acc.getTime() + allowedDays * day)
  const daysLate = Math.max(0, Math.round((paid.getTime() - due.getTime()) / day))
  const rate = (3 * pos(i.bankRatePct)) / 100
  const fullMonths = Math.floor((daysLate * 12) / 365)
  const restDays = daysLate - Math.round((fullMonths * 365) / 12)
  const interest = daysLate > 0 ? r2(pos(i.amount) * (Math.pow(1 + rate / 12, fullMonths) * (1 + (rate * Math.max(0, restDays)) / 365) - 1)) : 0
  const bookedFy = fyOf(acc); const paidFy = fyOf(paid)
  const deductionMoves = daysLate > 0 && paidFy > bookedFy
  return { valid: true as const, allowedDays, due: due.toISOString().slice(0, 10), daysLate, interestRatePct: r2(rate * 100), interest,
    deductionMoves, bookedFy: fyLabel(bookedFy), paidFy: fyLabel(paidFy) }
}

// ── Overtime (Code on Wages / Factories Act / Shops & Establishments Acts) ──────────
// Overtime is paid at twice the ordinary rate of wages. Ordinary rate = Basic + DA (+ retaining
// allowance) for the month ÷ (working days in the month basis × normal hours a day).
export interface OtInput { monthlyWages: number; otHours: number; daysBasis: number; hoursPerDay: number; multiplier: number }
export function overtimePay(i: OtInput) {
  const days = pos(i.daysBasis) || 26; const hrs = pos(i.hoursPerDay) || 8; const mult = pos(i.multiplier) || 2
  const hourly = pos(i.monthlyWages) / (days * hrs)
  const otRate = hourly * mult
  return { hourly: r2(hourly), daily: r2(pos(i.monthlyWages) / days), otRate: r2(otRate), otPay: r2(otRate * pos(i.otHours)) }
}

// ── Leave encashment ─────────────────────────────────────────────────────────────
// Encashment = (Basic + DA) ÷ days basis × leave days. Tax-free part on retirement or resignation for a
// non-government employee = least of: amount received, ₹25,00,000, 10 months' average salary, and
// leave at 30 days a completed year (less leave taken or encashed in service) × average monthly salary ÷ 30.
export const LEAVE_ENCASH_EXEMPT_LIMIT = 2500000
export interface LeaveEncashInput { basicDa: number; leaveDays: number; daysBasis: number; avgSalary10m: number; completedYears: number; leaveUsedInService: number; onExit: boolean }
export function leaveEncashment(i: LeaveEncashInput) {
  const days = pos(i.daysBasis) || 30
  const amount = r2((pos(i.basicDa) / days) * pos(i.leaveDays))
  if (!i.onExit) return { amount, exempt: 0, taxable: amount, limits: null }
  const avg = pos(i.avgSalary10m) || pos(i.basicDa)
  const entitledDays = Math.max(0, Math.floor(pos(i.completedYears)) * 30 - pos(i.leaveUsedInService))
  const cashEquivalent = r2(Math.min(entitledDays, pos(i.leaveDays)) * avg / 30)
  const limits = { received: amount, statutory: LEAVE_ENCASH_EXEMPT_LIMIT, tenMonths: r2(avg * 10), cashEquivalent }
  const exempt = r2(Math.min(limits.received, limits.statutory, limits.tenMonths, limits.cashEquivalent))
  return { amount, exempt, taxable: r2(amount - exempt), limits }
}

// ── Concrete (nominal mix) ───────────────────────────────────────────────────────
// Dry volume = wet × 1.54; each ingredient = dry × its share; cement 1,440 kg/m³ in 50 kg bags.
export const NOMINAL_MIXES: Record<string, [number, number, number]> = { M10: [1, 3, 6], M15: [1, 2, 4], M20: [1, 1.5, 3], M25: [1, 1, 2] }
export const CFT_PER_M3 = 35.3147
export interface ConcreteInput { volume: number; mix: string; wastagePct: number; wcRatio: number }
export function concreteQty(i: ConcreteInput) {
  const [c, s, a] = NOMINAL_MIXES[i.mix] ?? NOMINAL_MIXES.M20!
  const parts = c + s + a
  const wet = pos(i.volume) * (1 + pos(i.wastagePct) / 100)
  const dry = wet * 1.54
  const cementM3 = (dry * c) / parts
  const cementKg = cementM3 * 1440
  return {
    wet: r2(wet), dry: r2(dry), ratio: `${c} : ${s} : ${a}`,
    cementBags: r2(cementKg / 50), cementKg: r2(cementKg),
    sandM3: r2((dry * s) / parts), sandCft: r2(((dry * s) / parts) * CFT_PER_M3),
    aggregateM3: r2((dry * a) / parts), aggregateCft: r2(((dry * a) / parts) * CFT_PER_M3),
    waterL: r2(cementKg * pos(i.wcRatio))
  }
}

// ── Steel bar weight ─────────────────────────────────────────────────────────────
// kg per metre = D² ÷ 162 (D in mm; from π/4 × D² × 7,850 kg/m³). Standard bar length 12 m.
export const BAR_DIAS = [6, 8, 10, 12, 16, 20, 25, 28, 32, 36, 40]
export const steelKgPerM = (d: number) => (pos(d) ** 2) / 162
export function steelWeight(rows: { dia: number; bars: number; length: number }[]) {
  const lines = rows.map((r) => {
    const kgm = steelKgPerM(r.dia); const len = pos(r.bars) * pos(r.length)
    return { ...r, kgPerM: r2(kgm), totalLength: r2(len), kg: r2(kgm * len) }
  })
  const kg = r2(lines.reduce((s, l) => s + l.kg, 0))
  return { lines, kg, tonnes: Math.round(kg) / 1000 }
}

// ── Brickwork ────────────────────────────────────────────────────────────────────
// Bricks = wall volume ÷ volume of one brick with 10 mm mortar. Mortar = wall − bricks without mortar,
// × 1.33 for dry volume. Cement and sand from the mortar ratio (1 : n).
export const BRICK_SIZES: Record<string, { label: string; l: number; w: number; h: number }> = {
  modular: { label: 'Modular 190 × 90 × 90 mm', l: 0.19, w: 0.09, h: 0.09 },
  conventional: { label: 'Conventional 230 × 110 × 75 mm', l: 0.23, w: 0.11, h: 0.075 }
}
export interface BrickInput { length: number; height: number; thickness: number; openings: number; size: string; mortarRatio: number; wastagePct: number }
export function brickwork(i: BrickInput) {
  const b = BRICK_SIZES[i.size] ?? BRICK_SIZES.modular!
  const vol = Math.max(0, pos(i.length) * pos(i.height) * pos(i.thickness) - pos(i.openings))
  const withMortar = (b.l + 0.01) * (b.w + 0.01) * (b.h + 0.01)
  const bricksNet = vol / withMortar
  const bricks = Math.ceil(bricksNet * (1 + pos(i.wastagePct) / 100))
  const wetMortar = Math.max(0, vol - bricksNet * b.l * b.w * b.h)
  const dryMortar = wetMortar * 1.33
  const n = pos(i.mortarRatio) || 6
  const cementKg = (dryMortar / (1 + n)) * 1440
  return { volume: r2(vol), bricksPerM3: Math.round(1 / withMortar), bricks, wetMortar: r2(wetMortar), dryMortar: r2(dryMortar),
    cementBags: r2(cementKg / 50), sandM3: r2((dryMortar * n) / (1 + n)), sandCft: r2(((dryMortar * n) / (1 + n)) * CFT_PER_M3) }
}

// ── Plaster ──────────────────────────────────────────────────────────────────────
// Wet volume = area × thickness, plus an allowance for uneven surfaces and wastage; dry = wet × 1.27.
export interface PlasterInput { area: number; thicknessMm: number; ratio: number; allowancePct: number }
export function plasterQty(i: PlasterInput) {
  const wet = pos(i.area) * (pos(i.thicknessMm) / 1000) * (1 + pos(i.allowancePct) / 100)
  const dry = wet * 1.27
  const n = pos(i.ratio) || 4
  const cementKg = (dry / (1 + n)) * 1440
  return { wet: r2(wet), dry: r2(dry), cementBags: r2(cementKg / 50), cementKg: r2(cementKg), sandM3: r2((dry * n) / (1 + n)), sandCft: r2(((dry * n) / (1 + n)) * CFT_PER_M3) }
}

// ── Income tax, new regime (s.115BAC slabs from Finance Act 2025, AY 2026-27 onwards) ─────────
// Rebate (s.87A): tax nil up to ₹12 lakh total income, with marginal relief just above it.
// Surcharge 10% above ₹50 lakh, 15% above ₹1 crore, 25% above ₹2 crore (new-regime cap), with marginal relief.
// Health and education cess 4%. Salaried: ₹75,000 standard deduction.
export const NEW_REGIME_SLABS: { upTo: number | null; rate: number }[] = [
  { upTo: 400000, rate: 0 }, { upTo: 800000, rate: 0.05 }, { upTo: 1200000, rate: 0.1 }, { upTo: 1600000, rate: 0.15 },
  { upTo: 2000000, rate: 0.2 }, { upTo: 2400000, rate: 0.25 }, { upTo: null, rate: 0.3 }
]
export const NEW_REGIME = { standardDeduction: 75000, rebateLimit: 1200000, cess: 0.04 }
const SURCHARGE: { above: number; rate: number }[] = [{ above: 20000000, rate: 0.25 }, { above: 10000000, rate: 0.15 }, { above: 5000000, rate: 0.1 }]
const slabTax = (income: number) => {
  let tax = 0; let lower = 0
  for (const s of NEW_REGIME_SLABS) {
    const top = s.upTo ?? Infinity
    if (income > lower) tax += (Math.min(income, top) - lower) * s.rate
    lower = top
  }
  return tax
}
const taxWithSurcharge = (income: number): { tax: number; surcharge: number } => {
  const tax = slabTax(income)
  const band = SURCHARGE.find((b) => income > b.above)
  if (!band) return { tax, surcharge: 0 }
  const atThreshold = taxWithSurcharge(band.above)
  const capped = Math.min(tax * (1 + band.rate), atThreshold.tax + atThreshold.surcharge + (income - band.above))
  return { tax, surcharge: Math.max(0, capped - tax) }
}
export function incomeTaxNew(taxableIncome: number) {
  const income = Math.floor(pos(taxableIncome))
  const beforeRebate = slabTax(income)
  let tax = beforeRebate
  let rebate = 0
  if (income <= NEW_REGIME.rebateLimit) { rebate = tax; tax = 0 } else if (tax > income - NEW_REGIME.rebateLimit) { rebate = tax - (income - NEW_REGIME.rebateLimit); tax = income - NEW_REGIME.rebateLimit }
  const surcharge = income > 5000000 ? taxWithSurcharge(income).surcharge : 0
  const cess = (tax + surcharge) * NEW_REGIME.cess
  return { taxable: income, beforeRebate: Math.round(beforeRebate), rebate: Math.round(rebate), surcharge: Math.round(surcharge), cess: Math.round(cess), total: Math.round(tax + surcharge + cess) }
}

// ── CTC to in-hand salary (new regime) ───────────────────────────────────────────────
// CTC = gross salary + employer PF (if in CTC) + gratuity provision 15/26 of a month's basic per year (if in CTC)
// + employer ESI 3.25% where gross is up to ₹21,000 a month.
export interface CtcInput { ctc: number; basicPct: number; pf: 'ceiling' | 'full' | 'none'; employerPfInCtc: boolean; gratuityInCtc: boolean; state: string; female?: boolean }
export function ctcToInHand(i: CtcInput) {
  const ctc = pos(i.ctc)
  const basicM = ctc * Math.min(100, pos(i.basicPct)) / 100 / 12
  const pfWage = i.pf === 'none' ? 0 : i.pf === 'ceiling' ? Math.min(basicM, EPF_CEILING_NEW) : basicM
  const pfM = Math.round(0.12 * pfWage)
  const employerPf = i.employerPfInCtc ? pfM * 12 : 0
  const gratuity = i.gratuityInCtc ? Math.round(basicM * 12 * 15 / 26 / 12) : 0
  let rest = ctc - employerPf - gratuity
  let grossM = rest / 12
  let esiEmployeeM = 0; let esiEmployerM = 0
  if (grossM / (1 + ESI_RATES.employer) <= ESI_RATES.ceiling && grossM > 0) {
    grossM = grossM / (1 + ESI_RATES.employer)
    esiEmployerM = Math.ceil(ESI_RATES.employer * grossM)
    esiEmployeeM = Math.ceil(ESI_RATES.employee * grossM)
  }
  grossM = r2(Math.max(0, grossM))
  const grossA = r2(grossM * 12)
  const pt = professionalTaxYear(i.state, grossM, !!i.female).total
  const tax = incomeTaxNew(Math.max(0, grossA - NEW_REGIME.standardDeduction))
  const deductionsA = pfM * 12 + esiEmployeeM * 12 + pt + tax.total
  const inHandA = r2(grossA - deductionsA)
  return {
    basicM: r2(basicM), grossM, grossA, employerPf, gratuity, esiEmployerA: esiEmployerM * 12,
    employeePfA: pfM * 12, esiEmployeeA: esiEmployeeM * 12, pt, tax, deductionsA: r2(deductionsA),
    inHandA, inHandM: r2(inHandA / 12)
  }
}

// ── House construction cost (built-up area × your rate) and thumb-rule materials ──────────
// Thumb rules per sq ft of built-up area for an RCC-framed house; estimates only, a BOQ from drawings is exact.
export const HOUSE_THUMB_RULES = { cementBags: 0.4, steelKg: 4, sandCft: 1.816, aggregateCft: 1.35, bricks: 8 }
export interface HouseInput { areaPerFloor: number; floors: number; ratePerSqft: number; extrasPct: number; rates?: { cement?: number; steel?: number; sand?: number; aggregate?: number; brick?: number } }
export function houseCost(i: HouseInput) {
  const area = r2(pos(i.areaPerFloor) * Math.max(1, Math.floor(pos(i.floors)) || 1))
  const base = r2(area * pos(i.ratePerSqft))
  const extras = r2(base * pos(i.extrasPct) / 100)
  const t = HOUSE_THUMB_RULES
  const q = { cementBags: Math.ceil(area * t.cementBags), steelKg: Math.ceil(area * t.steelKg), sandCft: Math.ceil(area * t.sandCft), aggregateCft: Math.ceil(area * t.aggregateCft), bricks: Math.ceil(area * t.bricks) }
  const r = i.rates ?? {}
  const lines = [
    { key: 'cement', name: 'Cement', qty: q.cementBags, unit: 'bags', rate: pos(r.cement ?? 0) },
    { key: 'steel', name: 'Steel', qty: q.steelKg, unit: 'kg', rate: pos(r.steel ?? 0) },
    { key: 'sand', name: 'Sand', qty: q.sandCft, unit: 'cft', rate: pos(r.sand ?? 0) },
    { key: 'aggregate', name: 'Aggregate', qty: q.aggregateCft, unit: 'cft', rate: pos(r.aggregate ?? 0) },
    { key: 'brick', name: 'Bricks', qty: q.bricks, unit: 'nos', rate: pos(r.brick ?? 0) }
  ].map((l) => ({ ...l, amount: r2(l.qty * l.rate) }))
  const materials = r2(lines.reduce((s, l) => s + l.amount, 0))
  return { area, base, extras, total: r2(base + extras), perFloor: r2((base + extras) / Math.max(1, Math.floor(pos(i.floors)) || 1)), quantities: q, lines, materials }
}
