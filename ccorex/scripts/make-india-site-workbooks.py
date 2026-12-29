"""Builds two free downloads offered beside the India calculators (/in/tools):
- public/downloads/construction-material-calculator-india.xlsx: concrete (nominal mix), brickwork,
  plaster and steel bar schedule, with the same factors as utils/indiaCalculators.ts (dry volume 1.54
  for concrete, 1.33 for brick mortar, 1.27 for plaster; cement 1,440 kg/m³ in 50 kg bags; steel D²/162).
- public/downloads/overtime-leave-encashment-register-india.xlsx: monthly overtime register at twice the
  ordinary rate (Basic + DA ÷ days ÷ hours) and a leave encashment register.
Run: python3 scripts/make-india-site-workbooks.py"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

DL = Path(__file__).resolve().parent.parent / 'public' / 'downloads'
BRAND = '1F5F72'
HEAD = Font(bold=True, color='FFFFFF')
HEAD_FILL = PatternFill('solid', fgColor=BRAND)
INPUT_FILL = PatternFill('solid', fgColor='FFF8E1')
CALC_FILL = PatternFill('solid', fgColor='E6F1F4')
THIN = Side(style='thin', color='C9D3D8')
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
GREY = Font(size=9, color='5B6B73')
BOLD = Font(bold=True)
RS = '[$₹-4009] #,##,##0;-[$₹-4009] #,##,##0;"-"'
QTY = '#,##0.00'
ROWS = 30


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
    ws.row_dimensions[row].height = 42


def put(ws, row, col, value, fill, fmt=None):
    c = ws.cell(row=row, column=col, value=value)
    c.fill, c.border = fill, BOX
    if fmt:
        c.number_format = fmt
    return c


def setting(ws, row, label, value, fmt=None):
    ws.cell(row=row, column=1, value=label).font = BOLD
    put(ws, row, 2, value, INPUT_FILL, fmt)


def totals(ws, row, cols, first, last, fmt=QTY):
    ws.cell(row=row, column=1, value='Total').font = BOLD
    for col in cols:
        L = get_column_letter(col)
        c = put(ws, row, col, f'=SUM({L}{first}:{L}{last})', CALC_FILL, fmt)
        c.font = BOLD


def materials():
    wb = Workbook()

    # Concrete
    ws = wb.active
    ws.title = 'Concrete'
    title(ws, 'Concrete: cement, sand and aggregate (nominal mix)', 'Yellow cells are inputs. Dry volume = wet × 1.54; cement 1,440 kg/m³, 50 kg bags. From ccorex.com/in/tools/concrete-calculator')
    setting(ws, 4, 'Wastage %', 0.02, '0%')
    setting(ws, 5, 'Water-cement ratio', 0.5, '0.00')
    ws['D4'] = 'Mixes: M10 1:3:6 · M15 1:2:4 · M20 1:1.5:3 · M25 1:1:2'
    ws['D4'].font = GREY
    cols = ['Element', 'Mix', 'Length (m)', 'Width (m)', 'Depth (m)', 'Nos', 'Wet volume (m³)', 'Dry volume (m³)', 'Cement (bags)', 'Sand (m³)', 'Aggregate (m³)', 'Water (litres)']
    header(ws, 7, cols, [24, 8, 11, 11, 11, 7, 13, 13, 12, 11, 13, 12])
    dv = DataValidation(type='list', formula1='"M10,M15,M20,M25"', allow_blank=True)
    ws.add_data_validation(dv)
    sample = [('Footing F1', 'M20', 1.5, 1.5, 0.45, 8), ('Columns', 'M25', 0.23, 0.45, 3.0, 12), ('Roof slab', 'M20', 10, 8, 0.125, 1), ('PCC below footing', 'M10', 1.7, 1.7, 0.1, 8)]
    first = 8
    for r in range(first, first + ROWS):
        s = sample[r - first] if r - first < len(sample) else (None,) * 6
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT_FILL, QTY if i >= 3 else None)
        dv.add(f'B{r}')
        c = f'IF(B{r}="M10",1,1)'  # cement share is always 1
        parts = f'IF(B{r}="M10",10,IF(B{r}="M15",7,IF(B{r}="M25",4,5.5)))'
        sand = f'IF(B{r}="M10",3,IF(B{r}="M15",2,IF(B{r}="M25",1,1.5)))'
        agg = f'IF(B{r}="M10",6,IF(B{r}="M15",4,IF(B{r}="M25",2,3)))'
        put(ws, r, 7, f'=IF(B{r}="","",C{r}*D{r}*E{r}*MAX(F{r},1)*(1+$B$4))', CALC_FILL, QTY)
        put(ws, r, 8, f'=IF(B{r}="","",G{r}*1.54)', CALC_FILL, QTY)
        put(ws, r, 9, f'=IF(B{r}="","",H{r}*{c}/{parts}*1440/50)', CALC_FILL, QTY)
        put(ws, r, 10, f'=IF(B{r}="","",H{r}*{sand}/{parts})', CALC_FILL, QTY)
        put(ws, r, 11, f'=IF(B{r}="","",H{r}*{agg}/{parts})', CALC_FILL, QTY)
        put(ws, r, 12, f'=IF(B{r}="","",H{r}*{c}/{parts}*1440*$B$5)', CALC_FILL, QTY)
    totals(ws, first + ROWS, range(7, 13), first, first + ROWS - 1)
    ws.freeze_panes = 'A8'

    # Brickwork
    ws = wb.create_sheet('Brickwork')
    title(ws, 'Brickwork: bricks, mortar, cement and sand', 'Bricks per m³ include 10 mm joints. Dry mortar = wet × 1.33. From ccorex.com/in/tools/brick-calculator')
    setting(ws, 4, 'Brick L (m)', 0.19)
    setting(ws, 5, 'Brick W (m)', 0.09)
    setting(ws, 6, 'Brick H (m)', 0.09)
    setting(ws, 7, 'Mortar 1 : n (n =)', 6)
    setting(ws, 8, 'Brick wastage %', 0.05, '0%')
    ws['D4'] = 'Modular 0.19 × 0.09 × 0.09 · Conventional 0.23 × 0.11 × 0.075'
    ws['D4'].font = GREY
    cols = ['Wall', 'Length (m)', 'Height (m)', 'Thickness (m)', 'Openings (m³)', 'Volume (m³)', 'Bricks (nos)', 'Dry mortar (m³)', 'Cement (bags)', 'Sand (m³)']
    header(ws, 10, cols, [24, 11, 11, 12, 12, 12, 12, 13, 12, 11])
    sample = [('Ground floor outer wall', 36, 3, 0.23, 1.2), ('Partition walls', 24, 3, 0.115, 0.4)]
    first = 11
    one = '(($B$4+0.01)*($B$5+0.01)*($B$6+0.01))'
    for r in range(first, first + ROWS):
        s = sample[r - first] if r - first < len(sample) else (None,) * 5
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT_FILL, QTY if i >= 2 else None)
        put(ws, r, 6, f'=IF(B{r}="","",MAX(0,B{r}*C{r}*D{r}-E{r}))', CALC_FILL, QTY)
        put(ws, r, 7, f'=IF(B{r}="","",ROUNDUP(F{r}/{one}*(1+$B$8),0))', CALC_FILL, '#,##0')
        put(ws, r, 8, f'=IF(B{r}="","",(F{r}-F{r}/{one}*$B$4*$B$5*$B$6)*1.33)', CALC_FILL, QTY)
        put(ws, r, 9, f'=IF(B{r}="","",H{r}/(1+$B$7)*1440/50)', CALC_FILL, QTY)
        put(ws, r, 10, f'=IF(B{r}="","",H{r}*$B$7/(1+$B$7))', CALC_FILL, QTY)
    totals(ws, first + ROWS, range(6, 11), first, first + ROWS - 1)
    ws.freeze_panes = 'A11'

    # Plaster
    ws = wb.create_sheet('Plaster')
    title(ws, 'Plaster: cement and sand', 'Wet = area × thickness × (1 + allowance); dry = wet × 1.27. From ccorex.com/in/tools/plaster-calculator')
    setting(ws, 4, 'Allowance for uneven surface %', 0.2, '0%')
    cols = ['Surface', 'Area (m²)', 'Thickness (mm)', 'Mortar 1 : n (n =)', 'Wet volume (m³)', 'Dry volume (m³)', 'Cement (bags)', 'Sand (m³)']
    header(ws, 6, cols, [26, 11, 13, 14, 13, 13, 12, 11])
    sample = [('Internal walls', 420, 12, 6), ('External walls', 260, 20, 4), ('Ceiling', 150, 6, 3)]
    first = 7
    for r in range(first, first + ROWS):
        s = sample[r - first] if r - first < len(sample) else (None,) * 4
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT_FILL, QTY if i >= 2 else None)
        put(ws, r, 5, f'=IF(B{r}="","",B{r}*C{r}/1000*(1+$B$4))', CALC_FILL, QTY)
        put(ws, r, 6, f'=IF(B{r}="","",E{r}*1.27)', CALC_FILL, QTY)
        put(ws, r, 7, f'=IF(B{r}="","",F{r}/(1+D{r})*1440/50)', CALC_FILL, QTY)
        put(ws, r, 8, f'=IF(B{r}="","",F{r}*D{r}/(1+D{r}))', CALC_FILL, QTY)
    totals(ws, first + ROWS, range(5, 9), first, first + ROWS - 1)
    ws.freeze_panes = 'A7'

    # Steel
    ws = wb.create_sheet('Steel')
    title(ws, 'Steel bar schedule: weight by diameter', 'kg per metre = D² ÷ 162. From ccorex.com/in/tools/steel-weight-calculator')
    cols = ['Member / bar mark', 'Dia (mm)', 'No. of bars', 'Cutting length (m)', 'Total length (m)', 'kg per m', 'Weight (kg)']
    header(ws, 4, cols, [26, 10, 11, 15, 14, 11, 13])
    sample = [('Footing F1 bottom mesh', 12, 96, 1.4), ('Column main bars', 16, 72, 3.6), ('Column ties', 8, 300, 1.1), ('Slab main bars', 10, 160, 8.2)]
    first = 5
    for r in range(first, first + ROWS):
        s = sample[r - first] if r - first < len(sample) else (None,) * 4
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT_FILL, QTY if i >= 4 else None)
        put(ws, r, 5, f'=IF(B{r}="","",C{r}*D{r})', CALC_FILL, QTY)
        put(ws, r, 6, f'=IF(B{r}="","",B{r}^2/162)', CALC_FILL, '0.000')
        put(ws, r, 7, f'=IF(B{r}="","",E{r}*F{r})', CALC_FILL, QTY)
    totals(ws, first + ROWS, [5, 7], first, first + ROWS - 1)
    ws.freeze_panes = 'A5'

    notes = wb.create_sheet('Notes')
    for i, line in enumerate([
        'Material quantity workbook (India) from CCorex: ccorex.com/in/tools',
        'Estimates for planning and ordering. Use the mix design, drawings and bar bending schedule approved for your project.',
        'Concrete: nominal mixes per IS 456 practice; dry volume factor 1.54; cement 1,440 kg/m³; 50 kg bags.',
        'Brickwork: 10 mm mortar joints; dry mortar factor 1.33; add brick wastage as needed.',
        'Plaster: dry factor 1.27 plus an allowance for uneven surfaces and wastage.',
        'Steel: D²/162 kg per metre (from 7,850 kg/m³).',
        'DeepPMS turns the client BOQ into a zero-cost budget from your own rate analysis and checks every order and RA bill against it: ccorex.com/in/products/deeppms',
    ], start=1):
        notes.cell(row=i, column=1, value=line)
    notes.column_dimensions['A'].width = 120
    wb.save(DL / 'construction-material-calculator-india.xlsx')


def payroll():
    wb = Workbook()
    ws = wb.active
    ws.title = 'Overtime register'
    title(ws, 'Overtime register: twice the ordinary rate', 'Hourly ordinary rate = (Basic + DA) ÷ days ÷ hours a day. From ccorex.com/in/tools/overtime-calculator')
    setting(ws, 4, 'Month', 'January 2027')
    setting(ws, 5, 'Days basis', 26)
    setting(ws, 6, 'Normal hours a day', 8)
    setting(ws, 7, 'OT multiple', 2)
    cols = ['Employee', 'Site / department', 'Basic + DA (₹/month)', 'OT hours', 'Hourly ordinary rate', 'OT rate / hour', 'OT pay (₹)']
    header(ws, 9, cols, [24, 20, 16, 10, 15, 13, 13])
    sample = [('Site supervisor A', 'Block A', 26000, 12), ('Electrician B', 'Block A', 21000, 18), ('Fitter C', 'Block B', 19500, 9)]
    first = 10
    for r in range(first, first + ROWS):
        s = sample[r - first] if r - first < len(sample) else (None,) * 4
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT_FILL, RS if i == 3 else (QTY if i == 4 else None))
        put(ws, r, 5, f'=IF(C{r}="","",C{r}/$B$5/$B$6)', CALC_FILL, '#,##0.00')
        put(ws, r, 6, f'=IF(C{r}="","",E{r}*$B$7)', CALC_FILL, '#,##0.00')
        put(ws, r, 7, f'=IF(C{r}="","",ROUND(F{r}*D{r},0))', CALC_FILL, RS)
    totals(ws, first + ROWS, [4, 7], first, first + ROWS - 1)
    ws.cell(row=first + ROWS, column=7).number_format = RS
    ws.freeze_panes = 'A10'

    ws = wb.create_sheet('Leave encashment')
    title(ws, 'Leave encashment register', 'Encashment = (Basic + DA) ÷ days basis × leave days. From ccorex.com/in/tools/leave-encashment-calculator')
    setting(ws, 4, 'Days basis', 30)
    cols = ['Employee', 'Basic + DA (₹/month)', 'Earned leave balance (days)', 'Days encashed', 'Encashment (₹)', 'Balance after (days)']
    header(ws, 6, cols, [24, 16, 16, 13, 15, 14])
    sample = [('Site supervisor A', 26000, 24, 10), ('Electrician B', 21000, 31, 15)]
    first = 7
    for r in range(first, first + ROWS):
        s = sample[r - first] if r - first < len(sample) else (None,) * 4
        for i, v in enumerate(s, start=1):
            put(ws, r, i, v, INPUT_FILL, RS if i == 2 else (QTY if i >= 3 else None))
        put(ws, r, 5, f'=IF(B{r}="","",ROUND(B{r}/$B$4*D{r},0))', CALC_FILL, RS)
        put(ws, r, 6, f'=IF(B{r}="","",C{r}-D{r})', CALC_FILL, QTY)
    totals(ws, first + ROWS, [5], first, first + ROWS - 1, RS)
    ws.freeze_panes = 'A7'

    notes = wb.create_sheet('Notes')
    for i, line in enumerate([
        'Overtime and leave encashment register (India) from CCorex: ccorex.com/in/tools',
        'Overtime is paid at twice the ordinary rate of wages (Basic + DA). Daily and quarterly overtime limits are set by state rules: check yours.',
        'Leave encashment on retirement or resignation is tax-free for non-government employees up to the least of: the amount received, ₹25,00,000, 10 months’ average salary, and 30 days a completed year of service.',
        'DeepHR works out overtime from approved attendance and runs it through payroll with PF, ESI, PT and TDS: ccorex.com/in/products/deephr',
    ], start=1):
        notes.cell(row=i, column=1, value=line)
    notes.column_dimensions['A'].width = 120
    wb.save(DL / 'overtime-leave-encashment-register-india.xlsx')


if __name__ == '__main__':
    materials()
    payroll()
    print('written')
