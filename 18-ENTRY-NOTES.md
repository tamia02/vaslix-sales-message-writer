# What existed before this entry, and what changed for it

Written for the Arbiter Hacks V1 submission, December 2026. The short version: the tool is a live product of the Vaslix studio, not something invented for a hackathon, and the code in this repository is the deployed build with nothing held back.

## What is live today, and was live before the entry window

The whole tool was live at https://sales.vaslix.com/ before this entry:

- The single-message AI writer: email with two follow-ups, WhatsApp and Instagram drafts, built from your own answers with Google Gemini.
- The spreadsheet feature: Excel and CSV read in the browser, column matching, template rendering, per-row drafts, labelled review rows, CSV export.
- The research step: live Tavily search compared by Google Gemini, with the sources it used, the searches it ran and stated limitations.
- The mailbox warm-up tracker at /warmup.html: published SPF/DKIM/DMARC lookup and browser-local planning and logging.
- The visual design of the tool, which matches the studio's site.

## Changed in the live tool for this entry

Nothing. No feature, wording or layout of the live site was changed for the hackathon. The six small improvements that were drafted for it were not shipped, so they are not claimed here and are not in this repository's `main` branch.

## Added for this entry

1. This README.
2. This file.

## Honest notes

- The tool is used on the studio's own client work; it is not a demo built for a weekend.
- It never sends email, never connects to a mailbox and never stores a lead list on a server. That is a design limit, stated on the page, not a claim of safety.
- The research and drafting features call paid third-party APIs from a shared free allowance, which can run out. There is no paid fallback.
- The code was written with AI coding assistants under the studio's direction, and Google Gemini and Tavily power two of the features at runtime.

## Who builds it

The Vaslix studio is run by Tasmiya Siddiqui. The tool is hers: she decides what it does, it runs in her business, and it is used on real client work. The code is written with AI coding assistants under her direction. That is stated in the README as well, because a judge comparing the repository to the live site should know exactly how it was made.
