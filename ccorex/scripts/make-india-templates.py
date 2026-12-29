"""Builds the free India templates offered on /in/resources guides and the /in/templates page:
salary slip + register, daily progress report, bar bending schedule, rate analysis, work order,
contract labour compliance tracker, contractor TDS + MSME payment tracker, gratuity register.
Figures follow the site's guides and utils/indiaCalculators.ts (EPF ceiling ₹25,000 from 17 Sep 2026,
ESI ₹21,000 at 0.75% rounded up, steel D²/162, gratuity 15/26 capped at ₹20 lakh, MSME 45 days).
Run: python3 scripts/make-india-templates.py"""
from datetime import date
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

DL = Path(__file__).resolve().parent.parent / 'public' / 'downloads'
BRAND = '1F5F72'
HEAD = Font(bold=True, color='FFFFFF')
HEAD_FILL = PatternFill('solid', fgColor=BRAND)
INPUT = PatternFill('solid', fgColor='FFF8E1')
CALC = PatternFill('solid', fgColor='E6F1F4')
THIN = Side(style='thin', color='C9D3D8')
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
GREY = Font(size=9, color='5B6B73')
BOLD = Font(bold=True)
RS = '[$₹-4009] #,##,##0;-[$₹-4009] #,##,##0;"-"'
QTY = '#,##0.00'
DATE = 'd mmm yyyy'
SITE = 'ccorex.com/in'


def title(ws, text, note):
    ws['A1'] = text
    ws['A1'].font = Font(bold=True, size=14, color=BRAND)
    ws['A2'] = note
    ws['A2'].font = GREY


def header(ws, row, labels, widths):
    for i, (label, w) in enumerate(zip(labels, widths), start=1):
        c = ws.cell(row=row, column=i, value=label)
        c.font, c.fill, c.border = HEAD, HEAD_FILL, BOX
        c.alignment = Alignment(wrap_text=True, vertical='center')
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[row].height = 36


def put(ws, row, col, value, fill=INPUT, fmt=None, bold=False):
    c = ws.cell(row=row, column=col, value=value)
    c.fill, c.border = fill, BOX
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    return c


def field(ws, row, label, value=None, fmt=None, col=1):
    ws.cell(row=row, column=col, value=label).font = BOLD
    return put(ws, row, col + 1, value, INPUT, fmt)


def grid(ws, first, rows, ncols, sample, fmts):
    for r in range(first, first + rows):
        s = sample[r - first] if r - first < len(sample) else (None,) * ncols
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, fmts.get(i))


def total_row(ws, row, cols, first, last, fmt=RS, label_col=1):
    ws.cell(row=row, column=label_col, value='Total').font = BOLD
    for col in cols:
        L = get_column_letter(col)
        put(ws, row, col, f'=SUM({L}{first}:{L}{last})', CALC, fmt, True)


def notes(wb, lines):
    ws = wb.create_sheet('Notes')
    for i, line in enumerate(lines, start=1):
        ws.cell(row=i, column=1, value=line)
    ws.column_dimensions['A'].width = 120


