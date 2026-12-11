# Semantic model and architecture

## Scope and evidence

The documented model contains 13 tables: five dimensions, three detailed facts, four monthly facts and one measures table. The existing [model screenshot](../Banking_GitHub_Assets/assets/screenshots/06-data-modeling.png) is the reference for the visual model. This document describes the reported architecture and source dependencies observed in the supplied DAX, not an independently exported relationship catalog.

## Source-to-report architecture

```mermaid
flowchart TD
    A["Three synthetic Excel workbooks / Release v1.0.0"] --> B["Power Query / source preparation and refresh"]
    B --> C["Power BI semantic model"]
    C --> D["Five shared dimensions"]
    C --> E["Three detailed fact tables"]
    C --> F["Four monthly fact tables"]
    D --> G["DAX measures / filter context"]
    E --> G
    F --> G
    G --> H["Native report visuals"]
    G --> I["DAX-generated HTML / CSS / SVG / local JavaScript"]
    H --> J["Five demonstrated report pages"]
    I --> J
    J --> K["Screenshots and recorded portfolio demonstration"]
```

This diagram describes logical layers, not physical relationship direction or workbook-to-table mapping. Exact transformation steps and SQL implementation have not been verified.

## Table inventory and grain

| Table | Type | Intended grain / purpose |
| --- | --- | --- |
| DimDate | Dimension | Calendar date, reporting periods |
| DimCustomer | Dimension | Customer, home branch and customer segment |
| DimSegment | Dimension | Customer segment |
| DimProduct | Dimension | Banking product |
| DimBranch | Dimension | Branch, location, type and status |
| FactAccount | Detailed fact | Account-level records; exact grain unverified |
| FactTransaction | Detailed fact | Transaction activity; TransactionID used for distinct counting |
| FactLoan | Detailed fact | Loan-level records; supplied assistant assumes one row per LoanID |
| FactFinancialMonthly | Monthly fact | Financial snapshots by branch and segment; exact uniqueness to verify |
| FactAccountMonthly | Monthly fact | Account snapshots with branch, segment and product references; exact grain to verify |
| FactCustomerMonthly | Monthly fact | Monthly customer analysis; exact key combination to verify |
| FactLoanMonthly | Monthly fact | Monthly loan analysis; exact key combination to verify |
| All Measures | Measures | Central DAX measure organization; not a business fact |

## Logical dimension usage

| Dimension | Confirmed references from supplied measures |
| --- | --- |
| DimDate | Reporting month, snapshot selection and transaction-date intervals |
| DimBranch | BranchID, geography, active branch status and branch filtering |
| DimCustomer | CustomerID, HomeBranchID, Segment; used to derive branch/customer scope |
| DimSegment | Segment values applied to financial, account and customer scope |
| DimProduct | ProductID, ProductName, ProductCategory; used for loan and deposit analysis |

The geographic reporting hierarchy is Country → Province → City → Branch. Coverage is Ontario, British Columbia and Alberta. Branch geography and customer home-branch geography are different concepts and must not be treated as equivalent without a business rule.

## Modeling and temporal semantics

- Monthly income and expense amounts are flows; sum across periods only after checking monthly snapshot coverage and grain.
- Deposit balances and loan outstanding balances are stocks; use a selected snapshot, rather than summing balances across months.
- Financial KPI measures use latest available snapshots within reporting months; the original ticker uses monthly date windows and defaults to September 2026 when unfiltered.
- Branch activity measures compare completed transactions in current and prior calendar months. Branch-channel share uses all completed channels as denominator.
- The Loan Intelligence Assistant uses latest loan records for current stock/risk, and issue dates for historical originations. It does not reconstruct historical outstanding balances.
- Branch Performance DNA uses 13 observations for 12 monthly comparisons.
- DAX virtual relationships using TREATAS are analytical filter logic; they are not a substitute for security relationships.

## Relationship validation before deployment

In Power BI Model view or a TMDL/relationship export, confirm source and target keys, uniqueness on the one side, cardinality, active status, cross-filter direction, date roles, and orphan keys. Verify the separate customer segment dimension, all detailed and monthly fact paths, and avoid ambiguous bidirectional filtering. Do not infer an active relationship from TREATAS or LOOKUPVALUE references alone.

## Analytical capabilities

The five demonstrated pages cover executive KPIs, financial attribution, loan exposure and risk, deposits, and branch operations. Quantified analytical findings require reading actual report outputs under a documented filter context; no numerical findings are asserted here.

## Future security design

See [proposed RLS architecture](row-level-security.md). No role changes have been made to the current PBIX.

[Data dictionary](data-dictionary.md) · [Refresh guide](refresh-guide.md) · [Original measures](../dax/README.md)
