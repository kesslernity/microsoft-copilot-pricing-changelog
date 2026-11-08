# Contributing

The contribution that matters here is **"Microsoft changed something"**. Everything below is about getting that change into a dated snapshot with evidence attached.

## The rule, first

**A pull request that changes a figure without a source is closed.** Not reviewed, not discussed, closed. One primary Microsoft source per changed surface. This repository's only product is that every number can be audited back to a page or a document, so a number without a citation costs more than it adds.

## What counts as a source

Accepted:

- A page on `microsoft.com` or `learn.microsoft.com`, quoted with its URL and, where Learn shows one, its `ms.date` or `updated_at`.
- A Microsoft-published PDF (a licensing guide, a pricing guide, a partner announcement), quoted with the edition, the page number and the date you downloaded it.
- The Azure retail price API, quoted with the meter name and the effective date.

Not accepted:

- A reseller, partner, consultancy or news article. If only a reseller carries the figure, it does not go in the model. Put it in the pull request description, name the reseller, and say what a reader should check in their own contract instead.
- A search engine summary, an AI answer or a chat transcript. Summaries confabulate numbers. Read the page.
- A Microsoft page you have not opened. A URL that looks right is not evidence.
- Your own tenant's invoice. It prices your agreement, not the list.

If a rate is genuinely unpublished, say so in the model. "Microsoft publishes no rate for this" is a finding and belongs on the map. An estimate dressed as a figure is the one thing that breaks the repository.

## Proposing a new dated snapshot

1. **Fork and branch.** Branch name `snapshot/<YYYY-MM>`.
2. **Copy the newest model forward.** `cp model/<newest>.architecture.json model/<YYYY-MM>.architecture.json`. Starting from the previous snapshot is deliberate: it keeps component `id` values stable, and stable ids are what let the comparator tell a changed surface from a new one. **Never rename an id to re-describe a surface.** A rename reads to the comparator as a removal plus an addition, which turns one true change into two false ones. Change the label, keep the id.
3. **Edit only what moved.** Every surface you touch gets its figure, its fact and its source updated together. A figure that moved with a stale source attached is worse than no change at all.
4. **Date the snapshot by the read, not by the announcement.** `2026-11` means "this is what the documentation said when it was read in November 2026". If Microsoft published something in August and you read it in November, it lands in the November snapshot and the fact text says when it took effect.
5. **Gate it.** `node scripts/snapshot.mjs --validate-only` has no dependencies and catches the structural mistakes. Then run the full build if you have the archify CLI.
6. **Commit the model, then build.** The script refuses on a dirty tree on purpose: the receipt pins a hash of each input, and that hash means nothing if the bytes were never committed.
7. **Commit the generated `deltas/<prev>__<new>/` directory and the rewritten README block.** They are artifacts, but they are the artifacts people read, so they ship in the repository.
8. **Add the new citations to `SOURCES.md`** in the same pull request. A source in the model and missing from the table is a review comment.

## Correcting a published snapshot

Snapshots are dated, not immutable. If a figure in a shipped snapshot was wrong when it was read, fix it in place and say so in the pull request: what the value was, what it is, and the source that settles it. Do not invent a new snapshot date to carry a correction, because that would record a change Microsoft never made.

If instead Microsoft moved the figure after the snapshot was taken, the old snapshot was right on its date and stays untouched. The change belongs in the next snapshot. Telling these two cases apart is most of the editorial work here.

## House rules for the text

- **No em dashes.** Anywhere, including JSON strings and code comments. Use a comma, a colon, a full stop or parentheses. `--validate-only` fails the build on one.
- **Vendor-neutral.** Microsoft is cited as a source. Not praised, not attacked.
- **The seat did not go metered.** The June 2026 change added a metered layer alongside a seat whose price did not move. Wording that implies seats are going away or that the seat became consumption-priced is factually wrong and gets corrected in review.
- **Quote, do not paraphrase.** Where Microsoft states something plainly, carry the sentence verbatim in the `fact` field and let the quotation marks do the work.
- **No safety-critical claims.** An assistant prepares, a human decides. This repository maps billing surfaces only. Safety authorisation work (permits to work, isolation, confined space entry, job safety analysis, incident classification, inspection sign-off) stays with the named, authorised person who signs it. Nothing here suggests otherwise.

## Running the build

The archify CLI is a local skill, not an npm package, so there is nothing to `npm install`.

```bash
export ARCHIFY_BIN="$HOME/.claude/skills/archify/bin/archify.mjs"
node scripts/snapshot.mjs --validate-only   # structural gates, no archify needed
node scripts/snapshot.mjs --gate            # finalize both input models first
node scripts/snapshot.mjs                   # newest adjacent pair
node scripts/snapshot.mjs --head 2026-11 --base 2026-05
```

Raster export drives system Chrome, so `delta.png` only builds on a machine that has Chrome installed. Pass `--no-png` anywhere else; the HTML and the receipt do not need a browser.

## Reporting a change without opening a pull request

Open an issue with the surface, the old value, the new value and the Microsoft URL. That is enough for someone else to build the snapshot. An issue with a URL is more useful than a pull request without one.
