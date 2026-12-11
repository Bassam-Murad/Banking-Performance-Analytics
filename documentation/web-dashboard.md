# Independent web dashboard — phase 1

## Data sources inspected

- Bank Financial Monthly.xlsx: FactFinancialMonthly, 1,782 rows.
- Monthly Snapshots - 2024 to 2026.xlsx: FactAccountMonthly (10,620), FactLoanMonthly (28,885), FactCustomerMonthly (3,564), DimBranch (18), DimProduct (8).
- Banking Data.xlsx: worksheet metadata identifies DimCustomer (400,000), FactAccount (580,000), FactLoan (300,000), FactTransaction (900,000), DimDate (1,004), and lookup tables. These detailed sheets were not fully processed for this phase.

Monthly reporting spans January 2024 through September 2026. Financial keys are unique month/branch/segment and form a complete 33 × 18 × 3 grid. Account, loan and customer snapshot data were aggregated onto that grid (customers by HomeBranchID). No detailed customer names, identifiers, account IDs or individual transactions are included in the web HTML.

## Prototype

[Interactive Executive Summary](../projects/interactive-banking.html) is self-contained HTML/CSS/JavaScript with inline aggregate data; it works from a local file or a static web host without a server. The visual design is a compact purple glass interpretation, not a pixel-for-pixel recreation of the original report. The prototype is linked from the banking case study.

## Initial reconciliation (September 2026, all branches and segments)

| Metric | Source-derived total |
| --- | ---: |
| Net profit | 42,815,788.05 |
| Deposit balance (financial monthly) | 20,085,602,378.04 |
| Outstanding loans (financial monthly) | 16,068,481,903.36 |
| Total customers (all statuses) | 400,000 |
| Active customers | 360,000 |
| NPL exposure ratio (active loan snapshots, Non-Performing / active balances) | 2.9143681% |
| Annualized ROE (12 × net profit / average equity) | 20.032941% |

The NPL numerator and denominator are from monthly loan snapshots; the headline loan balance comes from the financial monthly table, so those denominators are not necessarily equal. All comparisons are provisional until reconciled to the original PBIX measures. No currency conversion is performed.

## Remaining work

Verify browser rendering, filter behavior and full-screen availability. Confirm Power BI KPI definitions and reference values before claiming parity. Build remaining pages, including detailed transaction and loan aggregation. Review synthetic data before public GitHub Pages deployment. Public static files cannot enforce secure RLS; proposed RLS documentation applies to a future governed Power BI model, not this site.

