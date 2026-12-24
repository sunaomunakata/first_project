# Clay teardown — raw notes: Waterfall enrichment & Find People / Find Companies sources

Collected 2026-12-24 from public sources only (no login, no decompiling). Tags:
- **[seen]** stated in a source actually fetched (URL given)
- **[inferred]** my reasoning from seen facts
- **[unknown]** not visible in any public source fetched

Text is paraphrased. Direct quotes are short and marked with quotation marks.

Shorthand for the sources most cited below (full list in "## Sources"):
- U-WEW = https://university.clay.com/docs/work-email-waterfall
- U-WF = https://university.clay.com/docs/building-a-data-waterfall
- U-REF = https://university.clay.com/docs/credit-refunds
- U-RP = https://university.clay.com/docs/run-progress
- U-COND = https://university.clay.com/docs/conditional-runs
- U-ENR = https://university.clay.com/docs/enrichments
- U-TMS = https://university.clay.com/docs/table-management-settings
- U-ADC = https://university.clay.com/docs/actions-data-credits
- U-EVS = https://university.clay.com/docs/email-verification-statuses
- U-FP = https://university.clay.com/docs/find-people-overview
- U-FC = https://university.clay.com/docs/find-companies
- U-FCP = https://university.clay.com/docs/finding-companies-and-people-in-clay
- U-SRC = https://university.clay.com/docs/sources
- U-SEARCH = https://university.clay.com/docs/search
- U-SAVED = https://university.clay.com/docs/saved-searches
- PRICING = https://www.clay.com/pricing

