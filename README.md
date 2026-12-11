# Microsoft Copilot Pricing Changelog

> **What changed in Microsoft Copilot pricing, and when.** Each release is a dated, sourced map of what a seat includes, what it does not, what is metered on top of it, and in what order consumption is drawn down. Every new map is machine-diffed against the one before it, so the change is generated rather than claimed.

> **Status: November 2026 snapshot published, sources read 8 November 2026.** Every figure is bound to a snapshot date and to a named source, and [SOURCES.md](SOURCES.md) grades each one as a Microsoft page you can open or an internal research note you cannot. The November 2026 snapshot is sourced to Microsoft pages throughout. The May 2026 baseline is a reconstruction, mostly read from pages dated after May or from an internal note, so treat it as the weaker side of every delta: [how well sourced the May baseline is](SOURCES.md#how-well-sourced-the-may-2026-baseline-is). This is an independent, vendor-neutral map. It is not affiliated with or endorsed by Microsoft, it is not pricing advice, and it is not a quotation: your own EA, MCA or CSP agreement is what actually prices your tenant.

[![GitHub stars](https://img.shields.io/github/stars/kesslernity/microsoft-copilot-pricing-changelog?style=flat-square)](https://github.com/kesslernity/microsoft-copilot-pricing-changelog/stargazers)
[![License: CC BY-SA 4.0](https://img.shields.io/badge/License-CC%20BY--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-sa/4.0/)

**Start here, free:** [What a Copilot rollout actually costs](https://www.kesslernity.com/copilot-costs-guide?utm_source=github&utm_medium=readme&utm_campaign=microsoft-copilot-pricing-changelog&utm_content=hero). This repository is a map of the billing terms, not the terms themselves. Your EA, MCA or CSP agreement is what governs.

**Rolling Copilot out?** [The M365 Copilot Deployment Kit, $97](https://store.kesslernity.com/l/kpfpi/KITORG26?utm_source=github&utm_medium=readme&utm_campaign=microsoft-copilot-pricing-changelog&utm_content=first_screen_paid): field guides, a 90-day plan and governance templates. Use code KITORG26 for 15% off until 31 December 2026: $82.45.

---

## What changed, in one table

Every row below is argued in [What changed between the two snapshots](SOURCES.md#what-changed-between-the-two-snapshots), and every figure in it is bound to a Microsoft page in the [May](SOURCES.md#snapshot-2026-05) and [November](SOURCES.md#snapshot-2026-11) citation tables. Those tables are where the URLs live: the numbered list argues the change, the tables carry the source for each figure, and one row here can span more than one numbered line. "What to check" is a verification step against your own agreement. This repository maps published terms and is not pricing advice.

| What changed | Who it reaches | What to check | Effective date |
|---|---|---|---|
| Base suite list prices rose and the Copilot add-on did not. Microsoft 365 E3 $36.00 to $39.00, E5 $57.00 to $60.00, USD, Suites with Teams. The add-on held at $30.00 and E7 held at $99.00. | Anyone renewing or forecasting an E3 or E5 estate | Which of your lines actually moved, and whether you are on a with-Teams or no-Teams SKU. The Copilot line did not move either way. | Listed 1 July 2026, reaching each tenant at its next renewal after that date |
| Copilot Credits went from a Copilot Studio currency to one tenant-wide pool spanning several usage-billed services. The rate did not move: $0.01 per credit. | FinOps, procurement, whoever owns the Microsoft 365 invoice | Whether anyone owns a line that is not priced per user and did not exist in May | No effective date published; pooled scope read 8 November 2026 |
| Copilot Cowork moved from unbilled Frontier early access to general availability with usage-based billing. | Tenants that ran Cowork during Frontier early access | That Cowork usage now draws credits where it previously drew none | 16 June 2026 |
| Work IQ APIs are published as outside the seat and billed on use. The meter follows the API path, not the word custom: Microsoft states no incremental charge for Work IQ reached through first-party Copilot experiences, and a standard-harness Copilot Studio agent run under a licensed user's authenticated identity in Copilot Chat, Teams or SharePoint is published as no charge. | Teams building custom or third-party agents | Which of your agents call the Work IQ APIs, which run autonomously, and which run inside first-party Copilot under a licensed identity | Announced 2 June 2026, generally available 16 June 2026 |
| Spend controls are published in a Microsoft 365 admin center Cost Management dashboard: spending policies, usage alerts, reader-only roles, a credit-requests workflow, and a Graph API that reports credits and never currency. Power Platform admin center controls continue to apply alongside it. | Microsoft 365 admins, finance | Who can set a policy in your tenant today, and what a user meets when a limit is reached. The published 2,000-credit figure floors an optional per-user cap, it is not a minimum spend. | No effective date published; Learn pages dated 30 October 2026 |
| Microsoft Agent 365 held at $15.00 and gained a published prerequisite licence list for new purchases. | Anyone pricing a new Agent 365 purchase | Whether your tenant already holds a listed prerequisite, because it gates who may be licensed and not only what works. Product Terms makes it a condition of purchase and the Agent 365 licensing FAQ agrees, stating that users who do not meet the prerequisites are not eligible for Agent 365; the Partner Center notice is the softer of the three and says only that capabilities may be unavailable without it. Signed contracts run to renewal. | 1 June 2026, new purchases only |

**Read the changes without downloading anything.** [What changed between the two snapshots](SOURCES.md#what-changed-between-the-two-snapshots) is the numbered list, with a source on each line. [The November citation table](SOURCES.md#snapshot-2026-11) binds every figure to the page it came from. [Not verified, and why](SOURCES.md#not-verified-and-why) lists what Microsoft does not publish. The [receipt](deltas/2026-05__2026-11/receipt.json) renders on GitHub. The interactive delta does not, and the section below says why.

---

## The newest delta

<!-- DELTA:BEGIN generated by scripts/snapshot.mjs from the receipt, do not edit by hand -->
[![Architecture delta from the 2026-05 snapshot to the 2026-11 snapshot](deltas/2026-05__2026-11/delta.png)](SOURCES.md#what-changed-between-the-two-snapshots)

**2026-05 to 2026-11: 10 billing surfaces added to the map, 0 removed, 9 changed in substance, and 6 routes added, removed or re-stated.** Added, removed and changed describe the difference between the two models. A surface new to the map is not automatically new from Microsoft: it can also be something the earlier snapshot did not model. SOURCES.md records which, surface by surface. The image counters run higher because they also include routes and 3 region changes. 28 of the 28 recorded changes carry a semantic, topology or scope classification, which is the news; 20 of those are semantic. No change in this delta is geometry only. Counts read from `deltas/2026-05__2026-11/receipt.json`, never typed.
<!-- DELTA:END -->

Open [`deltas/2026-05__2026-11/delta.html`](deltas/2026-05__2026-11/delta.html) for the interactive version: a Before, Delta and After toggle, per-change stepper, and SVG export. It is a 2.5 MB standalone file and neither GitHub route will show it: the blob view refuses a file that size, and raw.githubusercontent.com serves it as `text/plain` with `nosniff`, so the raw URL shows source and not a page. Download it and open the local copy.

**What moved between the two snapshots, in one sentence, as at 8 November 2026:** the Microsoft 365 Copilot seat list price held at $30.00 per user per month across the whole window while the base suite list prices rose on 1 July 2026 (E3 $36.00 to $39.00, E5 $57.00 to $60.00, USD, Suites with Teams, reaching each tenant at its next renewal after that date), and alongside that unchanged seat a metered layer grew from a single Copilot Studio currency into a tenant-pooled credit, with a metered service list in the Microsoft 365 admin center that grew from nothing to seven rows, its own spending policies, a published floor of 2,000 credits on the optional per-user monthly budget limit an admin may set, and a Cost Management dashboard in that same admin center. Seven is the count of admin-center rows, not the scope of the pool: the pool's published scope is a broader and differently drawn set, and [SOURCES.md](SOURCES.md#which-of-the-10-added-surfaces-are-microsoft-additions) says why the two lists count different things.

The seat did not go metered. A metered layer was added beside a seat whose price did not move, and the two are billed separately.

And 2,000 credits is a floor on a limit, not a floor on a bill. It is the least an admin may set the optional per-user monthly cap to; Microsoft states that spending policies "are limit-based controls and don't reserve or allocate Copilot Credits to users or groups". Credits are billed on consumption, so a tenant that configures the cap and consumes nothing is charged nothing. There is no minimum purchase and no minimum charge at this figure.

**Cadence.** A new snapshot lands when Microsoft changes a published billing term, and at minimum once a quarter even when nothing moved, because "nothing moved" is itself worth recording and dating. A quarter with no new snapshot means the map is unmaintained, and you should read it as such.

---

## Why dated snapshots

A static pricing map is wrong within a quarter and becomes a liability the moment someone plans against it. A dated snapshot does not fail that way: it records what the cited documentation said when it was read, so it goes out of date without the record becoming wrong. A superseded snapshot is then an asset rather than a defect, because it is the "before" side of the next delta.

That protects against obsolescence, not against error. A snapshot can still be wrong because a figure was transcribed badly, a source was misread, or Microsoft later corrected its own page. Those are fixed in place, in the snapshot that carries them, with the source that proves the fix, and the delta is rebuilt from the corrected models. A correction is recorded as a correction and never backdated into a change Microsoft did not make.

That is also why prices and rates belong in this model, which is the opposite of the usual rule for public content. Every figure is bound to a snapshot date and to a source, so a number can go out of date without the record of what was read becoming wrong. That holds only as far as the source does, and SOURCES.md grades the sources: the May 2026 baseline is reconstructed, not read in May.

---

## How to read the delta

Each snapshot is an [archify](https://github.com/tt-a1i/archify) `architecture` model at `model/<YYYY-MM>.architecture.json`. When a new snapshot lands, `scripts/snapshot.mjs` runs `compare architecture <prev> <new>` and writes a delta directory holding the rendered HTML, a raster for this README, and a JSON receipt.

Colours in the rendered delta:

| Colour | Style | Marker | Means |
|---|---|---|---|
| Green | Solid | `+` | Added. A surface, meter, pool, boundary or control that is not on the previous snapshot. That is a statement about the two maps: it can mean Microsoft published it inside the window, or that the earlier snapshot did not model it. SOURCES.md says which. |
| Red | Dashed | `−` | Removed. It is on the previous snapshot and not on this one. The same caution applies in reverse. |
| Amber | Dotted | `~` | Changed. A figure, a rule, a scope or a prerequisite moved. |
| Blue | Solid | `↔` | Moved or rerouted. The node sits somewhere else on the canvas, or a connection takes a different path. |

**One collision to know about.** Green marks an added node, and green is also the node-type colour for a metered surface. So an unchanged metered surface and a newly added one carry the same fill, and only the small corner `+` badge separates them. When the badge is hard to read, trust the receipt rather than the colour: `changes` lists every added node by id, and anything absent from it did not change.

**Blue is not news.** A moved node is repositioning, not a terms change. The receipt separates the two for you: every entry in `changes` carries a `classifications` array, and only `semantic`, `topology` and `scope` describe something Microsoft actually did. A `geometry` classification describes something the author did to the layout. Any summary generated from this repository counts those separately, and so should any summary you write from it.

The receipt also carries `changedFields` as JSON pointers, so you can see which field of which surface moved without opening either model.

---

## Layout

```
microsoft-copilot-pricing-changelog/
├── model/                          one dated snapshot per file, the source of truth
│   ├── 2026-05.architecture.json
│   └── 2026-11.architecture.json
├── deltas/
│   └── 2026-05__2026-11/           one directory per adjacent pair
│       ├── delta.html              standalone interactive delta, roughly 2.5 MB
│       ├── delta.png               the raster this README leads with
│       └── receipt.json            counts, classifications and changed fields
├── scripts/
│   ├── snapshot.mjs                build the next delta and rewrite the README block
│   └── export-delta-png.mjs        chrome-free raster export of a delta
├── .github/workflows/delta.yml     structural gates on every push that touches model/
├── SOURCES.md                      every citation in one auditable table
├── CONTRIBUTING.md                 how to propose the next dated snapshot
├── LICENSE                         CC BY-SA 4.0, full text
└── LICENSE.md                      CC BY-SA 4.0, short form
```

Snapshots are named by the month their sources were read, not by the month Microsoft published anything. `2026-11` means "this is what the public documentation said when it was read in November 2026".

---

## What a snapshot records

Each snapshot carries the whole billing surface, not just the prices:

- **Seats.** The per-user lines: the base suites, the Copilot add-on, the SMB add-on, the bundles, and the agent governance seat.
- **Allowances.** What the seat covers at no incremental charge, which is the half a cost model is most likely to omit.
- **Boundaries.** What the seat explicitly does not cover. A boundary is the most valuable node on the map, and the one the documentation states most explicitly.
- **Meters and pools.** What consumes credits, what buys credits, and what a credit costs.
- **Controls.** Where the limits live, who can set them, and what happens to a user who hits one.
- **Consumption order.** Which pool is drawn down first, and what happens when it empties, which is not the same question as what it costs.

Where Microsoft publishes no rate, the model says so rather than carrying a third-party estimate. Several of the newest usage-billed services are in exactly that state, and an unpublished rate is a finding, not a gap to fill. The reverse case gets the same treatment: when Microsoft does publish a rate, the gap row is retired and the figure goes on the map, which is what happened to Copilot Managed Runtime in this snapshot. All of it is metered on top of the flat seat licence, which is unchanged.

---

## Rebuilding the delta

```bash
node scripts/snapshot.mjs --help          # options
node scripts/snapshot.mjs --validate-only # structural gates, no archify needed
node scripts/snapshot.mjs                 # newest pair, full build
```

The script refuses to build from an uncommitted model, and refuses to run at all when anything outside its own output paths is modified. The receipt pins a sha256 of each input, and that hash is worthless if the bytes behind it were never committed. Commit the model first, then build the delta.

The archify CLI is a local skill, not an npm package, so point the script at it with `ARCHIFY_BIN` or `--archify <path>`. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Contributing

The contribution that matters here is "Microsoft changed something". [CONTRIBUTING.md](CONTRIBUTING.md) sets out how to propose a new dated snapshot and what evidence a pull request has to carry. The short version: one primary Microsoft source per changed surface, no secondary reporting, and a pull request that changes a figure without a source is closed.

---

## Licence

[Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/). Use it, adapt it and redistribute it, including commercially, as long as you credit the source and share derivatives under the same licence. The quoted Microsoft figures are Microsoft's; the licence covers the map, not its sources.

Independent and vendor-neutral. Not affiliated with or endorsed by Microsoft.

*Built by Mathieu Kessler.*

---

Free to use under this repository's license. No account, no email.

Running Copilot inside one organization? Ready-made rollout, cost and agent-security kits: [kesslernity.com/store](https://www.kesslernity.com/store?utm_source=github&utm_medium=readme&utm_campaign=microsoft-copilot-pricing-changelog&utm_content=footer)

Delivering Copilot work for clients? [Partner Practice](https://www.kesslernity.com/partners?utm_source=github&utm_medium=readme&utm_campaign=microsoft-copilot-pricing-changelog&utm_content=footer) licenses the kits for paid client work.