# ── 1. Salary slip + salary register ──────────────────────────────────────────
def salary():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Salary slip'
    title(ws, 'Salary slip', f'Yellow cells are inputs. From {SITE}/resources/salary-slip-format-india')
    for r, (label, v) in enumerate([('Company', 'Your Company Pvt Ltd'), ('Address', 'City, State'), ('Pay month', 'January 2027'),
                                    ('Employee name', 'Employee A'), ('Employee ID', 'E001'), ('Designation', 'Site engineer'),
                                    ('UAN', ''), ('ESIC number', ''), ('PAN', ''), ('Bank account', ''),
                                    ('Days in month', 31), ('Days paid', 31), ('Loss of pay days', 0)], start=4):
        field(ws, r, label, v)
    ws.column_dimensions['A'].width = 26
    ws.column_dimensions['B'].width = 22
    ws.column_dimensions['D'].width = 30
    ws.column_dimensions['E'].width = 16
    field(ws, 4, 'EPF wage ceiling (₹)', 25000, RS, col=4)
    field(ws, 5, 'PF on full wages? (Yes/No)', 'No', col=4)
    field(ws, 6, 'Professional tax (₹)', 200, RS, col=4)
    field(ws, 7, 'TDS on salary (₹)', 0, RS, col=4)
    field(ws, 8, 'LWF (₹)', 0, RS, col=4)
    field(ws, 9, 'Loan / advance recovery (₹)', 0, RS, col=4)
    ws.cell(row=10, column=4, value='Monthly rates are pro-rated by days paid ÷ days in month.').font = GREY

    header(ws, 18, ['Earnings', 'Monthly rate (₹)', 'Earned (₹)', 'Deductions', 'Amount (₹)'], [26, 18, 16, 30, 16])
    earn = [('Basic', 15000), ('Dearness allowance (DA)', 3000), ('House rent allowance (HRA)', 7200), ('Special allowance', 9800), ('Overtime', 0)]
    for i, (label, v) in enumerate(earn):
        r = 19 + i
        put(ws, r, 1, label, CALC)
        put(ws, r, 2, v, INPUT, RS)
        f = f'=ROUND(B{r}*$B$15/$B$14,0)' if label != 'Overtime' else f'=B{r}'
        put(ws, r, 3, f, CALC, RS)
    # PF wages = earned Basic + DA, capped unless PF on full wages
    put(ws, 19, 4, 'Employee PF (12%)', CALC)
    put(ws, 19, 5, '=ROUND(0.12*IF($E$5="Yes",C19+C20,MIN(C19+C20,$E$4)),0)', CALC, RS)
    put(ws, 20, 4, 'Employee ESI (0.75%)', CALC)
    put(ws, 20, 5, '=IF(SUM(B19:B23)<=21000,ROUNDUP(0.0075*SUM(C19:C23),0),0)', CALC, RS)
    put(ws, 21, 4, 'Professional tax', CALC)
    put(ws, 21, 5, '=E6', CALC, RS)
    put(ws, 22, 4, 'TDS on salary', CALC)
    put(ws, 22, 5, '=E7', CALC, RS)
    put(ws, 23, 4, 'LWF + loan / advance', CALC)
    put(ws, 23, 5, '=E8+E9', CALC, RS)
    put(ws, 25, 1, 'Gross earnings', CALC, bold=True)
    put(ws, 25, 3, '=SUM(C19:C23)', CALC, RS, True)
    put(ws, 25, 4, 'Total deductions', CALC, bold=True)
    put(ws, 25, 5, '=SUM(E19:E23)', CALC, RS, True)
    put(ws, 27, 4, 'Net pay', CALC, bold=True)
    put(ws, 27, 5, '=C25-E25', CALC, RS, True)
    ws.cell(row=29, column=1, value='Employer contributions (not deducted from pay)').font = BOLD
    for i, (label, f) in enumerate([('EPS (8.33%, on wages up to the ceiling)', '=ROUND(0.0833*MIN(C19+C20,$E$4),0)'),
                                    ('Employer EPF (12% less EPS)', '=E19-E30'),
                                    ('EDLI (0.5%)', '=ROUND(0.005*MIN(C19+C20,$E$4),0)'),
                                    ('EPF admin charges (0.5%)', '=ROUND(0.005*MIN(C19+C20,$E$4),0)'),
                                    ('Employer ESI (3.25%)', '=IF(SUM(B19:B23)<=21000,ROUNDUP(0.0325*SUM(C19:C23),0),0)')]):
        put(ws, 30 + i, 4, label, CALC)
        put(ws, 30 + i, 5, f, CALC, RS)
    ws.cell(row=36, column=1, value='Check the 50% wages rule: if HRA + special and other allowances are more than half of total pay, the excess counts as PF and gratuity wages.').font = GREY

    reg = wb.create_sheet('Salary register')
    title(reg, 'Salary register', 'One row per employee per month.')
    cols = ['Employee', 'Days paid', 'Basic + DA (₹)', 'HRA (₹)', 'Other allowances (₹)', 'Overtime (₹)', 'Gross (₹)', 'PF (₹)', 'ESI (₹)', 'PT (₹)', 'TDS (₹)', 'Other ded. (₹)', 'Net pay (₹)']
    header(reg, 4, cols, [22, 9, 14, 12, 14, 12, 13, 11, 10, 9, 10, 12, 13])
    sample = [('Employee A', 31, 18000, 7200, 9800, 0, None, None, None, 200, 0, 0), ('Employee B', 30, 14000, 4000, 2000, 1500, None, None, None, 0, 0, 0)]
    first, n = 5, 40
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 12
        for i in [1, 2, 3, 4, 5, 6, 10, 11, 12]:
            put(reg, r, i, s[i - 1], INPUT, RS if i >= 3 else None)
        put(reg, r, 7, f'=IF(A{r}="","",C{r}+D{r}+E{r}+F{r})', CALC, RS)
        put(reg, r, 8, f'=IF(A{r}="","",ROUND(0.12*MIN(C{r},25000),0))', CALC, RS)
        put(reg, r, 9, f'=IF(A{r}="","",IF(G{r}<=21000,ROUNDUP(0.0075*G{r},0),0))', CALC, RS)
        put(reg, r, 13, f'=IF(A{r}="","",G{r}-SUM(H{r}:L{r}))', CALC, RS)
    total_row(reg, first + n, range(3, 14), first, first + n - 1)
    reg.freeze_panes = 'B5'
    notes(wb, ['Salary slip format (India) from CCorex: ' + SITE + '/resources/salary-slip-format-india',
               'PF: 12% of Basic + DA up to the EPF wage ceiling (₹25,000 from 17 September 2026). ESI: 0.75% employee, 3.25% employer, rounded up, where gross wages are up to ₹21,000.',
               'Professional tax depends on the state of work; TDS depends on the employee\'s projected annual income and chosen regime. Enter both.',
               'DeepHR runs Indian payroll from approved attendance with PF, ESI, PT, LWF and TDS and produces payslips, the salary register, ECR and ESIC files: ccorex.com/in/products/deephr'])
    wb.save(DL / 'salary-slip-format-india.xlsx')


