# Internal release-readiness checklist

This checklist is retained separately from the recruiter-facing README. The five populated dashboard pages and public web edition have been implemented. Desktop refresh and DAX runtime verification were deferred by the project owner. The original report uses local desktop Excel paths; no original binary has been modified. Public visibility and binary release approval remain pending.

## Portfolio release checklist

- [x] Define banking analytics use case and synthetic data scope
- [x] Demonstrate Executive Summary
- [x] Demonstrate Financial Performance
- [x] Demonstrate Loan Portfolio
- [x] Demonstrate Deposit Intelligence Hub
- [x] Demonstrate Branch Performance
- [x] Prepare edited dashboard recordings
- [x] Collect screenshots of all five demonstrated dashboard pages and the data model
- [ ] Obtain higher-resolution captures where needed for publication and optional tooltip/drill-down close-ups
- [x] Create professional promotional cover artwork
- [x] Prepare seven standardized dashboard and technical screenshots
- [x] Prepare README dashboard gallery and technical image references
- [x] Upload cover and seven screenshots and verify repository image paths
- [ ] Resolve image preview issue and verify all eight images render in a browser
- [x] Upload and link the dashboard demonstration video (download available)
- [x] Build and redesign Bamour Portfolio with seven personal sections, animated intelligence artwork and left navigation; preserve banking case study with MP4 player and image gallery
- [ ] Review profile details, supply verified certifications and career history; test redesigned navigation and animations in browser
- [x] Complete and link published release assets (PBIX and Excel workbooks)
- [x] Establish dedicated personal-site repository for the permanent portfolio address
- [x] Publish the separate personal-site repository through GitHub Pages
- [ ] Complete final media playback and image viewing checks on desktop and mobile
- [x] Upload synthetic Excel source datasets (.xlsx) to GitHub Releases and document their filenames under data/
- [x] Upload Power BI Desktop report (.pbix) to GitHub Releases and document it under dashboard/
- [x] Document known field definitions and local refresh procedure
- [x] Verify release file SHA-256 digests, ZIP integrity, workbook sheet inventory, PBIX diagram and page layout
- [x] Reconcile tested source-to-web aggregate values across all five pages (142,098 comparisons, zero mismatches; see audit)
- [ ] Inspect exact Power Query source paths, navigation bindings and complete model metadata in Power BI Desktop
- [ ] Power BI Desktop refresh test deferred by project owner (not independently tested)
- [x] Document and integrate seven selected DAX/HTML visual measures
- [x] Add and execute independent portfolio-safe SQL validation examples (original report SQL was not supplied)
- [ ] Power BI Desktop DAX/runtime validation deferred by project owner; not performed in this review
- [x] Document semantic model architecture and proposed RLS design (not implemented)
- [ ] Verify actual relationships and quantified analytical findings
- [ ] Review Customer Analytics and Transaction Analysis
- [x] Scan current tracked HTML, CSS, JS, DAX and Markdown files for common credential and local user-path patterns (no matches)
- [x] Review accessible Git history (131 commits, 125 distinct text revisions), release metadata, historical/current media and public archive inventory; see [privacy review](documentation/privacy-review.md)
- [ ] Owner has confirmed the PBIX uses Excel files on their desktop. Exact path contents and any remaining compressed model metadata have not been independently reviewed; confirm intent to make original PBIX and Excel downloads public.
- [ ] Obtain explicit public repository release approval


[Privacy review](privacy-review.md) · [Validation audit](validation-audit.md)
