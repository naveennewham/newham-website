"""Builds public/downloads/ra-bill-format-india.xlsx, the RA bill format offered on
/in/tools/ra-bill-calculator. Sheets: Bill (header, abstract of quantities, deductions), Notes.
Run: python3 scripts/make-ra-bill-template.py"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

OUT = Path(__file__).resolve().parent.parent / 'public' / 'downloads' / 'ra-bill-format-india.xlsx'
BRAND = '1F5F72'
HEAD = Font(bold=True, color='FFFFFF')
HEAD_FILL = PatternFill('solid', fgColor=BRAND)
INPUT_FILL = PatternFill('solid', fgColor='FFF8E1')
TOTAL_FILL = PatternFill('solid', fgColor='E6F1F4')
THIN = Side(style='thin', color='C9D3D8')
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
INR = '[>=10000000]##\\,##\\,##\\,##0.00;[>=100000]##\\,##\\,##0.00;##,##0.00'
QTY = '#,##0.000'
ROWS = 25

wb = Workbook()
ws = wb.active
ws.title = 'RA Bill'
ws.sheet_view.showGridLines = False

ws['A1'] = 'RUNNING ACCOUNT (RA) BILL'
ws['A1'].font = Font(bold=True, size=14, color=BRAND)
fields = [('Contractor', ''), ('Client / main contractor', ''), ('Project', ''), ('Work order no. and date', ''),
          ('RA bill no.', '1'), ('Bill period', ''), ('Contractor GSTIN', ''), ('Contractor PAN', '')]
for i, (label, val) in enumerate(fields, start=3):
    ws.cell(row=i, column=1, value=label).font = Font(bold=True)
    c = ws.cell(row=i, column=3, value=val)
    c.fill, c.border = INPUT_FILL, BOX
    ws.merge_cells(start_row=i, start_column=3, end_row=i, end_column=6)

top = 12
ws.cell(row=top - 1, column=1, value='ABSTRACT OF QUANTITIES').font = Font(bold=True, color=BRAND)
heads = ['Sl.', 'BOQ ref', 'Description of item', 'Unit', 'Order qty', 'Rate (₹)', 'Up to previous bill qty', 'This bill qty',
         'Cumulative qty', 'Balance qty', 'Up to previous bill (₹)', 'This bill (₹)', 'Cumulative (₹)']
widths = [5, 9, 38, 7, 11, 12, 13, 11, 12, 11, 16, 16, 16]
for i, (h, w) in enumerate(zip(heads, widths), start=1):
    c = ws.cell(row=top, column=i, value=h)
    c.font, c.fill, c.border = HEAD, HEAD_FILL, BOX
    c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='center')
    ws.column_dimensions[c.column_letter].width = w
ws.row_dimensions[top].height = 32

first, last = top + 1, top + ROWS
for r in range(first, last + 1):
    ws.cell(row=r, column=1, value=r - top)
    for col in range(2, 9):
        ws.cell(row=r, column=col).fill = INPUT_FILL
    ws.cell(row=r, column=9, value=f'=IF(AND(G{r}="",H{r}=""),"",N(G{r})+N(H{r}))')
    ws.cell(row=r, column=10, value=f'=IF(E{r}="","",E{r}-N(I{r}))')
    ws.cell(row=r, column=11, value=f'=IF(F{r}="","",N(G{r})*F{r})')
    ws.cell(row=r, column=12, value=f'=IF(F{r}="","",N(H{r})*F{r})')
    ws.cell(row=r, column=13, value=f'=IF(F{r}="","",N(I{r})*F{r})')
    for col in range(1, 14):
        c = ws.cell(row=r, column=col)
        c.border = BOX
        if col in (5, 7, 8, 9, 10):
            c.number_format = QTY
        if col in (6, 11, 12, 13):
            c.number_format = INR
tot = last + 1
ws.cell(row=tot, column=3, value='Total').font = Font(bold=True)
for col, letter in ((11, 'K'), (12, 'L'), (13, 'M')):
    c = ws.cell(row=tot, column=col, value=f'=SUM({letter}{first}:{letter}{last})')
    c.font, c.fill, c.border, c.number_format = Font(bold=True), TOTAL_FILL, BOX, INR

# Deductions block
d = tot + 2
ws.cell(row=d, column=11, value='BILL SUMMARY').font = Font(bold=True, color=BRAND)
rows = [
    ('Value of this bill', f'=L{tot}', None),
    ('GST rate', 0.18, 'pct'),
    ('GST', None, None),
    ('Invoice total', None, None),
    ('TDS rate (1% individual/HUF, 2% others)', 0.01, 'pct'),
    ('Less: TDS on value excl. GST', None, None),
    ('Retention rate', 0.05, 'pct'),
    ('Less: retention', None, None),
    ('Advance recovery rate', 0, 'pct'),
    ('Less: mobilisation advance recovery', None, None),
    ('GST TDS rate (s.51, government clients)', 0, 'pct'),
    ('Less: GST TDS', None, None),
    ('Less: other deductions', 0, 'input'),
    ('NET PAYABLE', None, None),
]
start = d + 1
for i, (label, val, kind) in enumerate(rows):
    r = start + i
    lc = ws.cell(row=r, column=11, value=label)
    lc.border = BOX
    ws.merge_cells(start_row=r, start_column=11, end_row=r, end_column=12)
    vc = ws.cell(row=r, column=13, value=val)
    vc.border = BOX
    if kind == 'pct':
        vc.number_format, vc.fill = '0.00%', INPUT_FILL
    elif kind == 'input':
        vc.number_format, vc.fill = INR, INPUT_FILL
    else:
        vc.number_format = INR
v, gr, g, inv, tr, t, rr, ret, ar, adv, gtr, gt, oth, net = (start + i for i in range(14))
ws[f'M{g}'] = f'=ROUND(M{v}*M{gr},2)'
ws[f'M{inv}'] = f'=M{v}+M{g}'
ws[f'M{t}'] = f'=ROUND(M{v}*M{tr},2)'
ws[f'M{ret}'] = f'=ROUND(M{v}*M{rr},2)'
ws[f'M{adv}'] = f'=ROUND(M{v}*M{ar},2)'
ws[f'M{gt}'] = f'=ROUND(M{v}*M{gtr},2)'
ws[f'M{net}'] = f'=M{inv}-M{t}-M{ret}-M{adv}-M{gt}-N(M{oth})'
for col in (11, 13):
    c = ws.cell(row=net, column=col)
    c.font, c.fill = Font(bold=True), TOTAL_FILL

sig = net + 3
for i, who in enumerate(['Prepared by (contractor)', 'Measured / checked by (site engineer)', 'Certified by (client / PMC)']):
    ws.cell(row=sig, column=1 + i * 4, value=who).font = Font(bold=True)
    ws.cell(row=sig + 3, column=1 + i * 4, value='Signature, name and date')

ws.freeze_panes = ws.cell(row=top + 1, column=4)
ws.print_options.horizontalCentered = True
ws.page_setup.orientation = 'landscape'
ws.page_setup.fitToWidth = 1
ws.sheet_properties.pageSetUpPr.fitToPage = True

n = wb.create_sheet('Notes')
notes = [
    'How to use this RA bill format',
    '1. Fill the yellow cells: bill details, each BOQ item with its order quantity and rate, the quantity billed up to the previous bill and the quantity measured for this bill.',
    '2. Cumulative and balance quantities and all amounts are calculated. A negative balance means an item is billed beyond the order: check the measurement or raise a variation.',
    '3. Set GST, TDS, retention, advance recovery and GST TDS rates as per your contract in the Bill summary.',
    '4. Income-tax TDS on contractor payments: 1% (individual/HUF) or 2% (others) on the amount excluding GST; section 393(1) of the Income-tax Act, 2025 from 1 April 2026 (section 194C before).',
    '5. Most works contracts are taxed at 18% GST since 22 September 2025. Check the rate for your work with your accountant.',
    '6. GST TDS of 2% applies under section 51 of the CGST Act when the client is a notified government body and the contract value is above ₹2.5 lakh.',
    '',
    'Free calculator with the same method: https://ccorex.com/in/tools/ra-bill-calculator',
    'DeepPMS certifies every running bill against its work order and the zero-cost budget: https://ccorex.com/in/products/deeppms',
]
for i, line in enumerate(notes, start=1):
    c = n.cell(row=i, column=1, value=line)
    c.alignment = Alignment(wrap_text=True)
    if i == 1:
        c.font = Font(bold=True, size=13, color=BRAND)
n.column_dimensions['A'].width = 120

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print('wrote', OUT)
