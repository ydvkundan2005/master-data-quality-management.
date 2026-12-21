# Data Dictionary

## Master record fields

| Field | Description | Applies to |
|---|---|---|
| `id` | Internal demo record identifier, e.g. CUS-1001 | All domains |
| `domain` | Customer, Supplier or Product | All domains |
| `code` | Business identifier or SKU | All domains |
| `name` | Customer / supplier / product display name | All domains |
| `email` | Contact email address | Customer, Supplier |
| `phone` | Contact telephone number | Customer, Supplier |
| `city` | Business location | Customer, Supplier |
| `country` | Country | Customer, Supplier |
| `taxId` | Supplier GSTIN / tax identifier | Supplier |
| `category` | Product category | Product |
| `unit` | Product unit of measure | Product |
| `price` | Illustrative unit price in INR | Product |
| `status` | Active, Blocked or Retired | All domains |
| `createdAt` | Timestamp when the demo record was created | All domains |
| `updatedAt` | Timestamp of the last applied change | All domains |

## Domain-specific required fields and duplicate keys

| Domain | Required fields | Duplicate key |
|---|---|---|
| Customer | code, name, email, phone, city | Normalized email |
| Supplier | code, name, email, phone, city, taxId | Normalized taxId / GSTIN |
| Product | code, name, category, unit, price | Normalized code / SKU |

## Request fields

| Field | Description |
|---|---|
| `id` | Request identifier (REQ-xxxx) |
| `domain` | Master data domain for the request |
| `action` | Create, Update, Block or Retire |
| `recordId` | Existing record identifier for non-create requests; assigned after create approval |
| `payload` | Proposed field values |
| `reason` | Business justification supplied by the Maker |
| `submittedBy` | Demo actor who submitted the request |
| `createdAt` / `dueAt` | Submission and SLA due timestamps |
| `status` | Pending, Approved or Rejected |
| `reviewedBy` / `reviewNote` | Demo Checker identity and decision note |

## Quality dimensions

- **Completeness:** Percentage of configured required-field slots populated.
- **Uniqueness:** An illustrative inverse measure based on duplicate-key exceptions compared with record count.
- **Validity:** An illustrative inverse measure based on format / value exceptions compared with record count.
- **Overall quality score:** Weighted combination of completeness (45%), uniqueness (30%) and validity (25%).

The metric formula is a portfolio example and is not a universal data-quality standard.
