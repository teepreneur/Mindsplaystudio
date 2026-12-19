# MindsPlay console (working name MP-1)

A handheld learning console that runs the MindsPlay games. This folder holds the plan, the specification, the factory documents and a working prototype of the console's home screen.

Start with `journey.html`. It is the whole plan on one page.

## The plan in five lines

1. Build an Android handheld. The six games are Unity projects and Unity exports to Android.
2. Start from a Shenzhen factory's existing handheld and change the software, colours, logo and box. Do not design a circuit board.
3. In January 2027, prove all six games on two retail Android handhelds (`docs/android-port-checklist.md`).
4. In April 2027, visit the shortlisted factories in Shenzhen with a tested sample.
5. Aim for 500 consoles on sale in Ghana by November 2027, on a budget of about $90,000 (estimate).

## What is here

| Path | What it is |
|---|---|
| `journey.html` | The plan: device, manufacturing routes, eight stages, China trip, costs, approvals, risks |
| `launcher/` | Working home screen prototype. Open `launcher/index.html` in a browser. Touch, arrow keys or a game controller |
| `launcher/games.js` | The game list the home screen reads |
| `docs/hardware-spec.md` | Specification a factory quotes against |
| `docs/android-port-checklist.md` | Stage 0: getting the six games onto Android |
| `docs/bom-estimate.csv` | Cost of one console, part by part (estimates) |
| `factory/rfq-template.md` | Request for quotation to send to factories |
| `factory/supplier-scorecard.csv` | Scoring sheet for comparing factories |
| `factory/factory-visit-checklist.md` | What to check on the factory floor |

## Status, 19 December 2026

- Done: home screen prototype (tested in a browser at 1280 × 720 and phone size), plan, specification, factory documents.
- Not done: no Android build of any game yet, no hardware bought, no factory contacted. Every cost is an estimate until a factory quotes.
- Not verified: Ghana import duty for the console, current visa rules, 2027 trade fair dates.

## Keep private

This folder holds cost and supplier plans. The repository it sits in is public and is served as the website, so do not merge this folder into `main` without deciding that first.
