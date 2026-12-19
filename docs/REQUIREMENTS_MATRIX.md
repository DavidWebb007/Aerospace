# Requirements and regression register · v0.1.0

The exact baseline is retained in MASTER_PROJECT_SPECIFICATION.md. Each V case tests the stated outcome. P1 evidence is scoped to this reader. Partial and hosted cases remain open. Future entries have no implementation or execution yet. Every owner decision remains pending unless explicitly included in the baseline.

|ID|Acceptance result|Phase|Code or planned location|Test|Evidence and status|Decision|
|---|---|---|---|---|---|---|
|NAV-FR-001|Create, edit, order and archive programmes.|2|src/model.ts, src/pages|V-NAV-FR-001|Future · unrun|Pending|
|NAV-FR-002|Maintain hierarchical learning content.|1|src/model.ts, src/pages|V-NAV-FR-002 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|NAV-FR-003|Derive navigation from content.|1|src/model.ts, src/pages|V-NAV-FR-003 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|NAV-FR-004|Support expandable trees.|1|src/model.ts, src/pages|V-NAV-FR-004 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|NAV-FR-005|Navigate between available previous and next chapters.|1|src/model.ts, src/pages|V-NAV-FR-005 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|NAV-FR-006|Generate breadcrumbs.|1|src/model.ts, src/pages|V-NAV-FR-006 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|NAV-FR-007|Keep permanent identifiers.|1|src/model.ts, src/pages|V-NAV-FR-007 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|NAV-FR-008|Cross-reference subjects.|8|src/model.ts, src/pages|V-NAV-FR-008|Future · unrun|Pending|
|NAV-FR-009|Preserve renamed links.|4|src/model.ts, src/pages|V-NAV-FR-009|Future · unrun|Pending|
|NAV-FR-010|Separate availability from local completion.|1|src/model.ts, src/pages|V-NAV-FR-010 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|NAV-FR-011|Maintain exam-year versions.|1|src/model.ts, src/pages|V-NAV-FR-011 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|NAV-FR-012|Configure navigation menus.|2|src/model.ts, src/pages|V-NAV-FR-012|Future · unrun|Pending|
|UI-FR-001|Responsive institutional header.|1|src/components, src/style.css, public/reader.js|V-UI-FR-001 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-002|Original logo and exact brand.|1|src/components, src/style.css, public/reader.js|V-UI-FR-002 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-003|Desktop syllabus sidebar.|1|src/components, src/style.css, public/reader.js|V-UI-FR-003 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-004|Collapsible mobile navigation.|1|src/components, src/style.css, public/reader.js|V-UI-FR-004 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-005|Chapter contents with stable links.|1|src/components, src/style.css, public/reader.js|V-UI-FR-005 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-006|Light, dark and reading themes.|1|src/components, src/style.css, public/reader.js|V-UI-FR-006 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-007|Adjustable text size.|1|src/components, src/style.css, public/reader.js|V-UI-FR-007 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-008|Persistent preferences.|1|src/components, src/style.css, public/reader.js|V-UI-FR-008 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-009|Reading progress indication.|1|src/components, src/style.css, public/reader.js|V-UI-FR-009 · browser.mjs|TEST_REPORT · partial scope|Pending|
|UI-FR-010|Numbered equations, tables and figures.|1|src/components, src/style.css, public/reader.js|V-UI-FR-010 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-011|Print-friendly layouts.|1|src/components, src/style.css, public/reader.js|V-UI-FR-011 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-012|Full-screen simulations with exit.|7|src/components, src/style.css, public/reader.js|V-UI-FR-012|Future · unrun|Pending|
|UI-FR-013|Keyboard navigation.|1|src/components, src/style.css, public/reader.js|V-UI-FR-013 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-014|Mobile math handling.|1|src/components, src/style.css, public/reader.js|V-UI-FR-014 · browser.mjs|TEST_REPORT · candidate|Pending|
|UI-FR-015|Configurable branding and design tokens.|2|src/components, src/style.css, public/reader.js|V-UI-FR-015|Future · unrun|Pending|
|MATH-FR-001|Render inline and display LaTeX using KaTeX with trusted commands disabled.|1|src/model.ts, Lesson.astro|V-MATH-FR-001 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-002|Automatically number equations.|1|src/model.ts, Lesson.astro|V-MATH-FR-002 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-003|Resolve stable equation references independently of current numbering.|1|src/model.ts, Lesson.astro|V-MATH-FR-003 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-004|Support multi-step derivations with explanations.|1|src/model.ts, Lesson.astro|V-MATH-FR-004 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-005|Define variables and symbols.|1|src/model.ts, Lesson.astro|V-MATH-FR-005 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-006|Include SI units and dimensions.|1|src/model.ts, Lesson.astro|V-MATH-FR-006 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-007|Explain assumptions, range and applicability.|1|src/model.ts, Lesson.astro|V-MATH-FR-007 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-008|Render matrices, vectors and tensors.|3|src/model.ts, Lesson.astro|V-MATH-FR-008|Future · unrun|Pending|
|MATH-FR-009|Support integrals and differential equations.|1|src/model.ts, Lesson.astro|V-MATH-FR-009 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-010|Support piecewise forms.|3|src/model.ts, Lesson.astro|V-MATH-FR-010|Future · unrun|Pending|
|MATH-FR-011|Copy original LaTeX from a working control.|3|src/model.ts, Lesson.astro|V-MATH-FR-011|Future · unrun|Pending|
|MATH-FR-012|Keep formulas readable in print and PDF.|1|src/model.ts, Lesson.astro|V-MATH-FR-012 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|MATH-FR-013|Preserve accessible mathematical output and explanatory text.|1|src/model.ts, Lesson.astro|V-MATH-FR-013 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-014|Reject invalid or unsupported LaTeX with actionable locations.|1|src/model.ts, Lesson.astro|V-MATH-FR-014 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|MATH-FR-015|Reuse canonical formula records.|1|src/model.ts, Lesson.astro|V-MATH-FR-015 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|CMS-FR-001|Create lessons without webpage coding.|2|services/cms-auth|V-CMS-FR-001|Future · unrun|Pending|
|CMS-FR-002|Edit existing material.|2|services/cms-auth|V-CMS-FR-002|Future · unrun|Pending|
|CMS-FR-003|Reorder blocks.|2|services/cms-auth|V-CMS-FR-003|Future · unrun|Pending|
|CMS-FR-004|Duplicate blocks and chapters with fresh IDs.|2|services/cms-auth|V-CMS-FR-004|Future · unrun|Pending|
|CMS-FR-005|Synchronize visual and Markdown/LaTeX modes.|2|services/cms-auth|V-CMS-FR-005|Future · unrun|Pending|
|CMS-FR-006|Preview with the production renderer.|2|services/cms-auth|V-CMS-FR-006|Future · unrun|Pending|
|CMS-FR-007|Save unpublished drafts.|2|services/cms-auth|V-CMS-FR-007|Future · unrun|Pending|
|CMS-FR-008|Publish one or grouped changes.|2|services/cms-auth|V-CMS-FR-008|Future · unrun|Pending|
|CMS-FR-009|Bulk-import structured packages with dry run and item errors.|2|services/cms-auth|V-CMS-FR-009|Future · unrun|Pending|
|CMS-FR-010|Export portable content.|2|services/cms-auth|V-CMS-FR-010|Future · unrun|Pending|
|CMS-FR-011|Validate before publication.|2|services/cms-auth|V-CMS-FR-011|Future · unrun|Pending|
|CMS-FR-012|Track revisions.|2|services/cms-auth|V-CMS-FR-012|Future · unrun|Pending|
|CMS-FR-013|Restore reviewed previous versions.|2|services/cms-auth|V-CMS-FR-013|Future · unrun|Pending|
|CMS-FR-014|Manage reusable components.|2|services/cms-auth|V-CMS-FR-014|Future · unrun|Pending|
|CMS-FR-015|Configure appearance.|2|services/cms-auth|V-CMS-FR-015|Future · unrun|Pending|
|CMS-FR-016|Detect concurrent edits against the base revision and preserve both versions.|2|services/cms-auth|V-CMS-FR-016|Future · unrun|Pending|
|CMS-FR-017|Support additional authorized editors.|2|services/cms-auth|V-CMS-FR-017|Future · unrun|Pending|
|CMS-FR-018|Show true deployment outcomes.|2|services/cms-auth|V-CMS-FR-018|Future · unrun|Pending|
|CMS-FR-019|Prevent duplicate IDs and unresolved references.|2|services/cms-auth|V-CMS-FR-019|Future · unrun|Pending|
|CMS-FR-020|Leave scheduled publishing as an optional future enhancement without inactive controls.|2|services/cms-auth|V-CMS-FR-020|Future · unrun|Pending|
|SIM-FR-001|Maintain a reusable registry.|7|src/simulations|V-SIM-FR-001|Future · unrun|Pending|
|SIM-FR-002|Embed in multiple chapters.|7|src/simulations|V-SIM-FR-002|Future · unrun|Pending|
|SIM-FR-003|Configure defaults through the CMS.|7|src/simulations|V-SIM-FR-003|Future · unrun|Pending|
|SIM-FR-004|Validate ranges, dimensions and invalid physical states.|7|src/simulations|V-SIM-FR-004|Future · unrun|Pending|
|SIM-FR-005|Reset to documented defaults.|7|src/simulations|V-SIM-FR-005|Future · unrun|Pending|
|SIM-FR-006|Label units.|7|src/simulations|V-SIM-FR-006|Future · unrun|Pending|
|SIM-FR-007|Update parameters interactively.|7|src/simulations|V-SIM-FR-007|Future · unrun|Pending|
|SIM-FR-008|Pause and resume time-dependent models.|7|src/simulations|V-SIM-FR-008|Future · unrun|Pending|
|SIM-FR-009|Explore 2D plots.|7|src/simulations|V-SIM-FR-009|Future · unrun|Pending|
|SIM-FR-010|Operate accessible 3D camera controls.|7|src/simulations|V-SIM-FR-010|Future · unrun|Pending|
|SIM-FR-011|Export results to CSV or JSON.|7|src/simulations|V-SIM-FR-011|Future · unrun|Pending|
|SIM-FR-012|Export visual results where applicable.|7|src/simulations|V-SIM-FR-012|Future · unrun|Pending|
|SIM-FR-013|Show governing equations.|7|src/simulations|V-SIM-FR-013|Future · unrun|Pending|
|SIM-FR-014|State assumptions and limitations.|7|src/simulations|V-SIM-FR-014|Future · unrun|Pending|
|SIM-FR-015|Support touch.|7|src/simulations|V-SIM-FR-015|Future · unrun|Pending|
|SIM-FR-016|Offload expensive work.|7|src/simulations|V-SIM-FR-016|Future · unrun|Pending|
|SIM-FR-017|Provide WebGL fallback.|7|src/simulations|V-SIM-FR-017|Future · unrun|Pending|
|SIM-FR-018|Support downloaded compatible modules without network.|7|src/simulations|V-SIM-FR-018|Future · unrun|Pending|
|SIM-FR-019|Include benchmark tests for every model.|7|src/simulations|V-SIM-FR-019|Future · unrun|Pending|
|SIM-FR-020|Distinguish approximate educational models from validated results. Never present the platform as certified design, operational or flight-safety software.|7|src/simulations|V-SIM-FR-020|Future · unrun|Pending|
|PRAC-FR-001|Filter by hierarchy.|5|src/engines/practice|V-PRAC-FR-001|Future · unrun|Pending|
|PRAC-FR-002|Filter by difficulty.|5|src/engines/practice|V-PRAC-FR-002|Future · unrun|Pending|
|PRAC-FR-003|Randomize sets.|5|src/engines/practice|V-PRAC-FR-003|Future · unrun|Pending|
|PRAC-FR-004|Avoid unintended duplicates.|5|src/engines/practice|V-PRAC-FR-004|Future · unrun|Pending|
|PRAC-FR-005|Reveal hints progressively.|1|src/components/Check.astro|V-PRAC-FR-005 · browser.mjs|TEST_REPORT · partial scope|Pending|
|PRAC-FR-006|Provide detailed worked solutions.|1|src/components/Check.astro|V-PRAC-FR-006 · browser.mjs|TEST_REPORT · partial scope|Pending|
|PRAC-FR-007|Record local attempts.|5|src/engines/practice|V-PRAC-FR-007|Future · unrun|Pending|
|PRAC-FR-008|Bookmark questions.|5|src/engines/practice|V-PRAC-FR-008|Future · unrun|Pending|
|PRAC-FR-009|Recommend weak topics using adequate samples.|5|src/engines/practice|V-PRAC-FR-009|Future · unrun|Pending|
|PRAC-FR-010|Practice offline.|9|src/engines/practice|V-PRAC-FR-010|Future · unrun|Pending|
|PRAC-FR-011|Resume interrupted sessions.|5|src/engines/practice|V-PRAC-FR-011|Future · unrun|Pending|
|PRAC-FR-012|Reproduce seeded selection and option order.|5|src/engines/practice|V-PRAC-FR-012|Future · unrun|Pending|
|PRAC-FR-013|Report insufficient availability and offer valid alternatives.|5|src/engines/practice|V-PRAC-FR-013|Future · unrun|Pending|
|PRAC-FR-014|Import JSON and CSV in bulk with preview and row-level errors.|5|src/engines/practice|V-PRAC-FR-014|Future · unrun|Pending|
|PRAC-FR-015|Validate answers, options, explanations and scoring before publication.|5|src/engines/practice|V-PRAC-FR-015|Future · unrun|Pending|
|EXAM-FR-001|Configure versioned profiles.|6|src/engines/examination|V-EXAM-FR-001|Future · unrun|Pending|
|EXAM-FR-002|Display instructions before starting.|6|src/engines/examination|V-EXAM-FR-002|Future · unrun|Pending|
|EXAM-FR-003|Persist the countdown deadline.|6|src/engines/examination|V-EXAM-FR-003|Future · unrun|Pending|
|EXAM-FR-004|Finalize expired attempts automatically.|6|src/engines/examination|V-EXAM-FR-004|Future · unrun|Pending|
|EXAM-FR-005|Support MCQ, MSQ and NAT.|6|src/engines/examination|V-EXAM-FR-005|Future · unrun|Pending|
|EXAM-FR-006|Navigate sections.|6|src/engines/examination|V-EXAM-FR-006|Future · unrun|Pending|
|EXAM-FR-007|Provide a question palette.|6|src/engines/examination|V-EXAM-FR-007|Future · unrun|Pending|
|EXAM-FR-008|Maintain visit status.|6|src/engines/examination|V-EXAM-FR-008|Future · unrun|Pending|
|EXAM-FR-009|Save and clear responses.|6|src/engines/examination|V-EXAM-FR-009|Future · unrun|Pending|
|EXAM-FR-010|Mark for review and revisit.|6|src/engines/examination|V-EXAM-FR-010|Future · unrun|Pending|
|EXAM-FR-011|Provide a scientific calculator.|6|src/engines/examination|V-EXAM-FR-011|Future · unrun|Pending|
|EXAM-FR-012|Provide a numerical keypad.|6|src/engines/examination|V-EXAM-FR-012|Future · unrun|Pending|
|EXAM-FR-013|Render math, diagrams and tables.|6|src/engines/examination|V-EXAM-FR-013|Future · unrun|Pending|
|EXAM-FR-014|Persist attempts locally.|6|src/engines/examination|V-EXAM-FR-014|Future · unrun|Pending|
|EXAM-FR-015|Recover after interruption.|6|src/engines/examination|V-EXAM-FR-015|Future · unrun|Pending|
|EXAM-FR-016|Confirm early submission.|6|src/engines/examination|V-EXAM-FR-016|Future · unrun|Pending|
|EXAM-FR-017|Finalize exactly once.|6|src/engines/examination|V-EXAM-FR-017|Future · unrun|Pending|
|EXAM-FR-018|Apply verified marking rules.|6|src/engines/examination|V-EXAM-FR-018|Future · unrun|Pending|
|EXAM-FR-019|Calculate subject and topic results.|6|src/engines/examination|V-EXAM-FR-019|Future · unrun|Pending|
|EXAM-FR-020|Explain solutions after submission.|6|src/engines/examination|V-EXAM-FR-020|Future · unrun|Pending|
|EXAM-FR-021|Export results.|6|src/engines/examination|V-EXAM-FR-021|Future · unrun|Pending|
|EXAM-FR-022|Run downloaded exams offline.|9|src/engines/examination|V-EXAM-FR-022|Future · unrun|Pending|
|EXAM-FR-023|Configure question order.|6|src/engines/examination|V-EXAM-FR-023|Future · unrun|Pending|
|EXAM-FR-024|Retain the exam version used.|6|src/engines/examination|V-EXAM-FR-024|Future · unrun|Pending|
|EXAM-FR-025|Provide usable mobile layouts.|6|src/engines/examination|V-EXAM-FR-025|Future · unrun|Pending|
|DATA-FR-001|Automatically persist progress.|4|src/storage|V-DATA-FR-001|Future · unrun|Pending|
|DATA-FR-002|Save active examination state.|4|src/storage|V-DATA-FR-002|Future · unrun|Pending|
|DATA-FR-003|Export the full portable profile.|4|src/storage|V-DATA-FR-003|Future · unrun|Pending|
|DATA-FR-004|Import valid backups.|4|src/storage|V-DATA-FR-004|Future · unrun|Pending|
|DATA-FR-005|Validate schema before changes.|4|src/storage|V-DATA-FR-005|Future · unrun|Pending|
|DATA-FR-006|Offer replace and merge.|4|src/storage|V-DATA-FR-006|Future · unrun|Pending|
|DATA-FR-007|Prevent duplicate attempts.|4|src/storage|V-DATA-FR-007|Future · unrun|Pending|
|DATA-FR-008|Migrate older versions.|4|src/storage|V-DATA-FR-008|Future · unrun|Pending|
|DATA-FR-009|Show last successful backup action accurately.|4|src/storage|V-DATA-FR-009|Future · unrun|Pending|
|DATA-FR-010|Provide backup reminders.|4|src/storage|V-DATA-FR-010|Future · unrun|Pending|
|DATA-FR-011|Allow confirmed local data deletion.|4|src/storage|V-DATA-FR-011|Future · unrun|Pending|
|DATA-FR-012|Handle quota errors without silent loss.|4|src/storage|V-DATA-FR-012|Future · unrun|Pending|
|DATA-FR-013|Warn when persistence is unavailable.|4|src/storage|V-DATA-FR-013|Future · unrun|Pending|
|DATA-FR-014|Preserve historical outcomes through content revisions.|4|src/storage|V-DATA-FR-014|Future · unrun|Pending|
|SEARCH-FR-001|Full-text search.|8|src/engines/search|V-SEARCH-FR-001|Future · unrun|Pending|
|SEARCH-FR-002|Programme and subject filtering.|8|src/engines/search|V-SEARCH-FR-002|Future · unrun|Pending|
|SEARCH-FR-003|Content type filtering.|8|src/engines/search|V-SEARCH-FR-003|Future · unrun|Pending|
|SEARCH-FR-004|Safe matching highlights.|8|src/engines/search|V-SEARCH-FR-004|Future · unrun|Pending|
|SEARCH-FR-005|Deep links to relevant sections.|8|src/engines/search|V-SEARCH-FR-005|Future · unrun|Pending|
|SEARCH-FR-006|Engineering abbreviations and synonyms.|8|src/engines/search|V-SEARCH-FR-006|Future · unrun|Pending|
|SEARCH-FR-007|Rebuild on publication.|8|src/engines/search|V-SEARCH-FR-007|Future · unrun|Pending|
|SEARCH-FR-008|Exclude unpublished records.|8|src/engines/search|V-SEARCH-FR-008|Future · unrun|Pending|
|SEARCH-FR-009|Support mathematical symbol aliases.|8|src/engines/search|V-SEARCH-FR-009|Future · unrun|Pending|
|SEARCH-FR-010|Search downloaded content offline.|9|src/engines/search|V-SEARCH-FR-010|Future · unrun|Pending|
|OFF-FR-001|Provide application manifest.|9|src/engines/offline|V-OFF-FR-001|Future · unrun|Pending|
|OFF-FR-002|Cache a versioned shell.|9|src/engines/offline|V-OFF-FR-002|Future · unrun|Pending|
|OFF-FR-003|Download selected subjects.|9|src/engines/offline|V-OFF-FR-003|Future · unrun|Pending|
|OFF-FR-004|Estimate bytes.|9|src/engines/offline|V-OFF-FR-004|Future · unrun|Pending|
|OFF-FR-005|Show available storage where supported.|9|src/engines/offline|V-OFF-FR-005|Future · unrun|Pending|
|OFF-FR-006|Read chapters offline.|9|src/engines/offline|V-OFF-FR-006|Future · unrun|Pending|
|OFF-FR-007|Practice offline.|9|src/engines/offline|V-OFF-FR-007|Future · unrun|Pending|
|OFF-FR-008|Run compatible exams offline.|9|src/engines/offline|V-OFF-FR-008|Future · unrun|Pending|
|OFF-FR-009|Run compatible simulations offline.|9|src/engines/offline|V-OFF-FR-009|Future · unrun|Pending|
|OFF-FR-010|Detect updates.|9|src/engines/offline|V-OFF-FR-010|Future · unrun|Pending|
|OFF-FR-011|Preserve the prior package on failure.|9|src/engines/offline|V-OFF-FR-011|Future · unrun|Pending|
|OFF-FR-012|Remove individual packages without deleting learning records.|9|src/engines/offline|V-OFF-FR-012|Future · unrun|Pending|
|OFF-FR-013|Identify online-only resources.|9|src/engines/offline|V-OFF-FR-013|Future · unrun|Pending|
|OFF-FR-014|Maintain progress offline.|9|src/engines/offline|V-OFF-FR-014|Future · unrun|Pending|
|OFF-FR-015|Verify integrity and handle interrupted downloads.|9|src/engines/offline|V-OFF-FR-015|Future · unrun|Pending|
|SEC-NFR-001|HTTPS everywhere.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-001 · core.test.ts / build.mjs|Hosted verification pending|Pending|
|SEC-NFR-002|No committed credentials, secret-bearing archives or tokens in logs.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-002 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|SEC-NFR-003|Store secrets in protected service settings.|2|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-003|Future · unrun|Pending|
|SEC-NFR-004|Enforce administrative permissions server-side.|2|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-004|Future · unrun|Pending|
|SEC-NFR-005|Sanitize rich text and Markdown.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-005 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|SEC-NFR-006|Escape rendered input and prevent XSS.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-006 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|SEC-NFR-007|Restrict executable embeds, frames and external scripts.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-007 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|SEC-NFR-008|Validate imported JSON and CSV, including spreadsheet formula injection protections on export.|5|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-008|Future · unrun|Pending|
|SEC-NFR-009|Enforce upload types, signatures, limits and safe archive extraction.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-009 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|SEC-NFR-010|Sanitize or safely isolate SVG, reject active or remote content.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-010 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|SEC-NFR-011|Set and test a restrictive Content Security Policy compatible with math, fonts, workers and consented video.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-011 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|SEC-NFR-012|Prohibit execution of arbitrary expressions or CMS code.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-012 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|SEC-NFR-013|Validate schemes, URLs and redirect targets.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-013 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|SEC-NFR-014|Restrict cross-origin service requests. CORS alone is insufficient authorization.|2|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-014|Future · unrun|Pending|
|SEC-NFR-015|Rate limit feedback and control abuse.|10|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-015|Future · unrun|Pending|
|SEC-NFR-016|Audit dependencies and review updates.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-016 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|SEC-NFR-017|Protect production changes with review and validated builds. Use an owner-controlled merge process when paid controls are unavailable.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-017 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|SEC-NFR-018|Preserve recoverable releases.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-018 · core.test.ts / build.mjs|TEST_REPORT · partial scope|Pending|
|SEC-NFR-019|Verify offline package identity and integrity.|9|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-019|Future · unrun|Pending|
|SEC-NFR-020|Prevent draft publication through every output route.|1|public/_headers, src/model.ts, scripts/build.mjs|V-SEC-NFR-020 · core.test.ts / build.mjs|TEST_REPORT · candidate|Pending|
|FB-FR-001|Report an error from a specific page or item.|10|services/feedback|V-FB-FR-001|Future · unrun|Pending|
|FB-FR-002|Accept suggestions and corrections.|10|services/feedback|V-FB-FR-002|Future · unrun|Pending|
|FB-FR-003|Validate category, description, consent and all optional fields server-side.|10|services/feedback|V-FB-FR-003|Future · unrun|Pending|
|FB-FR-004|Add abuse protection such as server-validated Turnstile where viable.|10|services/feedback|V-FB-FR-004|Future · unrun|Pending|
|FB-FR-005|Store feedback privately in D1 via a Worker.|10|services/feedback|V-FB-FR-005|Future · unrun|Pending|
|FB-FR-006|Provide authorized administration and deletion.|10|services/feedback|V-FB-FR-006|Future · unrun|Pending|
|FB-FR-007|Track open, reviewed and resolved states.|10|services/feedback|V-FB-FR-007|Future · unrun|Pending|
|FB-FR-008|Respect quotas with bounded requests and storage.|10|services/feedback|V-FB-FR-008|Future · unrun|Pending|
|FB-FR-009|Give honest failure, retry and fallback guidance.|10|services/feedback|V-FB-FR-009|Future · unrun|Pending|
|FB-FR-010|Support configurable retention.|10|services/feedback|V-FB-FR-010|Future · unrun|Pending|
|PERF-NFR-001|Deliver static lessons via CDN.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-001 · browser.mjs|Hosted verification pending|Pending|
|PERF-NFR-002|Aim below 500 KB transferred on first ordinary chapter load excluding optional media. Report fonts and math costs.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-002 · browser.mjs|TEST_REPORT · candidate|Pending|
|PERF-NFR-003|Measure LCP.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-003 · browser.mjs|TEST_REPORT · candidate|Pending|
|PERF-NFR-004|Measure interaction responsiveness and report INP only when measurable.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-004 · browser.mjs|TEST_REPORT · partial scope|Pending|
|PERF-NFR-005|Measure layout shifts.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-005 · browser.mjs|TEST_REPORT · candidate|Pending|
|PERF-NFR-006|Lazy-load nonessential imagery.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-006 · browser.mjs|TEST_REPORT · candidate|Pending|
|PERF-NFR-007|Load simulation code on demand.|7|src/style.css, scripts/browser.mjs|V-PERF-NFR-007|Future · unrun|Pending|
|PERF-NFR-008|Keep heavy computation off the main thread.|7|src/style.css, scripts/browser.mjs|V-PERF-NFR-008|Future · unrun|Pending|
|PERF-NFR-009|Keep exam inputs responsive.|6|src/style.css, scripts/browser.mjs|V-PERF-NFR-009|Future · unrun|Pending|
|PERF-NFR-010|Optimize asset formats.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-010 · browser.mjs|TEST_REPORT · candidate|Pending|
|PERF-NFR-011|Minimize third-party scripts.|1|src/style.css, scripts/browser.mjs|V-PERF-NFR-011 · browser.mjs|TEST_REPORT · candidate|Pending|
|PERF-NFR-012|Partition question banks and load incrementally.|5|src/style.css, scripts/browser.mjs|V-PERF-NFR-012|Future · unrun|Pending|
|ACC-NFR-001|Semantic landmarks and headings.|1|src/components, src/style.css|V-ACC-NFR-001 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-002|Full keyboard operation.|1|src/components, src/style.css|V-ACC-NFR-002 · browser.mjs|TEST_REPORT · partial scope|Pending|
|ACC-NFR-003|Visible focus.|1|src/components, src/style.css|V-ACC-NFR-003 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-004|Meaningful image alternatives.|1|src/components, src/style.css|V-ACC-NFR-004 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-005|Accessible equations.|1|src/components, src/style.css|V-ACC-NFR-005 · browser.mjs|TEST_REPORT · partial scope|Pending|
|ACC-NFR-006|Measured contrast in all themes.|1|src/components, src/style.css|V-ACC-NFR-006 · browser.mjs|TEST_REPORT · partial scope|Pending|
|ACC-NFR-007|Adjustable typography.|1|src/components, src/style.css|V-ACC-NFR-007 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-008|Zoom and reflow.|1|src/components, src/style.css|V-ACC-NFR-008 · browser.mjs|TEST_REPORT · partial scope|Pending|
|ACC-NFR-009|Reduced motion.|1|src/components, src/style.css|V-ACC-NFR-009 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-010|Non-colour status cues.|1|src/components, src/style.css|V-ACC-NFR-010 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-011|Proper form labels.|1|src/components, src/style.css|V-ACC-NFR-011 · browser.mjs|TEST_REPORT · candidate|Pending|
|ACC-NFR-012|Descriptive errors and announcements.|1|src/components, src/style.css|V-ACC-NFR-012 · browser.mjs|TEST_REPORT · partial scope|Pending|
|ACC-NFR-013|Accessible exam palette, timer and keypad.|6|src/components, src/style.css|V-ACC-NFR-013|Future · unrun|Pending|
|ACC-NFR-014|Textual alternatives for essential simulations.|7|src/components, src/style.css|V-ACC-NFR-014|Future · unrun|Pending|
|ACC-NFR-015|Avoid page-wide horizontal scrolling.|1|src/components, src/style.css|V-ACC-NFR-015 · browser.mjs|TEST_REPORT · candidate|Pending|
|REL-NFR-001|Preserve last successful deployment.|1|public/reader.js, scripts/build.mjs|V-REL-NFR-001 · release.yml|Hosted verification pending|Pending|
|REL-NFR-002|Validate before release.|1|public/reader.js, scripts/build.mjs|V-REL-NFR-002 · release.yml|TEST_REPORT · candidate|Pending|
|REL-NFR-003|Recover interrupted exam attempts.|6|public/reader.js, scripts/build.mjs|V-REL-NFR-003|Future · unrun|Pending|
|REL-NFR-004|Handle browser storage failures.|1|public/reader.js, scripts/build.mjs|V-REL-NFR-004 · release.yml|TEST_REPORT · candidate|Pending|
|REL-NFR-005|Provide meaningful errors.|1|public/reader.js, scripts/build.mjs|V-REL-NFR-005 · release.yml|TEST_REPORT · partial scope|Pending|
|REL-NFR-006|Isolate simulation faults from chapters.|7|public/reader.js, scripts/build.mjs|V-REL-NFR-006|Future · unrun|Pending|
|MAINT-NFR-001|Keep modules independent.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-001 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-002|Document interfaces.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-002 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-003|Use strict TypeScript.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-003 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-004|Commit deterministic lockfiles.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-004 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-005|Maintain automated regressions.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-005 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-006|Version schemas and migrations.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-006 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-007|Minimize framework dependencies.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-007 · release.yml|TEST_REPORT · candidate|Pending|
|MAINT-NFR-008|Record material architectural decisions and tradeoffs.|1|package-lock.json, tsconfig.json, docs|V-MAINT-NFR-008 · release.yml|TEST_REPORT · candidate|Pending|