Video note: the University lesson pages fetched (`/lessons/...`) show a "00:00" player label but contain no video or transcript, so there are **no video timestamps** in these notes. I did not fetch YouTube transcripts. [seen: https://university.clay.com/lessons/enrich-people-waterfalls-clay-101, https://university.clay.com/lessons/find-people-clay-101]

---

## 0. How the two features evolved (timeline)

| When | Change | Tag / source |
|---|---|---|
| 2024-11 | "Find AI" source in beta: plain-language targeting for Find People / Find Companies, plus a result limit. Title search starts matching similar titles, with an "Exact Keyword Match" toggle. Search by job function. Location accepts city, state, country and region. | [seen] https://clay.com/changelog/2024-11-15 |
| 2025-06 | Individual waterfall steps can be toggled off (for example, to skip a provider that is rate-limited) and back on without reconfiguring. More providers can be used as waterfall steps. The enrichment panel shows 3 AI suggestions based on the table's data. | [seen] https://www.clay.com/changelog/2025-06-06 |
| 2026 (undated in fetched docs) | New Search: "Find leads" on the home page runs on a combined companies + people + jobs dataset. Filters are grouped. Plain-language box ("I'm looking for…") turns into filters. A Query view shows the underlying search language. Cross-entity filters. Save as an **Audience**, an always-on list with dedupe. | [seen] U-SEARCH; https://university.clay.com/lessons/find-companies-and-people-with-search |
| 2026-07 to 09 | Sculptor builds search filters through conversation. Advanced Search is exposed through Clay MCP (Claude/ChatGPT). | [seen in search-result snippet only, page not fetched] → treat as [unknown] until verified |
| 2026-12-02 | Clay Workflows GA, a canvas-based alternative to tables. A **Search trigger** starts a workflow from Find Companies / Find People, up to 5M records at once. Waterfall steps in workflows stop at the first match. | [seen] https://www.clay.com/changelog/clay-workflows |

[inferred] Direction of travel: **spreadsheet + source column → search-first "audience" objects + workflow canvas**. The waterfall stays the core enrichment primitive in both the table and the workflow surface. Per-search row caps grow from 10k/50k (tables) to 5M (workflow Search trigger), which suggests that record storage has been decoupled from the 50k-row table.

---

## 1. Waterfall enrichment

### 1.1 Concept
- [seen] Several data providers run in a fixed order. The waterfall stops at the first valid result, which avoids duplicate work and extra credit spend. (U-WF, U-WEW)
- [seen] You are charged only for the provider that finds a match. (U-WEW overview)
- [seen] Waterfalls are included on all plans, Free included. (PRICING)
- [seen] Marketing page: any data point can be waterfalled, for example email, mobile, tech stack, funding or revenue. It claims "200+ data providers" in the body, while the meta description says "50+" (the page is inconsistent). (https://www.clay.com/waterfall-enrichment)
- [seen] Providers named on the marketing page — work email: Prospeo, DropContact, Datagma, Hunter, PeopleDataLabs, Nimbler, Apollo, Lusha, Snov. Personal email: Nimbler, Retention.com, Mixrank. Mobile: PDL, ContactOut, Selligence. (https://www.clay.com/waterfall-enrichment)
- [seen] Example sequence in the docs: Clay Enrichments → Nimbler → People Data Labs → ContactOut. (U-WF)
- [seen] Clay's own data test of 12 work-email providers scored them on deliverability, right-person match and cost per verified email. The result tables are images and were not readable. (https://university.clay.com/docs/data-test-work-email-providers)

### 1.2 Screens & user flow

**A. Pre-built waterfall (e.g. Work Email)** [seen] U-WEW, U-WF
1. Table view → **Add enrichment** button (top right).
2. Search a data point (e.g. "Work Email", "phone"). Results have a **Waterfalls** group.
3. Choose **Quick setup** or **Full configuration**.
4. **Waterfall sequence** editor: reorder, add and delete providers, with a per-provider toggle to skip a step.
5. Map **inputs** (e.g. name + company domain for work email; email or profile URL for others).
6. Optional outputs: name of the provider that succeeded; hide provider columns.
7. **Run settings**: auto-update / auto-run, plus run conditions.
8. **Save**.

**B. Custom waterfall** [seen] U-WF
1. **Add column** (far right) → **Waterfall**.
2. Rename it (pencil icon) and choose the **Data Type**.
3. Add actions (provider steps) and adjust settings → **Save**.
4. Optional **Save as template** (name, description, category). Edit it later through the template's "…" menu → *Edit template settings…*. Note: a search snippet suggested that templates cannot be edited, so the docs may conflict here. [unknown which is current]

**C. Infer Email sub-step (work email only)** [seen] U-WEW
- A toggle at the bottom of **Inputs** opens a mapping panel → **Save waterfall step**.
- Inputs: Email Pattern (required, default `first.last@domain.com`), Domain (required), First / Last / Middle name (depending on the pattern).
- It runs first and is free. If the guess passes validation, the waterfall stops and no paid provider is called. If it fails, the waterfall continues.
- The docs say the default pattern was valid about 31% of the time in Clay's internal test on software-industry contacts.
- Tip in the docs: test on about 10 rows first.

### 1.3 Configuration options (Work Email waterfall) [seen] U-WEW
| Option | Behaviour |
|---|---|
| Validation Provider (optional) | When set, a validation column is added **after each provider step**. |
| Require validation success? | On: only emails explicitly confirmed valid are accepted. Off: inconclusive results may be accepted. |
| Validation strategy | Conservative (all verified types; meant for cold outreach), Balanced (adds catch-all), Aggressive (coverage over precision), Advanced (manual). |
| Output name of successful provider? | Adds a column with the provider that found the email. |
| Hide provider columns? | On by default. Hides the per-provider intermediate columns. |
| Threshold for duplicate results | Default 0 (off). At ≥2, the waterfall stops once the same invalid email has appeared that many times, to save credits. |

- [seen] Email verification statuses: Valid, Invalid, Catch-all, Unknown, Role-based. (U-EVS)
- [unknown] Exactly which statuses each strategy accepts. U-EVS does not map statuses to strategies. [inferred] Conservative = Valid only; Balanced = Valid + Catch-all; Aggressive = also Unknown (and maybe Role-based).
- [seen] A community answer (unofficial) says "Work Email (Enterprise)" differs only in provider order, tuned for large companies. (search result: https://community.clay.com/x/support/rb5y9lex0162/difference-between-waterfalls-work-email-and-work — snippet only, not fetched) → [unknown]
- [seen] A search-result snippet said the master email column is filled only with validated emails, and that the default validator is ZeroBounce. Not confirmed on a fetched page → [unknown].

### 1.4 Run settings & conditions
- [seen] Each enrichment column has **Auto-run**: re-run when inputs change; when off, the user triggers it manually. (U-ENR)
- [seen] **Run condition**: a formula. The column runs only when it is true. "Generate" (later "Regenerate") writes the formula from plain language. The panel shows sample outputs. (U-COND, U-ENR)
- [seen] Formula syntax: columns referenced with `/`, rendered as `{{col}}`. Comparisons (`==`, `!=`, `>`). Logic `&&`, `||`, `!`. Example: `{{lead_score}} > 80 && {{industry}} == "SaaS"`. (U-COND)
- [seen] **Delay run**: "Run after delay", up to 600 seconds after conditions are met. Can be set per row with a formula. (U-ENR)
- [seen] Table-level auto-run is on by default and acts as a master switch. Enrichments run when rows are added or edited. The **Keep existing results** option re-runs only errored, empty or new cells automatically. Column auto-run works only when table auto-run is on. (U-TMS)
- [seen] Rerun menu options cited in community posts: "Run all rows that haven't run or have errors" and "Force run all rows". (search snippets from community.clay.com, not fetched) → [unknown] exact labels.

### 1.5 Cell / column states
- [seen] Cell status buckets: 🟢 Successful (includes "Run condition not met"), ⚪ Running (in progress or queued), 🔴 Failed (missing inputs, format/type error, cell-size limit, timeout, other). (U-RP)
- [seen] Fine-grained final statuses: Success, No data, Blocked data, Preview run, Error, Timed out, Invalid input, Missing input, Some inputs missing, Missing authentication, Invalid credentials, Run condition not met, Retried but failed, Rate limit wait time exceeded, Run Stopped, Action disabled, Empty response. In-flight statuses: "Running...", "Queued...", "Awaiting callback...". (U-REF)
- [seen] Column progress bar: % of all rows that have run (including rows hidden by filters), with a status breakdown on hover. **Waterfall columns show the overall % of their waterfall cells that have run.** (U-RP)
- [seen] Right-side cell indicators: ⏯️ auto-run off; green calendar = scheduled column; ⌨️ manual entry. (U-RP)
- [seen] Table-level progress (bottom right): % of enrichment cells run, % per status, whether anything is running. On hover: table auto-run and scheduled settings. (U-RP)
- [seen] Source / Signal columns show "Updating…", "Waiting for events…", "Up to date". (U-RP)
- [seen] A refunded cell's details show `Charged: 0 (Refunded)`. (U-REF)
- [unknown] Exact visual of a waterfall cell mid-sequence (does it show which provider is being tried?). [inferred] With provider columns unhidden, each provider column carries its own cell status, so progress through the sequence becomes visible as provider columns turning green or empty.
- [unknown] Whether "No data" on the final merged column is shown as an empty cell or a labelled state. [inferred] An empty cell with a status in a detail popover.

### 1.6 Credits & pricing implications
- [seen] Two currencies: **Actions** (platform work, a fraction of a cent each, reset monthly) and **Data Credits** (third-party data, from about $0.05 each, roll over). (PRICING, U-ADC)
- [seen] Each enrichment = 1 Action per record + Data Credits by data type (roughly 0.5 to 10+). Emails are cheap; phones are expensive. A fully enriched record typically costs 6–20 credits. (U-ADC)
- [seen] No result → neither currency is charged. (PRICING)
- [seen] Bring-your-own API key → no Data Credit, still 1 Action. (PRICING, U-ADC)
- [seen] Some validators are free under current pricing (U-ADC). The work-email doc says validation does cost credits but still makes the waterfall cheaper overall (U-WEW) → the two docs are inconsistent; [unknown] which validators are free.
- [seen] Refunds are automatic and settled when the run finishes. Error → refunded in most cases. No data → refunded only for listed actions (email finding, phone finding, verification and others). Many actions charge whether or not they match. A verification verdict of `invalid` is charged; no verdict at all is refunded. Partial refunds for result-priced actions. Hitting a workbook, budget or per-user limit stops the run and refunds it. (U-REF)
- [seen] The credit cost is shown next to each enrichment option in the panel before running. Usage by workspace, workbook and table is under Settings → Usage. (U-ADC)
- [seen] Worked example: 100 contacts — find (0) + profile enrich (0.5 each = 50) + email (0.5 × 90% hit = 45) + validation (0) = 95 Data Credits. (U-ADC)
- [inferred] The ledger must record a **charge at run start (upfront hold) and a settlement/refund at run end**, because U-REF describes "upfront charge vs final cost" and refunds that land when the run finishes.

### 1.7 Inferred data model (waterfall)
```
Table ─< Column {type: source|input|formula|enrichment|waterfall, data_type, auto_run, run_condition_formula, delay_seconds}
WaterfallColumn ─< WaterfallStep {order, provider_action_id, enabled, input_mapping, account_ref(Clay-managed|BYO)}
WaterfallColumn.settings {validation_provider?, require_validation, strategy, output_provider_name, hide_provider_columns, dup_threshold, infer_email{pattern, mapping}}
Row ─< Cell {value(json), status(enum above), last_run_id}
EnrichmentRun {cell_id, step_id?, status, started_at, finished_at, provider_response, charged_actions, charged_data_credits, refunded}
CreditLedger {workspace_id, workbook_id, table_id, run_id, currency(action|data_credit), delta, reason(charge|refund|partial_refund)}
Provider / Action catalogue {id, category, inputs schema, outputs schema, data_credit_price, refundable_on_no_data}
```
- [inferred] Hidden provider columns suggest that each step is materialised as its own (hidden) column with its own cell and run. The visible waterfall column is a merge (first valid) over them. This also matches "a validation column is added after each provider step" (U-WEW).
- [inferred] Stop condition = the first step whose output passes validation under the chosen strategy, OR the duplicate-invalid threshold is reached, OR all steps are exhausted.

### 1.8 Open unknowns (waterfall)
- [unknown] Whether steps run strictly in sequence per row, or in parallel with a first-wins merge.
- [unknown] Retry/backoff policy and the rate-limit wait budget ("Rate limit wait time exceeded" exists, but the thresholds are not documented).
- [unknown] Default provider list and order of the built-in Work Email / Phone waterfalls (only marketing lists are public).
- [unknown] Whether a validation call is made for every provider result, or only for a candidate that differs from the last one.
- [unknown] Caching or reuse of previous results across tables (a `reusing-saved-enrichment-data` doc exists; not fetched).
- [unknown] A dedicated Mobile Phone waterfall doc. None was found; only data tests by region and community threads.

---

## 2. Find People / Find Companies sources

### 2.1 Concept
- [seen] Every table begins with a source. Source types: list builders (Find Companies, Find People), CRMs, webhooks, CSV. (U-SRC)
- [seen] As a **source**, results go to a new table. As an **enrichment action** (e.g. "Find People at These Companies"), results go into the existing table. (U-FCP)
- [seen] The recommended flow is Find Companies → Find People at These Companies (keeps people linked to their account). Without a company list, the people search runs as a standalone source table. (U-FCP)
- [seen] Find Companies data is a snapshot of self-reported data. Use enrich actions for live data. (search-result snippet citing Clay docs; the page was not fetched) → [unknown]
- [seen] The search dataset is described as covering companies, people and jobs. A snippet gave 900M people / 70M companies / 300M jobs (not on a fetched page) → [unknown] for the numbers.

### 2.2 Screens & user flow

**Classic Find Companies** [seen] U-FC
1. Workbook → **+ Add** (bottom) → search "Find Companies".
2. Set filters. Results update live as filters change (live preview).
3. **Save** → **Save to new table** → import options (add enrichments such as Headcount Growth or Most Recent News; auto-update on/off; auto-dedupe on/off) → **Continue**.

**Classic Find People** [seen] U-FP
1. Workbook → **+ Add** → "Find People" as the source.
2. Set filters and limits → save to a table (the save step is not detailed on the page).

**New Search (2026)** [seen] U-SEARCH, U-SAVED
1. Home page **Find leads** card (People | Companies), or workbook **+ Add** → Find people / Find companies.
2. **Start your search** → "I'm looking for…" plain-language box. An agent converts it into filters and highlights each change. Alternatively, **Build with filters instead**.
3. **Filters** panel: **Editor** (Add filter) / **Query** (search-language text). Queries can also be generated by an external AI tool using Clay's downloadable skill and pasted in.
4. **Target companies** (scope people to accounts), **Excluded people**, **Excluded companies**.
5. **Continue** → save: from the home page *Save to new workbook and table*; inside a workbook *Save to new table* / *Save to existing table*; or *Save to People* / *Save to Companies* (Audience). A lesson shows choosing **Max available** before saving. (https://university.clay.com/lessons/find-companies-and-people-with-search)
6. Saved searches: **Save search** (name + description) before import. **Browse past searches** has tabs *Saved by you / Recents (last 5–10) / Workspace*. (U-SAVED)
7. Audience: new matches land in **draft**, with new and existing records side by side. An **auto-save** toggle pushes them to All companies / All people. Matches are deduped against existing data. (U-SEARCH)

- [seen] Lesson example: switching the job-title filter from "all" to "any" raised the preview from about 1,000 to about 3,000 companies. This shows that a live result count is displayed. (https://university.clay.com/lessons/find-people-clay-101)

### 2.3 Filters

**Find People** [seen] U-FP
- Company attributes: size, industry (include/exclude), description keywords.
- Job title: by level, function or specific titles. Match modes: *Is similar to* (synonyms, related titles, translations), *Contains* (no synonyms, ignores case), *Is exactly*. Quoting gives an exact phrase. Special characters and stopwords are stripped.
- Experience: time in current role, past position dates, keywords in experience descriptions.
- Location: include/exclude region, country or city.
- Profile: names, connection-count range, follower-count range.
- Certifications, Languages, Education (school).
- Companies: people at specific companies, taken from a Clay table or a custom list.
- Exclude people: up to 3 sets (Clay table / CSV / manual). A professional profile URL is required.
- Past experiences toggle.

**Find Companies** [seen] U-FC
- Industries (include/exclude), company size, annual revenue brackets ($0–500K … $100B+), funding amount.
- Company types (Privately Held, Public, Partnership, Self Employed, Non Profit, Educational, Self Owned, Government Agency).
- Keywords include/exclude (quotes give an exact phrase). **Semantic company description** (free text, ranks results by fit).
- Location: country, plus city/state, include/exclude. Estimated employee count min/max.
- AI filters: industries / subindustries, revenue streams (subscription, advertising, licensing…), business type (B2B / B2C / Nonprofit).
- Technographics: vendors, products, product categories → subcategories.
- Domain filters: has domain, domain is live, domain redirects.
- Exclusions: up to 3 sets. A domain or profile URL is required.

**New Search extras** [seen] U-SEARCH
- Cross-entity filters (e.g. companies hiring several engineers where a Head of RevOps already works). These need a paid plan.
- Hierarchy status: ultimate parents / subsidiaries / both.
- Jobs can be a filter but not the list itself in Search.
- Lookalikes and local businesses (Google Maps as a source). [seen] https://university.clay.com/lessons/find-companies-and-people-with-search

### 2.4 Limits (note the conflicts)
| Item | Value | Source |
|---|---|---|
| Find People results per search | up to 50,000 ("Limit results") | [seen] U-FP |
| Find People per company | up to 100 ("Limit per company") | [seen] U-FP |
| People per cell (action mode) | 10 by default; up to 500 with "Reduce data for more results" (only name + profile URL returned) | [seen] U-FP, U-FCP |
| Find Companies result limit | default 10,000, max 10,000 | [seen] U-FC |
| Source total | "maxes out at 50,000 records total". Stops returning new records once reached. | [seen] U-FCP |
| Table rows | 50,000 on all plans. Import stops **without showing an error** when reached. | [seen] U-SRC |
| Table rows (pricing) | Free: 200 rows/table; Launch: 50,000 | [seen] PRICING (conflicts with "all plans 50k" in U-SRC) |
| Exclusions | 100k per source, 300k total (U-FP, U-FC) **vs** 150k total across 3 sources (U-FCP) | [seen] conflict |
| Search results per 30 days | Free 2,000; Flex 50,000; Launch/Growth "unlimited", capped on a 30-day rolling basis | [seen] PRICING |
| Workflow Search trigger | up to 5M records at once | [seen] https://www.clay.com/changelog/clay-workflows |

### 2.5 How results land & connect to enrichment
- [seen] Source results become rows in a new table. Changing source filters later does **not** update existing rows: re-run, or duplicate the table with the new source. (U-SRC)
- [seen] Edit source: click the source column title → Sources → source name → *Edit source* / *Delete source*. (U-SRC)
- [seen] Adding a Find Companies source to an existing table needs matching columns (company domain or professional social URL). (U-SRC)
- [seen] Search sources don't support run conditions. To narrow scope, filter a company-table view first, or reference a column (e.g. HQ location) inside the in-table action. (U-FCP)
- [seen] After Enrich Person, a free formula can check that `current_experience` matches the company domain, to verify current employment. (U-FCP)
- [seen] With table auto-run on, new rows trigger enabled enrichment columns automatically, so source rows flow straight into waterfalls. (U-TMS)
- [seen] Scheduled sources and the "Update Existing Rows" option control whether re-imports re-enrich existing rows (more credits) or only new rows. (U-TMS)
- [seen] Auto-dedupe watches one chosen column and keeps the oldest or newest row. Blank cells and cells over 200 characters are skipped. (U-TMS)
- [unknown] The exact columns a Find People / Find Companies source creates. [inferred] At least name, title, company name, company domain, profile URL and location for people; name, domain, profile URL, industry, size and location for companies. These are the identifiers that downstream waterfalls (name + domain) and exclusions (domain / profile URL) require.

### 2.6 Credits & pricing implications
- [seen] Sourcing uses no Actions. Data Credits may apply depending on the data source. Example: 100 people from Clay's database = 0 credits. (U-ADC)
- [seen] Filtering in Search costs nothing; you pay only for enrichment. (U-SEARCH)
- [seen] Monthly caps on search results by plan (see the table above). (PRICING)
- [seen] Clay recommends AI filters in Find Companies to avoid paying to enrich rows you would discard. (U-FCP)
- [inferred] The business model is: free or cheap sourcing as the top of the funnel → paid per-row enrichment (waterfalls) as the monetisation layer. Plan caps on search results and table rows act as the gate.

### 2.7 Inferred data model (sources)
```
Workbook ─< Table ─1 Source {type: find_people|find_companies|csv|crm|webhook, filters(json/query), limit, per_company_limit, exclusions[≤3]{kind: table|csv|manual, ref}, schedule?, update_existing_rows}
SavedSearch {name, description, entity, filters/query, visibility(user|workspace), created_by}
Audience {entity(people|companies), saved_search_id, auto_save, draft_records[], dedupe_key}
SourceRun {source_id, started_at, rows_added, status(Updating|Up to date), cap_reached?}
SearchUsage {workspace_id, period_30d_rolling, results_count}  // for plan caps
Row.source_record_id  // external person/company id for dedupe & exclusion matching
```

### 2.8 Open unknowns (sources)
- [unknown] Ranking and order of results when a search exceeds the limit (which 10k / 50k rows you get).
- [unknown] Underlying data vendors and refresh cadence. The docs only say high-importance profiles are refreshed more often. (U-FCP)
- [unknown] How "Is similar to" title matching is implemented (embedding vs synonym table).
- [unknown] How the semantic description filter scores fit.
- [unknown] How Audience dedupe matches records (by profile URL / domain or an internal id).
- [unknown] Whether a search-result count is exact or estimated.
- [unknown] Behaviour of the empty and error states of the search UI (zero results, filter conflicts). None are documented.

---

## Sources
Fetched (content read):
- https://university.clay.com/docs/work-email-waterfall
- https://university.clay.com/docs/building-a-data-waterfall
- https://university.clay.com/docs/find-people-overview
- https://university.clay.com/docs/find-companies
- https://university.clay.com/docs/finding-companies-and-people-in-clay
- https://university.clay.com/docs/credit-refunds
- https://university.clay.com/docs/conditional-runs
- https://university.clay.com/docs/run-progress
- https://university.clay.com/docs/run-progress-ui (404)
- https://university.clay.com/llms.txt
- https://university.clay.com/docs/email-verification-statuses
- https://university.clay.com/docs/actions-data-credits
- https://university.clay.com/docs/table-management-settings
- https://university.clay.com/docs/sources
- https://university.clay.com/docs/search
- https://university.clay.com/docs/data-test-work-email-providers
- https://university.clay.com/docs/enrichments
- https://university.clay.com/docs/saved-searches
- https://university.clay.com/lessons/enrich-people-waterfalls-clay-101
- https://university.clay.com/lessons/find-people-clay-101
- https://university.clay.com/lessons/find-companies-and-people-with-search
- https://www.clay.com/pricing
- https://www.clay.com/waterfall-enrichment
- https://www.clay.com/changelog/clay-workflows
- https://clay.com/changelog/2024-11-15
- https://www.clay.com/changelog/2025-06-06

Seen only as web-search snippets (not fetched; the claims that depend on them are tagged [unknown]):
- https://community.clay.com/x/support/rb5y9lex0162/difference-between-waterfalls-work-email-and-work
- community.clay.com threads on queued cells, rerun menu labels and run conditions
- clay.com changelog roundups for 2026-07 to 09 (Sculptor, MCP Advanced Search)
