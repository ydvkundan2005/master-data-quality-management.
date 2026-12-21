# Test Scenarios

Use the sample data and the steps below to verify the main application workflows.

| ID | Scenario | Steps | Expected result |
|---|---|---|---|
| TC-01 | Search master data | Open Master records and search `Apex` | Matching customer records are shown |
| TC-02 | Filter by domain | Select Suppliers | Only supplier records are shown |
| TC-03 | Detect duplicate customer | Open Data quality | Duplicate customer email is reported |
| TC-04 | Detect duplicate supplier | Open Data quality | Repeated supplier GSTIN is reported |
| TC-05 | Detect duplicate product | Open Data quality | Repeated product SKU / code is reported |
| TC-06 | Detect incomplete data | Open Data quality | Missing email / unit examples are listed |
| TC-07 | Maker submits update | As Aarav, create an Update request for a customer | Request is Pending; original record is unchanged |
| TC-08 | Prevent self-approval | Keep Aarav selected and open his pending request | Approve / Reject actions are unavailable |
| TC-09 | Checker approves update | Switch to Priya and approve a valid update | Record is updated and audit event is added |
| TC-10 | Reject request | As Priya, reject a pending request with a note | Request status becomes Rejected and note is visible |
| TC-11 | Block record | Submit Block as Maker, approve as Checker | Record status becomes Blocked after approval |
| TC-12 | Create product | Submit valid product Create request, approve as Checker | New product ID is generated and record is added |
| TC-13 | Reject duplicate create | Submit a Create request with an existing duplicate key | Request submission validation blocks it or approval rejects it |
| TC-14 | SLA flag | Review the seeded 29-hour-old pending request | Request is flagged Overdue |
| TC-15 | Reconcile demo extracts | Load demo comparison and run with key `code` | Two exact matches, two mismatched matched records and one one-sided record in each source |
| TC-16 | Export master data | Open Master records and select Export CSV | Browser downloads a CSV file |
| TC-17 | Export audit | Open Audit trail and select Export audit log | Browser downloads an audit CSV file |
| TC-18 | Persistence | Submit a request, refresh browser | Request remains in localStorage |

## Manual smoke check

- [ ] Application opens on Overview.
- [ ] All six navigation views open.
- [ ] Search and domain / status filters work.
- [ ] Maker and Checker controls update correctly.
- [ ] Create / Update / Block / Retire request form changes with selected domain and action.
- [ ] Approving a valid request updates the record and creates audit history.
- [ ] Quality checks and reconciliation produce visible results.
- [ ] CSV imports / exports work with the provided sample files.
- [ ] State persists after page refresh.