## Additional decisions and obligations

|ID|Outcome|Phase|Path|Test and evidence|Decision|
|---|---|---|---|---|---|
|D-001|Empty base, one phase per decision|1|AGENTS.md|V-D001 · Archive and state review|Baseline, acceptance pending|
|D-002|Free, English, browser-only|1|INSTALL.md|V-D002 · Local viewer and transfer, hosted pending|Baseline, acceptance pending|
|D-003|No public drafts, separate consent|1|approvals.json|V-D003 · fixture.mjs|Baseline, acceptance pending|
|D-004|Syllabus reconciliation and caveats|1|docs/inventory-2027.json|V-D004 · review.json|Baseline, acceptance pending|
|D-005|One complete chapter, six levels|1|src/content/lesson.json|V-D005 · browser.json|Baseline, acceptance pending|
|D-006|Numerical tolerance and sign|1|src/science.ts|V-D006 · science.json|Baseline, acceptance pending|
|D-007|Desktop, mobile, print evidence|1|docs/evidence|V-D007 · TEST_REPORT|Baseline, acceptance pending|
|D-008|Two archives with exact equivalence|1|scripts/package.py|V-D008 · External release receipt|Baseline, acceptance pending|
|D-009|Preserve master and risk register|1|docs|V-D009 · Baseline byte comparison|Baseline, acceptance pending|
|D-010|Updates and recovery|1|ROLLBACK.md|V-D010 · Local fixture, host pending|Baseline, acceptance pending|
|D-011|Private content review sequence|1|INSTALL.md|V-D011 · Owner pending|Baseline, acceptance pending|
|D-012|No trackers, rights ungranted|1|docs/SECURITY.md|V-D012 · Manual review|Baseline, acceptance pending|
|D-013|Evaluate two CMS options only after approval|2|docs/ADR-001-CMS.md|V-D013 · Future prototype|Baseline, acceptance pending|
|D-014|Architecture changes require owner approval|1|docs/ARCHITECTURE.md|V-D014 · Baseline inspection|Baseline, acceptance pending|

