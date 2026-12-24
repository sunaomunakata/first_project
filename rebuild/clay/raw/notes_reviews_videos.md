# Clay teardown — raw notes: user reviews & demo videos

Collected 2026-12-24 from public sources only (no login). Tags:
- **[seen]** stated in a source actually fetched (URL given; for videos, URL + mm:ss)
- **[seen-2nd]** seen, but in a secondhand page that quotes or summarizes the original (for example, a competitor blog quoting G2). The original was not reachable. Weigh it lower.
- **[seen-snippet]** seen only in a search-engine result snippet. The page itself did not render without JavaScript.
- **[inferred]** my reasoning from seen facts
- **[unknown]** not visible in any public source fetched

All text is paraphrased. Direct quotes are under 25 words and in quotation marks. Full transcripts are kept outside the repo.

## 0. Access log: what could and could not be read

| Source | Result |
|---|---|
| G2 (list pages and single review pages) | HTTP 403. Read only through pages that quote G2 with links to each review (ZoomInfo blog, Amplemarket blog). [seen] |
| Capterra, TrustRadius | HTTP 403. Not read. [seen] |
| Reddit (www / old / JSON) | Blocked (fetch tool refuses; old.reddit sends a login wall). No thread read directly. [seen] |
| Hacker News (Algolia API) | Readable. Used. [seen] |
| Clay Community (community.clay.com) | Pages render with JavaScript; the HTML has no post text. Only search snippets. [seen] |
| LinkedIn / X | Not fetched directly. One LinkedIn post known only through LeadGenius. [seen-2nd] |
| YouTube via yt-dlp | Subtitles for 4 of 6 chosen videos were downloaded. After that YouTube returned 429, then "Sign in to confirm you're not a bot". I stopped and did not work around it. [seen] |

Consequence: complaint frequencies below come from (a) the G2 counts shown on the ZoomInfo page, (b) how many independent sources raise each theme, and (c) HN. They are **not** a systematic sample. [inferred]

---

## 1. Complaint themes

Frequency key: **High** = raised by most sources and the top G2 con; **Med** = several independent sources; **Low** = one or two sources.

