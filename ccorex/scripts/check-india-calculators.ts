// Checks utils/indiaCalculators.ts against hand-worked examples.
// Run: node --experimental-strip-types scripts/check-india-calculators.ts
import { raBill, pfEsi, gratuity, professionalTaxYear, professionalTax, materialReconciliation, cementBagsPerCum, priceEscalation, msmePayment, overtimePay, leaveEncashment, concreteQty, steelWeight, brickwork, plasterQty, incomeTaxNew, ctcToInHand, houseCost } from '../utils/indiaCalculators.ts'

let fail = 0
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) fail++
  console.log(ok ? 'ok  ' : 'FAIL', name, JSON.stringify(got), ok ? '' : `want ${JSON.stringify(want)}`)
}

// RA bill: the worked example on the DeepPMS page (40 cum at ₹4,450, TDS 1%, retention 5%).
const ra = raBill([{ description: 'PCC 1:4:8', unit: 'cum', orderQty: 120, rate: 4450, previousQty: 60, thisQty: 40 }],
  { gstRate: 18, tdsRate: 1, retentionRate: 5, advanceRecoveryRate: 0, gstTdsRate: 0, otherDeductions: 0 })
eq('RA this bill value', ra.thisValue, 178000)
eq('RA previous / cumulative', [ra.previousValue, ra.cumulativeValue], [267000, 445000])
eq('RA GST 18% and invoice', [ra.gst, ra.invoiceTotal], [32040, 210040])
eq('RA TDS / retention', [ra.tds, ra.retention], [1780, 8900])
eq('RA net payable', ra.netPayable, 199360)
const over = raBill([{ description: 'x', unit: 'nos', orderQty: 10, rate: 100, previousQty: 8, thisQty: 3 }],
  { gstRate: 0, tdsRate: 2, retentionRate: 0, advanceRecoveryRate: 10, gstTdsRate: 2, otherDeductions: 50 })
eq('RA over order flagged', [over.linesOverOrder, over.lines[0]!.balanceQty], [1, -1])
eq('RA deductions: TDS 6, advance 30, GST TDS 6, other 50', [over.tds, over.advanceRecovery, over.gstTds, over.totalDeductions, over.netPayable], [6, 30, 6, 92, 208])

// PF / ESI
const p = (x: ReturnType<typeof pfEsi>) => [x.employeePf, x.employerEpf, x.eps, x.edli, x.adminCharges]
eq('PF Basic 30,000 at ₹25,000 ceiling', p(pfEsi({ basicDa: 30000, gross: 45000, ceiling: 25000 })), [3000, 917, 2083, 125, 125])
eq('PF Basic 30,000 at ₹15,000 ceiling (1,250 / 550)', p(pfEsi({ basicDa: 30000, gross: 45000, ceiling: 15000 })), [1800, 550, 1250, 75, 75])
eq('PF on actual wages: 12% of 30,000, EPS capped', p(pfEsi({ basicDa: 30000, gross: 45000, ceiling: 25000, onActualWages: true })), [3600, 1517, 2083, 125, 125])
eq('PF age 58+: no EPS, all to EPF', p(pfEsi({ basicDa: 20000, gross: 20000, ceiling: 25000, age58OrOver: true })), [2400, 2400, 0, 100, 100])
const e = (x: ReturnType<typeof pfEsi>) => [x.esiCovered, x.esiEmployee, x.esiEmployer]
eq('ESI gross 20,000: 150 / 650', e(pfEsi({ basicDa: 10000, gross: 20000, ceiling: 25000 })), [true, 150, 650])
eq('ESI gross 4,500: daily ₹173, employee nil, employer 147', e(pfEsi({ basicDa: 3000, gross: 4500, ceiling: 25000 })), [true, 0, 147])
eq('ESI gross 22,000: not covered', e(pfEsi({ basicDa: 15000, gross: 22000, ceiling: 25000 })), [false, 0, 0])
eq('ESI gross 22,000 with disability: covered, 165 / 715', e(pfEsi({ basicDa: 15000, gross: 22000, ceiling: 25000, disability: true })), [true, 165, 715])

// Gratuity
const g = (x: ReturnType<typeof gratuity>) => [x.years, x.months, x.countedYears, x.eligible, x.amount]
eq('Gratuity 10y 7m → 11 years: 30,000 × 15/26 × 11', g(gratuity({ basicDa: 30000, joined: '2015-01-01', left: '2025-07-31' })), [10, 7, 11, true, 190384.62])
eq('Gratuity 10y 6m exactly → 10 years', g(gratuity({ basicDa: 26000, joined: '2015-01-01', left: '2025-06-30' })), [10, 6, 10, true, 150000])
eq('Gratuity 4y 11m permanent: not eligible', g(gratuity({ basicDa: 30000, joined: '2021-01-01', left: '2025-11-30' })), [4, 11, 5, false, 0])
eq('Gratuity fixed term 1y 2m → 1 year', g(gratuity({ basicDa: 30000, joined: '2025-01-01', left: '2026-02-28', fixedTerm: true })), [1, 2, 1, true, 17307.69])
const w = gratuity({ basicDa: 20000, totalRemuneration: 60000, joined: '2016-04-01', left: '2026-03-31' })
eq('Gratuity 50% rule: Basic 20,000 of 60,000 → wages 30,000', [w.addedBy50Rule, w.wages, w.countedYears, w.amount], [10000, 30000, 10, 173076.92])
eq('Gratuity ceiling ₹20 lakh', [gratuity({ basicDa: 400000, joined: '2000-01-01', left: '2025-12-31' }).amount], [2000000])

