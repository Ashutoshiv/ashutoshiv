# Student Fee Tracker Pro (Excel)

A polished fee workbook for a small coaching centre or independent tutor.

## Sheets

- **Dashboard** — enrolled students, total course fees, fees collected, outstanding balance, collection rate, payment-status breakdown and programme-level charts.
- **Student Register** — editable student, programme, fee and due-date fields. Fee Paid, Balance Due and Payment Status are formula-driven and linked to the Payment Log.
- **Payment Log** — one row per payment or instalment. New receipts update the matching student's paid and outstanding amounts.
- **Read Me** — setup and formula notes.

## How to use

1. Replace the fictional records on Student Register. Keep each Student ID unique.
2. Add each received payment as a separate row in Payment Log, using the matching Student ID.
3. Use dropdown fields for programme, batch, payment mode and Student ID.
4. Review Dashboard for the overall fee position and programme breakdown.

The workbook includes prepared input rows for up to 100 students and 200 payment entries. Formulas are filled down for the prepared student rows.

## Formula logic

- Fee Paid: `SUMIF` over Payment Log using Student ID.
- Balance Due: `MAX(0, Course Fee - Fee Paid)`.
- Payment Status: `Paid`, `Partial` or `Unpaid` based on the calculated balance and payments.
- Dashboard totals and status counts are formula-driven.

## Sample data and privacy

All student names, dates, programmes, amounts and receipt records are fictional. Replace them before real use. Restrict access to real student/financial information, keep backups and collect only the information needed for fee administration. This is a starter template; review it before relying on it operationally.
