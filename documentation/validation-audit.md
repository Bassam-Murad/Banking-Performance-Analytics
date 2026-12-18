# Release reproducibility and source validation — 18 December 2026

**Result: source-to-web reconciliation passed. Power BI Desktop runtime acceptance remains pending. Repository remains private.**

## Scope and reproducibility

The original four saved files were materialized into a clean audit folder, their SHA-256 digests compared with the current GitHub v1.0.0 asset metadata, and the ZIP CRC of every member checked. All digests matched and all CRC checks passed. This verifies the exact release bytes without claiming that the GitHub download endpoint was anonymously accessible; the repository is private. No originals were modified.

| Release asset | Bytes | SHA-256 |
| --- | ---: | --- |
| Banking.Performance.Analysis.pbix | 79,345,403 | `30a18fa3253206335b74c029ccbe83e8f358430eaee2d927bab699e54a9a1104` |
| Banking.Data.xlsx | 146,719,947 | `7df24471defbe6c500f8ce4f1282a10337dfe3d92dcc30e98e5ba043166b1f82` |
| Bank.Financial.Monthly.xlsx | 278,730 | `70cbd875e805fce0a1a254b71e7c36835c74748fa185b366afe5635607ec98fb` |
| Monthly.Snapshots.-.2024.to.2026.xlsx | 1,793,044 | `af2cb209c1dd801429f558862eccc1a83c006999d933e8ebe090c3fcec318ccc` |

## PBIX structure

The PBIX archive contains a compressed DataModel, Report/Layout, DiagramLayout and custom-visual packages. The diagram lists all 13 previously documented model tables. Report/Layout contains the following page containers (including non-data visual elements).

| Page | Visual containers |
| --- | ---: |
| Executive Summary | 40 |
| Financial Performance | 34 |
| Loan Portfolio | 34 |
| Deposit Intelligence Hub | 34 |
| Branch Performance | 34 |
| Customer Analytics | 0 |
| Transaction Analysis | 0 |

The latter two are intentionally disabled in the standalone web edition. This inspection confirms report layout and diagram table names, not model relationship properties or successful DAX evaluation.

## Workbook structure

See the [refresh guide](refresh-guide.md) for sheet inventory and filename mappings. The four monthly fact sheets contain 1,782 financial, 10,620 account, 28,885 loan and 3,564 customer rows, spanning Jan 2024–Sep 2026. A streamed read found 400,000 distinct customer keys, 300,000 loan records and 900,000 transaction records. None of those loan or transaction records had an unmatched customer key in the source workbook. FactAccount has 580,000 data rows, confirmed by counting worksheet XML row elements excluding the header; the individual account balances were not independently reconciled in this audit. Across the eleven distinct data-bearing source tables, the total is **2,225,881 rows**, counting shared DimBranch and DimProduct once and excluding model-only DimSegment and All Measures. This is a source-record count rather than a count queried from the compressed Power BI model.

## Independent reconciliation

Excel rows were aggregated independently in Python by month, branch, segment, product or risk band as appropriate. The embedded standalone-dashboard data objects were decoded from JSON or gzip/base64. Payload lengths and FNV-1a checksums matched the five private repository HTML files for the exact data payloads compared. Comparisons used exact equality for integer counts and an absolute tolerance of 0.011 for monetary amounts (approximately one cent, allowing floating-point rounding); source and web key sets were compared for the financial, deposit, detailed loan and transaction payload tests. Executive snapshot fields were separately compared for each of the 1,782 executive rows.

| Dashboard page | Checks | Aggregate-value comparisons | Mismatches |
| --- | --- | ---: | ---: |
| Executive Summary | 10 financial fields and 16 monthly snapshot fields, including customer counts, product balances and loan risk buckets | 46,332 | 0 |
| Financial Performance | 11 financial fields across month, branch and segment | 19,602 | 0 |
| Loan Portfolio | Active exposure and count by stock/risk group; originations count and principal by issue month | 33,428 | 0 |
| Deposit Intelligence Hub | Financial deposits, account product balances, completed transaction counts and amounts | 24,932 | 0 |
| Branch Performance | Completed transaction counts and amounts by month, branch, segment and channel | 17,804 | 0 |
| **Total** | **Aggregate-value comparisons, including repeated datasets used by different pages** | **142,098** | **0** |

The result validates the tested data payload values, not every displayed calculation, browser interaction or Power BI filter-context behavior. No row-level customer data is reproduced here.

## September 2026 checkpoints (all branches and segments)

| Metric | Independently calculated source value |
| --- | ---: |
| Net profit | $42,815,788.05 |
| Total revenue | $126,056,580.00 |
| Net interest income | $82,624,038.55 |
| Financial monthly deposit balance | $20,085,602,378.04 |
| Financial monthly outstanding loan balance | $16,068,481,903.36 |
| Financial monthly deposit change vs August | $218,075,332.37 |
| Account product deposit change vs August | $1,196,150,700.74 |
| Monthly snapshot customers | 400,000 |
| Detailed current active loan exposure | $15,926,247,252.12 |
| Detailed active loan count | 286,412 |
| September originated principal | $1,669,865,071.25 |
| September originations count | 15,935 |
| Completed physical-branch transactions | 2,700 |
| Completed physical-branch transaction amount | $20,448,976.63 |

The financial monthly outstanding balance and detailed current active exposure are distinct definitions; do not force equality. Financial monthly deposit change and account snapshot product change are also distinct measures from independent fact tables.

## Remaining acceptance gate

- [x] Exact release binary fingerprints & ZIP integrity.
- [x] Source workbook sheet names and monthly row counts.
- [x] PBIX report page layout and diagram table names.
- [x] Selected Excel-to-web aggregate data comparisons.
- [ ] Inspect each Power Query Source/Navigation step and actual file path on Windows Power BI Desktop; check source-metadata privacy.
- [ ] Open a fresh working copy, change source paths to the downloaded workbooks, apply and refresh without errors.
- [ ] Compare Desktop model row counts, actual cardinality/filter directions, DAX values and five visual pages against the source checkpoints; verify slicers, tooltips, drill-downs and custom visual compatibility.
- [x] Independently author and run four synthetic-data SQL validation queries, clearly distinguished from original report ETL. [SQL showcase](../sql/README.md).
- [x] Perform a limited scan of current tracked text files for common credential formats, quoted credential assignments and Windows local user paths: 37 inspected before adding the SQL showcase, no pattern matches.
- [ ] Desktop refresh and DAX runtime validation deferred by owner; do not treat as passed.
- [x] Review accessible repository history, media, Excel metadata and accessible PBIX parts. See [pre-publication privacy review](privacy-review.md) for scope and limitations.
- [ ] Obtain owner confirmation of confidentiality of compressed PBIX/model source metadata and intended public release of full assets, then explicit publication approval.

Power BI Desktop and its semantic-model runtime were not available in the Linux audit environment. Exact Power Query M, source paths, relationship metadata, runtime visual compatibility and successful refresh therefore remain unverified. No public visibility change was made. Follow the [local setup and refresh guide](refresh-guide.md) to finish the Desktop checks.
