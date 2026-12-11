# Architecture, data dictionary and deployment design

Technical documentation for Banking Performance Analytics, a synthetic Canadian retail banking portfolio developed by Bassam Murad.

| Document | Scope |
| --- | --- |
| [Semantic model and architecture](data-model.md) | 13-table model, source-to-report architecture, analytical grain and validation |
| [Data dictionary](data-dictionary.md) | Known tables, columns and metric definitions from the seven supplied measures |
| [Local setup and refresh guide](refresh-guide.md) | Release downloads, Power Query source configuration and validation |
| [Proposed row-level security](row-level-security.md) | Future enterprise deployment, roles, dynamic RLS and test matrix |

**Documentation basis:** existing project README/model screenshot reference, seven original DAX measures and verified v1.0.0 release metadata. The PBIX and workbook binaries have not been opened or refreshed in this documentation workflow. Exact workbook sheet names, row counts, storage mode, query steps, relationships/cardinality and active/inactive settings require model inspection.

RLS is a proposed production deployment design only. It has deliberately not been implemented in the current Desktop portfolio report; the report is not published to Power BI Service or Report Server.

[Project overview](../README.md) · [Original DAX](../dax/README.md)