// Professional tax
eq('PT Karnataka 30,000: 200 × 11 + 300', professionalTaxYear('KA', 30000).total, 2500)
eq('PT Karnataka 24,000: nil', professionalTaxYear('KA', 24000).total, 0)
eq('PT Maharashtra man 12,000: 2,500', professionalTaxYear('MH', 12000).total, 2500)
eq('PT Maharashtra woman 20,000: nil', professionalTaxYear('MH', 20000, true).total, 0)
eq('PT Tamil Nadu 10,000/month: 60,000 half-year → 930 in Sep and Mar', [professionalTax('TN', 10000, 9), professionalTax('TN', 10000, 3), professionalTax('TN', 10000, 6), professionalTaxYear('TN', 10000).total], [930, 930, 0, 1860])
eq('PT Tamil Nadu 50,000/month: 1,250 twice', professionalTaxYear('TN', 50000).total, 2500)
eq('PT Kerala 3,000/month: 18,000 half-year → 450 in Aug and Feb', [professionalTax('KL', 3000, 8), professionalTax('KL', 3000, 2), professionalTaxYear('KL', 3000).total], [450, 450, 900])
eq('PT West Bengal 30,000: 150 × 12', professionalTaxYear('WB', 30000).total, 1800)
eq('PT Madhya Pradesh 40,000: 208 × 11 + 212', professionalTaxYear('MP', 40000).total, 2500)
eq('PT Delhi: nil', professionalTaxYear('DL', 90000).total, 0)

// Material reconciliation: 100 cum PCC 1:4:8 × 3.41 + 200 cum M20 × 8.06 = 1,953 bags; consumed 2,100 − 20 − 30 = 2,050.
eq('Cement bags per cum 1:4:8 / 1:1.5:3', [cementBagsPerCum(13), cementBagsPerCum(5.5)], [3.41, 8.06])
const rc = materialReconciliation({ lines: [{ description: 'PCC', unit: 'cum', workQty: 100, coefficient: 3.41 }, { description: 'RCC', unit: 'cum', workQty: 200, coefficient: 8.06 }],
  issued: 2100, returned: 20, atSite: 30, variationPct: 3, issueRate: 420, penalMultiple: 2 })
eq('Reco theoretical / consumed / limits', [rc.theoretical, rc.consumed, rc.upper, rc.lower], [1953, 2050, 2011.59, 1894.41])
eq('Reco excess 38.41 bags × 420 × 2', [rc.excess, rc.recovery, rc.status, rc.variancePct], [38.41, 32264.4, 'excess', 4.97])
// Escalation: (1 Cr − 20 L) × 85% = 68 L; materials 50% × 8% = 2,72,000; labour 30% × 5% = 1,02,000.
const es = priceEscalation({ workDone: 10000000, exclusions: 2000000, variablePct: 85, components: [{ name: 'Materials', pct: 50, base: 150, current: 162 }, { name: 'Labour', pct: 30, base: 400, current: 420 }] })
eq('Escalation W and total', [es.w, es.components.map((c) => c.amount), es.total], [6800000, [272000, 102000], 374000])
// MSME: accepted 10 Jan 2027, 60 days agreed → capped at 45 → due 24 Feb; paid 25 May = 90 days late at 3 × 6.25%.
const ms = msmePayment({ amount: 500000, accepted: '2027-01-10', agreedDays: 60, paid: '2027-05-25', bankRatePct: 6.25 })
eq('MSME due / days late / rate', ms.valid ? [ms.allowedDays, ms.due, ms.daysLate, ms.interestRatePct, ms.deductionMoves, ms.paidFy] : null, [45, '2027-02-24', 90, 18.75, true, 'FY 2027-28'])
eq('MSME interest ~23,430 (2 monthly rests + 29 days)', ms.valid ? Math.round(ms.interest) : null, 23430)
eq('MSME no agreement: 15 days, on time', (() => { const m = msmePayment({ amount: 1000, accepted: '2026-12-01', agreedDays: 0, paid: '2026-12-16', bankRatePct: 6.25 }); return m.valid ? [m.allowedDays, m.daysLate, m.interest] : null })(), [15, 0, 0])