## Paragraph crosswalk

Each locator references a binding paragraph or table row by line in the immutable brief. Its text is the expected outcome. P1 implementation and evidence are scoped by the detailed records above. Later checks are assigned to their phase.

|ID|Master line and cue|Phase|Review path|Test and state|Owner|
|---|---|---|---|---|---|
|OB-004|L4 **Master Project Specification v1.0 · SRS and system desig…|1|ACCEPTANCE_CRITERIA.md|V-OB-004 · Review required|Pending|
|OB-008|L8 Astra, act as the lead software engineer, educational desi…|1|ACCEPTANCE_CRITERIA.md|V-OB-008 · Review required|Pending|
|OB-010|L10 **First assignment — build Phase 1 only, release v0.1.0.**…|1|ACCEPTANCE_CRITERIA.md|V-OB-010 · Review required|Pending|
|OB-012|L12 On a later run, read the most recent owner-supplied reposi…|1|ACCEPTANCE_CRITERIA.md|V-OB-012 · Review required|Pending|
|OB-016|L16 1. Use one development phase per approval. Announce the ph…|1|ACCEPTANCE_CRITERIA.md|V-OB-016 · Review required|Pending|
|OB-017|L17 2. The owner works **entirely in a browser**. Provide a pa…|1|ACCEPTANCE_CRITERIA.md|V-OB-017 · Review required|Pending|
|OB-018|L18 3. Keep additional expenditure at ₹0 within free quotas. N…|1|ACCEPTANCE_CRITERIA.md|V-OB-018 · Review required|Pending|
|OB-019|L19 4. The owner delegates the choice between customized Decap…|1|ACCEPTANCE_CRITERIA.md|V-OB-019 · Review required|Pending|
|OB-020|L20 5. Preserve the complete roadmap. Ship only working contro…|1|ACCEPTANCE_CRITERIA.md|V-OB-020 · Review required|Pending|
|OB-021|L21 6. Content follows **Save draft → Preview → Validate → Own…|1|ACCEPTANCE_CRITERIA.md|V-OB-021 · Review required|Pending|
|OB-022|L22 7. Conduct comprehensive automated, scientific, defensive …|1|ACCEPTANCE_CRITERIA.md|V-OB-022 · Review required|Pending|
|OB-023|L23 8. Every release includes two distinct downloadable archiv…|1|ACCEPTANCE_CRITERIA.md|V-OB-023 · Review required|Pending|
|OB-024|L24 9. Treat referenced pages, imported material, repository c…|1|ACCEPTANCE_CRITERIA.md|V-OB-024 · Review required|Pending|
|OB-025|L25 10. Keep the owner informed in plain English. Explain what…|1|ACCEPTANCE_CRITERIA.md|V-OB-025 · Review required|Pending|
|OB-029|L29 Build an original, responsive, static Astro and strict Typ…|1|ACCEPTANCE_CRITERIA.md|V-OB-029 · Review required|Pending|
|OB-031|L31 - A functional home page, programme overview, all seven su…|1|ACCEPTANCE_CRITERIA.md|V-OB-031 · Review required|Pending|
|OB-032|L32 - A versioned, machine-readable syllabus with official sou…|1|ACCEPTANCE_CRITERIA.md|V-OB-032 · Review required|Pending|
|OB-033|L33 - The chapter in section 3. Use tested reusable components…|1|ACCEPTANCE_CRITERIA.md|V-OB-033 · Review required|Pending|
|OB-034|L34 - A complete reading route and navigation logic. With only…|1|ACCEPTANCE_CRITERIA.md|V-OB-034 · Review required|Pending|
|OB-035|L35 - Repository-ready documentation, locked dependencies, mac…|1|ACCEPTANCE_CRITERIA.md|V-OB-035 · Review required|Pending|
|OB-036|L36 - Verify the site on desktop and mobile, check all links a…|1|ACCEPTANCE_CRITERIA.md|V-OB-036 · Review required|Pending|
|OB-037|L37 - Prepare the reviewed candidate for browser deployment. U…|1|ACCEPTANCE_CRITERIA.md|V-OB-037 · Review required|Pending|
|OB-039|L39 Include two distinct test paths. The private candidate sho…|1|ACCEPTANCE_CRITERIA.md|V-OB-039 · Review required|Pending|
|OB-041|L41 The Phase 1 gate is satisfied only when another person can…|1|ACCEPTANCE_CRITERIA.md|V-OB-041 · Review required|Pending|
|OB-045|L45 Use **GATE 2027 AE and common GA** as the initial versione…|1|ACCEPTANCE_CRITERIA.md|V-OB-045 · Review required|Pending|
|OB-047|L47 - [Official GATE 2027 syllabus index](https://gate2027.iit…|1|ACCEPTANCE_CRITERIA.md|V-OB-047 · Review required|Pending|
|OB-048|L48 - [Aerospace Engineering syllabus, 3 pages](https://gate20…|1|ACCEPTANCE_CRITERIA.md|V-OB-048 · Review required|Pending|
|OB-049|L49 - [General Aptitude syllabus, 1 page](https://gate2027.iit…|1|ACCEPTANCE_CRITERIA.md|V-OB-049 · Review required|Pending|
|OB-050|L50 - [Official paper pattern](https://gate2027.iitm.ac.in/que…|1|ACCEPTANCE_CRITERIA.md|V-OB-050 · Review required|Pending|
|OB-052|L52 Read each page, including subjects spanning page breaks. P…|1|ACCEPTANCE_CRITERIA.md|V-OB-052 · Review required|Pending|
|OB-054|L54 The student tree contains General Aptitude, Engineering Ma…|1|ACCEPTANCE_CRITERIA.md|V-OB-054 · Review required|Pending|
|OB-056|L56 Use this cross-check to detect major gaps, then reconcile …|1|ACCEPTANCE_CRITERIA.md|V-OB-056 · Review required|Pending|
|OB-058|L58   Student path   Coverage checks  …|1|ACCEPTANCE_CRITERIA.md|V-OB-058 · Review required|Pending|
|OB-060|L60   General Aptitude   Verbal skills, interpretation and num…|1|ACCEPTANCE_CRITERIA.md|V-OB-060 · Review required|Pending|
|OB-061|L61   Engineering Mathematics   Algebra, single and multivaria…|1|ACCEPTANCE_CRITERIA.md|V-OB-061 · Review required|Pending|
|OB-062|L62   Flight Mechanics   Atmosphere, configuration, instrument…|1|ACCEPTANCE_CRITERIA.md|V-OB-062 · Review required|Pending|
|OB-063|L63   Space Dynamics   Central forces, orbital geometry and la…|1|ACCEPTANCE_CRITERIA.md|V-OB-063 · Review required|Pending|
|OB-064|L64   Aerodynamics   Kinematics, conservation, scaling, viscos…|1|ACCEPTANCE_CRITERIA.md|V-OB-064 · Review required|Pending|
|OB-065|L65   Structures   Material response, axial and transverse loa…|1|ACCEPTANCE_CRITERIA.md|V-OB-065 · Review required|Pending|
|OB-066|L66   Propulsion   Thermodynamics, cycles, engine variants and…|1|ACCEPTANCE_CRITERIA.md|V-OB-066 · Review required|Pending|
|OB-068|L68 Output src/content/syllabi/gate-ae/2027.json, a separately…|1|ACCEPTANCE_CRITERIA.md|V-OB-068 · Review required|Pending|
|OB-070|L70 Report syllabus mapping coverage and published lesson cove…|1|ACCEPTANCE_CRITERIA.md|V-OB-070 · Review required|Pending|
|OB-074|L74 Use **Thin Airfoil Theory — Lift, Camber and Zero-Lift Ang…|1|ACCEPTANCE_CRITERIA.md|V-OB-074 · Review required|Pending|
|OB-076|L76 Write original English teaching material with coherent phy…|1|ACCEPTANCE_CRITERIA.md|V-OB-076 · Review required|Pending|
|OB-078|L78 Develop the derivation from inviscid potential flow, tange…|1|ACCEPTANCE_CRITERIA.md|V-OB-078 · Review required|Pending|
|OB-080|L80 Test the independent relation c_l = 2π(α − α_L0) with radi…|1|ACCEPTANCE_CRITERIA.md|V-OB-080 · Review required|Pending|
|OB-082|L82 Teach at six selectable levels as specified in section 6. …|1|ACCEPTANCE_CRITERIA.md|V-OB-082 · Review required|Pending|
|OB-086|L86 Create a free, advertisement-free, independent educational…|1|ACCEPTANCE_CRITERIA.md|V-OB-086 · Review required|Pending|
|OB-088|L88 Students read, practice, attempt non-proctored exams, expo…|1|ACCEPTANCE_CRITERIA.md|V-OB-088 · Review required|Pending|
|OB-090|L90 Use Programme → Subject → Module → Chapter → Topic → Subto…|1|ACCEPTANCE_CRITERIA.md|V-OB-090 · Review required|Pending|
|OB-094|L94   /   Mission, announcements, programmes, available learni…|1|ACCEPTANCE_CRITERIA.md|V-OB-094 · Review required|Pending|
|OB-095|L95   /learn/   Programme and year selection, expandable sylla…|1|ACCEPTANCE_CRITERIA.md|V-OB-095 · Review required|Pending|
|OB-096|L96   /formulas/   Formula encyclopedia, derivations, constant…|1|ACCEPTANCE_CRITERIA.md|V-OB-096 · Review required|Pending|
|OB-097|L97   /laboratory/   Calculators, plots, 2D and 3D simulations…|1|ACCEPTANCE_CRITERIA.md|V-OB-097 · Review required|Pending|
|OB-098|L98   /practice/   Filters, questions, flashcards, previous pa…|1|ACCEPTANCE_CRITERIA.md|V-OB-098 · Review required|Pending|
|OB-099|L99   /examinations/   Instructions, mock, past, sectional and…|1|ACCEPTANCE_CRITERIA.md|V-OB-099 · Review required|Pending|
|OB-100|L100   /resources/   PDFs, papers, transcripts, tables, charts,…|1|ACCEPTANCE_CRITERIA.md|V-OB-100 · Review required|Pending|
|OB-101|L101   /my-learning/   Local dashboard, progress, bookmarks, pe…|1|ACCEPTANCE_CRITERIA.md|V-OB-101 · Review required|Pending|
|OB-102|L102   /about/ and /feedback/   About, contact, error reporting…|1|ACCEPTANCE_CRITERIA.md|V-OB-102 · Review required|Pending|
|OB-103|L103   /admin/   Restricted browser studio, editing, review, ad…|1|ACCEPTANCE_CRITERIA.md|V-OB-103 · Review required|Pending|
|OB-107|L107 Preserve all 232 original requirement IDs in the repositor…|1|ACCEPTANCE_CRITERIA.md|V-OB-107 · Review required|Pending|
|OB-126|L126 Use [this SEBI reading chapter](https://investor.sebi.gov.…|1|ACCEPTANCE_CRITERIA.md|V-OB-126 · Review required|Pending|
|OB-128|L128 Use a restrained institutional masthead, skip link, text-s…|1|ACCEPTANCE_CRITERIA.md|V-OB-128 · Review required|Pending|
|OB-130|L130 Proposed editable theme tokens, subject to measured contra…|1|ACCEPTANCE_CRITERIA.md|V-OB-130 · Review required|Pending|
|OB-132|L132   Mode   Background   Text   Surface   Accent and detail  …|1|ACCEPTANCE_CRITERIA.md|V-OB-132 · Review required|Pending|
|OB-134|L134   Light   #FFFFFF   #24313D   #F1F5F8   #173451 primary, #…|1|ACCEPTANCE_CRITERIA.md|V-OB-134 · Review required|Pending|
|OB-135|L135   Dark   #101820   #DCE5EC   #1D2A36   #82B2DD links, #304…|1|ACCEPTANCE_CRITERIA.md|V-OB-135 · Review required|Pending|
|OB-136|L136   Reading   #F6F0E3   #403B33   #EDE4D2   #526B78 accents …|1|ACCEPTANCE_CRITERIA.md|V-OB-136 · Review required|Pending|
|OB-138|L138 Prefer self-hosted, appropriately licensed Noto Serif head…|1|ACCEPTANCE_CRITERIA.md|V-OB-138 · Review required|Pending|
|OB-160|L160 Offer levels L0 Foundation, L1 Beginner, L2 Undergraduate,…|1|ACCEPTANCE_CRITERIA.md|V-OB-160 · Review required|Pending|
|OB-162|L162 Support this optional, reorderable chapter sequence. Intro…|1|ACCEPTANCE_CRITERIA.md|V-OB-162 · Review required|Pending|
|OB-182|L182 Maintain an encyclopedia searchable by name, symbol, physi…|1|ACCEPTANCE_CRITERIA.md|V-OB-182 · Review required|Pending|
|OB-186|L186 Before committing Phase 2 architecture, prototype the same…|2|ROADMAP.md|V-OB-186 · Future|Pending|
|OB-188|L188 Use one typed canonical representation and a documented, r…|2|ROADMAP.md|V-OB-188 · Future|Pending|
|OB-190|L190 The studio covers overview and status, programmes, syllabu…|2|ROADMAP.md|V-OB-190 · Future|Pending|
|OB-192|L192 Content blocks include rich text, headings, quotes, lists …|2|ROADMAP.md|V-OB-192 · Future|Pending|
|OB-194|L194 Assets include sanitized SVG, WebP, PNG, JPEG, AVIF where …|2|ROADMAP.md|V-OB-194 · Future|Pending|
|OB-196|L196 Drafts remain private, outside public HTML, bundles, raw a…|2|ROADMAP.md|V-OB-196 · Future|Pending|
|OB-223|L223 Implement reusable typed modules. Keep validated input, pu…|7|ROADMAP.md|V-OB-223 · Future|Pending|
|OB-225|L225 Catalogue backlog, separate from mandatory initial lesson.…|7|ROADMAP.md|V-OB-225 · Future|Pending|
|OB-252|L252 Keep one versioned question bank referenced by lessons, pr…|5|ROADMAP.md|V-OB-252 · Future|Pending|
|OB-254|L254 Practice modes include topic, chapter, subject, mixed, pas…|5|ROADMAP.md|V-OB-254 · Future|Pending|
|OB-276|L276 Offer full mock, verified previous-year simulation, subjec…|6|ROADMAP.md|V-OB-276 · Future|Pending|
|OB-278|L278 Version the standard baseline. Confirm against the officia…|6|ROADMAP.md|V-OB-278 · Future|Pending|
|OB-280|L280 For each unanswered response score zero. Correct gives ful…|6|ROADMAP.md|V-OB-280 · Future|Pending|
|OB-282|L282 Persist a unique attempt, exam version, question snapshot …|6|ROADMAP.md|V-OB-282 · Future|Pending|
|OB-284|L284 Provide an independently implemented scientific calculator…|6|ROADMAP.md|V-OB-284 · Future|Pending|
|OB-316|L316 No student sign-in. Store small preferences in localStorag…|4|ROADMAP.md|V-OB-316 · Future|Pending|
|OB-318|L318 Show completed chapters, syllabus coverage, active study t…|4|ROADMAP.md|V-OB-318 · Future|Pending|
|OB-320|L320 Provide visible **Save progress** and **Load progress**. E…|4|ROADMAP.md|V-OB-320 · Future|Pending|
|OB-341|L341 Use Pagefind for public pages and structured indexes for e…|8|ROADMAP.md|V-OB-341 · Future|Pending|
|OB-356|L356 Generate individual and subject notes, formula sheets, rev…|9|ROADMAP.md|V-OB-356 · Future|Pending|
|OB-358|L358 Make the website a progressively enhanced PWA. Installatio…|9|ROADMAP.md|V-OB-358 · Future|Pending|
|OB-380|L380 Use static Astro, strict TypeScript, semantic HTML5, CSS c…|1|ACCEPTANCE_CRITERIA.md|V-OB-380 · Review required|Pending|
|OB-382|L382 Preserve this logical structure. Create populated files fo…|1|ACCEPTANCE_CRITERIA.md|V-OB-382 · Review required|Pending|
|OB-384|L384   Paths   Responsibilities  …|1|ACCEPTANCE_CRITERIA.md|V-OB-384 · Review required|Pending|
|OB-386|L386   Root   README.md, AGENTS.md, PROJECT_STATE.md, CHANGELOG…|1|ACCEPTANCE_CRITERIA.md|V-OB-386 · Review required|Pending|
|OB-387|L387   docs/   MASTER_PROJECT_SPECIFICATION, ARCHITECTURE, DESI…|1|ACCEPTANCE_CRITERIA.md|V-OB-387 · Review required|Pending|
|OB-388|L388   .github/workflows/ and scripts/   Validation, automated …|1|ACCEPTANCE_CRITERIA.md|V-OB-388 · Review required|Pending|
|OB-389|L389   src/   pages, layouts, styles, config, schemas, utilitie…|1|ACCEPTANCE_CRITERIA.md|V-OB-389 · Review required|Pending|
|OB-390|L390   src/content/   programmes, syllabi, subjects, modules, c…|1|ACCEPTANCE_CRITERIA.md|V-OB-390 · Review required|Pending|
|OB-391|L391   src/engines/   content, practice, examination, scoring, …|1|ACCEPTANCE_CRITERIA.md|V-OB-391 · Review required|Pending|
|OB-392|L392   src/simulations/ and src/storage/   Registry and subject…|1|ACCEPTANCE_CRITERIA.md|V-OB-392 · Review required|Pending|
|OB-393|L393   public/   Approved public assets only, icons, fonts, ill…|1|ACCEPTANCE_CRITERIA.md|V-OB-393 · Review required|Pending|
|OB-394|L394   services/   cms-auth and feedback including versioned D1…|1|ACCEPTANCE_CRITERIA.md|V-OB-394 · Review required|Pending|
|OB-395|L395   tests/   unit, integration, browser, accessibility, scie…|1|ACCEPTANCE_CRITERIA.md|V-OB-395 · Review required|Pending|
|OB-399|L399 Implement runtime checks for the current phase. Document t…|1|ACCEPTANCE_CRITERIA.md|V-OB-399 · Review required|Pending|
|OB-401|L401   Record   Required structure and constraints  …|1|ACCEPTANCE_CRITERIA.md|V-OB-401 · Review required|Pending|
|OB-403|L403   Common editorial record   id, schemaVersion, title, slug…|1|ACCEPTANCE_CRITERIA.md|V-OB-403 · Review required|Pending|
|OB-404|L404   Programme   discipline, description, language=en, syllab…|1|ACCEPTANCE_CRITERIA.md|V-OB-404 · Review required|Pending|
|OB-405|L405   Syllabus node and mapping   id, year, parentId, kind, ti…|1|ACCEPTANCE_CRITERIA.md|V-OB-405 · Review required|Pending|
|OB-406|L406   Chapter   programmeId, subjectId, moduleId, order, learn…|1|ACCEPTANCE_CRITERIA.md|V-OB-406 · Review required|Pending|
|OB-407|L407   Block   id, type, schemaVersion, data plus minimumLevel …|1|ACCEPTANCE_CRITERIA.md|V-OB-407 · Review required|Pending|
|OB-408|L408   Formula   latex, variables[{symbol,description,unit,dime…|1|ACCEPTANCE_CRITERIA.md|V-OB-408 · Review required|Pending|
|OB-409|L409   Question   type, subjectId, topicId, difficulty, learnin…|1|ACCEPTANCE_CRITERIA.md|V-OB-409 · Review required|Pending|
|OB-410|L410   Exam   programmeId, profileId, profileRevision, duration…|1|ACCEPTANCE_CRITERIA.md|V-OB-410 · Review required|Pending|
|OB-411|L411   Simulation   componentKey, modelVersion, renderer, param…|1|ACCEPTANCE_CRITERIA.md|V-OB-411 · Review required|Pending|
|OB-412|L412   Asset or resource   assetId, type, pathOrProviderId, tit…|1|ACCEPTANCE_CRITERIA.md|V-OB-412 · Review required|Pending|
|OB-413|L413   Exam attempt   attemptId, examId, examRevision, profileR…|1|ACCEPTANCE_CRITERIA.md|V-OB-413 · Review required|Pending|
|OB-414|L414   Student backup   format="ilae-student-progress", schemaV…|1|ACCEPTANCE_CRITERIA.md|V-OB-414 · Review required|Pending|
|OB-415|L415   Offline manifest   format="ilae-offline-package", schema…|1|ACCEPTANCE_CRITERIA.md|V-OB-415 · Review required|Pending|
|OB-416|L416   Feedback   id, category, contentId, contentRevision, des…|1|ACCEPTANCE_CRITERIA.md|V-OB-416 · Review required|Pending|
|OB-418|L418 Illustrative answer objects for automated fixtures. These …|1|ACCEPTANCE_CRITERIA.md|V-OB-418 · Review required|Pending|
|OB-428|L428 Fail validation on missing fields, unsafe imports, unsuppo…|1|ACCEPTANCE_CRITERIA.md|V-OB-428 · Review required|Pending|
|OB-432|L432 Students are anonymous. An accessible admin URL never conf…|1|ACCEPTANCE_CRITERIA.md|V-OB-432 · Review required|Pending|
|OB-470|L470 Use explicit consent and optional email, suggested correct…|1|ACCEPTANCE_CRITERIA.md|V-OB-470 · Review required|Pending|
|OB-472|L472 Require technical and editorial review of AI-authored mate…|1|ACCEPTANCE_CRITERIA.md|V-OB-472 · Review required|Pending|
|OB-476|L476 Measure against recorded release builds, viewport, device,…|1|ACCEPTANCE_CRITERIA.md|V-OB-476 · Review required|Pending|
|OB-493|L493 Aim for immediate calculators, smooth plots, 30–60 FPS for…|1|ACCEPTANCE_CRITERIA.md|V-OB-493 · Review required|Pending|
|OB-497|L497 Target WCAG 2.2 AA. Combine automation with manual checks …|1|ACCEPTANCE_CRITERIA.md|V-OB-497 · Review required|Pending|
|OB-515|L515 Support Android Chrome, desktop Chrome, Edge, Firefox, mac…|1|ACCEPTANCE_CRITERIA.md|V-OB-515 · Review required|Pending|
|OB-537|L537 Partition large collections, regenerate only necessary ass…|1|ACCEPTANCE_CRITERIA.md|V-OB-537 · Review required|Pending|
|OB-541|L541 Deliver an actual numbered INSTALL.md with every full rele…|1|ACCEPTANCE_CRITERIA.md|V-OB-541 · Review required|Pending|
|OB-543|L543 **Browser-only transfer matters.** Provide a working path …|1|ACCEPTANCE_CRITERIA.md|V-OB-543 · Review required|Pending|
|OB-547|L547 1. List free account prerequisites, browser capabilities, …|1|ACCEPTANCE_CRITERIA.md|V-OB-547 · Review required|Pending|
|OB-548|L548 2. Use a private repository named i-love-aerospace-enginee…|1|ACCEPTANCE_CRITERIA.md|V-OB-548 · Review required|Pending|
|OB-549|L549 3. Extract or import the full source tree securely. Use Gi…|1|ACCEPTANCE_CRITERIA.md|V-OB-549 · Review required|Pending|
|OB-550|L550 4. Show where to inspect **Actions**, run or re-run the re…|1|ACCEPTANCE_CRITERIA.md|V-OB-550 · Review required|Pending|
|OB-551|L551 5. Review a private candidate before publishing. [Cloudfla…|1|ACCEPTANCE_CRITERIA.md|V-OB-551 · Review required|Pending|
|OB-552|L552 6. Only after owner approval, merge the reviewed release a…|1|ACCEPTANCE_CRITERIA.md|V-OB-552 · Review required|Pending|
|OB-553|L553 7. Check the build log and revision, open the production U…|1|ACCEPTANCE_CRITERIA.md|V-OB-553 · Review required|Pending|
|OB-554|L554 8. For Phase 2 and later, include browser-only GitHub auth…|1|ACCEPTANCE_CRITERIA.md|V-OB-554 · Review required|Pending|
|OB-555|L555 9. Include a student guide for viewing lessons and, as tho…|1|ACCEPTANCE_CRITERIA.md|V-OB-555 · Review required|Pending|
|OB-559|L559 Start from the exact installed release. Back up source and…|1|ACCEPTANCE_CRITERIA.md|V-OB-559 · Review required|Pending|
|OB-561|L561 Show dashboard rollback to a previous successful productio…|1|ACCEPTANCE_CRITERIA.md|V-OB-561 · Review required|Pending|
|OB-563|L563 Troubleshooting must cover nested ZIP directories, missing…|1|ACCEPTANCE_CRITERIA.md|V-OB-563 · Review required|Pending|
|OB-567|L567 - [GitHub web upload](https://docs.github.com/en/repositor…|1|ACCEPTANCE_CRITERIA.md|V-OB-567 · Review required|Pending|
|OB-568|L568 - [Pages Git setup](https://developers.cloudflare.com/page…|1|ACCEPTANCE_CRITERIA.md|V-OB-568 · Review required|Pending|
|OB-569|L569 - [Astro guidance for Cloudflare](https://developers.cloud…|1|ACCEPTANCE_CRITERIA.md|V-OB-569 · Review required|Pending|
|OB-570|L570 - [Pages limits](https://developers.cloudflare.com/pages/p…|1|ACCEPTANCE_CRITERIA.md|V-OB-570 · Review required|Pending|
|OB-574|L574 For every phase run clean dependency installation, schema …|1|ACCEPTANCE_CRITERIA.md|V-OB-574 · Review required|Pending|
|OB-576|L576 Use Chromium, Firefox and WebKit where available. Check re…|1|ACCEPTANCE_CRITERIA.md|V-OB-576 · Review required|Pending|
|OB-578|L578 Use independent analytical values, dimensional checks, sig…|1|ACCEPTANCE_CRITERIA.md|V-OB-578 · Review required|Pending|
|OB-582|L582 Retain these IDs. Add tests for every remaining requiremen…|1|ACCEPTANCE_CRITERIA.md|V-OB-582 · Review required|Pending|
|OB-584|L584   ID   Expected evidence  …|1|ACCEPTANCE_CRITERIA.md|V-OB-584 · Review required|Pending|
|OB-617|L617 Supplement Phase 1 with source-inventory reconciliation, e…|1|ACCEPTANCE_CRITERIA.md|V-OB-617 · Review required|Pending|
|OB-621|L621 This specification is v1.0. The application has not yet sh…|1|ACCEPTANCE_CRITERIA.md|V-OB-621 · Review required|Pending|
|OB-623|L623   Phase   Target   Required result before requesting accep…|1|ACCEPTANCE_CRITERIA.md|V-OB-623 · Review required|Pending|
|OB-625|L625   0   Baseline   This complete specification is supplied. …|0|ACCEPTANCE_CRITERIA.md|V-OB-625 · Review required|Pending|
|OB-626|L626   1   v0.1.0   Real Astro site, documentation, official tr…|1|ACCEPTANCE_CRITERIA.md|V-OB-626 · Review required|Pending|
|OB-627|L627   2   v0.2.0   Evidence-based CMS choice, protected owner …|2|ROADMAP.md|V-OB-627 · Future|Pending|
|OB-628|L628   3   v0.3.0   Full educational renderer and editor integr…|3|ROADMAP.md|V-OB-628 · Future|Pending|
|OB-629|L629   4   v0.4.0   Local dashboard, progress, bookmarks, notes…|4|ROADMAP.md|V-OB-629 · Future|Pending|
|OB-630|L630   5   v0.5.0   Question bank, authoring and bulk import, p…|5|ROADMAP.md|V-OB-630 · Future|Pending|
|OB-631|L631   6   v0.6.0   Complete non-proctored exam simulator, prof…|6|ROADMAP.md|V-OB-631 · Future|Pending|
|OB-632|L632   7   v0.7.0   Tested reusable lab framework, substantive …|7|ROADMAP.md|V-OB-632 · Future|Pending|
|OB-633|L633   8   v0.8.0   Universal and formula search, resource libr…|8|ROADMAP.md|V-OB-633 · Future|Pending|
|OB-634|L634   9   v0.9.0   PWA and downloadable subject packages, offl…|9|ROADMAP.md|V-OB-634 · Future|Pending|
|OB-635|L635   10   v1.0.0   Integrated feedback, complete acceptance m…|10|ROADMAP.md|V-OB-635 · Future|Pending|
|OB-636|L636   11   Ongoing   Expand verified syllabus content, laborat…|11|ROADMAP.md|V-OB-636 · Future|Pending|
|OB-638|L638 Respect dependency order. Content editing depends on the f…|1|ACCEPTANCE_CRITERIA.md|V-OB-638 · Review required|Pending|
|OB-640|L640 Keep a risk register with owner, impact, mitigation and fa…|1|ACCEPTANCE_CRITERIA.md|V-OB-640 · Review required|Pending|
|OB-644|L644 Make the release independently reproducible without Git co…|1|ACCEPTANCE_CRITERIA.md|V-OB-644 · Review required|Pending|
|OB-646|L646   Archive   Required contents  …|1|ACCEPTANCE_CRITERIA.md|V-OB-646 · Review required|Pending|
|OB-648|L648   ILAE-v0.1.0-full.zip   Complete repository source at arc…|1|ACCEPTANCE_CRITERIA.md|V-OB-648 · Review required|Pending|
|OB-649|L649   ILAE-v0.1.0-changes.zip   overlay/ with only new and mod…|1|ACCEPTANCE_CRITERIA.md|V-OB-649 · Review required|Pending|
|OB-651|L651 For subsequent releases include both base and target versi…|1|ACCEPTANCE_CRITERIA.md|V-OB-651 · Review required|Pending|
|OB-653|L653 Verify safe paths, no conflicting case variants, no traver…|1|ACCEPTANCE_CRITERIA.md|V-OB-653 · Review required|Pending|
|OB-655|L655 For first release note that an auto-created repository REA…|1|ACCEPTANCE_CRITERIA.md|V-OB-655 · Review required|Pending|
|OB-659|L659 Return an owner-readable release note with these items in …|1|ACCEPTANCE_CRITERIA.md|V-OB-659 · Review required|Pending|
|OB-661|L661 1. Phase, version, exact base and status. Indicate whether…|1|ACCEPTANCE_CRITERIA.md|V-OB-661 · Review required|Pending|
|OB-662|L662 2. Two working download links, each with filename, size an…|1|ACCEPTANCE_CRITERIA.md|V-OB-662 · Review required|Pending|
|OB-663|L663 3. What works now, requirement IDs delivered, real routes …|1|ACCEPTANCE_CRITERIA.md|V-OB-663 · Review required|Pending|
|OB-664|L664 4. Browser-only numbered instructions for first installati…|1|ACCEPTANCE_CRITERIA.md|V-OB-664 · Review required|Pending|
|OB-665|L665 5. Test results and evidence, including checks not run and…|1|ACCEPTANCE_CRITERIA.md|V-OB-665 · Review required|Pending|
|OB-666|L666 6. Dependencies, free quota implications, security/privacy…|1|ACCEPTANCE_CRITERIA.md|V-OB-666 · Review required|Pending|
|OB-667|L667 7. A short owner acceptance checklist with real actions, e…|1|ACCEPTANCE_CRITERIA.md|V-OB-667 · Review required|Pending|
|OB-668|L668 8. If ready for review, end with “I’ve stopped after Phase…|1|ACCEPTANCE_CRITERIA.md|V-OB-668 · Review required|Pending|
|OB-672|L672 On first use, implement **Phase 1 only**. Deliver the work…|1|ACCEPTANCE_CRITERIA.md|V-OB-672 · Review required|Pending|

## Mandatory tests

|ID|Expected|Phase|Status|
|---|---|---|---|
|T-001|Anonymous public reading works without credentials.|1|TEST_REPORT · reader scope|
|T-002|CMS creates a valid private draft.|2|Future|
|T-003|Equations render correctly with numbering and accessible text.|1|TEST_REPORT · reader scope|
|T-004|Source and visual round-trip preserves all content.|2|Future|
|T-005|Valid approved chapter reaches the intended deployment.|1|Local only, hosted pending|
|T-006|Invalid publication fails without changing live content.|1|TEST_REPORT · reader scope|
|T-007|Renamed chapter preserves links and progress.|4|Future|
|T-008|Correct MCQ awards full marks.|6|Future|
|T-009|Incorrect MCQ applies exact deduction.|6|Future|
|T-010|Partially correct MSQ follows the configured exact-set rule.|6|Future|
|T-011|Both NAT boundaries pass, just outside fails, blank differs from zero.|6|Future|
|T-012|Refresh restores timer and responses without extra time.|6|Future|
|T-013|Expiry finalizes once, including a backgrounded tab.|6|Future|
|T-014|Export downloads a valid complete backup.|4|Future|
|T-015|Import into a fresh profile restores records.|4|Future|
|T-016|Malformed backup leaves previous state unchanged.|4|Future|
|T-017|Repeated merge creates no duplicate attempts.|4|Future|
|T-018|Downloaded lesson opens with network disabled after reload.|9|Future|
|T-019|Compatible simulation functions offline.|9|Future|
|T-020|Offline exam grades and persists locally.|9|Future|
|T-021|Unauthorized and revoked users cannot perform privileged actions.|2|Future|
|T-022|Unsafe authored or imported content is rejected or safely rendered.|1|TEST_REPORT · reader scope|
|T-023|Failed deployment retains previous live revision.|1|Local only, hosted pending|
|T-024|Storage failure gives accurate warning and recovery options.|1|TEST_REPORT · reader scope|
|T-025|Mobile layout remains readable and fully operable.|1|TEST_REPORT · reader scope|
|T-026|Keyboard-only use covers all essential actions.|1|TEST_REPORT · reader scope|
|T-027|Theme and typography persist after reload.|1|TEST_REPORT · reader scope|
|T-028|Feedback is private and excludes student data.|10|Future|
|T-029|Rate-limited submission fails safely.|10|Future|
|T-030|WebGL absence produces a useful fallback.|7|Future|
