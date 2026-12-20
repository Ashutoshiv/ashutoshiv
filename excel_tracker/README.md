# Student Fee Tracker Pro — Excel Workbook

A formula-driven fee-management workbook for a small coaching centre, tutor or training provider. It brings student records, instalment payments and collection summaries into one editable Excel workbook.

**Workbook:** [Download Student Fee Tracker Pro (.xlsx)](../assets/student_fee_tracker_pro.xlsx)

> **Demo data only:** the included names, programme details, dates and payment amounts are fictional. Replace them before using the workbook for real records.

## Workbook preview

![Dashboard preview](screenshots/dashboard.png)

![Student Register preview](screenshots/student-register.png)

![Payment Log preview](screenshots/payment-log.png)

## Features

### Dashboard

- Student enrolment count and total course fees.
- Fees collected, outstanding balance and overall collection rate.
- Payment-status breakdown for Paid, Partial and Unpaid students.
- Programme-level fee summaries based on the register and payment log.

### Student Register

- Structured fields for Student ID, name, programme, batch, enrolment date, course fee, due date and notes.
- Formula-driven Fee Paid, Balance Due and Payment Status fields.
- Prepared capacity for up to 100 student records (rows 7–106).
- Dropdown validation and conditional formatting for supported input/status fields.

### Payment Log

- Records each payment or instalment as a separate transaction.
- Associates each transaction with a Student ID.
- Prepared capacity for up to 200 payment entries (rows 7–206).
- Dropdown validation and conditional formatting for supported entry fields.

### Read Me

- In-workbook usage notes and guidance for editing the template.

## Formula logic

The Student Register calculates payment totals from the Payment Log, matching on Student ID:

| Field | Logic | Purpose |
|---|---|---|
| Fee Paid | `SUMIF` over matching Student IDs in Payment Log | Adds all instalments recorded for a student. |
| Balance Due | `MAX(0, Course Fee - Fee Paid)` | Prevents the balance from becoming negative. |
| Payment Status | `IF` checks the calculated balance and amount paid | Returns `Paid`, `Partial` or `Unpaid`. |

The Dashboard uses formulas including `COUNTA`, `SUM`, `COUNTIF` and calculated ratios to summarise the register and payment log.

## Quick start

1. Open `Student_Fee_Tracker_Pro.xlsx` in Microsoft Excel or LibreOffice Calc. The workbook uses ordinary spreadsheet formulas; no macros are required.
2. Save a separate working copy before replacing the fictional sample records.
3. On **Student Register**, replace the sample data. Keep each Student ID unique and do not overwrite the calculated Fee Paid, Balance Due or Payment Status columns.
4. Add every received payment to **Payment Log** as a new transaction. Use the Student ID belonging to the relevant record; record instalments as separate rows.
5. Return to **Dashboard** to review the recalculated totals and payment-status summary.
6. Keep a backup and restrict access when entering real student or financial information.

## Verified workbook snapshot

The current sample workbook was opened and exported to PDF with LibreOffice Calc. The rendered Dashboard showed:

| Metric | Sample result |
|---|---:|
| Students enrolled | 20 |
| Total course fees | ₹4,08,000 |
| Fees collected | ₹3,16,000 |
| Outstanding balance | ₹92,000 |
| Overall collection rate | 77.5% |
| Paid / Partial / Unpaid | 10 / 10 / 0 |

These are snapshot values from the fictional sample records, not performance claims. They should change when the register or payment log is edited.

### Structural checks completed

- Workbook archive integrity: passed.
- Four worksheets found: Dashboard, Student Register, Payment Log and Read Me.
- 314 formula cells found (14 on Dashboard and 300 on Student Register).
- Four data-validation rules found across Student Register and Payment Log.
- Three conditional-formatting ranges/rules found across the two input sheets.
- LibreOffice PDF export completed successfully (19 pages); the exported Dashboard displayed the sample totals above.

This was a structural inspection and render check, not a full automated regression test or a compatibility certification for every spreadsheet application. The workbook package did not expose native Excel chart objects in the inspected XLSX structure, so this README describes Dashboard summaries rather than promising embedded charts.

## Compatibility and limitations

- Intended for Microsoft Excel or LibreOffice Calc.
- Uses spreadsheet formulas and data validation; no macros or external services are required.
- The template is prepared for 100 student rows and 200 payment rows. Extending it beyond those rows requires copying formulas and reviewing validation ranges.
- Review the workbook's formulas and business rules before using it operationally. It is a starter template, not accounting or student-information software.

## Screenshot files

The three PNG previews above are included beside this README in `screenshots/`:

- `screenshots/dashboard.png` — first dashboard print page, showing the main sample KPIs and payment-status summary.
- `screenshots/student-register.png` — the actual Student Register worksheet.
- `screenshots/payment-log.png` — the actual Payment Log worksheet.

These captures were generated from a PDF export of the real workbook using LibreOffice Calc. The Dashboard spans more than one PDF page in the current print layout, so `dashboard.png` is the first-page summary preview rather than a screenshot of the entire multi-page printout. The original editable workbook remains the source of truth.