// Overtime: ₹26,000 ÷ 26 ÷ 8 = ₹125 an hour; 2× = ₹250; 10 hours = ₹2,500.
const ot = overtimePay({ monthlyWages: 26000, otHours: 10, daysBasis: 26, hoursPerDay: 8, multiplier: 2 })
eq('OT hourly / rate / pay', [ot.hourly, ot.otRate, ot.otPay], [125, 250, 2500])
// Leave encashment: ₹30,000 ÷ 30 × 20 = ₹20,000 in service (no exemption).
eq('Leave encash in service', leaveEncashment({ basicDa: 30000, leaveDays: 20, daysBasis: 30, avgSalary10m: 0, completedYears: 0, leaveUsedInService: 0, onExit: false }).amount, 20000)
// On exit: 330 days at ₹60,000, 10 years → received 6,60,000; 30 × 10 = 300 days → 6,00,000 exempt; 60,000 taxable.
const le = leaveEncashment({ basicDa: 60000, leaveDays: 330, daysBasis: 30, avgSalary10m: 60000, completedYears: 10, leaveUsedInService: 0, onExit: true })
eq('Leave encash on exit: amount / exempt / taxable', [le.amount, le.exempt, le.taxable], [660000, 600000, 60000])
// Concrete M20, 1 m³: dry 1.54; cement 0.28 m³ = 403.2 kg = 8.06 bags; sand 0.42; aggregate 0.84; water 201.6 L at 0.5.
const cq = concreteQty({ volume: 1, mix: 'M20', wastagePct: 0, wcRatio: 0.5 })
eq('Concrete M20 1 m³', [cq.dry, cq.cementKg, cq.cementBags, cq.sandM3, cq.aggregateM3, cq.waterL], [1.54, 403.2, 8.06, 0.42, 0.84, 201.6])
// Steel: 12 mm = 144 ÷ 162 = 0.89 kg/m; 10 bars × 12 m = 120 m → 106.67 kg.
const st = steelWeight([{ dia: 12, bars: 10, length: 12 }])
eq('Steel 12 mm 10 × 12 m', [st.lines[0]!.kgPerM, st.kg], [0.89, 106.67])
// Brickwork, modular brick, 1 m³: 500 bricks; mortar 1 − 500 × 0.001539 = 0.2305 wet, 0.31 dry; 1:6 → 1.26 bags, 0.26 m³ sand.
const bw = brickwork({ length: 1, height: 1, thickness: 1, openings: 0, size: 'modular', mortarRatio: 6, wastagePct: 0 })
eq('Brickwork modular 1 m³', [bw.bricksPerM3, bw.bricks, bw.wetMortar, bw.dryMortar, bw.cementBags, bw.sandM3], [500, 500, 0.23, 0.31, 1.26, 0.26])
// Plaster 100 m² × 12 mm, 1:4: wet 1.2, dry 1.524; cement 438.91 kg = 8.78 bags; sand 1.22 m³.
const pl = plasterQty({ area: 100, thicknessMm: 12, ratio: 4, allowancePct: 0 })
eq('Plaster 100 m² 12 mm 1:4', [pl.wet, pl.dry, pl.cementBags, pl.sandM3], [1.2, 1.52, 8.78, 1.22])

console.log(fail ? `\n${fail} FAILED` : '\nall passed')
process.exit(fail ? 1 : 0)

// Income tax, new regime: nil to 12 L; marginal relief at 12.1 L; 20 L; 60 L with 10% surcharge.
eq('Tax 12 L nil', incomeTaxNew(1200000).total, 0)
eq('Tax 12.1 L marginal relief 10,000 + cess', [incomeTaxNew(1210000).beforeRebate, incomeTaxNew(1210000).total], [61500, 10400])
eq('Tax 20 L', incomeTaxNew(2000000).total, 208000)
eq('Tax 60 L surcharge 10%', [incomeTaxNew(6000000).surcharge, incomeTaxNew(6000000).total], [138000, 1578720])
// CTC 12 L, basic 50%, PF on ceiling in CTC, gratuity in CTC, Karnataka: gross 11,35,154; PT 2,500; tax nil.
const ct = ctcToInHand({ ctc: 1200000, basicPct: 50, pf: 'ceiling', employerPfInCtc: true, gratuityInCtc: true, state: 'KA' })
eq('CTC 12 L in-hand', [ct.employerPf, ct.gratuity, ct.grossA, ct.pt, ct.tax.total, ct.inHandA], [36000, 28846, 1135154, 2500, 0, 1096654])
// House: 1,000 sq ft × 2 floors × ₹2,000 + 5%; cement 800 bags at ₹400.
const hc = houseCost({ areaPerFloor: 1000, floors: 2, ratePerSqft: 2000, extrasPct: 5, rates: { cement: 400 } })
eq('House cost', [hc.area, hc.base, hc.total, hc.quantities.cementBags, hc.quantities.steelKg, hc.materials], [2000, 4000000, 4200000, 800, 8000, 320000])