# ── 2. Daily progress report ──────────────────────────────────────────────────
def dpr():
    wb = Workbook()
    ws = wb.active
    ws.title = 'DPR'
    title(ws, 'Daily progress report (DPR)', f'One sheet per day: copy this sheet. From {SITE}/resources/daily-progress-report-construction')
    for r, (label, v) in enumerate([('Project', 'Residential block A'), ('Date', date(2027, 1, 4)), ('Report no.', 1), ('Weather', 'Clear'), ('Prepared by', 'Site engineer')], start=4):
        c = field(ws, r, label, v)
        if label == 'Date':
            c.number_format = DATE
    ws.column_dimensions['A'].width = 30

    r0 = 10
    ws.cell(row=r0 - 1, column=1, value='1. Manpower').font = BOLD
    header(ws, r0, ['Trade / contractor', 'Skilled', 'Semi-skilled', 'Unskilled', 'Total'], [30, 12, 13, 12, 12])
    for r, s in enumerate([('Mason gang (Contractor A)', 6, 2, 8), ('Bar benders (Contractor B)', 4, 0, 4), ('Electricians', 2, 2, 0)] + [(None,) * 3] * 5, start=r0 + 1):
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v)
        put(ws, r, 5, f'=IF(A{r}="","",SUM(B{r}:D{r}))', CALC)
    total_row(ws, r0 + 9, [2, 3, 4, 5], r0 + 1, r0 + 8, '0')

    r1 = r0 + 12
    ws.cell(row=r1 - 1, column=1, value='2. Work done today').font = BOLD
    header(ws, r1, ['BOQ item / activity', 'Unit', 'Planned today', 'Done today', 'Cumulative to date', 'Location / remarks'], [30, 8, 13, 12, 16, 30])
    for r, s in enumerate([('Brickwork 230 mm, 1:6', 'cum', 12, 10, 148, 'Floor 2, grid A-D'), ('Slab reinforcement', 'kg', 1800, 1650, 9400, 'Floor 3')] + [(None,) * 6] * 8, start=r1 + 1):
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, QTY if i in (3, 4, 5) else None)

    r2 = r1 + 13
    ws.cell(row=r2 - 1, column=1, value='3. Material received and consumed').font = BOLD
    header(ws, r2, ['Material', 'Unit', 'Opening stock', 'Received', 'Consumed', 'Closing stock', 'Supplier / DC no.'], [30, 8, 13, 12, 12, 13, 22])
    for r, s in enumerate([('Cement OPC 53', 'bag', 220, 300, 145), ('TMT 12 mm', 'kg', 3200, 0, 1650)] + [(None,) * 5] * 6, start=r2 + 1):
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, QTY if i >= 3 else None)
        put(ws, r, 6, f'=IF(A{r}="","",C{r}+D{r}-E{r})', CALC, QTY)
        put(ws, r, 7, None)

    r3 = r2 + 10
    ws.cell(row=r3 - 1, column=1, value='4. Machinery').font = BOLD
    header(ws, r3, ['Equipment', 'Hours worked', 'Idle hours', 'Remarks'], [30, 13, 12, 30])
    for r, s in enumerate([('Concrete mixer', 6, 2, ''), ('Bar bending machine', 7, 0, '')] + [(None,) * 4] * 3, start=r3 + 1):
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v)

    r4 = r3 + 7
    for i, label in enumerate(['5. Hindrances and delays (with time lost)', '6. Safety: toolbox talk, incidents, near misses', '7. Instructions received / site visits', '8. Plan for tomorrow', 'Photos (file names or links)']):
        ws.cell(row=r4 + i * 2, column=1, value=label).font = BOLD
        put(ws, r4 + i * 2 + 1, 1, None)
        ws.merge_cells(start_row=r4 + i * 2 + 1, start_column=1, end_row=r4 + i * 2 + 1, end_column=6)
    notes(wb, ['Daily progress report format from CCorex: ' + SITE + '/resources/daily-progress-report-construction',
               'Copy the DPR sheet for each day (right-click the tab → Move or Copy → Create a copy).',
               'Labour contractors\' manpower here should match their wage register and labour bills.',
               'DeepPMS records daily progress reports, material indents, goods receipt and site stock, and labour muster against the same project as the budget and bills: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'daily-progress-report-format.xlsx')


# ── 3. Bar bending schedule ───────────────────────────────────────────────────
def bbs():
    wb = Workbook()
    ws = wb.active
    ws.title = 'BBS'
    title(ws, 'Bar bending schedule (BBS)', f'Cutting length = straight length + hooks − bend deductions. Weight = D² ÷ 162 kg/m. From {SITE}/resources/bar-bending-schedule')
    field(ws, 4, 'Project', 'Residential block A')
    field(ws, 5, 'Drawing no.', '')
    ws['D4'] = 'Bend deduction (common practice): 45° = 1d, 90° = 2d, 135° = 3d. Follow your drawings and IS 2502.'
    ws['D4'].font = GREY
    cols = ['Bar mark', 'Member', 'Dia d (mm)', 'Shape / description', 'No. of members', 'Bars per member', 'Straight length (m)', 'No. of 90° bends', 'No. of 135° hooks', 'Hook length each (m)', 'Cutting length (m)', 'Total bars', 'Total length (m)', 'kg per m', 'Weight (kg)']
    header(ws, 7, cols, [9, 16, 9, 22, 10, 10, 12, 10, 10, 12, 12, 10, 12, 9, 12])
    sample = [('B1', 'Beam B1', 16, 'Bottom bars, straight', 4, 3, 5.2, 0, 0, 0), ('B2', 'Beam B1', 12, 'Top bars, L at both ends', 4, 2, 5.2, 2, 0, 0),
              ('S1', 'Beam B1', 8, 'Stirrup 200 x 400 (2 legs)', 4, 26, 1.12, 3, 2, 0.08), ('C1', 'Column C1', 16, 'Main bars', 12, 4, 3.6, 0, 0, 0)]
    first, n = 8, 60
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 10
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, QTY if i in (7, 10) else None)
        put(ws, r, 11, f'=IF(C{r}="","",G{r}+I{r}*J{r}-H{r}*2*C{r}/1000-I{r}*3*C{r}/1000)', CALC, '0.000')
        put(ws, r, 12, f'=IF(C{r}="","",E{r}*F{r})', CALC, '#,##0')
        put(ws, r, 13, f'=IF(C{r}="","",K{r}*L{r})', CALC, QTY)
        put(ws, r, 14, f'=IF(C{r}="","",C{r}^2/162)', CALC, '0.000')
        put(ws, r, 15, f'=IF(C{r}="","",M{r}*N{r})', CALC, QTY)
    total_row(ws, first + n, [13, 15], first, first + n - 1, QTY)
    ws.freeze_panes = 'A8'

    sm = wb.create_sheet('Summary by dia')
    title(sm, 'Steel summary by diameter', 'Totals from the BBS sheet.')
    header(sm, 4, ['Dia (mm)', 'Total length (m)', 'Weight (kg)', 'Weight (t)', 'No. of 12 m bars'], [10, 16, 14, 12, 16])
    for i, d in enumerate([8, 10, 12, 16, 20, 25, 32]):
        r = 5 + i
        put(sm, r, 1, d, CALC)
        put(sm, r, 2, f'=SUMIF(BBS!$C$8:$C${first + n - 1},A{r},BBS!$M$8:$M${first + n - 1})', CALC, QTY)
        put(sm, r, 3, f'=SUMIF(BBS!$C$8:$C${first + n - 1},A{r},BBS!$O$8:$O${first + n - 1})', CALC, QTY)
        put(sm, r, 4, f'=C{r}/1000', CALC, '0.000')
        put(sm, r, 5, f'=ROUNDUP(B{r}/12,0)', CALC, '#,##0')
    total_row(sm, 12, [2, 3, 4], 5, 11, QTY)
    notes(wb, ['Bar bending schedule format from CCorex: ' + SITE + '/resources/bar-bending-schedule',
               'Cutting length here = straight (centre-line) length + hooks − 2d for each 90° bend − 3d for each 135° hook. Firms differ; follow your drawings, IS 2502 and IS 456.',
               'Weight = D² ÷ 162 kg per metre. Free calculator: ' + SITE + '/tools/steel-weight-calculator',
               'DeepPMS reconciles client-issued steel against theoretical consumption from certified RA bill quantities: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'bar-bending-schedule-format.xlsx')


# ── 4. Rate analysis ──────────────────────────────────────────────────────────
def rate_analysis():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Rate analysis'
    title(ws, 'Rate analysis', f'Illustrative quantities and rates: replace with your own schedule and market rates. From {SITE}/resources/rate-analysis-construction')
    field(ws, 4, 'Item', 'PCC 1:4:8 with 40 mm aggregate')
    field(ws, 5, 'Unit', 'cum')
    field(ws, 6, 'Quantity analysed', 10, QTY)
    field(ws, 7, 'Water charges % of material + labour', 0.01, '0.0%')
    field(ws, 8, 'Contractor profit and overheads %', 0.15, '0.0%')
    ws.column_dimensions['A'].width = 36
    header(ws, 10, ['Description', 'Type', 'Unit', 'Quantity', 'Rate (₹)', 'Amount (₹)'], [36, 12, 8, 11, 13, 15])
    dv = DataValidation(type='list', formula1='"Material,Labour,T&P"', allow_blank=True)
    ws.add_data_validation(dv)
    sample = [('Cement', 'Material', 'bag', 34.6, 380), ('Sand', 'Material', 'cum', 4.4, 2200), ('Aggregate 40 mm', 'Material', 'cum', 8.8, 1500),
              ('Mason', 'Labour', 'day', 1, 1000), ('Beldar / mazdoor', 'Labour', 'day', 16, 650), ('Bhisti (water carrier)', 'Labour', 'day', 2, 650),
              ('Mixer and vibrator hire', 'T&P', 'day', 1, 1500)]
    first, n = 11, 20
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 5
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, QTY if i in (4, 5) else None)
        dv.add(f'B{r}')
        put(ws, r, 6, f'=IF(A{r}="","",D{r}*E{r})', CALC, RS)
    last = first + n - 1
    rows = [('Material cost', f'=SUMIF(B{first}:B{last},"Material",F{first}:F{last})'),
            ('Labour cost', f'=SUMIF(B{first}:B{last},"Labour",F{first}:F{last})'),
            ('Tools and plant', f'=SUMIF(B{first}:B{last},"T&P",F{first}:F{last})'),
            ('Water charges', f'=ROUND((F{last + 2}+F{last + 3})*$B$7,0)'),
            ('Subtotal', f'=SUM(F{last + 2}:F{last + 5})'),
            ('Contractor profit and overheads', f'=ROUND(F{last + 6}*$B$8,0)'),
            ('Total for quantity analysed', f'=F{last + 6}+F{last + 7}'),
            ('Rate per unit', f'=ROUND(F{last + 8}/$B$6,2)')]
    for i, (label, f) in enumerate(rows):
        r = last + 2 + i
        put(ws, r, 5, label, CALC, bold=True)
        put(ws, r, 6, f, CALC, RS if i < 7 else '[$₹-4009] #,##,##0.00', True)
    ws.column_dimensions['E'].width = 30
    notes(wb, ['Rate analysis format from CCorex: ' + SITE + '/resources/rate-analysis-construction',
               'Quantities and rates in the sample are illustrative only. Use the coefficients in your schedule of rates (state SoR / DSR or your own) and current market rates.',
               'Water charges (commonly 1%) and contractor profit and overheads (commonly 15%) follow CPWD-style practice; use your own percentages.',
               'DeepPMS uses unit rate analysis (URA) templates per service to turn the client BOQ into a zero-cost budget and checks every order against it: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'rate-analysis-format.xlsx')


# ── 5. Work order ─────────────────────────────────────────────────────────────
def work_order():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Work order'
    title(ws, 'WORK ORDER', f'Fill the yellow cells and print to PDF. From {SITE}/resources/work-order-format-construction')
    left = [('WO no.', 'WO-0001-01-27'), ('WO date', None), ('Project', 'Residential block A'), ('Site address', ''),
            ('Contractor', 'Contractor name'), ('Contractor address', ''), ('Contractor PAN', ''), ('Contractor GSTIN', ''),
            ('Start date', None), ('Completion date', None)]
    for i, (label, v) in enumerate(left):
        c = field(ws, 4 + i, label, v)
        if 'date' in label.lower():
            c.number_format = DATE
    ws.column_dimensions['A'].width = 22
    ws.column_dimensions['B'].width = 40
    header(ws, 16, ['S. no.', 'Description of work', 'Unit', 'Quantity', 'Rate (₹)', 'Amount (₹)'], [8, 40, 8, 11, 13, 15])
    ws.column_dimensions['A'].width = 22
    sample = [(1, 'Brickwork in CM 1:6, 230 mm thick, including scaffolding and curing', 'cum', 150, 1350), (2, 'Internal plaster 12 mm in CM 1:6', 'sqm', 1200, 95)]
    first, n = 17, 15
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 5
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, QTY if i in (4, 5) else None)
        put(ws, r, 6, f'=IF(D{r}="","",D{r}*E{r})', CALC, RS)
    last = first + n - 1
    put(ws, last + 1, 5, 'Value before GST', CALC, bold=True)
    put(ws, last + 1, 6, f'=SUM(F{first}:F{last})', CALC, RS, True)
    put(ws, last + 2, 4, 0.18, INPUT, '0%')
    put(ws, last + 2, 5, 'GST', CALC, bold=True)
    put(ws, last + 2, 6, f'=ROUND(F{last + 1}*D{last + 2},0)', CALC, RS, True)
    put(ws, last + 3, 5, 'Work order value', CALC, bold=True)
    put(ws, last + 3, 6, f'=F{last + 1}+F{last + 2}', CALC, RS, True)
    t = last + 5
    ws.cell(row=t, column=1, value='Terms and conditions').font = Font(bold=True, size=12, color=BRAND)
    terms = [
        'Scope: as per the items above, drawings and specifications issued for construction. Quantities are estimates; payment is on measured quantities.',
        'Rates: firm for the duration of the work, inclusive of labour, tools, scaffolding, curing and cleaning, unless stated otherwise.',
        'Billing: running account (RA) bills every [month / fortnight] with measurement sheets, certified by the site engineer.',
        'Payment: within [__] days of certification. Income-tax TDS will be deducted as per law; GST TDS where applicable.',
        'Retention: [5]% of each bill, released after the defect liability period of [12] months.',
        'Mobilisation advance (if any): [__]%, recovered at [__]% from each RA bill.',
        'Labour compliance: the contractor pays wages on time and deposits PF and ESI for all workers. Each bill must include that month\'s PF and ESI challans and the wage register.',
        'Safety: PPE, scaffolding and site safety rules to be followed. The contractor is responsible for its workers\' safety and insurance.',
        'Delay: liquidated damages at [__]% of the order value per week of delay, up to [__]%.',
        'Quality: work not to specification will be rectified at the contractor\'s cost.',
        'Termination: the company may terminate this order with [__] days\' notice for non-performance; work done will be measured and paid.',
        'Disputes: subject to the jurisdiction of courts at [city].',
    ]
    for i, line in enumerate(terms, start=1):
        ws.cell(row=t + i, column=1, value=f'{i}.')
        c = ws.cell(row=t + i, column=2, value=line)
        c.alignment = Alignment(wrap_text=True, vertical='top')
        ws.merge_cells(start_row=t + i, start_column=2, end_row=t + i, end_column=6)
        ws.row_dimensions[t + i].height = 32
    s = t + len(terms) + 3
    ws.cell(row=s, column=1, value='For the company (authorised signatory)').font = BOLD
    ws.cell(row=s, column=5, value='Accepted by the contractor').font = BOLD
    notes(wb, ['Work order format from CCorex: ' + SITE + '/resources/work-order-format-construction',
               'Replace the bracketed terms with your own. Have your contract terms reviewed for large orders.',
               'DeepPMS issues numbered work and labour orders from approved quotes with a PDF, checks them against the zero-cost budget and BOQ quantity, and certifies RA bills against them: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'work-order-format.xlsx')


# ── 6. Contract labour compliance tracker ─────────────────────────────────────
def labour():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Monthly tracker'
    title(ws, 'Contract labour compliance tracker (principal employer)', f'One row per labour contractor per month. From {SITE}/resources/principal-employer-contract-labour-compliance')
    cols = ['Month', 'Contractor', 'Workers on site', 'Wage register received?', 'Wages paid on (date)', 'PF ECR / challan received?', 'PF amount (₹)', 'ESI challan received?', 'ESI amount (₹)', 'Labour bill amount (₹)', 'Release bill?', 'Remarks']
    header(ws, 4, cols, [12, 22, 10, 13, 13, 14, 13, 13, 13, 15, 12, 26])
    dv = DataValidation(type='list', formula1='"Yes,No"', allow_blank=True)
    ws.add_data_validation(dv)
    sample = [('Jan-2027', 'Contractor A', 42, 'Yes', date(2027, 2, 7), 'Yes', 61500, 'Yes', 14200, 520000), ('Jan-2027', 'Contractor B', 18, 'Yes', date(2027, 2, 7), 'No', None, 'Yes', 5100, 210000)]
    first, n = 5, 60
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 10
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, RS if i in (7, 9, 10) else (DATE if i == 5 else None))
        for col in 'DFH':
            dv.add(f'{col}{r}')
        put(ws, r, 11, f'=IF(B{r}="","",IF(AND(D{r}="Yes",F{r}="Yes",H{r}="Yes"),"Release","HOLD"))', CALC)
        put(ws, r, 12, None)
    ws.freeze_panes = 'C5'
    lic = wb.create_sheet('Licences')
    title(lic, 'Licences and registrations per contractor', 'Check before work starts and on renewal.')
    header(lic, 4, ['Contractor', 'CLRA licence no.', 'Licence valid to', 'Max workers on licence', 'PF code', 'ESI code', 'BOCW registration', 'Insurance valid to'], [22, 16, 14, 14, 14, 14, 16, 14])
    for r in range(5, 25):
        for i in range(1, 9):
            put(lic, r, i, None, INPUT, DATE if i in (3, 8) else None)
    notes(wb, ['Contract labour compliance tracker from CCorex: ' + SITE + '/resources/principal-employer-contract-labour-compliance',
               'As principal employer you can be liable for a contractor\'s unpaid wages, PF and ESI. Release labour bills only when the wage register and that month\'s PF and ESI challans are in.',
               'Licence thresholds and registers depend on central and state rules; check the ones that apply to your site.',
               'DeepPMS holds a labour contractor\'s bill until that month\'s PF and ESI challans and wage register are uploaded: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'contract-labour-compliance-tracker.xlsx')


# ── 7. Contractor TDS + MSME payment tracker ──────────────────────────────────
def payments():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Payment tracker'
    title(ws, 'Contractor TDS and MSME payment tracker', f'One row per bill. From {SITE}/resources/tds-on-contractor-payments and {SITE}/resources/msme-45-day-payment-rule-contractors')
    cols = ['Bill no.', 'Vendor / contractor', 'Individual / HUF?', 'MSME (micro / small)?', 'Bill accepted on', 'Agreed credit days', 'Bill value excl. GST (₹)', 'GST (₹)', 'TDS rate', 'TDS (₹)', 'Net payable (₹)', 'Due date', 'Paid on', 'Days late', 'Status']
    header(ws, 4, cols, [11, 22, 11, 12, 13, 11, 15, 12, 8, 12, 14, 13, 13, 9, 16])
    dv = DataValidation(type='list', formula1='"Yes,No"', allow_blank=True)
    ws.add_data_validation(dv)
    sample = [('RB-14', 'Contractor A', 'No', 'Yes', date(2026, 12, 1), 45, 500000, 90000), ('PB-221', 'Supplier B', 'No', 'Yes', date(2026, 12, 10), 0, 180000, 32400), ('LB-07', 'Labour contractor C', 'Yes', 'No', date(2026, 12, 5), 30, 220000, 0)]
    first, n = 5, 80
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 8
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, RS if i in (7, 8) else (DATE if i == 5 else None))
        dv.add(f'C{r}')
        dv.add(f'D{r}')
        put(ws, r, 9, f'=IF(B{r}="","",IF(C{r}="Yes",1%,2%))', CALC, '0%')
        put(ws, r, 10, f'=IF(B{r}="","",ROUND(G{r}*I{r},0))', CALC, RS)
        put(ws, r, 11, f'=IF(B{r}="","",G{r}+H{r}-J{r})', CALC, RS)
        put(ws, r, 12, f'=IF(OR(B{r}="",E{r}=""),"",IF(D{r}="Yes",E{r}+IF(F{r}>0,MIN(F{r},45),15),E{r}+F{r}))', CALC, DATE)
        put(ws, r, 13, None, INPUT, DATE)
        put(ws, r, 14, f'=IF(OR(L{r}="",M{r}=""),"",MAX(0,M{r}-L{r}))', CALC, '0')
        put(ws, r, 15, f'=IF(OR(B{r}="",L{r}=""),"",IF(M{r}<>"",IF(N{r}>0,"Paid late","Paid on time"),IF(TODAY()>L{r},"OVERDUE",IF(L{r}-TODAY()<=7,"Due in 7 days","Open"))))', CALC)
    ws.freeze_panes = 'C5'
    notes(wb, ['Contractor TDS and MSME payment tracker from CCorex: ' + SITE + '/tools/msme-payment-calculator',
               'TDS on contractor payments: 1% for individuals and HUFs, 2% for others, on the value excluding GST, subject to the thresholds in the law. GST TDS (2%) applies where the deductor is notified.',
               'MSME: pay micro and small suppliers within the agreed days (at most 45) from acceptance, or 15 days without a written agreement. Late payment carries compound interest at three times the RBI bank rate and the expense is allowed only in the year it is paid.',
               'DeepPMS flags MSME supplier bills before they cross 45 days and matches TDS and GST TDS deducted by clients against Form 26AS and the GST portal: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'contractor-tds-msme-payment-tracker.xlsx')


# ── 8. Gratuity register ──────────────────────────────────────────────────────
def gratuity():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Gratuity register'
    title(ws, 'Gratuity register', f'Gratuity = wages × 15 ÷ 26 × years counted, up to ₹20,00,000. From {SITE}/resources/gratuity-calculation-new-labour-code')
    cols = ['Employee', 'Date of joining', 'Last working day', 'Fixed-term? (Yes/No)', 'Last Basic + DA (₹/month)', 'Completed years', 'Extra months', 'Years counted', 'Eligible?', 'Gratuity (₹)']
    header(ws, 4, cols, [22, 13, 13, 12, 15, 11, 10, 11, 10, 15])
    dv = DataValidation(type='list', formula1='"Yes,No"', allow_blank=True)
    ws.add_data_validation(dv)
    sample = [('Employee A', date(2018, 4, 2), date(2026, 11, 30), 'No', 35000), ('Employee B', date(2025, 6, 1), date(2026, 11, 30), 'Yes', 28000)]
    first, n = 5, 60
    for r in range(first, first + n):
        s = sample[r - first] if r - first < len(sample) else (None,) * 5
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT, DATE if i in (2, 3) else (RS if i == 5 else None))
        dv.add(f'D{r}')
        put(ws, r, 6, f'=IF(OR(B{r}="",C{r}=""),"",DATEDIF(B{r},C{r}+1,"y"))', CALC, '0')
        put(ws, r, 7, f'=IF(OR(B{r}="",C{r}=""),"",DATEDIF(B{r},C{r}+1,"ym"))', CALC, '0')
        put(ws, r, 8, f'=IF(F{r}="","",F{r}+IF(OR(G{r}>6,AND(G{r}=6,DATEDIF(B{r},C{r}+1,"md")>0)),1,0))', CALC, '0')
        put(ws, r, 9, f'=IF(F{r}="","",IF(F{r}>=IF(D{r}="Yes",1,5),"Yes","No"))', CALC)
        put(ws, r, 10, f'=IF(I{r}="Yes",MIN(ROUND(E{r}*15/26*H{r},0),2000000),"")', CALC, RS)
    total_row(ws, first + n, [10], first, first + n - 1)
    ws.freeze_panes = 'B5'
    notes(wb, ['Gratuity register from CCorex: ' + SITE + '/resources/gratuity-calculation-new-labour-code',
               'Eligibility: 5 years of continuous service (1 year for fixed-term employees); no minimum on death or disablement. More than six months in the last year counts as a full year.',
               'Wages: Basic + DA; under the Labour Codes, allowances above 50% of total pay are added back. The cap is ₹20,00,000.',
               'DeepHR provides for gratuity month by month and applies the Labour Codes wage definition: ccorex.com/in/products/deephr'])
    wb.save(DL / 'gratuity-register-india.xlsx')


# ── 9. Price escalation (10CC-type) ───────────────────────────────────────────
def escalation():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Escalation'
    title(ws, 'Price escalation bill (10CC-type price variation)', f'V = W × X% × (Li − Lo) ÷ Lo for each component. Use the formula and shares in your contract. From {SITE}/resources/price-escalation-clause-construction')
    field(ws, 4, 'Period', 'Q3 FY 2026-27')
    field(ws, 5, 'Value of work done in the period (₹)', 10000000, RS)
    field(ws, 6, 'Less: excluded items (₹)', 2000000, RS)
    field(ws, 7, 'Share of work value that varies (%)', 0.85, '0%')
    ws.cell(row=8, column=1, value='W (value used in the formula)').font = BOLD
    put(ws, 8, 2, '=ROUND(MAX(0,B5-B6)*B7,2)', CALC, RS, True)
    ws.column_dimensions['A'].width = 38
    header(ws, 10, ['Component', 'Share X%', 'Index used', 'Base index Lo', 'Average index Li', 'Change %', 'Escalation (₹)'], [38, 10, 26, 13, 14, 11, 16])
    sample = [('Materials (excluding cement and steel)', 0.5, 'WPI, all commodities', 150, 162), ('Labour', 0.3, 'CPI for industrial workers', 400, 420), ('POL (fuel)', 0.05, 'WPI, fuel', 140, 133)]
    first, n = 11, 8
    for r in range(first, first + n):
        s_ = sample[r - first] if r - first < len(sample) else (None,) * 5
        for i, v in enumerate(s_, start=1):
            put(ws, r, i, v, INPUT, '0%' if i == 2 else ('0.00' if i in (4, 5) else None))
        put(ws, r, 6, f'=IF(OR(A{r}="",D{r}=0),"",(E{r}-D{r})/D{r})', CALC, '0.00%')
        put(ws, r, 7, f'=IF(F{r}="","",ROUND($B$8*B{r}*F{r},0))', CALC, RS)
    last = first + n - 1
    put(ws, last + 1, 1, 'Total (negative = recovery from contractor)', CALC, bold=True)
    put(ws, last + 1, 2, f'=SUM(B{first}:B{last})', CALC, '0%', True)
    put(ws, last + 1, 7, f'=SUM(G{first}:G{last})', CALC, RS, True)
    ws.cell(row=last + 3, column=1, value='Shares should not exceed 100%; the balance is the part of work value that does not vary.').font = GREY

    ix = wb.create_sheet('Index log')
    title(ix, 'Index log', 'Record the published index for each month; Li is the average for the period.')
    header(ix, 4, ['Month', 'Materials index', 'Labour index', 'Fuel index', 'Source / notes'], [12, 15, 14, 12, 34])
    for r in range(5, 41):
        for i in range(1, 6):
            put(ix, r, i, None, INPUT, '0.00' if 2 <= i <= 4 else None)
    put(ix, 41, 1, 'Average', CALC, bold=True)
    for col in 'BCD':
        put(ix, 41, ' BCD'.index(col) + 1, f'=IFERROR(AVERAGE({col}5:{col}40),"")', CALC, '0.00', True)
    notes(wb, ['Price escalation template from CCorex: ' + SITE + '/resources/price-escalation-clause-construction',
               'Follow the escalation clause, component shares, indices, exclusions and base date in your own contract. CPWD revised clause 10CC in 2023; other employers use their own versions.',
               'Free calculator: ' + SITE + '/tools/price-escalation-calculator',
               'DeepPMS keeps the certified value of work for each period beside the contract, ready for escalation claims: ccorex.com/in/products/deeppms'])
    wb.save(DL / 'price-escalation-bill-format.xlsx')


if __name__ == '__main__':
    for f in (salary, dpr, bbs, rate_analysis, work_order, labour, payments, gratuity, escalation):
        f()
    print('written')
