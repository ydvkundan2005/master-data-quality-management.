# Operating Procedure — Master Data Operations Demo

## 1. Purpose

This procedure explains how to use the demo application to process master-data requests with basic validation, independent review and traceable activity records.

## 2. Roles

- **Maker:** Prepares and submits a create, update, block or retire request with a business justification.
- **Checker:** Independently reviews a pending request and either approves or rejects it with a review note.
- **System:** Runs data-quality checks, calculates the demonstration SLA and records application events.

The application uses a role selector for demonstration only. It does not authenticate users.

## 3. Submit a request

1. Select a Maker in the **Acting as** selector.
2. Open **Request queue** or select **New data request**.
3. Select the data domain: Customer, Supplier or Product.
4. Select Create, Update, Block or Retire.
5. For Update, Block or Retire, select an existing record.
6. Enter required values for a Create request. For Update, change only the fields that need correction.
7. Enter a business justification of at least 10 characters.
8. Submit the request. The item enters Pending status and receives a 24-hour demonstration SLA.

## 4. Review a request

1. Change the acting user to **Priya Nair · Checker**.
2. Open the request queue and open the pending item.
3. Check the record reference, requested action, payload and business justification.
4. Approve only when the proposed record passes the configured validation rules. The app prevents a requester from approving their own request.
5. Reject when the request is not adequately supported. Enter a clear correction / rejection note.
6. Confirm the decision in the request status and audit trail.

## 5. Data-quality checks

The Data Quality Centre runs these demonstration rules:

- Required-field completeness by domain.
- Email address format.
- Ten-digit phone format for the sample India-focused data.
- Fifteen-character alphanumeric GSTIN format for suppliers.
- Positive numeric price for products.
- Duplicate customer email, supplier tax ID and product code / SKU.

A detected issue should be investigated. The application does not automatically alter a record to resolve an issue.

## 6. Reconciliation

1. Open **Reconciliation**.
2. Upload Source A and Source B CSV files, or load the included demonstration comparison.
3. Select a matching business key present in both extracts.
4. Enter the comma-separated fields to compare.
5. Run the comparison and review exact matches, field mismatches and records present in only one source.
6. Export the comparison when a CSV report is needed.

## 7. Audit and records

The Audit Trail records submitted requests, review outcomes, approved record changes, quality scans, imports, exports and reconciliation runs. Master data and audit rows can be exported as CSV.

## 8. SLA handling

A request is overdue when it remains Pending after the demo due time (24 hours after submission). The queue and Overview page flag overdue items. This is a simulated SLA, not an external timer or notification service.

## 9. Data handling

All examples are synthetic. State is stored in the current browser's localStorage. Do not enter personal, confidential, customer or supplier information into this public demonstration application.