### T1. Credits: fast burn and hard to predict — **High** (the most-cited complaint)
Related features: credit metering on every enrichment, waterfall, Claygent, running a whole column or table.
- G2 rating 4.6/5 from 234 reviews. The ZoomInfo summary calls credits the biggest source of negative reviews. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review]
- G2 reviewers quoted by Amplemarket: credits run out sooner than expected, the counter is stressful, and one team used a plan's credits in 3 days. Amplemarket says users often miss their credit forecast by 40% or more. [seen-2nd: https://www.amplemarket.com/blog/how-much-does-clay-really-cost]
- One reviewer said a 500-contact list used 8,000 credits, about 80% of a month's allowance. [seen-2nd: same Amplemarket page]
- HN "Ask HN: Alternatives to Clay for Enrichment?" (2025-11-02): a beginner says Clay is getting far too expensive, because each extra field (decision-maker email, tech stack, hiring) costs more credits. [seen: https://news.ycombinator.com/item?id=45791605]
- An HN comment (2024-08-23) calls Clay "ridiculously expensive". [seen: https://news.ycombinator.com/item?id=41329712]
- Competitor-written Reddit summaries say credit burn is the most common complaint in r/coldemail, r/sales and r/SaaS. They link only to subreddit searches, not to threads. [seen-2nd: https://demos.kingstonesystems.com/blogs/clay-com-reddit-review (redirected from ciela.ai); https://prospeo.io/s/clay-reviews (search snippet only)]

### T2. Runs that waste credits: failed, accidental or over-broad — **High**
Related features: run controls (run 10 rows vs. all rows), auto-run, dedupe/settings that trigger re-runs, waterfall charging.
- A G2 reviewer says failed enrichments still used credits, and the team ran out of the month's credits early. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review → G2 review 12742052]
- A 1-star G2 reviewer: changing a dedupe setting re-ran a whole workbook and burned about $1,000 of credits, with no clear warning. [seen-2nd: same page → G2 review 13442812]
- A G2 reviewer meant to test 10 rows but ran the full dataset: 3,000 credits in about 90 seconds, with no undo and no confirmation prompt. [seen-2nd: https://www.amplemarket.com/blog/how-much-does-clay-really-cost]
- There is no sandbox. Every test uses live credits, and new users burn credits while learning. One user reported 2,000 credits in their first week. [seen-2nd: same page]
- Clay Community support threads (titles and snippets): a waterfall run on about 10 rows cost about 10k credits; 20,000+ credits used against a projected 3 per row; a revenue waterfall used many credits but found no revenue; staff said a bug was involved in some cases. [seen-snippet: https://community.clay.com/x/support/lkqjz7hmqamq/waterfall-issue-credits-consumed-without-populatin, https://community.clay.com/x/support/6buovvpsasxy/adjusting-credits-for-company-revenue-waterfall-is, https://community.clay.com/x/support/1gf1apnm2f2s/email-enrichment-issue-unexpected-credit-charges-e, https://community.clay.com/x/support/7x1l3f9d819p/concern-over-unfair-charges-for-empty-total-fundin]
- Clay's stated policy (2026 pricing): enrichments that return no data, and API errors, use neither Data Credits nor Actions. [seen: https://www.clay.com/blog/introducing-clays-new-pricing] The complaints above may come from before this policy, or from edge cases (a provider returns an empty object that counts as a "result"). [inferred]
- Rebuild implication: a cost preview before each run, a confirmation step past a cost threshold, a dry-run/sandbox mode, a warning when a settings change will re-run cells, and refunds for empty results. [inferred]

### T3. Learning curve — **High** (top G2 con, 16 mentions per ZoomInfo)
Related features: formula / conditional "only run if" logic, waterfall setup, Claygent prompting, HTTP API column.
- Advanced logic and formula chains feel like programming; steep without background in enrichment logic. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review → G2 review 11686209]
- HN: a user who considered themselves capable "hated onboarding to clay". [seen: https://news.ycombinator.com/item?id=41329712]
- HN Show HN for a competing product (2024-08-22) positions against Clay's steep learning curve for elaborate waterfall setups. [seen: https://news.ycombinator.com/item?id=41324576]
- Competitor summary: about 5–6 hours to learn one complex workflow, and a wrongly set waterfall can burn 10x the planned credits. [seen-snippet: prospeo.io / leadmagic.io search results — unverified]
- Some buyers expected Clay to send email. It does not; a separate sending tool is needed. [seen-2nd: https://demos.kingstonesystems.com/blogs/clay-com-reddit-review]

### T4. Price level and the March 2026 pricing change — **Med–High**
Related feature: pricing / metering (Data Credits + Actions).
- On 2026-03-11 Clay split credits into **Data Credits** (third-party data) and **Actions** (platform work: each enrichment or workflow step, each AI run, sending to tools, exports). Launch from $185/mo, Growth from $495/mo (adds CRM integrations, HTTP API, Web Intent, Ads). Top-up premium cut from 50% to 30%. Bring-your-own-key skips Data Credits but still uses one Action per step. [seen: https://www.clay.com/blog/introducing-clays-new-pricing]
- Clay says about 85% of customers pay less and expects about –10% net revenue. [seen-snippet: Clay internal memo coverage, https://www.clay.com/blog/clay-pricing-memo-internal]
- Critics: the problem is less the price than **forecastability**. Agencies cannot quote clients when every step costs money. A GTM engineer asked whether to "add this safety check" or "split this into another column" now that each step is metered. [seen-2nd: https://www.leadgenius.com/resources/clays-pricing-change-just-proved-the-bear-case (competitor, 2026-08-08)]
- A LinkedIn post titled "Did Clay commit harakiri?" drew hundreds of reactions. [seen-2nd: same LeadGenius page; post URL not given]
- A Clay Community thread called the change a bad precedent over API costs. [seen-snippet: https://community.clay.com/x/general/gvdwf08znxho/concern-over-api-cost-impact-on-clay-pricing-stra]
- Before the change: HN posts say heavy users paid over $300/mo only to be allowed to use their own API keys (HTTP API was gated to a higher plan). [seen: https://news.ycombinator.com/item?id=45780735]
- A founder on G2 says recent pricing changes made Clay pricier. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review → G2 review 11445921]
- An HN user complained that pricing could not be seen without logging in (about a Clay alternative, but it shows the expectation). [seen: https://news.ycombinator.com/item?id=44911543]

### T5. Data accuracy and coverage — **Med**
Related features: waterfall providers, native Find People data, phone enrichment.
- Phone coverage is weak: mobile match rates reported around 30–35%. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review → G2 review 12742052]
- Some data is wrong and needs manual checking. [seen-2nd: same page → G2 review 13378741]
- Native Find People data: one agency tutor says other data tools have higher quality, but adds "your mileage may vary". [seen: https://www.youtube.com/watch?v=HqdvpIGiOz4 @09:13–09:34]
- Clay's own lesson says Find People results are a snapshot, and Enrich actions should be used when live accuracy matters. [seen-snippet: https://university.clay.com/lessons/finding-people-in-clay]
- Counterpoint: an HN commenter says most alternatives lack waterfalls, so you end up with about 50% enriched instead of 90–95%. [seen: https://news.ycombinator.com/item?id=45794597]

### T6. Claygent output quality depends on prompting — **Low–Med**
Related feature: Claygent.
- Good results take time to learn how to write prompts. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review → G2 review 12576631]
- Tutorials work around this by splitting the job: a cheap model scrapes and summarizes the site, then a stronger model classifies from the summary, with strict output ("only output B2B or b2c"). [seen: https://www.youtube.com/watch?v=HqdvpIGiOz4 @17:32–18:34, @21:22–23:30]

### T7. CRM sync timing — **Low**
Related feature: CRM sync / signals.
- Signals are captured once a day, so a lead can slip past a CRM block list between syncs. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review → G2 review 12714844]

### T8. Support — **Low, mixed**
- Positive: staff who understand the product give practical help. [seen-2nd: same page → G2 review 13000128]
- Negative: a financial-services reviewer found it hard to reach a live person. [seen-2nd: same page → G2 review 12754165]

### T9. Performance on large tables — **[unknown]**
- No fetched source gave a concrete complaint about slow or crashing large tables. The ZoomInfo page notes only the Free plan's 200-row limit. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review] "Large tables" show up as a source of bill shock, not slowness. [seen-2nd: https://demos.kingstonesystems.com/blogs/clay-com-reddit-review]
- A tutor limits an import to 50 rows "so this table doesn't take forever to load". [seen: https://www.youtube.com/watch?v=HqdvpIGiOz4 @10:15]

---

## 2. What users love (a rebuild must match these)

- **Integrations and ease of use**: tied as the most-cited G2 pros, 18 mentions each per ZoomInfo. [seen-2nd: https://pipeline.zoominfo.com/sales/clay-review]
- **Waterfall = coverage**: many providers in one place, standardized output; the HN view is that without waterfalls you get about 50% coverage instead of 90–95%. [seen-2nd: G2 review 12701409 via ZoomInfo; seen: https://news.ycombinator.com/item?id=45794597]
- **One place for many providers and no extra accounts**: the core value is easy access to many data providers, with an AI agent as fallback when no provider has the data. [seen: https://news.ycombinator.com/item?id=45792805; https://www.youtube.com/watch?v=HqdvpIGiOz4 @16:51–17:30]
- **Claygent for unstructured research**: careers pages, news, signals that used to be searched by hand. [seen-2nd: G2 review 12576631 via ZoomInfo]
- **HTTP API column**: call any vendor without a native connector. [seen-2nd: G2 review 12714844 via ZoomInfo; seen: https://www.youtube.com/watch?v=HqdvpIGiOz4 @14:45–15:26]
- **End-to-end: source → enrich → CRM / sequencer** in one app, and the table is reusable for the next batch. [seen-2nd: G2 review 12738185 via ZoomInfo; seen: https://www.youtube.com/watch?v=HqdvpIGiOz4 @26:16–26:36]
- **Time saved on manual research.** [seen-2nd: G2 review 12100459 via ZoomInfo]
- Power users who invest the time become strong advocates. [seen-2nd: https://demos.kingstonesystems.com/blogs/clay-com-reddit-review]
- Clay's credit model is copied by others: an open-source billing project published a guide to "Clay-like credit-based billing". [seen: https://news.ycombinator.com/item?id=44245781]
- Many "Clay alternative" Show HNs (open source, Google Sheets version, personal clone) exist, all pitching lower cost or simplicity. This suggests the table + enrichment-column pattern is the accepted model and price is the main attack surface. [seen: https://news.ycombinator.com/item?id=45493974, https://news.ycombinator.com/item?id=46317166, https://news.ycombinator.com/item?id=44910883, https://news.ycombinator.com/item?id=44220132; inferred conclusion]

---

## 3. Theme → feature map (summary)

| Theme | Waterfall | Claygent | Find People/Companies | CRM sync | Pricing/metering |
|---|---|---|---|---|---|
| T1 Credit burn | ● | ● | | | ● |
| T2 Wasted runs | ● | ● | | | ● |
| T3 Learning curve | ● | ● | | | |
| T4 Pricing change | ● | ● | | ● (Growth plan gate) | ● |
| T5 Data accuracy | ● | | ● | | |
| T6 Prompt quality | | ● | | | |
| T7 Sync timing | | | | ● | |
[inferred from §1]

---

## 4. Videos

Picked 6 videos. Subtitles were downloaded for 4; the other 2 were blocked by YouTube (429, then a bot check). Clay University lesson pages (`/lessons/build-a-claygent`, `/lessons/find-people-clay-101`) mention a video but contain no embed id or transcript. [seen]

| # | Video | Channel | Upload date | Length | Covers | Transcript |
|---|---|---|---|---|---|---|
| V1 | Clay.com Beginner Walkthrough 2026 - Step-by-Step Guide — https://www.youtube.com/watch?v=HqdvpIGiOz4 | Matt Lucero (agency owner) | 2025-02-26 (title says 2026) | 28:00 | Find People, work-email waterfall, HTTP API, conditional runs, AI web research (Claygent-type), sequencer push | Yes |
| V2 | The Easiest Way To Get B2B Clients In 2025 [Clay.com Tutorial] — https://www.youtube.com/watch?v=tbe8LBJOSSc | Clay (official) | 2024-05-16 | 7:59 | Product overview: sources, enrichment, waterfall, AI, Claygent, CRM push | Yes |
| V3 | CLAY Company Waterfall Enrichment, Explained in simple way — https://www.youtube.com/watch?v=1AB3H7aWJ0Q | GTM With Deepika | 2026-02-14 | 12:40 | Company waterfalls: domain, funding, tech stack, job openings | Yes |
| V4 | 5+ ways to "find people at company" inside Clay.com — https://www.youtube.com/watch?v=kQNbqTGKyRA | Tim Yakubson | 2025-02-05 | 4:15 | Find-contacts options (mostly external sources; light on UI) | Yes (low value) |
| V5 | Clay.com Tutorial #3 - Enrich & Research Data with Claygent — https://www.youtube.com/watch?v=oGhWIQAGHbo | Lead Assassin | 2024-08-14 | 9:33 | Claygent | **No** (429 / bot check) |
| V6 | Find People from Filtered Views of Companies in Clay.com — https://www.youtube.com/watch?v=WayM1jJlnF0 | Luke Ward \| GTM & AI Workflows | 2025-01-11 | 6:56 | Find People from a companies table | **No** (429 / bot check) |

Other candidates found but not processed: "Full Clay.com Course (6+ Hours)" by Tim Yakubson and Clay (1JiLlbgyVWo, 6:07:12); "Inside Clay's GTM agent rebuild" by LangChain (efBlbQahwng, 1:07:56), likely useful for Claygent internals; "Testing Sculptor: Is Clay's AI Table Builder Really All That?" (EyWvoY8HnWI). [seen: yt-dlp search output]

The outlines below come from the spoken transcript. On-screen content is **inferred from narration** (no frames were viewed). Timestamps are the start of a ~20-second caption block.

### V1 outline — Matt Lucero, beginner walkthrough (HqdvpIGiOz4)
- 02:02 Dashboard is a list of **tables**; tables are the core object where data is uploaded and transformed. [seen]
- 02:23 **New → Table**: import from HubSpot, Salesforce, CSV upload, or find people natively. [seen]
- 02:44–03:47 Demo table built from an Apollo export; about half the rows have no email. [seen]
- 04:07 Column 1: a single-provider email-finder enrichment (Prospeo) set to **run only if email is empty**. [seen]
- 04:48–05:09 A **merge** column combines the original email and the found email into one column; about 4 more emails filled. [seen]
- 05:50–06:10 Email validation through an **HTTP API** column (external validator), only run if an email exists; returns a status. [seen]
- 07:31–08:11 **AI agent visits each company website** and writes a long summary; a second AI prompt reads the summary and outputs true/false for fit (for example, "is a brokerage"). [seen]
- 08:31 Push qualified rows to a sequencer (Smartlead) — whole flow in one tool. [seen]
- 09:13 Rebuild from scratch: **New table** → Find People search; other sources listed: Ocean, Google Maps scraper, Apollo integration, CSV. [seen]
- 09:34–10:15 **Find People filters**: job level C-suite, industry Arts & Design, country United States, also language; **Preview search** shows about 12,000 matches. [seen]
- 10:15 **Import into new table** with a **limit** (set to 50 rows). [seen]
- 10:36 Imported columns: first name, company name, job title, location, company website, LinkedIn profile (full and last name hidden). [seen]
- 11:16–12:00 **Add enrichment → "business email" → Work Email Waterfall**: a list of providers run in order; it asks for name and domain inputs and includes validation. [seen]
- 11:38 Tutor uses his own provider key "to save money" on credits. [seen]
- 12:20–12:41 **Remove provider** button to edit the waterfall; he keeps 2 providers (LeadMagic, Prospeo). [seen]
- 13:01 **Save → run for 10 rows**; some cells show **"missing input"** where the company website was empty. [seen]
- 13:22 About 5 of 10 found; then he runs the column for all rows. [seen]
- 14:04 Native email validation providers are listed (for example Debounce, Enrichley, Hunter, LeadMagic). [seen]
- 14:45–15:06 **HTTP API** enrichment: technical config form; **Apply template** loads a saved API config; save and run 10 rows. [seen]
- 15:26–15:46 Clicking a cell opens the response; a response field is **added as a new column** ("ListMint results"). [seen]
- 15:46–16:51 **Edit column → conditional formula section → "Use AI"**: type a plain-English condition, insert column references with **"/"**, click **Generate formula**, preview, mark "output is correct", save. [seen]
- 17:32–18:34 Advice: scrape/summarize in one column with a cheap model, then interpret in another column with a better model — reuse and cost reasons. [seen]
- 18:56–19:37 AI web-scraper column: **choose model**; billing either in **Clay credits or your own OpenAI key**; he picks GPT-4o mini. [seen]
- 19:59 Prompt with "/website" column reference: visit the site and write an exhaustive summary. [seen]
- 20:19–20:59 Condition: only run if validation result is valid or catch-all valid. [seen]
- 21:44 Shows a **per-row cost estimate** of about $0.00126 with own key for the cheap model. [seen]
- 22:05–22:25 Second AI column: "**Use AI**" non-web-scraper variant, Anthropic Claude 3.5 Sonnet, classify B2B / b2c. [seen]
- 23:10–23:30 Prompt asks for single-token output so it can be filtered on. [seen]
- 23:52–24:12 Forgot to insert the summary reference — "why it's good to run it in small chunks" so mistakes don't burn credits. [seen]
- 24:53–25:34 **Add enrichment → Smartlead → add lead to campaign**, only run if type is B2B; select campaign; **map fields** (first name, last name, domain, LinkedIn). [seen]
- 25:55 Result "didn't add lead" until Smartlead-specific settings boxes are ticked. [seen]
- 26:56 Add-enrichment catalog also lists phone, funding, Instagram, GitHub, and more. [seen]

### V2 outline — Clay official overview (tbe8LBJOSSc)
- 00:00 Clay has four parts: data sources, data enrichments, AI tools, external tool connections. [seen]
- 00:21–00:41 **Create new → Table** shows native sources: companies from LinkedIn, businesses from Google Maps, people from Sales Navigator, HubSpot contacts, CSV import, **webhook**. [seen]
- 01:02 Some sources need API keys, some are free, some cost credits; example search: accounting firms, 2–1,000 employees, US → import to new table. [seen]
- 01:22–01:43 **Add column → Add enrichment**; a provider form has **required** inputs (company domain) and **optional** ones (LinkedIn, Twitter, Facebook URL, name) that improve accuracy. [seen]
- 02:03 **Waterfall**: company revenue tries Clearbit then Owler. [seen]
- 02:23 Work-email waterfall with **six providers** in sequence; needs only name + company domain. [seen]
- 02:44 Any API can be connected when no native enrichment exists. [seen]
- 02:44–03:25 **AI enrichment templates**: pick "classify as B2B or B2C", map the description column, **Use template** fills the prompt, which can be edited freely; runs for every row. [seen]
- 03:45 **Claygent** scrapes the web for niche data points (past webinars, where the founder studied) given the right prompt. [seen]
- 04:06–04:26 Outbound connections: Zapier, Smartlead, Instantly, HubSpot, Salesloft, Salesforce; HubSpot **create or update** record via Add enrichment. [seen]
- 04:46–05:06 Example workflow: LinkedIn companies source → **Enrich company** from LinkedIn URL → Claygent finds office address. [seen]
- 05:26–06:08 AI rewrites the description into a blurb and casualizes the address for email copy. [seen]
- 06:29 Yelp integration finds dinner spots near HQ. [seen]
- 06:50 **Find people from LinkedIn** (titles: founder, CEO, president) writes to **another table**, linked to the company table. [seen]
- 07:10 **Work email waterfall** → validated emails → normalize company name → send to Instantly. [seen]
- 07:31 In the sequencer, variables are filled from Clay columns; preview shows a personalized email. [seen]

### V3 outline — Company waterfalls (1AB3H7aWJ0Q)
- 00:40–01:01 Defines waterfall as fallback: try a source; if empty try the next (example Clearbit → another → Apollo); saves credits, better coverage. [seen]
- 01:01 **New workbook → blank table**, rename table, rename column "company name", add 10 rows by hand. [seen]
- 01:44–02:05 **Add column → Add enrichment → search "company domain"**; first result is a waterfall; **full configuration** shows the ordered provider list (Clearbit, others, Google, HG Insights). [seen]
- 02:05–02:26 Per provider: use **your own API key or Clay credits**; **add section** for more providers; **reorder** by credit cost (1 credit, 2 credits…). [seen]
- 02:26–03:06 Map input (company name); conditional "**only run if** company name is not empty" via **Generate formula**; **Save / Save and don't run**. [seen]
- 03:06–03:27 Expand the waterfall (arrow) to see each provider's sub-column; final merged **domain** column. [seen]
- 03:48–04:09 **Funding info** search shows several waterfall variants (5+ / 4+ / 3+ tools) and single providers (Crunchbase). [seen]
- 04:09–04:30 Add a provider account from the provider's settings. [seen]
- 04:30–04:51 Output of waterfall 1 (domain) is input to waterfall 2; optional LinkedIn URL input; condition "domain not empty". [seen]
- 04:51–05:12 Run row 1: first three providers return nothing, the fourth returns about 8 fields (funding amount, currency, date, round, latest round…). [seen]
- 05:34 Build a **custom waterfall** with any tool: add actions and set "run next only if previous empty". [seen]
- 05:54–06:36 Alternative: Claygent-based "how much funding has a company raised" template at about 1 credit per row. [seen]
- 06:36 Rows show **error** when the needed social links are not mapped. [seen]
- 07:18–07:39 **Tech stack** waterfall; providers ordered by cost: 1, 2, 4, 18 credits per row. [seen]
- 08:01 Condition joining several columns: domain not empty AND funding not empty. [seen]
- 09:25–10:08 **Company job openings** waterfall; "test 2–3 rows first, then all rows". [seen]
- 10:29 Cell shows 162 job openings; click to expand a list (title, location, function, posting URL, posted/closed dates). [seen]
- 10:49–11:10 **Find jobs** (filter by job title, description, location, last 30 days) as a separate action. [seen]
- 11:30–11:51 Tips: add a column recording **which source** gave the data; set quality checks; **cache** domains in a master table to avoid re-enriching. [seen]

### V4 outline — Find people at company (kQNbqTGKyRA)
Mostly an overview of external sources and a course promotion. One relevant UI line:
- 02:44–03:04 **Add enrichment** (top right) → type "contacts" → **Find contacts at company**, with filters; or Apollo enrich person/company with own API key. [seen]
- 01:43 Using Claygent to visit Facebook / TripAdvisor pages to find owners of brick-and-mortar businesses. [seen]

### V5, V6 — no transcript
YouTube blocked the requests (HTTP 429, then a bot check). Only the metadata in the table above was read. [seen]

---

## Sources

Reviews / commentary
- https://pipeline.zoominfo.com/sales/clay-review (ZoomInfo, competitor; quotes G2 reviews with links: G2 review ids 12100459, 12701409, 12576631, 12714844, 12738185, 13000128, 11686209, 12742052, 13442812, 11445921, 13378741, 12754165 under https://www.g2.com/products/clay-com-clay/reviews/clay-review-<id>)
- https://www.amplemarket.com/blog/how-much-does-clay-really-cost (Amplemarket, competitor, 2026-04-24)
- https://demos.kingstonesystems.com/blogs/clay-com-reddit-review (redirected from https://ciela.ai/blogs/clay-com-reddit-review; competitor)
- https://www.leadgenius.com/resources/clays-pricing-change-just-proved-the-bear-case (LeadGenius, competitor, 2026-08-08)
- https://www.clay.com/blog/introducing-clays-new-pricing (Clay, official)
- https://www.clay.com/blog/clay-pricing-memo-internal (search snippet only)
- https://news.ycombinator.com/item?id=45791605 and comments 45792805, 45794597
- https://news.ycombinator.com/item?id=41329712, https://news.ycombinator.com/item?id=41324576
- https://news.ycombinator.com/item?id=45780735
- https://news.ycombinator.com/item?id=44245781
- https://news.ycombinator.com/item?id=45493974, https://news.ycombinator.com/item?id=44910883 (comment 44911543), https://news.ycombinator.com/item?id=46317166, https://news.ycombinator.com/item?id=44220132
- Clay Community threads (search snippets only): https://community.clay.com/x/support/lkqjz7hmqamq/waterfall-issue-credits-consumed-without-populatin, https://community.clay.com/x/support/6buovvpsasxy/adjusting-credits-for-company-revenue-waterfall-is, https://community.clay.com/x/support/1gf1apnm2f2s/email-enrichment-issue-unexpected-credit-charges-e, https://community.clay.com/x/support/7x1l3f9d819p/concern-over-unfair-charges-for-empty-total-fundin, https://community.clay.com/x/general/gvdwf08znxho/concern-over-api-cost-impact-on-clay-pricing-stra
- https://university.clay.com/lessons/build-a-claygent, https://university.clay.com/lessons/find-people-clay-101 (no video embed found)
- Blocked (403 / login wall): g2.com, capterra.com, trustradius.com, reddit.com

Videos
- https://www.youtube.com/watch?v=HqdvpIGiOz4
- https://www.youtube.com/watch?v=tbe8LBJOSSc
- https://www.youtube.com/watch?v=1AB3H7aWJ0Q
- https://www.youtube.com/watch?v=kQNbqTGKyRA
- https://www.youtube.com/watch?v=oGhWIQAGHbo (no transcript)
- https://www.youtube.com/watch?v=WayM1jJlnF0 (no transcript)
