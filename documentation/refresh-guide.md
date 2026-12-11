# Local setup and refresh guide

## Status

The release assets exist and their filenames and sizes are verified. The following is a practical setup procedure; no successful refresh has yet been independently demonstrated. Exact original file paths and query-to-sheet mappings are unknown.

## 1. Download all four assets

- [Banking.Performance.Analysis.pbix](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Banking.Performance.Analysis.pbix)
- [Banking.Data.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Banking.Data.xlsx)
- [Bank.Financial.Monthly.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Bank.Financial.Monthly.xlsx)
- [Monthly.Snapshots.-.2024.to.2026.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Monthly.Snapshots.-.2024.to.2026.xlsx)

Use a separate local folder, e.g. C:\BankingPortfolio\, with Data and Report subfolders. GitHub-normalized filenames may differ from the original Power Query paths. Keep the original download as backup.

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
| Release assets present | Verified via GitHub metadata |
| Workbook sheet names and mappings | Pending inspection |
| Source paths and query transformations | Pending inspection |
| Desktop refresh | Not tested |
| KPI reconciliation and visual runtime | Not tested |
| Service refresh and RLS enforcement | Not deployed |

[Data dictionary](data-dictionary.md) · [Project overview](../README.md)
