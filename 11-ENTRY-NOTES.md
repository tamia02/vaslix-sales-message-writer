# What existed before this entry, and what changed for it

Written for the Arbiter Hacks V1 submission, December 2026. The short version: the tool is a live product of the Vaslix studio, not something invented for a hackathon. This file lists exactly what was already there and what was done in the entry window, so nobody has to guess.

## Existed before the entry window

The whole tool was live at https://sales.vaslix.com/ before this entry:

- The single-message AI writer: email with two follow-ups, WhatsApp and Instagram drafts, built from your own answers with Google Gemini.
- The lead-list feature: Excel and CSV read in the browser, column mapping, template rendering, per-row drafts, review holds for missing data, CSV export.
- The market research step: live Tavily search compared by Google Gemini, with sources, searches used and stated limitations.
- The mailbox warm-up tracker at /warmup: published SPF/DKIM/DMARC lookup and browser-local planning and logging.
- The visual design of the tool, which matches the studio's site.

## Added or changed for this entry (December 2026)

1. The three steps now run in the order the tool is actually used: find a market, draft for a lead list, write one message. The landing tab is the first step.
2. A one-line "start here" note explains the order, and the research form has an "Use an example offer" button with a clearly made-up example, so a first-time visitor can see the flow without typing anything.
3. Market research now states the strength of its own evidence: with fewer than three usable sources it says the signal is thin and to treat it as such, and it asks the reader to check that each source supports the market named.
4. Every lead-list draft now says why it was written: the mapped observation if there is one, or a plain statement that no observation column was mapped and the draft only uses name and company.
5. The lead-list upload explains that two columns (a name and an email) are enough to start, and that an observation column is what gives each draft its reason.
6. The warm-up page has a readiness checklist: six things to confirm yourself before sending anything, with the statement that the page never sends, never connects to a mailbox and never changes a setting.
7. A plain limits page at /limits: what the tool does not do, where data goes, and what it will not promise.
8. This README and this file.

No feature was invented for a judge. Every change above either states an existing limit more clearly, exposes an existing behaviour, or reorders the existing steps.

## Who builds it

The Vaslix studio is run by Tasmiya Siddiqui. The tool is hers: she decides what it does, it runs in her business, and it is used on real client work. The code is written with AI coding assistants under her direction. Google Gemini and Tavily power two of the features at runtime, and AI assistants were used in writing the code itself. That is stated in the README as well, because a judge comparing the repository to the live site should know exactly how it was made.
