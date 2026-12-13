# Vaslix Sales Message Writer

The source of https://sales.vaslix.com/, a free drafting workspace for small studios and freelancers.

Built and maintained for Vaslix, the studio run by Tasmiya Siddiqui. The studio decides what the tool does and uses it in its own client work; the code is written with AI coding assistants under her direction. That is stated here plainly rather than left out.

## What it does

1. **Research your offer and market.** You describe your offer, a search keyword and a region. The tool runs a live web search through Tavily, compares the excerpts with Google Gemini, and shows a starting market with the sources it used, the searches it ran and the gaps it found. Nothing is collected about anyone.
2. **Spreadsheet to personalized drafts.** You upload an Excel or CSV file. It is read in the browser, never uploaded. You match columns, write one template, and get one copy-ready draft per row. Rows with missing data are labelled for review instead of being filled with guesses.
3. **Write one message.** A longer AI writer for a single prospect: first email plus two follow-ups, or a WhatsApp or Instagram draft. You supply the reason for writing, the outcome you can honestly promise, and your real sender details.
4. **Mailbox warm-up tracker** at `/warmup.html`. It checks which SPF, DKIM and DMARC records are published for a domain and keeps your own sending plan and log in the browser. It does not send or warm anything.

Nothing in this project sends email, connects to a mailbox, or stores a lead list on a server. The limits are stated on the page itself, under "How your data is used, and limits", and again in each section: no sending, spreadsheets read only in the browser, a shared free allowance with no paid fallback, and evidence that may be old or incomplete.

## Repository layout

| Path | What it is |
| --- | --- |
| `index.html` | The tool: research, spreadsheet drafts, and the single-message writer |
| `market-research.js` | Research form, request to `/api/generate`, rendering of sources and the searches used |
| `lead-list.js` | Excel/CSV parsing, column matching, template rendering, draft export |
| `warmup.html` | Mailbox warm-up tracker |
| `_worker.js` | Cloudflare Pages Function backing `/api/generate` |
| `_headers`, `_routes.json` | Response headers and function routing |
| `vendor/xlsx.full.min.js` | SheetJS, used to read spreadsheets in the browser (see `vendor/SHEETJS-LICENSE.txt`) |
| `robots.txt`, `sitemap.xml` | Crawler rules and the sitemap |

This repository is the deployed build of the live site: the same files, no changes held back.

## Running it locally

The page is static apart from `/api/generate`, which is a Cloudflare Pages Function calling a model API.

```
python3 -m http.server 8000
# then open http://localhost:8000/
```

The research step and the AI writer need the deployed function, so locally they will show their error states instead of results. Everything else, including the spreadsheet drafts, runs entirely in the browser.

## What this entry is, for Arbiter Hacks V1

This repository was published for the Arbiter Hacks V1 submission in December 2026. What existed before the entry window is listed in `ENTRY-NOTES.md`. Nothing here is presented as newly invented for a judge.

## AI tools used

Built with AI coding assistants, including Claude and Google Gemini, under the studio's direction. Google Gemini also powers the two AI features at runtime: market comparison and draft writing. Tavily provides the live search results for research.
