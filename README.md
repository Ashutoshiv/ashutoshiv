# Sunny Kumar — Digital Support Portfolio

A responsive portfolio for entry-level remote services in Excel and Google Sheets, Python basics, Linux assistance and basic web development.

**Profile:** BCA student · Patna, Bihar, India · Remote projects  
**Contact:** [ashutoshiv99@gmail.com](mailto:ashutoshiv99@gmail.com)  
**GitHub:** [@ashutoshiv](https://github.com/ashutoshiv)

## Live website

https://ashutoshiv.github.io/ashutoshiv/

The site includes service descriptions, introductory INR pricing, a sample CSV dataset, practical demonstrations and a contact form that prepares an email draft in the visitor's email application.

## Portfolio demonstrations

### Python CSV Cleaner
A Python 3.10+ command-line utility using only the standard library. It detects common delimiters, handles UTF-8 BOM, normalises headers and whitespace, drops blank and exact duplicate rows, protects against inconsistent row lengths, and produces a JSON report.

Run its automated tests from the extracted `python_csv_cleaner` directory:

```bash
python -m unittest discover -s tests -v
```

### Student Fee Tracker Pro (Excel)
A four-sheet workbook with a formula-driven Dashboard, Student Register, Payment Log and Read Me. The register calculates fee paid using `SUMIF`, balance due using `MAX`, and payment status based on the calculated balance. Dropdown validations and dashboard summaries/charts are included. All sample data is fictional.

The workbook file is supplied as a separate download with the completed portfolio demo pack. The [workbook notes](excel_tracker/README.md) explain its formulas and usage.

### Aarohan Learning Studio
A responsive one-page concept website for a fictional coaching centre. It includes programme descriptions, a sample timetable, responsive navigation and an enquiry preview. The brand, schedule, location and contact details are fictional; the form does not submit or store data.

## Run the main portfolio locally

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## GitHub Pages deployment

This repository publishes through GitHub Actions:

1. Open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` or run the **Deploy portfolio to GitHub Pages** workflow manually.

The workflow extracts the two static-site ZIP bundles into the Pages output so both demo websites are available as independent URLs.

## Files

- `index.html`, `styles.css`, `script.js`, `demos.css` — portfolio presentation and interactions
- `assets/student_fee_management_tracker.csv` — original fictional fee sample
- `assets/python_csv_cleaner.zip` — complete Python utility source, tests and sample CSVs
- `assets/coaching-centre-demo.zip` — coaching-centre website source
- `excel_tracker/README.md` — Excel workbook instructions and formula reference

## Accuracy and privacy

No paid client experience, reviews, results or certifications are claimed. All student records, fees, schedules and coaching-centre information used in demonstrations are fictional. A phone number is intentionally not published. The main portfolio contact form opens a prefilled email draft; it has no backend and does not store form submissions.
