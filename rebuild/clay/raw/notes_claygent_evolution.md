# Clay: Claygent and product evolution (raw research notes)

Clean-room notes. Public sources only, all fetched on 2026-12-24 (UTC). No login.
Tags: **[seen]** = stated in a source fetched for these notes (URL given); **[inferred]** = my reasoning from seen facts; **[unknown]** = not found.
All text is paraphrased. Direct quotes are under 25 words.

Access note: web.archive.org (Wayback Machine) could not be fetched from this environment. WebFetch refused the host and curl's connections were cut by the proxy. The archive.org availability API did answer, and it shows that a snapshot of clay.com/pricing exists at 2023-05-30 (timestamp 20230530050456), but its content could not be read. Pricing history below therefore comes from Clay's own 2026 pricing posts, legacy-plan docs and third-party write-ups, not from snapshots. [seen: https://archive.org/wayback/available?url=clay.com/pricing&timestamp=20230601]

---

## A. Claygent (Clay's AI web-research agent)

### A1. What it is, and how it is positioned
- Clay calls Claygent its AI agent for GTM work: it researches the web, runs plays and orchestrates workflows on top of first- and third-party data. [seen: https://www.clay.com/claygent]
- There are two types in 2026. [seen: https://www.clay.com/claygent]
  - **General-purpose Claygents** run in Tables and Workflows, one row at a time, with no memory between rows (stateless). Example lookups: a LinkedIn URL, an industry tag.
  - **Account Agents** run in Audiences and Workflows across every account in a segment. They have persistent memory, track what changed, and write to the CRM or data warehouse after a person approves. They are in beta.
- Clay separates Claygent (live web research) from plain "Use AI" (offline tasks such as copywriting and categorization). [seen: https://www.clay.com/claygent]
- The public run counter read 5,060,235,046 Claygent runs on the fetch date. [seen: https://www.clay.com/claygent]
- "Run" is defined as each time Claygent finds new data. A 10-row table run once counts 10 runs; running it again counts 10 more. [seen: https://clay.com/blog/claygent-1-billion]

### A2. How a user adds it to a table (current flow, 2026)
Path: `Add column` → `Use AI`. The panel has two tabs. [seen: https://university.clay.com/docs/use-ai-integration-overview]
1. **Generate tab** (recommended): the user describes the goal in plain English, and Clay builds the prompt, recommends a model and creates the output fields. The description can be edited and regenerated. This descends from "Metaprompter" (changelog 2024-11-01; reworked in roundup 25.Q3.4, 2025-08-26). [seen: same URL; https://www.clay.com/changelog ; https://www.clay.com/changelog/product-roundup-25-q3-4]
2. **Configure tab** (advanced):
   - **Use case** selector: `Web research (Claygent)` / `Classify` / `Create or modify content` / `Image generation`. [seen: https://university.clay.com/docs/use-ai-integration-overview]
   - **Model** dropdown. For Claygent the `Auto` toggle is on by default; turning it off lets the user pick a model. `Compare models` shows details. Each entry lists a short description and its credit cost. [seen: same]
   - **Prompt** (free text). [seen: same]
   - **Context** and **Examples** exist only for "Create or modify content", not for web research. [seen: same]
   - **Outputs**: either *Fields* (a field name plus a data type chosen from a dropdown) or a *JSON Schema*. [seen: same]
   - **Account**: by default the Clay-provided account; `+ Add account` attaches the user's own provider key. [seen: same]
   - **Run settings**: `Auto-run` and `Only run if` (a conditional formula). [seen: same]
- **Column references in the prompt**: the Classify input inserts a column by typing `/`, and needs at least one column reference. The doc does not spell out the reference syntax for Claygent prompts. [seen: same] The `/` picker is probably the same for Claygent prompts, and the stored form probably resembles the `{{field_id}}` tokens that appear in community formula examples (e.g. `Clay.getCellStatus({{field}})`). [inferred; community snippet seen only in search results, not fetched]
- **History of the entry point**: until October 2024 AI features were separate actions (Claygent, OpenAI, Anthropic, Gemini). On 2024-10-07 they were merged into one "Use AI" enrichment, with "Web research" as the Claygent choice. [seen: https://www.clay.com/changelog/ai-action-consolidation]

### A3. Claygent Builder / dedicated Claygent screen (2025–2026)
- At Sculpt (2025-09-17) Clay announced Claygent Builder, a place to build, test, version and deploy prompts without spending credits in live tables. [seen: https://www.clay.com/blog/sculp-2025-product-launches]
- 2026-05-07 announcement: Builder is free on every plan (trials included). Users build agents by talking to Sculptor and test them on real data at no cost. It adds uploaded documents and business context, "create once, update everywhere" reuse across tables, version history with one-click rollback, models that can be swapped on the fly, and a "Find Contacts and Jobs" tool. [seen: https://community.clay.com/x/announcements/msg_EDoPl3v2bxFO/claygent-builder-is-live-build-test-and-deploy-gtm]
- Lesson flow [seen: https://university.clay.com/lessons/build-a-claygent]:
  1. Left sidebar → `Claygents`. Each Claygent has its own screen.
  2. Describe the goal; AI writes the Claygent and its prompt.
  3. Review the generated prompt.
  4. Check the inputs (example: name, company, title, all optional).
  5. Test on a suggested record, then on a "table of tests" (tests are not production runs).
  - Settings: model per data point; outputs as separate fields or a JSON schema; context (account context plus business "AI context"); web search and tools depend on the model chosen; tools = any Clay enrichment, user "Functions", or a custom MCP server (needs the server URL and API key).
- Claygent Connectors (MCP access to Salesforce, Gong, Google Docs and similar first-party sources) went live for Enterprise in Sept 2025. [seen: https://www.clay.com/blog/sculp-2025-product-launches]
- Inferred data model: a Claygent is a workspace-level object with versions, and table columns refer to it. That would explain why edits apply "everywhere" and why rollback is possible. [inferred]

### A4. Models and credit cost
Timeline of model options:
- 2023-09: Claygent launches. [seen: https://clay.com/blog/claygent-1-billion] OpenAI's customer story says it was built on GPT-4. [search-result snippet only, not fetched → treat as unverified]
- 2024-04-16 / 04-24: Anthropic Claude and Gemini integrations. [seen: https://www.clay.com/changelog]
- 2024-07-15: **Claygent Neon**, Clay's own model, 2 credits. It handles PDFs and deeper web research, and can split its output across multiple columns instead of one text cell. Users can bring their own API key and pay no credits. [seen: https://clay.com/changelog/introducing-claygent-neon]
- 2024-10-11: **Helium** (1 credit, high volume) and **Argon** (3 credits, multi-step analysis). In the same post, GPT-4o-mini, Claude Haiku and Gemini 1.5 Flash dropped from 1 to 0.5 credits, and o1 rose from 1 to 6. [seen: https://community.clay.com/x/announcements/z7vcvyxl6x1b/exciting-product-update-new-claygent-models-pricin]
- 2025-08-20: **Claygent Navigator**, a browser agent. It applies filters, fills search forms, clicks, paginates, scrolls and parses PDF/XML/CSV, and combines visual reasoning with GPT-5 deep research. 6 credits per run. The user's own keys are not supported. Clay calls it early-stage and not meant for text-only synthesis (it points users to GPT-4.1 or Argon for that). Each run produces a step-by-step **Claygent Replay**. Setup: Use AI → Web research (Claygent) → model "Clay Navigator". [seen: https://www.clay.com/blog/introducing-claygent-navigator ; https://www.clay.com/changelog/product-roundup-25-q3-4]
- 2026-07-16: open-weight models **Kimi K2.6** and **GLM 5.2**, served by Fireworks AI, for cheaper multi-step research. [seen: https://www.clay.com/changelog/new-open-weight-models-for-claygent]
- 2026-10 (the changelog list shows Oct 19; the entry itself says 2026-10-27): **Auto-mode** becomes the default for new Claygents. Each row goes to a model chosen for quality and cost; existing Claygents keep their model. [seen: https://www.clay.com/changelog/auto-mode-for-claygent] Clay says Auto costs 47% less than the most capable model. [seen: https://www.clay.com/blog/sculpt-2026-recap] Auto is variable-priced, so cost per row can differ within one column. [seen: https://university.clay.com/docs/ai-pricing ; https://university.clay.com/docs/use-ai-integration-overview]

Current AI pricing (2026) [seen: https://university.clay.com/docs/ai-pricing]:
- **Fixed** pricing covers about 80% of models, all of Clay's own models included: a flat number of data credits per task, known before the run.
- **Variable** pricing covers about 20%, the advanced reasoning models used for web research: actual LLM cost ÷ the workspace's cost per credit, with 0% markup. Clay holds back an estimate up front (the model's 75th-percentile historical cost × number of rows), then refunds any surplus.
- Every AI prompt also costs **1 Action**, whatever the pricing type.
- Classify is free during alpha (no credits, no action).
- If the credit balance reaches zero mid-run, processing stops, unstarted rows are not run, and finished results are kept.
- Per-model table (content generation / web research): Helium –/1; Argon –/3; GPT-4o 1/var; GPT-4.1 1/var; GPT-5.1 2/var; GPT-5 Mini 0.4/1; GPT-5 Nano 0.2/0.5; o3 5/var; Claude 4.5 Haiku 1/var; Claude 4.5 Sonnet 1.5/var; Claude 4.6 Opus 7.5/var; Gemini 2.5 Pro 3/var; 2.5 Flash 0.5/1; 2.5 Flash Lite 0.5/1; Kimi K2.6 2/var; GLM 5.2 2/var.
- Neon does not appear in the current table, so it may have been retired. [inferred]
- Clay claims its hosted AI runs up to 2× faster than the user's own keys, because Clay has higher rate limits. [seen: same]
- Claygents in tables are on every plan. Account Agents are on Enterprise, Growth and Launch, billed on variable credits only plus 1 action per record. [seen: https://www.clay.com/claygent]

### A5. Web browsing behavior
- Standard Claygent models browse and read pages. Navigator is the first to *interact* with pages (click, fill, paginate). [seen: https://www.clay.com/blog/introducing-claygent-navigator]
- Whether web search and tools are available depends on the model chosen. [seen: https://university.clay.com/lessons/build-a-claygent]
- Navigator cannot log in to personal accounts. Community threads report a browser-session error (`StagehandInitError`), which suggests Navigator runs on the open-source Stagehand/Browserbase stack. [community snippets seen only in search results, not fetched → unverified; the stack is inferred]
- How many pages a standard run visits, timeouts, and the search provider behind it are not documented. [unknown]

### A6. Run conditions and cell states
- Column run settings: `Auto-run` on/off, and `Only run if` (a formula). [seen: https://university.clay.com/docs/use-ai-integration-overview]
- In Sept 2024 Clay added the ability to run individual rows. [seen: https://www.clay.com/changelog (2024-09-16 "Run individual rows")] In Aug 2025 it added warnings about credit usage before table imports, and the option to turn off "Auto-run actions". [seen: https://www.clay.com/changelog/product-roundup-25-q3-4]
- Cell and run statuses [seen: https://university.clay.com/docs/run-progress]:
  - **Successful** (includes "Run condition not met").
  - **Running** (includes queued).
  - **Failed** (missing required inputs, format or type error, cell size limit, run timeout, other).
  - Cell icons: ⏯️ = auto-run off; a green calendar with a check = scheduled; ⌨️ = manual entry.
  - Each column has a progress bar (percentage of all rows run, with a status breakdown on hover). The table shows overall progress at the bottom right.
- Classify-specific: the cell shows the category name, or `Uncertain` when no category reaches the minimum probability (default 85%). Limits during alpha: paid workspaces 10k runs/day and 500k total; free and trial workspaces 100 total. Rows that fail on a limit must be rerun by hand. [seen: https://university.clay.com/docs/use-ai-integration-overview]
- Every Claygent decision shows a reasoning trace, and spend and errors are visible. [seen: https://www.clay.com/claygent] Navigator runs also have Replay. [seen: Navigator blog]
- Empty or errored enrichments charge neither data credits nor actions (2026 pricing). [seen: https://www.clay.com/blog/introducing-clays-new-pricing]
- What a cell looks like with multiple output fields (one cell, expanded into child columns?) is not documented beyond Neon's "split across columns". [unknown] Most likely the main cell holds a JSON object and each output field can be added as its own column. [inferred]

### A7. Related newer AI features
- **Sculptor**: an AI copilot launched 2025-09-17 that builds workflows and analyzes table data from natural language. [seen: https://www.clay.com/blog/sculp-2025-product-launches] Around 2026-11-30 it was rebuilt around a coding agent that runs in a cloud sandbox and uses the new Clay CLI. Availability is limited. [seen: https://www.ai-market-watch.com/news/clay-rebuilds-sculptor-around-a-coding-agent-and-launches-a-cli-1bxu90 (third-party)]
- **Global agent / GTM agent** (Sculpt, 2026-10-08): plans work toward a business outcome using Clay's memory of the business, builds campaigns for the user to approve, and runs scheduled background tasks. Sculpt attendees on paid plans got it that day; early access followed. [seen: https://community.clay.com/x/announcements/msg_Mi2V4qdtkS29/clays-new-global-agent-workflows-and-inbound-sdr-a ; https://www.clay.com/blog/sculpt-2026-recap]
- **Inbound SDR Agent**: preview with a waitlist. It qualifies inbound leads by voice and demos the product in a sandbox. [seen: same]
- **Clay Agent Plugin (CLI and API)**, **Clay MCP** (in Claude, from 2026-01-16; in ChatGPT and Codex, from 2026-05-25), and a **Skills Marketplace**. [seen: https://www.clay.com/changelog ; https://www.clay.com/blog/sculpt-2026-recap]
- "Magic Column" (2024-05-09) and "Find AI" (2024-11-15) appear in the changelog. Their details were not fetched. [seen titles only: https://www.clay.com/changelog]

### A8. Claygent unknowns
- The exact prompt-token syntax and how references are stored. [unknown]
- The maximum output length per field, and the setting itself (a third-party summary mentioned it; the docs fetched here do not). [unknown]
- Concurrency and rate limits per workspace for Claygent. [unknown]
- How Auto-mode classifies rows. [unknown]
- What exactly the reasoning-trace UI shows: sources, URLs visited. [unknown]
- Whether Claygent Builder tests are free with no limit. [unknown]

---

## B. Evolution timeline

| Date | Event | Tag / source |
|---|---|---|
| 2010–2015 | Founders Kareem Amin and Nicolae Rusan: Shared Web → Frame (sold to Sailthru, May 2012) → Dow Jones; both leave late 2015 | [seen: https://research.contrary.com/company/clay] |
| 2017 (June per Contrary) | Clay founded. Aim: make programming power accessible to more people. A "rebuild the terminal" idea was dropped as too developer-centric; they moved to a spreadsheet with built-in API connections | [seen: https://research.contrary.com/company/clay ; https://review.firstround.com/clays-path-to-product-market-fit/] |
| 2017–2021 | Broad, horizontal use (recruiters, sales, engineers…). Around year 3.5 the focus shifts toward salespeople; the team swings between inbound and outbound | [seen: First Round URL] |
| Pre-seed / 2021 | Pre-seed from BoxGroup; $2.5M seed led by First Round (2021 per Sacra) | [seen: https://clay.com/blog/clay-raises-62m-to-turn-any-growth-idea-into-reality ; https://sacra.com/c/clay/] |
| 2021 | Varun Anand joins as co-founder. About 20 customers paying $30–200/month | [seen: Contrary] |
| Jan 2022 | Pivot to outbound data enrichment for growth and sales teams | [seen: Contrary] |
| Feb 2022 | Relaunch on Product Hunt | [seen: Contrary] |
| Spring 2022 | Revenue still near $0. The Slack community (about 200 people at the start) becomes the only support channel | [seen: First Round URL] |
| 2022 | Usage-based **credits** pricing instead of seats; access to 150+ data vendors; higher plans pay less per credit. In hindsight the Pro tier was underpriced | [seen: https://www.clay.com/blog/clay-pricing-memo-internal] |
| 2022–2023 | Revenue grows about 10× each year; customers go from 120 to 1K in 2023 | [seen: Contrary] |
| 2023 | $13.5M Series A led by Sequoia, not announced until 2024 | [seen: Clay $62M blog; Sacra] |
| 2023 | Clay coins the "GTM Engineer" role | [seen: pricing-memo page sidebar, per the fetch summary; weak] |
| Sept 2023 | **Claygent** launches | [seen: https://clay.com/blog/claygent-1-billion] |
| Mar–Apr 2024 | New enrichment search UI; Apify source; suggested enrichments; auto-dedupe; Claude (04-16) and Gemini (04-24) integrations; **Editable Waterfalls** (04-25); **self-serve annual plans** (04-29) | [seen: https://www.clay.com/changelog] |
| May 2024 | "Pricing 3.0": same-month top-ups (50% premium) and rollover capped at 2× the monthly allocation | [seen: Contrary] |
| May 9, 2024 | Magic Column | [seen: changelog] |
| Jun 27, 2024 | **$46M Series B** led by Meritech at a $500M valuation ($62M raised in total). 100k+ users, 2,500+ customers, 75+ data providers, 11k community members | [seen: Clay $62M blog] |
| Mid-2024 | About 30% of customers use Claygent, about 500K tasks/day | [seen: Contrary] |
| Jul 15, 2024 | Claygent Neon (2 credits) | [seen: Neon changelog] |
| Jul 30, 2024 | New global navigation | [seen: changelog] |
| Aug 2024 | **Custom waterfalls** (08-19); **workbooks** (08-20) | [seen: changelog] |
| Early 2024 → | Move upmarket to enterprise | [seen: Contrary] |
| Sept–Oct 2024 | Run individual rows; AI actions merged into "Use AI" (10-07); round-robin enrichment; Helium and Argon models (10-11) | [seen: changelog; consolidation entry; community post] |
| Nov 2024 | Metaprompter, shared workbooks, new-hire signals, Outreach integration (11-01); Find AI, JSON inputs (11-15) | [seen: changelog titles] |
| Dec 2024 | "Simplified email sequencers", Notion and Google Docs integrations | [seen: changelog title] |
| 2024 (full year) | Revenue about $30M (about 6×), near breakeven | [seen: Contrary; Sacra] |
| Jan 2025 | **$40M Series B expansion at $1.25B** (Meritech); acquires Avenue (ops automation) | [seen: Contrary] |
| Feb 2025 | Community equity offering; 40+ Clay Clubs | [seen: Contrary] |
| May 2025 | Custom signals alongside built-in ones (job change, social listening, news); Sequoia-led tender offer at $1.5B; 8K+ customers | [seen: Contrary] |
| Jun 5, 2025 | Claygent passes 1B runs | [seen: Claygent 1B blog] |
| Aug 2025 | **$100M Series C led by CapitalG at $3.1B** (reported in June, confirmed in August) | [seen: Sacra; TNW back-reference] (TechCrunch not fetched) |
| Aug 20–26, 2025 | Claygent Navigator and Replay; Metaprompter reworked; credit-usage warnings | [seen: Navigator blog; 25.Q3.4] |
| Sept 17, 2025 | **Sculpt 2025**: Sculptor, Claygent Builder, Claygent Connectors (MCP, Enterprise), Audiences (Q4 2025 waitlist), Web Intent (open beta for Pro and Enterprise); Sequencer described as "native email campaign engine" | [seen: https://www.clay.com/blog/sculp-2025-product-launches] |
| 2025 (full year) | Revenue 4× (Clay) / +260% y/y (Sacra). Expected to end the year near $100M revenue (NYT via search snippet, not fetched) | [seen: Sculpt 2026 recap; Sacra] |
| Jan 2026 | $55M employee tender offer led by DST at a $5B valuation; Clay in Claude (MCP, 01-16) | [seen: Sacra; changelog] |
| Feb 2026 | Audiences, Workflows and Sequencer v2 referred to as "post-Feb 2026" features | [seen: https://university.clay.com/docs/legacy-plans] |
| Mar 10–30, 2026 | Table versioning and changelog; Delay Runs; Functions; Attio integration | [seen: changelog] |
| **Mar 11, 2026** | **Pricing overhaul**: two meters, **Data Credits** (third-party data, from $0.05) and **Actions** (platform work, under $0.01). Plans: Free (100 DC / 500 actions), Launch from $185 (2.5K / 15K), Growth from $495 (6K / 40K; CRM, Web Intent, Ads, HTTP API), Enterprise custom. Starter / Explorer / Pro become legacy (legacy Pro was $800/month). Data costs cut 50–90%; top-up premium cut from 50% to 30%; no charge for empty results; AI split into fixed vs token-based pricing. Clay expected about a 10% revenue hit | [seen: https://www.clay.com/blog/introducing-clays-new-pricing ; https://www.clay.com/blog/clay-pricing-memo-internal] |
| Mar 25, 2026 | **Audiences** in Enterprise beta | [seen: https://www.clay.com/blog/audiences-enterprise-beta-launch] |
| Apr 10, 2026 | Deadline for switching between legacy plans | [seen: new-pricing blog] |
| May 7, 2026 | Claygent Builder (via Sculptor) free on all plans | [seen: community announcement] |
| May 25, 2026 | Clay MCP in Codex | [seen: changelog] |
| Jun 23, 2026 | **Audiences** announced broadly: free on Launch, Growth and Enterprise; removes the 50k-rows-per-table limit | [seen: https://www.clay.com/blog/announcing-audiences] |
| Jul 16, 2026 | Open-weight models in Claygent | [seen: changelog entry] |
| Sept 1, 2026 | **Clay Sequencer GA** (built on Audiences; buy domains and inboxes; AI snippets; Claygent-drafted replies) | [seen: https://www.clay.com/blog/clay-email-sequencer] |
| Sept 9, 2026 | **$115M Series D led by Wellington at $7.1B**; 17k+ customers | [seen: https://thenextweb.com/news/clay-raises-115m-series-d-7-1bn-valuation-wellington] |
| Sept 2026 | Sacra estimates $200M ARR | [seen: Sacra] |
| Oct 8, 2026 | **Sculpt 2026** (about 2,000 attendees): agent-first building / global agent; Workflows (open beta); Inbound SDR Agent (preview) | [seen: Sculpt 2026 recap; community announcement] |
| Oct 2026 | Claygent Auto-mode becomes the default; SCIM; signals → Workflows (10-19 roundup) | [seen: auto-mode entry; https://www.clay.com/changelog/product-roundup-week-of-october-12-2026] |
| ~Nov 30, 2026 | Sculptor rebuilt on a coding agent; CLI launched | [seen: ai-market-watch (third-party)] |
| Dec 2, 2026 | **Workflows GA** | [seen: listing on the Sculpt 2025 blog page and the Sculpt 2026 recap; the date comes from a sidebar → weak] |
| Dec 8, 2026 | **Flex** plan, $50/month (3K actions, 500 DC; includes Sequencer) | [seen: https://www.clay.com/pricing ; sidebar date on the sculp-2025 page] |
| Dec 31, 2026 | Legacy-plan customers' unlimited access to Audiences, Account Agents, Workflows, Plugin and Sequencer ends; a limited allowance follows | [seen: Sculpt 2026 recap] |

### B2. Pricing snapshots
- **Legacy (around 2022 – Mar 2026)**: Starter $149/month with 2,000 credits [seen: https://landbase.com/blog/clay-pricing (third-party)]; Explorer $349/month [seen: same]; Pro $800/month [seen: Clay new-pricing blog]. Credits for Explorer and Pro were not found. [unknown] Cost per credit: Starter about $0.07–0.08, Pro about $0.012–0.016; annual discount 10%; top-up premium 50%. [seen: https://university.clay.com/docs/legacy-plans]
- **Earlier pricing (2022–2023)**: the Wayback snapshots could not be read (see the access note). Prices of the free plan and the first plans are [unknown].
- **Dec 2026 page**: Free $0 (500 actions / 100 DC); Flex $50 (3K / 500, monthly only); Launch $167 shown, "from $185" in the FAQ (15K / 2.5K); Growth $446 shown, "from $495" in the FAQ (40K / 6K); Enterprise custom (200K+ / 100K+). Seats unlimited on every plan. Top-ups carry a 30% premium. Add-on data credits: 2.5K for $125/month up to 50K for $2,125/month. Add-on actions: 15K for $60/month up to 200K for $540/month. The lower card prices are probably annual billing with the 10% discount ($185 × 0.9 ≈ $167; $495 × 0.9 ≈ $446). [seen: https://www.clay.com/pricing; the annual reading is inferred]
- **Direction of pricing changes** [inferred]: seat-free credits (2022) → rollover and top-ups (2024) → AI moves to token pass-through for reasoning models (2025–26) → two meters separating data resale from orchestration (Mar 2026) → low-end Flex plan bundled with Sequencer (Dec 2026). The pricing unit followed the product as it grew from a data marketplace into a GTM platform.

### B3. Funding summary
Pre-seed BoxGroup → seed $2.5M (First Round, 2021) → Series A $13.5M (Sequoia, 2023, not announced at the time) → Series B $46M at $500M (Meritech, Jun 2024) → B expansion $40M at $1.25B (Jan 2025) → tender at $1.5B (May 2025) → Series C $100M at $3.1B (CapitalG, Aug 2025) → tender at $5B (DST, Jan 2026) → Series D $115M at $7.1B (Wellington, Sept 2026). [seen: sources in the table above]

### B4. Biggest evolution unknowns
- Exact 2022–2023 plan prices and credit amounts (Wayback blocked). [unknown]
- When the first waterfall enrichment launched. Only "editable" (Apr 2024) and "custom" (Aug 2024) waterfalls are dated. [unknown]
- The beta start date of native email sequencing (somewhere between Dec 2024 "simplified email sequencers" and the Sept 2026 GA). [unknown]
- The Audiences timeline conflicts: Q4 2025 waitlist (Sculpt 2025) → Enterprise beta in Mar 2026 → broad availability in Jun 2026. [seen, but inconsistent]
- Signals launch dates beyond "custom signals, May 2025". [unknown]

---

## Sources (all fetched 2026-12-24)
- https://university.clay.com/docs/claygent (404)
- https://university.clay.com/docs/claygent-navigator (404)
- https://university.clay.com/docs/clay-credits-overview (404)
- https://university.clay.com/docs/ai-pricing
- https://university.clay.com/docs/use-ai-integration-overview
- https://university.clay.com/lessons/build-a-claygent
- https://university.clay.com/docs/run-progress
- https://university.clay.com/docs/legacy-plans
- https://www.clay.com/claygent
- https://www.clay.com/pricing
- https://www.clay.com/changelog
- https://clay.com/changelog/introducing-claygent-neon
- https://www.clay.com/changelog/ai-action-consolidation
- https://www.clay.com/changelog/auto-mode-for-claygent
- https://www.clay.com/changelog/new-open-weight-models-for-claygent
- https://www.clay.com/changelog/product-roundup-25-q3-4
- https://www.clay.com/changelog/product-roundup-week-of-october-12-2026
- https://clay.com/blog/claygent-1-billion
- https://www.clay.com/blog/introducing-claygent-navigator
- https://www.clay.com/blog/sculp-2025-product-launches
- https://www.clay.com/blog/sculpt-2026-recap
- https://www.clay.com/blog/introducing-clays-new-pricing
- https://www.clay.com/blog/clay-pricing-memo-internal
- https://www.clay.com/blog/clay-email-sequencer
- https://www.clay.com/blog/announcing-audiences
- https://www.clay.com/blog/audiences-enterprise-beta-launch
- https://clay.com/blog/clay-raises-62m-to-turn-any-growth-idea-into-reality
- https://community.clay.com/x/announcements/msg_EDoPl3v2bxFO/claygent-builder-is-live-build-test-and-deploy-gtm
- https://community.clay.com/x/announcements/z7vcvyxl6x1b/exciting-product-update-new-claygent-models-pricin
- https://community.clay.com/x/announcements/msg_Mi2V4qdtkS29/clays-new-global-agent-workflows-and-inbound-sdr-a
- https://review.firstround.com/clays-path-to-product-market-fit/
- https://research.contrary.com/company/clay
- https://sacra.com/c/clay/
- https://thenextweb.com/news/clay-raises-115m-series-d-7-1bn-valuation-wellington
- https://www.ai-market-watch.com/news/clay-rebuilds-sculptor-around-a-coding-agent-and-launches-a-cli-1bxu90
- https://landbase.com/blog/clay-pricing
- https://archive.org/wayback/available?url=clay.com/pricing&timestamp=20230601 (API only; the snapshot itself was blocked)
- https://web.archive.org/web/20230530050456/https://www.clay.com/pricing (blocked, not read)
