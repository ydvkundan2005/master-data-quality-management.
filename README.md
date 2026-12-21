# Master Data Operations & Data Quality Management System

A browser-based portfolio simulation for customer, supplier and product master-data operations. It demonstrates record lifecycle requests, validation, duplicate detection, maker-checker review, reconciliation, audit history and SLA monitoring.

> Educational demo only. It uses synthetic data and browser localStorage. It is not a production MDM platform and does not connect to SAP, Microsoft Dynamics 365, Profisee or any employer system.

## JD alignment

| Junior Master Data Analyst responsibility | Demonstrated feature |
|---|---|
| Review incoming master-data requests | Request work queue and business justification |
| Create, update, block and retire records | Controlled lifecycle requests |
| Duplicate checks and standard validations | Domain-aware duplicate and field validation |
| Data reconciliation | Two-source CSV comparison with field-level mismatches |
| Follow SOPs, controls and SLAs | Maker-checker simulation, audit events and 24-hour demo SLA |
| Monitor work queues | Pending, approved, rejected and overdue metrics |
| Identify incomplete / inconsistent requests | Data-quality issue list |
| Maintain transaction and audit records | Chronological audit log and CSV export |

## Features

- Searchable customer, supplier and product inventory.
- Create / Update / Block / Retire request workflows; changes apply only after approval.
- Maker / Checker role simulation; a requester cannot approve their own request.
- Required-field, email, 10-digit phone, supplier GSTIN-format and positive product-price checks.
- Duplicate checks using customer email, supplier tax ID and product code / SKU.
- Reconciliation of two CSV files by a chosen business key and selected fields.
- 24-hour demonstration SLA flags for pending requests.
- Audit trail for requests, decisions, record changes, quality scans, imports, exports and reconciliation.
- CSV import and export; persistent demo state using localStorage.

## Technology

HTML5, CSS3, vanilla JavaScript ES modules, CSV, browser File API and localStorage. No backend, database, package installation, API key or build step is required.

## Run locally

Use a static server (recommended for JavaScript modules):

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Demo workflow

1. Review Overview and Master records.
2. As **Aarav Sharma · Maker**, submit a valid create or update request.
3. Switch **Acting as** to **Priya Nair · Checker**.
4. Review the request queue and approve or reject with a note.
5. Inspect Data quality, Reconciliation and Audit trail.
6. Import / export CSV examples from the relevant views.

## GitHub Pages deployment

This repository is named `master-data-quality-management.` (including its final period). The site is not deployed yet; the workflow is included for when you choose to publish it.

1. In repository **Settings → Pages**, set the source to **GitHub Actions**.
2. Open the **Actions** tab and select **Deploy static site to GitHub Pages**.
3. Select **Run workflow** on the `main` branch. The workflow is manual-only, so pushing code does not publish the site automatically.
4. Check the run and open the generated Pages URL after deployment completes.

## Data formats

Sample CSV files are in `data/`. Customer fields include `code,name,email,phone,city`; supplier imports also include `taxId`; products include `code,name,category,unit,price`. Reconciliation requires a header row and a key column present in both files.

## Honest scope and limitations

- Maker / Checker is a role-play selector, not real authentication or authorization.
- localStorage is per-browser and per-device; there is no shared database or server-side validation.
- The 24-hour SLA is a demonstration rule, not a company SLA.
- Duplicate matching uses deterministic normalized keys, not fuzzy entity resolution.
- GSTIN and contact checks validate formats only; they do not verify official registrations.
- The quality score is an illustrative weighted indicator, not an audited business metric.
- All records are synthetic. Do not enter confidential customer or supplier information.

## Documentation

- [Operating procedure](docs/operating-procedure.md)
- [Data dictionary](docs/data-dictionary.md)
- [Test scenarios](docs/test-scenarios.md)

## Resume wording (only after testing and understanding the features)

**Master Data Operations & Data Quality Management System** | HTML, CSS, JavaScript, CSV, localStorage

- Built a browser-based master-data application for customer, supplier and product records with controlled create, update, block and retire request workflows.
- Implemented domain-specific duplicate detection, required-field and format validation, and two-source CSV reconciliation with field-level mismatch reporting.
- Simulated maker-checker approvals, SLA monitoring and audit logging to demonstrate controlled master-data operations and data-quality reporting.

Only claim features you have personally tested and can explain in an interview.

## License

MIT. See [LICENSE](LICENSE).
