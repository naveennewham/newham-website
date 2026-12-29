"""Builds public/downloads/ra-bill-retention-material-reconciliation-india.xlsx, the free download
offered on the India billing guides (/in/resources: RA bill, retention, measurement book, cement
reconciliation, GST on works contract). Figures follow those guides: income-tax TDS under section
393(1) at 1% (individual/HUF) or 2% (others) on the value excluding GST, GST TDS at 2% for notified
government deductors, retention / advance recovery at contract rates, theoretical material use from
coefficients with a permissible variation and recovery at a contract rate.
Run: python3 scripts/make-india-billing-workbook.py"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / 'public' / 'downloads' / 'ra-bill-retention-material-reconciliation-india.xlsx'
BRAND = '1F5F72'
HEAD = Font(bold=True, color='FFFFFF')
HEAD_FILL = PatternFill('solid', fgColor=BRAND)
INPUT_FILL = PatternFill('solid', fgColor='FFF8E1')  # yellow = fill in
CALC_FILL = PatternFill('solid', fgColor='E6F1F4')
WARN_FILL = PatternFill('solid', fgColor='FDE2E1')
THIN = Side(style='thin', color='C9D3D8')
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
GREY = Font(size=9, color='5B6B73')
BOLD = Font(bold=True)
RS = '[$₹-4009] #,##,##0;-[$₹-4009] #,##,##0;"-"'
PCT = '0.0%'
QTY = '#,##0.00'
DATE = 'd mmm yyyy'
ROWS = 40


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


def cell(ws, ref, value=None, fill=CALC_FILL, fmt=None, bold=False):
    c = ws[ref]
    if value is not None:
        c.value = value
    c.fill, c.border = fill, BOX
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    return c


wb = Workbook()

# ---------------- RA bill ----------------
ra = wb.active
ra.title = 'RA bill'
title(ra, 'RUNNING ACCOUNT (RA) BILL: ABSTRACT AND DEDUCTIONS',
      'Yellow cells are yours to fill. Rates below are examples: use the rates in your contract and confirm taxes with your CA.')

settings = [
    ('Project', '', None),
    ('RA bill no.', 1, '0'),
    ('Bill date', None, DATE),
    ('Contractor type for TDS', 'Others', None),
    ('GST rate on the work', 0.18, PCT),
    ('Client deducts GST TDS? (notified govt deductor, contract > ₹2.5 lakh)', 'No', None),
    ('Retention rate', 0.05, PCT),
    ('Mobilisation advance recovery (% of bill value)', 0.0, PCT),
    ('Other recoveries this bill (water, power, material issued, etc.)', 0, RS),
]
for i, (label, val, fmt) in enumerate(settings, start=4):
    ra.cell(row=i, column=1, value=label).font = BOLD
    ra.merge_cells(start_row=i, start_column=1, end_row=i, end_column=4)
    c = ra.cell(row=i, column=5, value=val)
    c.fill, c.border = INPUT_FILL, BOX
    if fmt:
        c.number_format = fmt
dv_type = DataValidation(type='list', formula1='"Individual/HUF,Others"', allow_blank=False)
dv_yn = DataValidation(type='list', formula1='"Yes,No"', allow_blank=False)
ra.add_data_validation(dv_type)
ra.add_data_validation(dv_yn)
dv_type.add('E7')
dv_yn.add('E9')

HR = 15
header(ra, HR, ['Item no.', 'Description', 'Unit', 'BOQ qty', 'Rate (₹)', 'Qty up to previous bill',
                'Qty up to this bill (from MB)', 'Qty this bill', 'Amount this bill (₹)', 'Amount up to date (₹)', 'Over BOQ?'],
       [8, 38, 8, 11, 12, 13, 13, 11, 15, 15, 10])
first, last = HR + 1, HR + ROWS
for r in range(first, last + 1):
    for col in 'ABCDEFG':
        cell(ra, f'{col}{r}', fill=INPUT_FILL, fmt=QTY if col in 'DFG' else (RS if col == 'E' else None))
    cell(ra, f'H{r}', f'=IF(G{r}="","",G{r}-F{r})', fmt=QTY)
    cell(ra, f'I{r}', f'=IF(G{r}="","",ROUND(H{r}*E{r},0))', fmt=RS)
    cell(ra, f'J{r}', f'=IF(G{r}="","",ROUND(G{r}*E{r},0))', fmt=RS)
    cell(ra, f'K{r}', f'=IF(OR(G{r}="",D{r}=""),"",IF(G{r}>D{r},"Yes",""))')
ra.conditional_formatting.add(f'K{first}:K{last}', FormulaRule(formula=[f'K{first}="Yes"'], fill=WARN_FILL))

# Example rows (from the RA bill guide's worked example style), easy to overwrite.
examples = [('1', 'PCC 1:4:8 in foundation', 'cum', 120, 5200, 40, 95),
            ('2', 'RCC M25 in columns and beams', 'cum', 300, 7800, 60, 150),
            ('3', 'Brickwork in CM 1:6', 'cum', 400, 6100, 0, 130)]
for i, row in enumerate(examples):
    for col, v in zip('ABCDEFG', row):
        ra[f'{col}{first + i}'] = v

a = last + 2
summary = [
    ('Value of work this bill (excl. GST)', f'=SUM(I{first}:I{last})'),
    ('Add GST', f'=ROUND(E{a}*E8,0)'),
    ('Gross bill (incl. GST)', f'=E{a}+E{a+1}'),
    ('Less income-tax TDS, s.393(1) (1% individual/HUF, 2% others, on value excl. GST)', f'=ROUND(E{a}*IF(E7="Individual/HUF",1%,2%),0)'),
    ('Less GST TDS, s.51 CGST Act (2% of taxable value, if applicable)', f'=IF(E9="Yes",ROUND(E{a}*2%,0),0)'),
    ('Less retention', f'=ROUND(E{a}*E10,0)'),
    ('Less mobilisation advance recovery', f'=ROUND(E{a}*E11,0)'),
    ('Less other recoveries', '=E12'),
    ('Total deductions', f'=SUM(E{a+3}:E{a+7})'),
    ('NET PAYABLE', f'=E{a+2}-E{a+8}'),
]
for i, (label, f) in enumerate(summary):
    r = a + i
    ra.cell(row=r, column=1, value=label).font = BOLD if i in (2, 8, 9) else Font()
    ra.merge_cells(start_row=r, start_column=1, end_row=r, end_column=4)
    cell(ra, f'E{r}', f, fmt=RS, bold=i in (2, 8, 9))
ra.cell(row=a + 11, column=1, value='TDS and GST TDS are credits to claim later (check Form 26AS and the GST portal). Retention is still your money: copy it to the Retention register.').font = GREY
ra.freeze_panes = f'A{first}'

# ---------------- Retention register ----------------
rt = wb.create_sheet('Retention register')
title(rt, 'RETENTION MONEY REGISTER', 'One row per RA bill. Record releases and bank guarantees so no retention is forgotten after the defect liability period.')
rt['A3'] = 'Defect liability period ends'
rt['A3'].font = BOLD
cell(rt, 'C3', fill=INPUT_FILL, fmt=DATE)
rt['D3'] = '=IF(C3="","",IF(C3<=TODAY(),"DLP over: claim release","Days to go: "&(C3-TODAY())))'
rt['D3'].font = Font(bold=True, color='B42318')
header(rt, 5, ['RA bill no.', 'Bill date', 'Value of work (₹)', 'Retention rate', 'Retention deducted (₹)', 'Cumulative held (₹)',
               'Released (₹)', 'Release date', 'Bank guarantee in lieu (₹)', 'BG expiry', 'Balance held (₹)', 'Notes'],
       [10, 13, 15, 10, 15, 15, 13, 13, 15, 13, 15, 30])
for r in range(6, 6 + ROWS):
    for col, fmt in zip('ABCD', ['0', DATE, RS, PCT]):
        cell(rt, f'{col}{r}', fill=INPUT_FILL, fmt=fmt)
    cell(rt, f'E{r}', f'=IF(C{r}="","",ROUND(C{r}*D{r},0))', fmt=RS)
    cell(rt, f'F{r}', f'=IF(C{r}="","",SUM($E$6:E{r}))', fmt=RS)
    for col, fmt in zip('GHIJ', [RS, DATE, RS, DATE]):
        cell(rt, f'{col}{r}', fill=INPUT_FILL, fmt=fmt)
    cell(rt, f'K{r}', f'=IF(C{r}="","",F{r}-SUM($G$6:G{r}))', fmt=RS)
    cell(rt, f'L{r}', fill=INPUT_FILL)
rt.conditional_formatting.add('J6:J45', FormulaRule(formula=['AND(J6<>"",J6-TODAY()<=30)'], fill=WARN_FILL))
rt['A47'] = 'Red BG expiry = expires within 30 days: renew it or claim the release. The rate, limit and release stages come from your contract.'
rt['A47'].font = GREY
rt.freeze_panes = 'A6'

# ---------------- Material reconciliation ----------------
mr = wb.create_sheet('Material reconciliation')
title(mr, 'CEMENT AND STEEL RECONCILIATION (CLIENT-ISSUED MATERIAL)',
      'Theoretical use = work done × coefficient. Recovery applies to use above the upper limit, at the rate in your contract.')
mr['A3'] = 'Permissible variation: lower'
cell(mr, 'C3', -0.02, INPUT_FILL, PCT)
mr['D3'] = 'upper'
cell(mr, 'E3', 0.03, INPUT_FILL, PCT)
mr['F3'] = 'Example values only: take the limits from your contract.'
mr['F3'].font = GREY
header(mr, 5, ['Material', 'Item of work', 'Unit of work', 'Qty executed', 'Coefficient (material per unit)', 'Theoretical use',
               'Issued to date', 'Balance at site (stock check)', 'Actual use', 'Variation %', 'Above upper limit (qty)',
               'Recovery rate (₹ per unit of material)', 'Recovery (₹)', 'Status'],
       [10, 30, 9, 11, 13, 12, 12, 13, 12, 10, 13, 14, 13, 16])
for r in range(6, 6 + ROWS):
    for col, fmt in zip('ABCDE', [None, None, None, QTY, '0.000']):
        cell(mr, f'{col}{r}', fill=INPUT_FILL, fmt=fmt)
    cell(mr, f'F{r}', f'=IF(OR(D{r}="",E{r}=""),"",D{r}*E{r})', fmt=QTY)
    cell(mr, f'G{r}', fill=INPUT_FILL, fmt=QTY)
    cell(mr, f'H{r}', fill=INPUT_FILL, fmt=QTY)
    cell(mr, f'I{r}', f'=IF(G{r}="","",G{r}-N(H{r}))', fmt=QTY)
    cell(mr, f'J{r}', f'=IF(OR(F{r}="",I{r}="",F{r}=0),"",I{r}/F{r}-1)', fmt=PCT)
    cell(mr, f'K{r}', f'=IF(J{r}="","",MAX(0,I{r}-F{r}*(1+$E$3)))', fmt=QTY)
    cell(mr, f'L{r}', fill=INPUT_FILL, fmt=RS)
    cell(mr, f'M{r}', f'=IF(OR(K{r}="",L{r}=""),"",ROUND(K{r}*L{r},0))', fmt=RS)
    cell(mr, f'N{r}', f'=IF(J{r}="","",IF(J{r}>$E$3,"Excess: recovery",IF(J{r}<$C$3,"Short: check quality","Within limits")))')
mr.conditional_formatting.add('N6:N45', FormulaRule(formula=['LEFT(N6,1)<>"W"'], fill=WARN_FILL))
for i, row in enumerate([('Cement', 'PCC 1:4:8', 'cum', 95, 3.41, None, 340, 6, None, None, None, 800),
                         ('Cement', 'RCC M20 nominal mix 1:1.5:3', 'cum', 150, 8.06, None, 1250, 20, None, None, None, 800)]):
    for col, v in zip('ABCDEFGHIJKL', row):
        if v is not None:
            mr[f'{col}{6 + i}'] = v
mr['A47'] = 'Coefficients for cement in bags per cum of nominal mix (dry volume factor 1.54, 1,440 kg per cum, 50 kg bags): 1:4:8 = 3.41, 1:3:6 = 4.44, 1:2:4 = 6.34, 1:1.5:3 (M20) = 8.06.'
mr['A48'] = 'Design mixes: use the cement content in the approved mix design. Steel: use the weight in the bar bending schedule (kg per unit) and the wastage allowed in your contract.'
for ref in ('A47', 'A48'):
    mr[ref].font = GREY
mr.freeze_panes = 'A6'

# ---------------- Notes ----------------
nt = wb.create_sheet('Notes')
notes = [
    'How to use this workbook',
    '1. RA bill: enter the cumulative quantity measured in the measurement book (MB) for each item. The sheet works out this bill, GST, TDS, retention and net payable.',
    '2. Retention register: copy each bill\'s retention here and record releases and bank guarantees until the defect liability period ends.',
    '3. Material reconciliation: attach a cement and steel reconciliation to every RA bill where the client issues material.',
    '',
    'Rules used (check your contract and confirm taxes with your CA)',
    '• Income-tax TDS on contractor payments: section 393(1) of the Income-tax Act, 2025 (was section 194C): 1% for individual/HUF contractors, 2% for others, on the value excluding GST where GST is shown separately.',
    '• GST TDS: 2% under section 51 of the CGST Act, only where the client is a notified government deductor and the contract value exceeds ₹2.5 lakh.',
    '• Most works contracts attract 18% GST since 22 September 2025; some government and affordable-housing works have other rates.',
    '• Retention, advance recovery, permissible variation and recovery rates are set by your contract.',
    '',
    'Guides: ccorex.com/in/resources  ·  Free calculators: ccorex.com/in/tools',
    'Track RA bills, MB, retention and material across all your projects in DeepPMS: ccorex.com/in/products/deeppms',
]
nt.column_dimensions['A'].width = 130
for i, t in enumerate(notes, start=1):
    c = nt.cell(row=i, column=1, value=t)
    c.alignment = Alignment(wrap_text=True)
    if t in ('How to use this workbook', 'Rules used (check your contract and confirm taxes with your CA)'):
        c.font = Font(bold=True, size=12, color=BRAND)

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print('wrote', OUT)
