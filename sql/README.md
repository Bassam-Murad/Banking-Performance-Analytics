# Independent SQL validation showcase

These SQL queries were authored for this synthetic portfolio as an independent validation layer, **not extracted from the original Power BI report or from any employer system**. The report's supplied sources are Excel workbooks. No original project SQL script was supplied, so this showcase demonstrates reproducibility without claiming that SQL was part of the original report's ETL.

## Files
- [portfolio-validation.sql](portfolio-validation.sql) — four read-only SQLite analytical queries.
- [run_validation.py](run_validation.py) — loads only the required synthetic monthly fact tables and branch dimension into an in-memory SQLite database, normalizing snapshot dates to ISO form. No credentials, real customer-level data, or production database are required.

## Run locally

Download the financial monthly workbook and monthly snapshots workbook from [Release v1.0.0](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/tag/v1.0.0) into one folder. Clone or download the repository, install Python and `openpyxl`, then run from the repository root:

```bash
python -m pip install openpyxl
python sql/run_validation.py "/path/to/downloaded/workbooks"
```

The loader accepts the original space-separated filenames or the GitHub release filenames with periods. Queries select September 2026; change the reporting-month literal as desired. Period comparisons join on actual calendar months, not the previous available row.

## Verified results

The script was executed against the original Excel files whose SHA-256 digests match the v1.0.0 release, on 18 December 2026.

| Query | Validated output |
| --- | --- |
| Financial KPIs | Net profit $42,815,788.05; revenue $126,056,580.00; net interest income $82,624,038.55; annualized ROE 20.03%; profit MoM −1.39%; YoY +7.13% |
| Province deposits | Ontario $10,901,767,174.93; British Columbia $5,444,663,440.94; Alberta $3,739,171,762.17 |
| Customer snapshot | 400,000 total; 360,000 active; 40,000 dormant |
| Active loan monthly snapshot | Active outstanding $15,926,247,252.12; active non-performing balance $464,149,469.20; ratio 2.91% |

The final query intentionally restricts both numerator and denominator to active loan snapshots. It is not necessarily identical to the web executive NPL KPI or the detailed-loan 90+ DPD proxy. The queries provide a documented independent check, not complete Power BI semantic-model equivalence.

[Full source validation record](../documentation/validation-audit.md) · [Project overview](../README.md)
