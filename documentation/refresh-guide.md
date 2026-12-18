# Local setup and refresh guide

## Status

The four downloaded-format release assets were verified byte-for-byte against the original saved PBIX and Excel files using the SHA-256 digests in GitHub Release v1.0.0. ZIP integrity checks passed for all four archives, and workbook sheets and report layout were inspected on 18 December 2026. A successful Power BI Desktop refresh has not yet been independently demonstrated. Exact original Power Query source paths, M steps and query-to-sheet bindings remain unknown because they could not be extracted from the compressed PBIX model in this environment.

## 1. Download all four assets

- [Banking.Performance.Analysis.pbix](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Banking.Performance.Analysis.pbix)
- [Banking.Data.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Banking.Data.xlsx)
- [Bank.Financial.Monthly.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Bank.Financial.Monthly.xlsx)
- [Monthly.Snapshots.-.2024.to.2026.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Monthly.Snapshots.-.2024.to.2026.xlsx)

Use a separate local folder, e.g. C:\BankingPortfolio\, with Data and Report subfolders. GitHub-normalized filenames may differ from the original Power Query paths. Keep the original download as backup.

### Verified workbook inventory

The following sheets exist in the exact release files. Use this inventory to inspect the actual Power Query navigation steps; it is not proof of which queries are bound to which sheet.

| Release file | Relevant sheets and data-row counts |
| --- | --- |
| `Banking.Data.xlsx` | DimBranch (18), DimProduct (8), DimCustomer (400,000), FactAccount (580,000), FactLoan (300,000), FactTransaction (900,000), DimDate (1,004) |
| `Bank.Financial.Monthly.xlsx` | FactFinancialMonthly (1,782) |
| `Monthly.Snapshots.-.2024.to.2026.xlsx` | FactAccountMonthly (10,620), FactLoanMonthly (28,885), FactCustomerMonthly (3,564), DimBranch (18), DimProduct (8) |

Detailed workbook row extents are declared worksheet dimensions; customer, loan, transaction and monthly counts are independently read or streamed in the source audit. FactAccount's 580,000 data rows were confirmed by counting worksheet XML row elements excluding the header. The 11 distinct source tables total 2,225,881 data rows, excluding shared dimension duplicates and model-only tables. Reference sheets (Data Dictionary, Project Guide and README) are not model fact tables. DimSegment and All Measures exist in the PBIX diagram but are not standalone Excel sheets; inspect their actual definitions in Power BI.

**File naming:** the original uploaded filenames contain spaces (e.g. `Banking Data.xlsx`); GitHub release filenames contain periods. Select the actual filenames above in Power BI instead of relying on the original absolute paths.

## 2. Configure source paths

Open the PBIX in a compatible Power BI Desktop version. Save a working copy. In Home → Transform data → Data source settings, inspect Current File sources. For each workbook, use Change Source where available; otherwise inspect the query's Source step and any existing path parameter. Point the query to the corresponding local workbook. Check sheet/table navigation steps and any dependent queries. Do not blindly rename sheets or alter column types to suppress errors.

If the PBIX uses a parameterized root folder, update the parameter instead. If not, a future improvement is a single DataFolder parameter feeding the Excel.Workbook/File.Contents source expressions. This is a recommendation, not a claim that the existing queries already use it.

## 3. Refresh and verify

Apply changes, refresh, and record query errors, row counts, data types and latest reporting dates. Inspect the model for relationships, uniqueness and unmatched keys. Check that month filters work on both detailed and monthly fact tables. Compare financial totals and snapshot balances to source records; verify MoM, YoY, loan DPD coverage, deposit drivers and branch rankings against independent calculations. Distinguish an unavailable snapshot from true zero. Check both first and last available months, missing values, negative profit and zero comparison denominators.

## 4. Validate custom visuals

The selected measures emit HTML, CSS, SVG and sometimes JavaScript. Use a compatible visual that permits the required scripting; verify tenant/visual policy before using scripts in production. Test all five pages, tooltips, visual-local controls, keyboard navigation where supported, resizing and date/geography/segment selections. Some in-visual drill-down controls are local and do not cross-filter other visuals.

## 5. Optional future service deployment

No Power BI Service or Report Server deployment has been performed. Configure a supported source location and credentials/gateway if needed, scheduled refresh, monitoring, audience permissions, and the [proposed row-level security](row-level-security.md) only after validation. Keep real credentials out of GitHub and check the PBIX for source metadata before sharing.

## Acceptance record

| Check | Status |
| --- | --- |
| Release assets present and intact | Verified SHA-256 equality and archive CRC for all four files |
| Workbook sheet names and row extents | Verified; exact Power Query navigation bindings pending |
| Source paths and query transformations | Pending inspection |
| Desktop refresh | Not tested |
| Excel-to-web aggregate reconciliation | See [source validation record](validation-audit.md) |
| Desktop DAX parity and custom visual runtime | Not tested |
| Service refresh and RLS enforcement | Not deployed |

[Data dictionary](data-dictionary.md) · [Project overview](../README.md)
