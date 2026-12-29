"""Builds public/downloads/leave-and-ot-tracker-singapore.xlsx (the download offered next to the
results of the free calculators at /tools). Formulas follow the calculators in utils/calculators.ts:
pro-rated annual leave on completed months (MOM), and overtime at 1.5x the hourly basic rate
(12 x monthly basic) / (52 x 44), with the non-workman $13.60 cap and salary limits.
Run: python3 scripts/make-hr-tracker.py"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / 'public' / 'downloads' / 'leave-and-ot-tracker-singapore.xlsx'
BRAND = '1F5F72'
HEAD = Font(bold=True, color='FFFFFF')
HEAD_FILL = PatternFill('solid', fgColor=BRAND)
INPUT_FILL = PatternFill('solid', fgColor='FFF8E1')  # yellow cells are for the user to fill
CALC_FILL = PatternFill('solid', fgColor='E6F1F4')
WARN_FILL = PatternFill('solid', fgColor='FDE2E1')
THIN = Side(style='thin', color='C9D3D8')
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
GREY = Font(size=9, color='5B6B73')
DATE = 'd mmm yyyy'
MONEY = '$#,##0.00;($#,##0.00);"-"'
ROWS = 60


def header(ws, row, labels, widths):
    for i, (label, w) in enumerate(zip(labels, widths), start=1):
        c = ws.cell(row=row, column=i, value=label)
        c.font, c.fill, c.border = HEAD, HEAD_FILL, BOX
        c.alignment = Alignment(wrap_text=True, vertical='center')
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[row].height = 45


def style(c, fill, fmt=None):
    c.fill, c.border = fill, BOX
    if fmt:
        c.number_format = fmt


wb = Workbook()

# --- Leave tracker ---
lv = wb.active
lv.title = 'Annual leave'
lv['A1'] = 'ANNUAL LEAVE TRACKER (SINGAPORE, EMPLOYMENT ACT)'
lv['A1'].font = Font(bold=True, size=14, color=BRAND)
lv['A2'] = 'Balance as at'
lv['A2'].font = Font(bold=True)
lv['B2'] = '=TODAY()'
style(lv['B2'], INPUT_FILL, DATE)
lv['C2'] = 'Yellow cells are yours to fill. Change the date to see balances on any day (for example a last day of service).'
lv['C2'].font = GREY

cols = ['Employee', 'Start date', 'Contract days (optional, if more than the Act)', 'Year of service', 'Year of service started',
        'Days for this year (Act)', 'Days used for pro-rating', 'Completed months this year', 'Eligible (3+ months)',
        'Leave earned to date', 'Brought forward', 'Taken this year', 'Balance']
header(lv, 4, cols, [24, 13, 14, 10, 14, 11, 12, 12, 11, 11, 11, 11, 11])
for r in range(5, 5 + ROWS):
    b, c = f'B{r}', f'C{r}'
    for col in 'ABCKL':
        style(lv[f'{col}{r}'], INPUT_FILL, DATE if col == 'B' else None)
    f = {
        'D': f'=IF({b}="","",DATEDIF({b},$B$2,"y")+1)',
        'E': f'=IF({b}="","",EDATE({b},12*(D{r}-1)))',
        'F': f'=IF({b}="","",MIN(6+D{r},14))',
        'G': f'=IF({b}="","",MAX(F{r},N({c})))',
        'H': f'=IF({b}="","",MIN(DATEDIF(E{r},$B$2+1,"m"),12))',
        'I': f'=IF({b}="","",IF(DATEDIF({b},$B$2+1,"m")>=3,"Yes","No"))',
        # MOM: (completed months / 12) x entitlement; under one-half rounds down, one-half or more rounds up.
        'J': f'=IF({b}="","",IF(I{r}="Yes",ROUND(H{r}/12*G{r},0),0))',
        'M': f'=IF({b}="","",J{r}+N(K{r})-N(L{r}))',
    }
    for col, formula in f.items():
        lv[f'{col}{r}'] = formula
        style(lv[f'{col}{r}'], CALC_FILL, DATE if col == 'E' else None)
lv.conditional_formatting.add(f'M5:M{4 + ROWS}', FormulaRule(formula=['AND(ISNUMBER(M5),M5<0)'], fill=WARN_FILL))
lv.freeze_panes = 'B5'
lv['A3'] = 'Example: Tan Mei Ling, started 14 Mar 2026, as at 31 Jul 2026 = 4 completed months, (4 / 12) x 7 = 2.33, rounds down to 2 days.'
lv['A3'].font = GREY
lv['A5'], lv['B5'] = 'Example: Tan Mei Ling', '=DATE(2026,3,14)'

# --- Overtime ---
ot = wb.create_sheet('Overtime')
ot['A1'] = 'MONTHLY OVERTIME (SINGAPORE, EMPLOYMENT ACT PART IV)'
ot['A1'].font = Font(bold=True, size=14, color=BRAND)
ot['A2'] = 'Month'
ot['A2'].font = Font(bold=True)
style(ot['B2'], INPUT_FILL, 'mmm yyyy')
ot['B2'] = '=TODAY()'
ot['C2'] = 'Overtime is 1.5x the hourly basic rate: (12 x monthly basic) / (52 x 44). Non-workmen: hourly rate capped at $13.60.'
ot['C2'].font = GREY
cols = ['Employee', 'Workman? (Y/N)', 'Monthly basic salary', 'Overtime hours', 'Covered by Part IV',
        'Hourly basic rate', 'Overtime rate (1.5x)', 'Overtime pay', 'Over 72 hours?']
header(ot, 4, cols, [24, 11, 14, 11, 12, 12, 12, 13, 11])
yn = DataValidation(type='list', formula1='"Y,N"', allow_blank=True)
ot.add_data_validation(yn)
for r in range(5, 5 + ROWS):
    for col in 'ABCD':
        style(ot[f'{col}{r}'], INPUT_FILL, MONEY if col == 'C' else None)
    yn.add(f'B{r}')
    c = f'C{r}'
    f = {
        # Part IV covers workmen earning up to $4,500 and non-workmen up to $2,600 basic a month.
        'E': f'=IF({c}="","",IF(AND({c}>0,{c}<=IF(B{r}="Y",4500,2600)),"Yes","No"))',
        'F': f'=IF({c}="","",IF(B{r}="Y",ROUND(12*{c}/(52*44),2),MIN(ROUND(12*{c}/(52*44),2),13.6)))',
        'G': f'=IF({c}="","",ROUND(F{r}*1.5,2))',
        'H': f'=IF({c}="","",IF(E{r}="Yes",ROUND(G{r}*N(D{r}),2),0))',
        'I': f'=IF({c}="","",IF(N(D{r})>72,"Yes",""))',
    }
    for col, formula in f.items():
        ot[f'{col}{r}'] = formula
        style(ot[f'{col}{r}'], CALC_FILL, MONEY if col in 'FGH' else None)
ot.conditional_formatting.add(f'I5:I{4 + ROWS}', FormulaRule(formula=['I5="Yes"'], fill=WARN_FILL))
ot[f'G{5 + ROWS}'] = 'Total'
ot[f'G{5 + ROWS}'].font = Font(bold=True)
ot[f'H{5 + ROWS}'] = f'=SUM(H5:H{4 + ROWS})'
style(ot[f'H{5 + ROWS}'], CALC_FILL, MONEY)
ot[f'H{5 + ROWS}'].font = Font(bold=True)
ot.freeze_panes = 'B5'
ot['A5'], ot['B5'], ot['C5'], ot['D5'] = 'Example: Kumar', 'Y', 2200, 10

# --- Notes ---
n = wb.create_sheet('Notes')
n.column_dimensions['A'].width = 110
notes = [
    ('How to use this workbook', True),
    ('Fill the yellow cells. Blue cells are calculated. Delete the example rows before you start.', False),
    ('', False),
    ('Annual leave', True),
    ('Employees covered by the Employment Act get paid annual leave after 3 months of service: 7 days in the first year, one more day', False),
    ('for each further year, up to 14 days from the 8th year. Leave for a part year = (completed months / 12) x entitlement.', False),
    ('A fraction under one-half rounds down; one-half or more rounds up to a full day. The contract may give more than the Act.', False),
    ('Source: MOM, annual leave eligibility and entitlement (mom.gov.sg).', False),
    ('', False),
    ('Overtime', True),
    ('Part IV of the Employment Act covers workmen earning up to $4,500 and non-workmen up to $2,600 basic salary a month.', False),
    ('Overtime is at least 1.5x the hourly basic rate, with a limit of 72 overtime hours a month. For non-workmen, the hourly', False),
    ('rate used for overtime is capped at the $2,600 salary level, $13.60 an hour. Source: MOM, overtime pay (mom.gov.sg).', False),
    ('', False),
    ('This workbook gives estimates for employees covered by the Employment Act. Check MOM\'s pages and the contract for edge cases.', False),
    ('', False),
    ('Free calculators: https://ccorex.com/tools', False),
    ('Leave, overtime and payroll in one place: DeepHR by CCorex, https://ccorex.com/solutions/leave-management-system-singapore', False),
]
for i, (text, bold) in enumerate(notes, start=1):
    c = n.cell(row=i, column=1, value=text)
    c.font = Font(bold=True, color=BRAND, size=12) if bold else Font(size=10)

wb.save(OUT)
print(OUT)
