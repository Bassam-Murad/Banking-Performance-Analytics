# Pre-publication privacy review — 18 December 2026

**Outcome:** No credential exposure or unexpected sensitive material identified in the accessible scope described below. Automated and visual checks completed. The compressed Power BI model is not fully inspectable in the audit environment, so owner confirmation of its confidentiality and approval of the release remain outstanding. This is a risk-based review, not a guarantee of absence of secrets or a legal/compliance certification.

## Scope and evidence

Review snapshot: banking repository main at `39c8cb59c4fbf3392190043bfdba4fd121a4aa07` before adding this privacy record. GitHub returned one branch (main), 131 reachable commits, 137 distinct tracked blobs: 125 recognized text file revisions, 11 image/video blobs and an empty .nojekyll file. The v1.0.0 release tag tree contains 19 blobs already represented in that history. Other unlisted tags or unreachable/deleted objects were not assessed.

| Area | Check | Result |
| --- | --- | --- |
| Current and historical text | All 125 distinct HTML/CSS/JS/DAX/SQL/Python/Markdown revisions retrieved with matching blob SHA. Scanned for common private key, GitHub token, AWS key and API key formats, quoted credential assignments, credential-bearing database URLs, typical local user paths, private Drive-sharing links, telephone links and the employer name used for the targeted check. | No pattern matches; heuristic scan, not exhaustive secret detection. |
| Git authorship metadata | Unique author/committer email categories from the 131 commits. | Only the already-public portfolio contact address and GitHub no-reply address category; no other email addresses identified. |
| Media | Current cover plus seven report/technical PNGs and one MP4 matched the repository Git object SHA. Two previous cover revisions were retrieved from GitHub and visually inspected. | The 10 distinct image revisions show promotional/dashboard/model/measure content. No unexpected confidential content identified in the visual review. Current PNGs contained no extra metadata fields. |
| Video | Matching MP4 inspected for container metadata and stream types; 16 frames sampled at approximately ten-second intervals across the 164-second recording. | Video-only; ordinary encoding metadata, no audio stream. Sampled frames show the synthetic banking report; this is not a review of every frame. |
| Release integrity | Original local copies of all four release assets verified against v1.0.0 SHA-256 digests and ZIP CRC. | Passed; see [validation audit](validation-audit.md). |
| Excel data and metadata | Inspected workbook metadata, relationship XML, shared-string storage and smaller XML worksheets; scanned for common credential and local user-path formats and the targeted employer name. Checked ZIP member names for external links, connections, query tables, macros, custom XML and embedded objects. | No pattern matches, external relationships or listed external-connection/macro/embedded-object parts found. Large shared-string-based worksheet XML cells were not individually exhaustively scanned. |
| PBIX accessible parts | Inspected report and diagram layout, settings, metadata and custom visual package text; same common-pattern scan. Checked archive member inventory. | No pattern matches in inspected parts. Compressed DataModel was excluded from content inspection. Exact Power Query source paths, M expressions, model metadata and all internal values cannot be certified from these checks. |
| Public portfolio packaging | Inspected deployed ZIP inventory (76 entries; demo video deployed separately). | No .pbix, .xlsx, .pbip, .tmdl, .env, key/certificate-secret files or private/editor HTML/JS by the checked filename patterns. Public certificates/profile information are the owner's separately authorized portfolio content. |

The supplied data was identified by the project owner as synthetic. The source workbooks do contain synthetic customer names/identifiers and account/loan/transaction records; this review does not independently establish that every synthetic name is unrelated to a real person. Publishing the banking repository would make these original release assets downloadable, not merely the already-public aggregate web dashboards.

## Remaining release decision

1. Confirm that the compressed PBIX model and Power Query source metadata contain no real employer/customer data, credentials, internal connection details or sensitive local paths, and that all three Excel workbooks are intended for public download. If not confirmed, keep the full repository private or prepare a sanitized public release that excludes or replaces the unverified binaries.
2. Confirm publication approval. Public repository visibility exposes reachable history, code, images/video, commit metadata and release assets. The public website already exists separately; no visibility change has been made to this banking repository.
3. Desktop refresh and DAX runtime parity were deferred by the project owner; these tests were not performed. They are distinct from privacy clearance.

No original files, release assets or commit history were altered during the privacy review. This record documents coverage and residual risk.
