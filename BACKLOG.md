# Backlog

MVP scope (per PO, 2026-08-24): three fixed lists — CLOTHES, TOILETRIES, ELECTRONICS
(literal item contents/order below). More lists and features expand later; creating
arbitrary new lists is out of scope for now (see QUESTIONS.md non-blocking entry on
"save lists"). **Update, 2026-08-26:** "more lists expand later" has now happened —
see "Current List Contents" below, which supersedes this section's original 3-list
scope with 11 lists total (3 updated + 5 new static/activity + 3 new
weather-triggered). Arbitrary user-created lists remain out of scope; these are
still all PO-authored, hardcoded `LISTS` entries, same architecture tier as the
original 3.

## Priority Queue (PO-confirmed, 2026-08-26 — supersedes every prior ad-hoc "sequencing
recommendation" note scattered across individual story rows below; those notes reflected
scrum-master's best guess at the time and are now superseded by an actual PO-confirmed order)

Firm order for everything currently queued or parked, most urgent first:

1. **S26 + S27** — weather visible-feedback (toast/confirm) + NWS forecast link. **Verified
   2026-08-31 (scrum-master, restart recovery — direct re-check against
   test-plans/S26-weather-visible-confirmation.md and test-plans/S27-nws-forecast-link.md
   themselves, correcting a stale "testability check in progress" belief the prior instance
   was carrying into the restart):** AC locked for both. Tester's testability check is
   actually DONE for both, not in progress — S26's test plan has a full testability-review
   summary and all 19 TCs (TC26.1-TC26.19, including TC26.19's pre-implementation toast-spam-
   on-refetch catch) with a rendered "Overall verdict"; S27's has all 8 TCs (TC27.1-TC27.8,
   including TC27.5's stale-link-after-a-later-failure catch) with its own verdict. Both
   files' closing "no blockers to starting developer sanity check" line is leftover boilerplate
   from before each check actually landed, not a live blocker — read literally it would
   contradict S26's own row below, which already cites three named developer-sanity-check
   findings. Developer sanity check confirmed done for **S26 specifically** (the merged
   `weatherListProvenance` map, the toast-spam-on-refetch fix, and the typed-destination-over-
   Nominatim-`display_name` call — all three folded into this row and cross-referenced in
   SPRINT_LOG.md's sprint 12 entry). **S27 has no recorded developer sanity check** — nothing
   in its own row or in SPRINT_LOG.md attributes a finding to one, unlike S26's three explicit
   ones. Given S27's AC deliberately scopes it as small/low-weight ("same tier as S14," which
   itself shipped with no separate sanity-check ceremony either), routing that as a quick
   confirmatory pass folded into Developer's implementation kickoff rather than a separate
   round that would stall S26 behind it. **Locked and implemented, 2026-08-31 — overtaken by
   events while this queue entry was being written:** Developer implemented and self-verified
   both S26 and S27 same day (see BACKLOG.md's own S26/S27 rows and SPRINT_LOG.md's sprint 12
   entry for the self-verification evidence); both now `In Review`. Next up is Tester's formal
   Playwright pass against the already-locked test plans — not a new planning round.
   **Tester's formal pass landed, 2026-09-02: S27 → `Done` (8/8 PASS + 1 self-authored edge
   case). S26 stays `In Review`** — one genuine, reproducible defect at TC26.12 (removal-prompt
   re-arming breaks across a reload whose first post-reload fetch already has a false trigger,
   contradicting this row's own "prompt CAN fire again after a fresh load"); routed directly to
   Developer for a fix, Tester re-verifies once patched. Full write-up in
   test-plans/S26-weather-visible-confirmation.md's Defect section.
2. **S24** — custom lists. AC locked, developer sanity check done (the dynamic-`LISTS`
   architectural question), tester testability check done, no blockers. **Also implemented and
   self-verified alongside S26/S27, 2026-08-31** — now `In Review`, same as S26/S27; awaiting
   Tester's formal pass, not awaiting implementation start. **Tester's formal pass landed,
   2026-09-02: 13/13 executable PASS → `Done`** (TC24.13 correctly N/A, not failed — its S23
   prerequisite doesn't exist yet).
3. **S28 + S29 (NEW, inserted 2026-08-31, AC LOCKED 2026-09-02)** — delete-a-whole-list + permanently-purge-an-item-
   from-the-Deleted-Items-panel. Two new PO requirements, relayed by main, scoped and sequenced
   here at scrum-master's discretion per main's own steer ("directly extend S18-S20/S24's
   mechanics... probably makes sense soon rather than behind S15/S22"). Placed right after S24
   specifically (not before it) because S28's "applies to ANY list, including custom" scope
   needs real custom-list mechanics to exist first to sanity-check/test against — S24 having
   already reached `In Review` (see above) means that's now genuinely true, not just planned.
   Placed right before S25 because S28's list-delete mechanism supersedes the "delete" half of
   S25's original scope (see S25's row) — better to thread it in here than scope S25 broadly
   first and narrow it later. Full AC in BACKLOG.md's S28/S29 rows below. AC drafted directly,
   both flagged for Developer's sanity check per main's own explicit ask (S28's individually-
   deleted-vs-swept-by-list-delete restore distinction; S29's purge-flag architecture and the
   temp-item-unreachability claim). **Developer's sanity check landed 2026-09-02 — four real
   pre-implementation findings (S28's row-hidden fix also reaching `isListFullyChecked`/
   `isScopeFullyChecked`/`setAllChecked`; the `createItemRow`/`isRowHidden` extraction; the
   `setListVisible`/`listPickerRowsByListId` fix; S29's Factory Reset addendum needing
   `packing-purged-items-v1` too), all folded into BACKLOG.md's S28/S29 rows as required AC, zero
   code changed yet. **Tester's testability check landed 2026-09-02** (22 TCs for S28, 12 for
   S29, drafted directly against the locked rows, no AC-level ambiguities needing escalation; two
   S28 TCs + one S29 TC correctly N/A pending S23, same handling as S24's TC24.13). One real
   correctness gap found by Tester's own cross-check, escalated by main from "pending Developer
   confirmation" to a required, explicit **5th AC item for S28**: Restore-list's weather-
   provenance clearing must call the same shared logic the picker checkbox's manual re-check
   already calls (extract to one function if not already shared) — see S28's own row for the
   full requirement. **S28/S29 AC is now fully locked (sanity check + testability check +
   this correction, all done) — ready for implementation, no further planning round needed.**
   **Implemented and self-verified, 2026-09-02 (Developer)**, then **Tester's independent formal
   Playwright pass, 2026-09-02: 31/31 executable PASS, 3 correctly N/A pending S23, zero defects,
   162/162 regression baseline re-run clean — both flipped to `Done`.** One AC-internal
   contradiction Developer's implementation caught got corrected directly in each row's own text
   (the row-hidden `isListDeleted` clause's real purpose vs. an earlier draft's incorrect framing)
   rather than left standing; the one resulting test-plan wording fix (TC28.6) was applied by
   Tester before the formal pass ran, confirmed directly against `deleteList()` first. Full detail
   in BACKLOG.md's S28/S29 rows and SPRINT_LOG.md's sprint 13 entry.
4. **S25** — rename a custom list (**narrowed 2026-08-31** — the "delete" half of this story's
   original "rename or delete" scope is now superseded by S28's generic any-list delete
   mechanism, which explicitly covers custom lists too; S25 going forward is rename-only, see
   S25's own row). Directly behind S24/S28/S29 (only meaningful once S24 ships — it has, `Done`).
   **Full AC drafted directly, 2026-09-02 (scrum-master)** — the id-frozen-on-rename architecture
   decision, collision/empty-name handling (symmetric to S24), the inline-edit interaction model,
   and all cross-story consequences (S28/S20/S23/S29) are all in S25's own row now. **Developer's
   sanity check landed the same day** — confirmed empirically (grepped every `slugify()` call
   site) that nothing re-derives a list's `id` from its `name` at render time, and confirmed
   directly against `deleteList()`/`restoreList()` (once S28 shipped) that S28's delete/restore
   leaves a list's `name` completely untouched. **Tester's testability check landed the same day** —
   drafted `test-plans/S25-rename-custom-list.md` (21 TCs); independently re-confirmed the
   frozen-id sanity-check gate directly against `script.js` itself rather than taking either
   report at face value, and independently confirmed the S28 cross-story item too (only 3
   references to the custom-lists storage key exist total — load, save-on-create, Factory Reset —
   `deleteList`/`restoreList` touch none of them). Surfaced one real AC gap: this row never stated
   which edit-mode behavior a collision no-op follows — resolved directly above (groups with the
   empty/whitespace no-op, per S24/S8's own existing precedent). **S25's AC and test plan are now
   both fully locked** — ready for Developer to implement once its turn comes (S23 is currently
   ahead of it in execution order per main's sequencing call below, though not in the PO's
   underlying priority). **Implemented and self-verified, 2026-09-02 (Developer)** — now `In
   Review`, see S25's own row for full implementation detail (21/21 self-verification, 193/193
   regression baseline clean per Tester's own updated 9-suite citation count). **Done, 2026-09-02.**
   Tester's independent formal pass: fixed TC25.20 to executable (independently re-confirmed, not
   taken on faith) plus a new TC25.21 covering the blur-vs-click race Developer found — 22/22 PASS,
   zero defects, 213/213 regression clean across all 10 canonical suites.
5. **S23** — bulk Tools controls (select/deselect-all lists, unignore-all, restore-all). AC
   locked, tester testability check done. Was originally sequenced first (right after S16) but
   the PO's confirmed order moves it behind S24/S28/S29/S25 — unchanged by the below. **The
   long-outstanding developer sanity check finally landed, 2026-09-02** — four real findings
   (data-first "is everything visible" check; "Unignore all"/"Restore all" must be siblings of
   their panel's content div, not placed inside it; "Unignore all" needs the exact panel filter,
   not a raw check; both handlers need per-item `updateRowHidden()` calls), all folded into S23's
   own row as required AC, plus one implementation-detail tension resolved directly (relaxed
   "one save call" to accept N harmless redundant saves). **AC fully locked. Tester's requested
   confirmatory pass against the existing test plan landed same day, 2026-09-02:** found 3 real
   coverage gaps against the new findings (added TC23.17-19) plus tightened 2 existing TCs — not
   just a rubber-stamp check. **test-plans/S23-bulk-tools-controls.md is now fully locked
   alongside the AC.** **Execution-order call, main, 2026-09-02:** with S28/S29 now `Done` and S25
   still waiting on Tester's testability check, main sent Developer to start S23 implementation
   now rather than sit idle — no technical dependency between S23 and S25, so building S23 first
   didn't cost S25 anything or change the PO's underlying value-priority between them. **Done,
   2026-09-02.** Implemented + self-verified (19/19), then Tester's independent formal pass: 20/20
   PASS, zero defects, 193/193 regression clean — including a new **TC23.20** covering the
   purge-exclusion fix S29's later cross-story narrowing required (a real coverage gap Scrum
   Master caught, since S29 postdated S23's original test-plan draft). **Implemented and self-
   verified, 2026-09-02 (Developer)** — now `In Review`, see S23's own row for full implementation
   detail (19/19 self-verification, 162/162 regression baseline clean, S28/S29 formal-pass scripts
   both re-confirmed unaffected). S25's own testability check has separately landed in parallel
   (Tester) — S25 is next up for Developer once this reports in, no idle gap either way.
6. **S15** — trip-length auto-quantity. Flagged directly by the PO as long-neglected and
   worth attention — parked since sprint 4's split-out, never picked back up. **Full AC
   drafted directly, 2026-09-02 (scrum-master)** — genuinely fresh planning round, not a resume
   of the sprint-4/5-era decisions (kept as superseded historical context only). Real
   generalization required: the checked-state-survives-shrink/regrow guarantee now must extend
   to ignored/deleted/purged state too, since those mechanisms didn't exist at original scoping
   time. New Tools sub-section placement decided directly (2nd, after "Show/hide lists," pushing
   the PO's later order-lock back by one — that lock never actually named a Trip length slot,
   read as an omission). Both flagged calls (scope non-expansion, Tools placement) **ratified by
   main, 2026-09-02 — no override.** **Developer's sanity check landed the same day** — all three
   questions confirmed against current `script.js` (shared `createItemRow` path is safe; shrink's
   DOM-removal mechanic should reuse `deleteItem`'s already-proven temp-item-splice shape rather
   than new logic; confirmed clean-slate, nothing to rework). Full detail in S15's own row.
   **Tester's testability check landed the same day** — 25 TCs, full rewrite of the stale
   sprint-4/5 draft. Two real gaps found and folded in: Factory Reset needed an explicit
   amendment to also clear `packing-trip-length-v1` (every prior key added since S20 got one,
   this row hadn't); load-time handling of a corrupted stored value needed an explicit fallback
   to default (7), generalized the same way S16's own default-fallback covers all three
   synthesized-default branches. **AC + test plan both fully locked** — ready for Developer.
   **Implemented and self-verified, 2026-09-02 (Developer)** — now `In Review`, see S15's own
   row for full detail, including one real bug found and fixed in already-Done S28 code
   (`restoreList` wasn't recomputing `hidden` for items added to a list after it was deleted -
   S15's trip-length grow is the first mechanism able to do that) and a significant, flagged-not-
   silently-patched regression-suite fallout (six of Tester's pre-existing canonical scripts used
   the now-removed single `socks`/`underwear` items as a convenient stand-in and now need fixing
   during Tester's own formal pass, same precedent as S1 CR/S17's relocation). **Done, 2026-09-02.**
   Tester's independent formal pass: 26/26 PASS, zero defects — independently re-confirmed the S28
   `restoreList()` fix via a new TC15.26, fixed all 8 stale regression scripts the underwear/socks
   conversion broke (6 flagged by Developer, 2 more found independently), 239/239 full regression
   clean across all 11 canonical suites. Full detail in S15's own row and
   test-plans/S15-trip-length-auto-quantity.md. **REOPENED, 2026-09-02 — stop-the-line PO change
   request, straight from the PO watching the live app, overrides the `Done` flip above (kept, not
   deleted, per this project's transparency precedent):** the just-shipped N-individual-rows
   display model is rejected outright — PO wants one row per scaling item with a "(N)" quantity
   label (e.g. "underwear (7)"), not N duplicated rows. Redrafted directly in S15's own row: single
   row per base name, plain id (no more `-N` suffix), label-only recompute on trip-length change,
   ignore/delete/restore/purge unchanged (never had partial semantics to begin with). **One
   genuinely open question, flagged to main for the PO rather than guessed at, RESOLVED same day:**
   does the single row's checkbox stay all-or-nothing, or does the PO want a partial-pack counter?
   PO answered directly — all-or-nothing, no counter, existing boolean `isChecked` unchanged,
   matching scrum-master's own recommendation. Status stays `In Progress`; Developer's sanity check
   (already in progress) proceeds on this basis with nothing left pending a PO answer — drops the
   partial-pack-counter costing it was pricing out in parallel. **Sanity check landed clean the
   same day, no blockers** (five findings, full detail in S15's own row) — ready for Tester's
   testability check next. Not blocking S22.
7. **S22** — group the "Show/hide lists" picker by category. Explicitly optional per the PO
   — last in the queue, first to drop if time runs out. **PO's go-ahead relayed by main,
   2026-09-02 — full AC drafted directly (scrum-master), same rigor as every other story,
   proposed sprint 16.** Four categories (Trip essentials, Activities, Weather, Custom lists —
   the 4th one new since custom lists didn't exist when this was first floated), a new
   `category` field on the 11 static `LISTS` entries only (weather/custom lists derive theirs
   from existing flags instead of duplicating one), one heading+`<ul>` pair per non-empty
   category built by restructuring `buildListPickerOptions()` alone — `buildListPickerOption`
   itself untouched. "Custom lists" group hides entirely when empty, builds lazily on first
   creation. Six regression guarantees stated explicitly (S23's bulk button, the two
   list-id-keyed maps, S24's create-list-form position, S28's per-category non-emptiness,
   Factory Reset, no new collapse state). Full detail in S22's own row. **Developer's sanity
   check landed the same day** — both confirmed, plus one real implementation shape required:
   `buildListPickerOptions()` must return a container of `<h3>`+`<ul>` pairs instead of one flat
   `<ul>`, and a new `getOrCreateCustomListsGroupUl()` helper handles the lazy-build case — the
   per-row builder itself stays completely untouched. **Tester's testability check landed the
   same day** — 18 TCs, one real "easy to get wrong" distinction caught and folded in (the
   "Custom lists" group must stay in the DOM once built even if its only member is currently
   list-deleted — absent only when zero were *ever* created, a different case entirely). **AC +
   test plan both fully locked** — ready for Developer, right behind S15.
   **Implemented and self-verified, 2026-09-02 (Developer)** — now `In Review`, see S22's own row
   for full detail (18/18 self-verification). Fallout beyond the row's own anticipated staleness
   found and flagged for Tester (not silently patched): the direct-children-scan staleness also
   hits Tester's combined S24/S26/S27 formal script (TC24.1), not just the already-named S23 one.
   **Done, 2026-09-02.** Tester's independent formal pass: 18/18 PASS, zero defects, plus a real
   regression-citation gap caught and closed (S25's own canonical formal-pass script had silently
   dropped off the count after S25 closed — restored as the 12th canonical suite). Full regression
   baseline: 261/261 pre-existing suites + this story's own 18/18 = **279/279 executable, zero
   failures.** Full detail in S22's own row and test-plans/S22-picker-grouping.md.

**Note on S28/S29's insertion (2026-08-31):** this reorders the *new* stories into the existing
PO-confirmed sequence, it does not reorder S23/S15/S22 relative to each other or to S25 — their
firm relative order from the PO's original 2026-08-26 decision is unchanged, S28/S29 are simply
threaded in between S24 and S25 for the reasons stated above.

**Sequencing note:** sprint *numbers* below were assigned in the order each batch was first
scoped (chronological), not in priority order — do not infer build order from sprint number
alone anymore; this queue is the authoritative execution order going forward. Developer's
implementation work is sequenced accordingly (see SPRINT_LOG.md for the matching note).

Tech stack (PO decision, relayed by main): plain HTML/CSS/JS, no framework, no
build step, no backend. Persistence via browser localStorage. Same-WiFi/phone
access follow-up resolved — PO will mirror the repo to GitHub themselves; no
hosting/backend needed (see QUESTIONS.md, answered).

## Original MVP List Contents (verbatim from PO, 2026-08-24 — superseded 2026-08-26, kept for history)

**CLOTHES:** underwear, socks, shirts, pants, shorts, hoodie, shoes

**TOILETRIES:** soap, face wash, shampoo, conditioner, wash cloth, hustle butter, sunscreen, bug spray, razor, nose trimmer, toothbrush, toothpaste, flossers, deoderant, water pick, cpap, laundry bag

**ELECTRONICS:** steam deck, steam deck charger, head phones, head phones charger, back up head phones, 3.5mm dongle, phone charger, reading light, reading light charger, power bank

Order above is the PO's original order — treat as display order for S1 unless a UX reason to change surfaces later. Spelling ("deoderant") kept verbatim from PO input. **Superseded 2026-08-26 by the CR on S1 below** — kept here only as the historical record of what sprint 1 actually shipped and tested; do not implement against this section anymore.

## Current List Contents (verbatim from PO, 2026-08-26 — see S1's CR / S16 / S21 for full story-level AC)

**CLOTHES:** underwear, socks, shirts, workout shirts, pants, regular shorts, workout shorts, hoodie, sunglasses, normal shoes, workout shoes

**TOILETRIES:** soap, face wash, wash cloth, shampoo, conditioner, hand sanitizer, face sunscreen, body sunscreen, bug spray, hustle butter, razor, nose trimmer, toothbrush, toothpaste, flossers, canker sore patches, chap stick, deoderant, comb, water pick, CPAP, CPAP water, CPAP soap, CPAP extra nose pad, sleep mask, CBD, meds, emergency laundry detergent, nail clippers, laundry bag

**ELECTRONICS:** phone charger, steam deck, steam deck charger, head phones, head phones charger, backup headphones, 3.5mm dongle, book, reading light, reading light charger, power bank

**HIKING** (new static list, S21): 10 essentials bag, hiking backpack, water bottles, binoculars, binocular phone adapter, maps, guide book, body glide, hiking shoes

**BEACH** (new static list, S21): bathing suits, beach blanket, beach umbrella, beach chair, beach towel, sun hoodie, crocs, hat, ziplock bags, beach backpack

**MILLY** (new static list, S21 — PO's dog; "Milly" is a proper name, not a category, displayed verbatim as the list's title with no special-casing beyond that): harness, leash, long leash, walking stuff, extra poop bags, bed, sheet, dry food, wet food, can lid, food bowl, water bowl, hiking water bowl, fluoxetine, gabapentin, trazodone, CBD, pill pockets, jerky treats, hot dog, cheese, bully sticks, bones, vaccination recs, towel, wipes, rain jacket, sweater, boots

**RUNNING** (new static list, S21): running shoes, running socks, running shorts, running tanks, sunglasses, hat, water bottles, running sleeves, body glide

**RAIN** (new weather-triggered list, S16 — auto-shows if the destination's 7-day forecast has ≥1 rainy day): rain jacket, umbrella, rain pants, rain boots, extra shoes, extra socks

**COLD** (new weather-triggered list, S16 — auto-shows if the forecast has any day whose high temperature is 32°F or below): coat, gloves, balaclava, beanie, extra thick socks, bottom base layer, top base layer

**SNOW** (new weather-triggered list, S16 — auto-shows if the forecast has ≥1 snow day; content is Cold's 7 items + Snow's own 5 PO-listed items, deduplicated by name — "extra thick socks" appears in both PO lists and is listed only once below, giving 11 total, hardcoded literally, no runtime composition): coat, gloves, balaclava, beanie, extra thick socks, bottom base layer, top base layer, coat shell, bottom shell, ski pants, snow boots

**SKIING** (new static/activity list, S21 — not weather-triggered, manually selected like Hiking/Beach/etc.; content is Snow's 11 flattened items + Skiing's own 11 PO-listed items; verified no name-collision dedup needed — "boots" (Skiing's own, ski boots for bindings) and "snow boots" (inherited from Snow, general winter footwear) are genuinely distinct items despite the shared substring, not a duplicate — giving 22 total, hardcoded literally): coat, gloves, balaclava, beanie, extra thick socks, bottom base layer, top base layer, coat shell, bottom shell, ski pants, snow boots, ski socks, skis, boots, poles, goggles, pass holders, skiing backpack, moleskin, hand warmers, water bottles, ski carry strap

| # | Story (As a... I want... so that...) | Acceptance Criteria | Status | Sprint Assigned |
|---|----------------------------------------|----------------------|--------|------------------|
| S1 | As a user, I want to see the three fixed MVP lists (Clothes, Toiletries, Electronics) with their items when I open the app, so that I can start tracking my packing. | **[CR 2026-08-26 — reopened, supersedes original sprint 1 delivery below]** PO delivered updated content for all 3 lists, explicit instruction to replace the existing item arrays verbatim ("keep this version"). New content (display order = PO's new order):<br>**CLOTHES:** underwear, socks, shirts, workout shirts, pants, regular shorts, workout shorts, hoodie, sunglasses, normal shoes, workout shoes<br>**TOILETRIES:** soap, face wash, wash cloth, shampoo, conditioner, hand sanitizer, face sunscreen, body sunscreen, bug spray, hustle butter, razor, nose trimmer, toothbrush, toothpaste, flossers, canker sore patches, chap stick, deoderant, comb, water pick, CPAP, CPAP water, CPAP soap, CPAP extra nose pad, sleep mask, CBD, meds, emergency laundry detergent, nail clippers, laundry bag<br>**ELECTRONICS:** phone charger, steam deck, steam deck charger, head phones, head phones charger, backup headphones, 3.5mm dongle, book, reading light, reading light charger, power bank<br>Ids regenerate via the existing `slugify()` scheme against the new names — renamed/split/removed items (e.g. old `shoes` → new `normal-shoes`/`workout-shoes`) produce new ids; any `packing-state-v1`/`packing-ignored-items-v1`/`packing-deleted-items-v1`/`packing-permanent-items-v1` entries keyed by an old id that no longer exists become permanently orphaned residue — **decided directly, PO explicit: not a regression, no cleanup mechanism needed.** Distinct from TC8.5's orphan defect: TC8.5 was unbounded, ever-recurring orphan growth from ordinary steady-state use (a systemic AC violation); this is a one-time, bounded byte of dead-key residue from a single content edit, explicitly waived by the PO — the two aren't in tension, don't cite one against the other. **Late additions, 2026-08-26:** PO added two more Toiletries items after this CR's content was drafted. First, "canker sore patches" (before this sprint locked, folded directly into the CR above rather than a separate follow-up CR) — placed after "flossers" (mouth/oral-care grouping, scrum-master's minor ordering call, not a product decision). Second, "chap stick" (relayed by main after implementation had already landed — Developer had already built this CR's content into `script.js` by the time this arrived) — placed immediately after "canker sore patches" (same lip/mouth-area grouping). **Routing decision for this second addition (scrum-master's call, since it landed post-implementation):** not worth reopening the CR ceremony for a single-item addition to already-written code — folded directly into this row's/the top-of-file section's content (both updated) and routed to Developer as a small explicit follow-up (add the one item to the already-implemented Toiletries array, mention it in whatever self-verification report covers this CR) rather than a fresh CR/sanity-check/testability-check cycle; Tester's formal pass, which hasn't executed yet, picks up the correct final count directly with no separate re-verification needed. Toiletries is now 30 items, not 28. All other S1 guarantees carry forward unchanged: static HTML/CSS/JS only, no backend/build step, works via `file://`. Original AC (shipped sprint 1, now superseded): the original 24-item Clothes/Toiletries/Electronics content — see SPRINT_LOG.md sprint 1 for that delivery's evidence and BACKLOG.md's top-of-file "MVP List Contents" note (also updated to the new content above). | In Review | 8 |
| S2 | As a user, I want to collapse/expand each list, so that I can focus on one list at a time. | Each list has a visible collapse/expand control; clicking toggles that list's items shown/hidden; default state on first load is expanded; collapsing one list doesn't affect others. | Done | 1 |
| S3 | As a user, I want to check or uncheck an item, so that I can mark it as accounted for (or not). | Each item has a click target that toggles checked/unchecked; checked items are visually distinct (e.g. strikethrough/dim); toggle is immediate, no reload. | Done | 1 |
| S4 | As a user, I want my checked/unchecked state remembered, so that I don't lose progress when I close or reload the browser. | Checked state for every item on every list persists via localStorage; reload restores exact prior state; state is scoped to this browser/device only — NOT synced across devices/browsers even though code is shared via git (confirmed non-goal for MVP per PO). | Done | 1 |
| S5 | As a user, I want a dropdown multiselect to choose which lists are displayed, so that I can focus on relevant lists for a trip. | Dropdown lists all available lists (3 for MVP); multiple lists selectable/deselectable independently; only selected lists render; selection persists across reload via localStorage; if all lists are deselected, show a friendly empty state (e.g. "No lists selected — use the dropdown above to show a list") rather than forcing a minimum-one-selected constraint; hiding a list must NOT touch its underlying checked/customization state — purely a display filter, re-showing restores prior state (regression check on S4). Markup steer (main, not a strict spec): prefer a custom checkbox-panel dropdown (button opens a panel of one checkbox per list) over native `<select multiple>` — better usability, especially on mobile, which this app needs to support well; exact implementation remains developer's call. | Done | 2 |
| S6 | As a user, I want to select or deselect every item in one list at once, so that I can quickly reset or complete a list. | **[CR 2026-08-26 — reopened, supersedes original sprint 2 delivery below]** Each list has a single dynamic control (not two separate buttons) whose label reflects what will happen next based on the list's current state: reads "Deselect all" if every item in the list is currently checked, otherwise reads "Select all"; clicking forces every item in that list to the resulting end state (full-select or full-deselect) regardless of starting mixed state; user-facing terminology uses "select"/"deselect", not "check"/"uncheck"; persists like S4. Label must recompute live from two event sources: (1) that list's own item checkboxes' change handlers, (2) the button's own click (label flips immediately after a bulk action runs); S5 visibility changes do NOT affect a per-list control's scope (only its own list's items matter), unlike S7's global control. Original AC (shipped sprint 2, now superseded): two separate "Check all"/"Uncheck all" buttons — see SPRINT_LOG.md sprint 2 for that delivery's evidence. | Done | 4 |
| S7 | As a user, I want to select or deselect every item across all currently displayed lists at once, so that I can reset everything in one action. | **[CR 2026-08-26 — reopened, supersedes original sprint 2 delivery below]** A single dynamic global control (not two separate buttons), scoped to all currently displayed lists (per S5): label reads "Deselect all" if every item in every displayed list is currently checked, otherwise "Select all"; clicking forces every displayed item to the resulting end state; hidden/deselected lists' underlying data remains untouched (unchanged from original S7 behavior); user-facing terminology uses "select"/"deselect", not "check"/"uncheck"; persists like S4/S6. Edge case (resolved 2026-08-26, see QUESTIONS.md): when zero lists are currently displayed, the global control defaults to "Select all" (not "Deselect all") — avoids a misleading label over a vacuously-true empty scope; clicking it in that state remains a no-op, unchanged from today. Label must recompute live from three event sources, not just after its own click: (1) every individual item checkbox's change handler, (2) the bulk-action button's own click, (3) S5's visibility-picker checkbox handler (since hiding/showing a list changes this control's scope). Original AC (shipped sprint 2, now superseded): two separate global "Check all"/"Uncheck all" buttons — see SPRINT_LOG.md sprint 2 for that delivery's evidence. | Done | 4 |
| S8 | As a user, I want to add a new item to a list for this session only, so that I can track a one-off item without permanently changing the list. | User types a name into a per-list inline input and clicks "Add"; the new item appears immediately inside that list as a normal checkable row (`source:'temp'`); temp items live in memory only — never written to any storage key, so they vanish on reload unless separately saved permanently (S9); UI marks temp items with a muted "(temp)" suffix reusing S13's existing `--text-muted` `#999` (no new colors). Duplicate names are allowed, no validation (a legitimate case, e.g. a genuine second "phone charger"); temp item ids are generated independently (not derived from the same `slugify(name)` scheme used for hardcoded PO items), so a duplicate name never collides with or overwrites an existing item's checked-state entry. An empty/whitespace-only name is a silent no-op on "Add" (trimmed, nothing added, no error message, input keeps whatever was typed) — no new validation-feedback UI. **[Defect TC8.5, 2026-08-26, tester's formal sprint-5 pass — FIXED and re-verified, closed]:** checking (or ignoring, see S10) a temp item was found to write a stale entry into `packing-state-v1` (and, for ignoring, `packing-ignored-items-v1`) keyed by that temp item's ephemeral id; the temp item itself correctly vanished on reload, but its storage entry didn't — contradicted "never written to any storage key" above and caused unbounded orphaned-key growth over the app's lifetime. No visible symptom to the user; low severity but a genuine AC violation, not a new AC decision. **Fix landed same day** (see "TC8.5 fix, developer" technical note below): temp items' checked/ignored values now live only on the in-memory item object, never touching either storage key at all — a stronger result than "written then cleaned up," it's simply never written. **Re-verified 2026-08-26 (tester, independently, two corroborating scripts — tester's own formal script and Developer's dedicated one, zero discrepancy between them):** both storage-key entries resolve to `undefined` before AND after reload; PASS. See test-plans/S8-add-temp-item.md's "Re-verification" section for full evidence. | Done | 5 |
| S9 | As a user, I want to save an added item permanently, so that it appears on that list every time going forward. | Each temp item shows a "Save" button (visible only while `source:'temp'`); clicking it flips the item's `source` to `'permanent'`, appends `{listId, id, name}` to a new `packing-permanent-items-v1` localStorage array, and removes the "Save"/"(temp)" markers; on load, each list's items = its hardcoded PO items + any permanent items reloaded from that key; a permanent item behaves identically to an original PO item in every respect (checkable, bulk-actionable, ignorable) — no separate code path. Promotion leaves no leftover UI cruft — the "(temp)" badge and "Save" button elements are removed outright (not just hidden), via a targeted update to that item's row, not a full rebuild. Formal pass 7/7 clean, no defects; sprint 5 closed 2026-08-26 once S8/S10's TC8.5 fix was re-verified (see S8's row). | Done | 5 |
| S10 | As a user, I want to ignore an item on a list, so that it stops appearing in my normal packing view without deleting it. | Every item row (PO/temp/permanent) has an "Ignore" text button; clicking it sets that item ignored in a new, independent `packing-ignored-items-v1` store (keyed by listId+itemId, parallel to and separate from the existing checked-state store) and hides that row in place (no rebuild); checked/customization state is untouched and unaffected by ignoring, same guarantee as S5's hide/re-show. **Cross-story requirement (decided 2026-08-26 sprint 5 sanity check, applies to S6/S7's already-shipped bulk controls):** ignored items are excluded both from S6/S7's select-all/deselect-all *effect* and from their "is everything checked" *label computation* — an ignored item can't be forced to a state by a bulk action and can't block or force a list's (or the global) control's label, consistent with "stops appearing in my normal packing view." **[Same root cause as S8's TC8.5 defect, 2026-08-26 — FIXED and re-verified alongside it, closed]:** ignoring a temp item was found to leave an identical orphaned entry in `packing-ignored-items-v1` after reload — empirically confirmed by tester, not just the theoretical risk flagged during this story's own testability review. Fixed and re-verified together with S8's TC8.5 (same fix, same commit) — see S8's row and test-plans/S8-add-temp-item.md's "Re-verification" section for full evidence. | Done | 5 |
| S11 | As a user, I want to view all items I've ignored, so that I can review or reconsider them later. | A dedicated "Ignored items" `<details>` section, placed after all list sections, default **collapsed** (unlike S2's main lists, which default expanded — this is a secondary/review-later feature); lists every item with `ignored:true` across all lists, grouped by list, regardless of that list's current S5 visibility (an ignored item shows here even if its list is currently hidden); refreshed whenever ignored state changes. Confirmed buildable exactly as stated — ignored-state tracking is fully independent of `visibleListIds` (separate storage key/concern, same pattern as S5-S7), so the panel simply iterates every list unconditionally, no architectural obstacle. Formal pass 6/6 clean, no defects; sprint 5 closed 2026-08-26 once S8/S10's TC8.5 fix was re-verified (see S8's row). Note: this row describes S11's original standalone-panel delivery; S17 (sprint 6) later relocates this panel into the new Tools menu — this row stays historically accurate to what actually shipped and was tested here, per S17's own process note. | Done | 5 |
| S12 | As a user, I want to unignore an item, so that it returns to its normal list. | From the S11 panel, each entry has an "Unignore" button; clicking it clears that item's ignored flag and un-hides its original `<li>` in its list — the checkbox never moved, so its prior checked/unchecked state is already correct with no extra bookkeeping; persists via `packing-ignored-items-v1`. Exact original position guaranteed for free, not just "should work" — ignoring never removes an `<li>` from the DOM, only toggles its `hidden` attribute in place (same mutate-in-place principle as S2/S5-S7), so the node never moves and unignoring is a positional zero-op; applies identically to PO, permanent, and temp items. Formal pass 7/7 clean, no defects; sprint 5 closed 2026-08-26 once S8/S10's TC8.5 fix was re-verified (see S8's row). | Done | 5 |
| S13 | As a user, I want the app to use a dark color scheme, so that it's easier on the eyes and matches the look of the PO's other projects. | Entire app uses the PO's established dark palette, reusing these exact values verbatim (no new colors invented): page background `#1a1a1a`; card/list-section background `#2a2a2a`; border `#555` (single value, not the originally-floated `#444`–`#555` range — see technical notes); body text `#ddd`; links/headers/buttons accent `#4da6ff`; muted/secondary text `#999`. `:root`'s `color-scheme` changed from `light dark` to `dark` (prevents native checkboxes/UA form controls from following OS light-mode preference against the forced dark palette). Applies across all existing UI, including S5-S7 controls (visibility panel, per-list and global check-all/uncheck-all buttons). Checked items use the palette's muted `#999` as text color (replacing the current `opacity: 0.55` dim treatment, which fails WCAG AA at ~4.27:1) combined with the existing `line-through`, landing at ~5.05:1 (passes AA) — concrete, testable via computed style rather than a fuzzy visual check. Dark-only by default; no light/dark toggle (PO asked for a color scheme, not a toggle — see QUESTIONS.md). Scope confirmed CSS-only (`style.css`); `index.html` needs no changes. No functional/behavioral change to any existing story. | Done | 3 |
| S14 | As a user, I want the app to have a proper home-screen icon (a suitcase emoji), so that it looks like a real app when I save it to my phone's home screen instead of showing a generic browser icon. | A `manifest.json` is created and linked from `index.html` via `<link rel="manifest">`; its icon is an SVG containing the 🧳 emoji as centered text (no build step/image tooling required — SVG icons are natively supported by manifest.json on Android/Chrome); an `apple-touch-icon` `<link>` tag is also added in `index.html` for iOS "Add to Home Screen" reliability; manifest's `theme_color` and `background_color` are set to `#1a1a1a` to match S13's dark palette; a PNG fallback (in case SVG doesn't render well on older iOS) is explicitly a follow-up, not required for MVP; no change to existing app functionality — purely additive. | Done | 4 |
| S15 | As a user, I want to specify my trip length in days, so that the app can auto-calculate quantities for items that scale with trip length (e.g. underwear, socks). | **Fresh planning round, 2026-09-02 (scrum-master), per main's explicit instruction — not a resume of the sprint-4/5-era draft below (kept only as superseded historical context, not treated as settled).** This story was last touched 2026-08-26 when the app had 3 lists and none of S16-S29's mechanics (weather engine, the Tools panel restructuring, delete/restore, custom lists, purge, bulk controls) existed — re-confirms what still holds, generalizes what doesn't, resolves several genuinely new interactions. **Core behavior carried forward, re-confirmed not just assumed:** user-settable trip length in days, default 7 before ever set, persists via `packing-trip-length-v1` (plain number); only CLOTHES' `underwear`/`socks` are flagged `scalesWithTripLength:true` — **deliberately NOT expanded to any newer list's plausibly-scaling consumables (Milly's food/pill-pockets, CPAP-water, etc.):** ships the literal, already-approved two-item ask only, same "ship the literal ask, park the natural extension" precedent as S17→S22/S24→S25 — extending scaling elsewhere is a real but separate product decision, not silently bundled in here. **Ratified by main, 2026-09-02 — no override:** confirmed this is the right conservative read, not scope creep dressed up as thoroughness — nothing in the PO's original framing of S15 asked for more than the two named items. Renders as **N individual checkable rows** (`socks-1`..`socks-N`), not a quantity badge — preserves partial-progress tracking, reuses per-item infrastructure; this reasoning is *stronger* now than in 2026-08-26, since that infrastructure (ignore, delete, restore, purge, per-list/global bulk controls) has grown substantially and all of it applies to a generated row for free, by construction. Shrinking removes the highest-numbered rows, growing adds new unchecked ones, recomputes immediately, no reload. **Real generalization required, not statable at original scoping time since the mechanisms didn't exist yet:** the original "a row's prior checked value reappears automatically on shrink-then-regrow" guarantee generalizes to *every* per-item storage concern that exists today, not just checked-state — ignored-state (S10), deleted-state (S18), and purged-state (S29) all persist independently of whether a row is currently rendered, exactly like checked-state already does. **Required:** a regenerated row on regrow must be built through the exact same shared path every other row uses (`createItemRow`, which derives `hidden` via the shared `isRowHidden` helper S28's own sanity check established — covering ignored/deleted/list-deleted together), not a parallel scaling-specific construction path that could silently skip any of that state. **Required:** shrinking must never prune the underlying storage entries for rows it removes from the DOM — those entries stay completely untouched, keyed by the stable `socks-N` id, exactly mirroring how a whole list's items retain storage state while simply not rendered. **Cross-story consequences, resolved directly, no PO escalation needed:** (1) S18/S19 — a scaling row can be individually deleted/restored like any other item, no special-casing, free consequence of the generalization above. (2) S28 — if CLOTHES itself gets list-deleted, every current scaling row sweeps along with every other item in that list via S28's existing generic per-item iteration; a scaling row is an ordinary `source:'po'` item to that mechanism. (3) S29 — a purged scaling row behaves identically to any purged item, no additional interaction. (4) S23 — zero interaction; its bulk controls are list-visibility-level, not item-state-level, so trip-length changes never intersect them (the existing S6/S7 4th-trigger requirement below has no S23 equivalent to also wire). (5) S24/S8/S9 — `scalesWithTripLength` is exclusively a hardcoded flag on the two named PO items, never settable through any add-item/promote/custom-list-creation path; a custom list's items and any temp/permanent item on any list never scale, regardless of name — explicit, not left for Developer to guess mid-build. (6) S16/S21 — no scaling items exist on any weather-triggered or activity list; zero interaction. **S6/S7 label recompute — reconfirmed as a required 4th trigger, unchanged in substance from the original AC, just re-verified against today's larger recompute-trigger surface:** a trip-length change that adds/removes rows must recompute CLOTHES' own S6 label and, if CLOTHES is currently visible, the S7 global label — confirmed to stay fully independent of S16/S26's weather auto-show/dismiss triggers and S23's own bulk-click trigger (purely item-count-driven, no visibility/weather coupling). **Tools panel placement — genuinely unresolved by any existing PO decision, decided directly (scrum-master's UI-detail authority, same tier as every prior Tools-placement call), flagged for override:** S17 originally reserved a "Trip length" sub-section, but the PO's later explicit 5-sub-section order-lock (Show/hide lists, Location & weather, Ignored items, Deleted items, Reset options) never actually names it — read as an omission (that lock's own conversation was specifically about repositioning "Location & weather" while S15 was still parked, not a decision to drop Trip length from Tools), not a deliberate exclusion. **Decided: Trip length becomes the Tools panel's 2nd sub-section, immediately after "Show/hide lists" and before "Location & weather"** (pushing every later sub-section back by one) — same insertion mechanics S16's own position-2 insertion already used, treating the two as adjacent self-contained numeric-input-style settings, mirroring how S17's own original pre-lock framing bucketed them together. **Ratified by main, 2026-09-02 — no override:** confirmed this is a UX-ordering call well within existing delegated authority, same tier as every prior sub-section placement decision this project has made without escalating. Flat `<h2>`-only sub-section, no inner disclosure needed (same as "Show/hide lists"/"Reset options" — nothing per-entry to hide). **Input mechanics, decided directly:** a plain `<input type="number">`, pre-filled with the current value; commits on `change` (blur/Enter, reusing S16's exact established pattern including its own Enter-key-calls-blur hotfix, not a separate commit path); **floor of 1, silently clamped** — a trip is at least 1 day, any non-positive/non-numeric committed value snaps back to the last valid value with no error UI, same minimal-messaging precedent as every prior validation case in this app. No hard ceiling enforced — a soft sanity cap against a fat-fingered huge number is developer's call, non-blocking, not required. **Row-id scheme, reconfirmed safe:** `socks-1`..`socks-N` ids stay scoped per-list (every storage key added since is `{listId:{itemId:...}}`-shaped), so no cross-list collision risk from anything built since 2026-08-26. **Developer's sanity check, 2026-09-02 — all three confirmed against current `script.js`, one real finding folded in as required AC:** (a) **Confirmed:** `createItemRow` is the sole place that builds a main-list item `<li>` and registers it in `itemRowsByListId` — every other `document.createElement('li')` in the file (inside `refreshIgnoredPanel`/`refreshDeletedPanel`/`buildListPickerOption`) is a separate, display-only UI surface referencing the same item object, not a parallel item-row builder. A regenerated scaling row calling `createItemRow` again on regrow is safe by construction. (b) **Confirmed, required implementation shape, not novel:** shrinking removing DOM nodes/array entries is structurally identical to code that already exists and is already proven — `deleteItem`'s temp-item branch (splice from `list.items`, remove the `<li>`, delete the `itemRowsByListId` entry) does exactly this already, for the same reason (a row that shouldn't currently exist). **Required:** shrink should reuse this exact shape (or extract one tiny shared helper both call), not write new logic from scratch. Since every storage lookup (`isChecked`/`isIgnored`/`isDeleted`/`isPurged`) is keyed by `item.id`, never JS object identity, a regrow's fresh `createItemRow` call with a *new* object sharing the same `socks-N` id correctly picks up whatever state persisted under that id regardless — confirms the generalization above holds structurally, not just in principle. **Bonus, no extra bookkeeping needed:** no "highest length ever reached this session" tracking required — `list.items` always holds exactly the current trip-length's worth of scaling rows, nothing more, nothing stale. (c) **Confirmed clean-slate:** grepped `scalesWithTripLength`/`trip-length`/`tripLength`/`TRIP_LENGTH` across `script.js` — the only hit is a single comment (S16's `weatherTriggered` comment mentions it by analogy), no real code, no `packing-trip-length-v1` key anywhere. This is a fresh build, nothing to rework. No blockers — ready to implement once Tester's testability check lands. **Tester's testability check, 2026-09-02 — two real gaps found by direct inspection, both resolved directly, folded in as required AC:** (1) **Factory Reset amendment, required, same completeness bar every prior key has been held to:** `factoryReset()` clears 9 keys today, and every one added since S20 shipped (S16's destination key, S24's custom-lists key, S28's two keys, S29's purge key) got its own explicit amendment — this row had none for `packing-trip-length-v1`. **Required: Factory Reset also clears `packing-trip-length-v1`** — left uncleared, a set trip length would survive a "reset to pristine," contradicting S20's own "back to exactly the pristine first-load state" framing. (2) **Load-time fallback for a corrupted stored value, required, lower stakes than (1) but still real:** the floor-of-1 clamp above only covers a live commit, not what happens on load if the raw persisted value is itself invalid (missing key, non-numeric, non-positive/corrupted). **Required: falls back to the default (7) in every one of those cases**, generalized the same way S16's own `defaultVisibleListIds()` handles all three of its synthesized-default branches consistently rather than just the literal missing-key case. Also independently re-confirmed Developer's sanity check rather than taking it on trust, and separately confirmed `deleteItem`'s temp-branch shape already includes the unconditional panel refreshes shrink will need (resolves what would've been a real gap around shrink needing to refresh the Ignored/Deleted panels — already covered by construction, no separate requirement needed). **Non-blocking heads-up for whoever runs the eventual formal pass, not an AC change:** S15's new Tools sub-section will make S16/S19/S20's own sub-section-order assertions stale once it ships, same shape as S16's own original reorder fallout — noted for that pass, not resolved here. **S15's AC and test plan (25 TCs, full rewrite of the stale sprint-4/5 draft) are now both fully locked** — ready for Developer to implement. **Original sprint-4/5-era draft (2026-08-26, never implemented, superseded by all of the above):** default-7, N-rows-not-badge, and the single 4th-recompute-trigger clause were already decided back then and are reconfirmed unchanged above; everything else in this row is new. **Implemented and self-verified, 2026-09-02 (Developer):** `underwear`/`socks` removed from CLOTHES' raw content literal, generated instead by a new `SCALING_BASE_NAMES` pass right after the main slugify step (`scalingItemId`/`buildScalingItem`, `loadTripLength`/`saveTripLength` with the generalized-fallback-to-7 behavior); `applyTripLength()` added (shrink reuses `deleteItem`'s exact temp-item-removal shape per the required finding; grow builds new rows via `createItemRow` + a new `insertScalingRowsAfter()` helper that threads DOM/array insertion right after the previous highest-numbered row of the same base name, keeping same-base-name rows contiguous rather than scattering new ones to the list's literal end); "Trip length" Tools sub-section added at position 2 (`buildTripLengthControls()`, later sub-section-order comments renumbered 3-6); Factory Reset clears the new key. **One real bug found and fixed, not in either story's original AC — a pre-existing gap in already-Done S28 code, only exposed by S15's own new capability:** `restoreList()` only ever called `updateRowHidden` for items in the delete-time swept-set — harmless for S28 alone (nothing could add items to a list while it was list-deleted, since S8's add-item form is physically unreachable behind a hidden section), but S15's trip-length input is a *global* Tools control, unscoped to any one list's own hidden state, so growing trip length while CLOTHES is list-deleted is the first way to add brand-new items to a deleted list — those new rows' own `isDeleted` flag was correctly false (never swept), but their `hidden` attribute (set `true` at creation via `isListDeleted`) was never recomputed on a later restore, since they were never in the swept-set `restoreList` iterated. Fixed: `restoreList` now recomputes `hidden` for every current item in the list, not just the swept ones — safe regardless, since `isRowHidden` already keeps a genuinely still-individually-deleted item hidden on its own merits; only which items' own `isDeleted` flag flips back to `false` still needs the swept-set scoping. Caught by TC15.14 in self-verification, not anticipated by either story's AC. Self-verified via `c:\tmp\pw-test\vacking-tests-s15.js`: **25/25 PASS.** **Real, significant regression-suite fallout found, flagged for Tester rather than silently patched (matches the S1-CR/S17-relocation precedent — Developer's own two self-verification scripts fixed, six of Tester's pre-existing canonical scripts left for Tester's own formal-pass sweep):** `underwear`/`socks` were apparently the most common "pick any ordinary Clothes item" stand-in across nearly every script written since sprint 1 — removing them as single fixed items breaks `vacking-tests.js` (3 TCs), `vacking-tests-s1cr-s21-formal.js` (crashes outright), `vacking-tests-tc8.5-fix.js` (crashes), `vacking-tests-s17.js` (crashes), `vacking-tests-s18-s20.js` (crashes), and `vacking-tests-tester-s28-s29-formal.js` (crashes) — all pre-existing Tester-authored/maintained scripts, left untouched rather than edited by Developer. Fixed Developer's own two affected scripts (`vacking-tests-s23.js`, `vacking-tests-s28-s29.js`, both now passing clean again using `hoodie`/`shirts`/`sunglasses` in place of `socks`/`underwear`). Full regression baseline otherwise clean where unaffected: `vacking-tests-s13.js` 12/12, `vacking-tests-s16-formal.js` 19/19, `vacking-tests-tester-s24-s26-s27-formal.js` 41/41 (1 N/A), `vacking-tests-s25.js` 21/21. **Tester's independent formal Playwright pass, 2026-09-02: 26/26 PASS, zero defects** — independently re-confirmed the S28 `restoreList()` fix via a new **TC15.26** (list-delete Clothes, grow rows outside the delete-time swept-set, then restore — new rows correctly un-hidden, pre-existing swept-set rows unaffected), rather than taking Developer's self-verification on faith. Fixed all 8 stale regression scripts hit by the `underwear`/`socks` → N-scaling-rows conversion (the 6 Developer had already flagged, plus 2 more found independently: `vacking-tests-s17.js`'s TC17.13 still asserting a not-yet-built "Trip length" Tools stub, and `vacking-tests-s18-s20.js`'s TC20.6 hardcoded pre-S15 total-item count) — all traced to legitimate, already-landed product changes, zero unexplained failures. Full regression baseline independently re-run: **239/239 across all 11 canonical suites**, zero collateral regression. Full Results table with raw output in `test-plans/S15-trip-length-auto-quantity.md`. **STOP-THE-LINE PO CHANGE REQUEST, 2026-09-02 (relayed by main, direct from the PO watching the live app) — reopens this story, `Done` status above is superseded by this note, not deleted, per this project's own transparency precedent (S1 CR / the TC8.5 fork correction):** PO's exact words, looking at CLOTHES with a multi-day trip length set: "this was not what i had intended with respect to multi-day packing. wanted something more like 'underwear (7)' not 'underwear 1, underwear 2, ..., underwear 7'." The just-shipped N-individual-rows display model (everything above this note) is explicitly rejected on sight, not a bug in it — a real, user-facing display-model reversal. **Redrafted display model, replacing "N individual checkable rows" outright:** exactly ONE row per scaling base name (`underwear`, `socks`) at all times, regardless of trip length. Its id reverts to the plain `slugify(baseName)` scheme every ordinary PO item already uses (`underwear`, `socks` — no more `-N` suffix); its rendered label becomes `baseName + ' (' + tripLength + ')'` (e.g. "underwear (7)"), recomputed whenever `tripLength` changes. A trip-length change now means updating that one row's label text only — no DOM insertion/removal, no `list.items` splice, no regenerated row at all. **This collapses, not adds to, the original AC's central complexity:** the entire "a regenerated row on regrow must reuse `createItemRow`/`isRowHidden`," "shrink must reuse `deleteItem`'s splice shape," and "storage entries for removed ids stay untouched for a later regrow to pick back up" set of required clauses existed only because rows were created/destroyed across a range of ids — with exactly one id per base name, created once and never removed, none of that machinery is needed; `SCALING_BASE_NAMES`/`scalingItemId`/`buildScalingItem`/`insertScalingRowsAfter`/`applyTripLength`'s grow/shrink branches in `script.js` get substantially simplified/removed, not extended. TC15.14/TC15.26 (which specifically exercised growing/shrinking a *range* of row ids) become moot under the new model and need rewriting, not just re-running, once Tester's testability check resumes. **Ignore/Delete/Restore/Purge — NOT ambiguous, unchanged mechanically, no new AC needed:** these already have zero partial semantics for any item anywhere in this app today (nothing can be "half-ignored" or "half-deleted") — collapsing to one row per base name doesn't introduce a new ambiguity here, it just means the existing boolean flag now covers the whole quantity by construction, same as it already implicitly would have for any single-instance item. Cross-story consequences (S18/S19, S28, S29, S23, S24/S8/S9, S16/S21) all still hold as originally reasoned, now more simply (a scaling item is just an ordinary single item to every one of those mechanisms). **Checked-state semantics — genuinely open, explicitly NOT decided here, flagged to main for the PO per main's own explicit instruction not to silently guess on something this user-facing:** searched for precedent first, per main's ask — grepped `script.js` for `quantity`/`qty`/`stepper`/`counter` and BACKLOG.md for the same plus "badge"/"partial pack" — zero hits; the only prior "badge" mention anywhere (this row's own 2026-08-26 planning history, and a since-superseded sprint-5 note) was the same quantity-badge-vs-rows fork being reopened right now, never built, and the one other "badge" reference in this file (S18's row, button ordering) refers to the unrelated source-provenance badge. **No existing quantity-bearing or partial-progress single-row mechanic exists anywhere in this app to model against — this is a genuinely new design decision, not an application of an existing pattern.** Two live readings: **(A) all-or-nothing** — the row's existing single boolean `isChecked` flag is kept completely unchanged in shape and means "all N of this item packed"; zero new persisted-state shape, zero new UI widget beyond the existing checkbox, S6/S7's fully-checked computation needs no change. **(B) partial-pack counter** — the boolean is replaced by a 0..N count (e.g. a small stepper showing "3 of 7 packed"), which is a materially new mechanic requiring its own fresh design pass: a new persisted numeric shape (not boolean), a new UI control, a redefinition of S6/S7's "fully checked" test (`count === N` instead of truthy), and a clamping rule for what an existing count does when trip length shrinks below it. The original (now-superseded) AC's own stated reason for choosing N-rows over a badge in the first place was explicitly "preserves partial-progress tracking" — the PO's new complaint is about the *display* (too many rows), which is consistent with either reading (they may not have weighed the partial-tracking tradeoff at all, or may want it preserved via (B)) — genuinely ambiguous, not resolvable by inference the way TC25.8/S29's precision checks were. **Recommendation, not a decision:** (A) is simpler, ships faster, and directly matches the literal words of the complaint ("wanted something more like 'underwear (7)'" describes a label, not a counter widget) — but flagged for main to actually put to the PO rather than assumed. **Accepted, non-blocking consequence, not requiring a decision:** reverting to a single plain-slugified id per base name orphans whatever checked/ignored/deleted/purged state currently exists under the shipped `underwear-1..N`/`socks-1..N` ids (real but low-stakes — the live app has only had the N-row model for one session) and *reactivates* any long-dormant pre-S15 state still sitting under the original bare `underwear`/`socks` ids from before this story was ever built, same "PO-waived orphaning, one-time and bounded" tier as S1 CR's own precedent, not a data-loss concern worth blocking on. **RESOLVED, 2026-09-02 — PO answered directly (relayed by main):** option (A), all-or-nothing — no partial-pack counter. The existing boolean `isChecked` stays completely unchanged in shape; checking the one row means "all N of this item packed." Matches scrum-master's own recommendation above, not overridden. **Locked as required AC, not optional:** zero new persisted-state shape, zero new UI widget beyond the existing checkbox, zero change to S6/S7's fully-checked computation — the checked-state mechanic needs no new design work at all beyond what "one row instead of N" already implies elsewhere in this redraft. QUESTIONS.md's Blocking entry flipped to Answered. **Next steps:** Developer's sanity check (already in progress, was pricing out both options in parallel) proceeds on this basis only — drop the partial-pack-counter costing, it's decided. Developer's sanity check now covers everything in this redraft (single-row id/label/no-DOM-churn model, the ignore/delete/restore/purge non-ambiguity, the cross-story restatement, the `script.js` simplification, and the now-trivial checked-state confirmation) with nothing left pending a PO answer. Once it clears, proceed through the normal pipeline (Tester's testability check, then implementation) same as any other story — no step skipped, but no artificial delay either, since most of this redraft's complexity was removed, not added. **Developer's sanity check on the full redraft, 2026-09-02 — clean, no blockers, five points folded in:** (1) single-row id/label model confirmed sound by direct code inspection (grepped `scalesWithTripLength`/`scalingBase`/`scalingItemId` — no other reference anywhere in `script.js`); **one required addition the redraft text didn't spell out:** `createItemRow` sets a row's label once at creation and never revisits it, so a trip-length change needs a small `updateScalingLabels()` that updates `item.name` and rewrites the existing row's `.item-name` span text directly — trivial, no new persisted shape. Also: the CLOTHES-literal comment ("generated as N individual rows") needs a one-line wording fix to match. (2) Ignore/Delete/Restore/Purge confirmed to need no new AC by direct inspection — none of those functions has ever branched on `scalesWithTripLength` and none needs to. (3) The cross-story restatement holds and is actually strengthened, not just preserved: since the one row is created once and never regenerated, the entire shrink-then-regrow risk category this story originally introduced disappears outright — nothing to regrow, ever. The S28 `restoreList()` bug this story originally exposed structurally cannot recur under this model either. (4) **Bonus finding, non-blocking:** the AC's carried-forward "S6/S7 label recompute — required 4th trigger" clause is no longer functionally necessary under this model, since `isListFullyChecked`/`isScopeFullyChecked` only ever read `isChecked`, which a label-only change never touches — recommends dropping the clause or marking it explicitly "harmless, no longer required" rather than load-bearing; **adopted as marked-non-required, not dropped outright**, kept for historical traceability. (5) Confirms the all-or-nothing checkbox decision costs nothing beyond finding (1) above — a net simplification versus what's currently shipped, not an addition. **No blockers — ready for Tester's testability check next, then implementation.** | In Progress | 15 |
| S16 | As a user, I want weather-based packing recommendations, so that I get list suggestions relevant to my destination's weather. | **Content delivered 2026-08-26 — unblocked, full AC below supersedes the placeholder scope note beneath it.** Scope confirmed by PO: **domestic (US) destinations only for now** — app looks up weather at a user-specified US destination via a client-side, keyless call using veather's proven pattern (OpenStreetMap Nominatim geocoding + api.weather.gov forecast), behind a single small abstraction function (PO-mandated design constraint, unchanged) so a future worldwide-provider swap stays localized. Three new list entries in `LISTS` (content in BACKLOG.md's "Current List Contents" above), each flagged `weatherTriggered: true` (new list-level field, parallel in spirit to S15's item-level `scalesWithTripLength`): **RAIN**, **COLD**, **SNOW** (Snow's content is Cold's 7 items + Snow's own 4 unique after dedup = 11, hardcoded literally — no runtime composition engine, per PO's explicit simplification instruction; same content-authoring approach as S21's Skiing). **Destination input + fetch:** a text input lives inside S17's reserved "Location & weather" Tools sub-section (this is what finally builds that reserved slot out); destination persists in a new `packing-destination-v1` string key (separate concern, separate key, same pattern as every prior storage decision). **Sub-section position locked by PO, 2026-08-26 (relayed to Developer directly by main since this is being actively built):** "Location & weather" is the 2nd sub-section, immediately after "Show/hide lists" and before "Ignored items" — not appended after Ignored/Deleted/Reset as originally assumed when this slot was merely reserved-but-unpositioned (see S17's row for the full locked order and the resulting position shift for the three sub-sections after it). A fetch runs automatically whenever the destination changes (**resolved 2026-08-26, tester/main: on blur, not per-keystroke** — avoids a fetch-per-character storm) and once on page load if a destination is already saved (so a returning user gets auto-show without re-typing) — no manual "refresh" button required for MVP (developer's call whether to add one anyway, non-blocking). On fetch failure (network down, geocoding finds nothing, etc.): no auto-show fires, silently — logged via **`console.warn`, not `console.error`** (resolved 2026-08-26, tester/main: preserves this app's established zero-`console.error`-events convention, which every prior formal test pass has asserted against), no user-facing error UI, consistent with this app's existing minimal-messaging precedent (S8's empty-name no-op). **Trigger definitions — resolved 2026-08-26 (developer's sanity check, confirmed against real live `api.weather.gov` payloads from two locations, not guessed):** "rainy day" and "snow day" are classified by text-matching `(period.shortForecast + ' ' + period.detailedForecast).toLowerCase()` against `/rain|shower/i` (rain) and `/snow|flurr|blizzard/i` (snow) respectively — confirmed as exactly what veather's own shipped code does for this same classification. **`probabilityOfPrecipitation.value` is explicitly NOT the trigger signal** — verified against real data that it doesn't cleanly separate rain from non-rain days (a "Mostly Sunny" day showed 4-14%, a "Slight Chance Rain Showers" night showed exactly 15%, a "Chance Showers And Thunderstorms" day showed 40% — no clean threshold exists); fine to still surface the number for display/UI purposes if desired, just never as the boolean trigger. "Cold day" is any forecast day whose high temperature is 32°F or below (reads "doesn't get above 32°F" literally — 32 itself counts) — **critical implementation detail, required not optional (developer's sanity check, a genuine load-bearing catch):** NWS forecast periods alternate day/night (e.g. "Thursday" then "Thursday Night", distinguished by `isDaytime: true/false`), and a night period's `temperature` field is that night's LOW, not a day's high — Cold's trigger evaluation MUST filter to `isDaytime === true` periods specifically, or a mild day with a cold overnight low could incorrectly trigger Cold (or vice versa). **Rain/Snow's own trigger evaluation, by contrast, checks every period regardless of `isDaytime`** (developer's own implementation call, adopted as non-blocking) — day and night precipitation both reasonably answer "should I pack rain/snow gear," and it's simpler than adding a day-only filter that only Cold strictly needs. **Auto-show mechanism — decided directly, reuses 100% of S5's existing visibility infrastructure, zero new visibility architecture:** a weather list's checkbox in the "Show/hide lists" picker is not a separate control from any other list's — when a forecast fetch completes and finds a trigger condition true, the app calls the exact same visibility-change path a manual checkbox click already uses (adds the list id to `visibleListIds` if not already present, persists via the existing `packing-visible-lists-v1` key, ticks the checkbox). **Real, necessary refactor identified by developer's sanity check, required not optional (same shape of gap S18's `deleteItem`/`updateRowHidden` extraction hit):** today this logic is a private closure defined inline inside `init()`, wired only to the picker's own checkboxes — there is no existing shared, callable path yet. Must be promoted to a named function, e.g. `setListVisible(listId, visible)`, encapsulating the push/splice-`visibleListIds` + save + flip-`section.hidden` + update-empty-state/global-label sequence, called from both the picker checkbox's own change handler and the new weather-trigger evaluation code. Also needs a new `visibilityCheckboxesByListId` map (parallel to `itemRowsByListId`), populated when each picker checkbox is built in `buildListPickerOptions()`, since no DOM reference to those checkboxes is retained anywhere today — `setListVisible` needs it to flip `.checked` on the right checkbox from outside that checkbox's own change event. Confirmed no persistence-timing race between the manual-toggle and auto-show paths (JS is single-threaded; both funnel through the one shared function mutating/saving the same live array) — a settled non-issue, not something implementation needs to guard against. **One-directional nudge, exactly like S17's `anyIgnored`/`anyDeleted` auto-expand precedent:** auto-show only ever adds a weather list to `visibleListIds`, never removes one, even if a later re-fetch finds the trigger no longer true — "don't fight the user" applies here identically to the panel-auto-expand precedent it's modeled on; a user can always manually uncheck a weather list themselves, same as any other list. **Cold/Snow suppression, resolved per PO's own suggestion:** when evaluating triggers, if Snow's condition is true, skip auto-triggering Cold's checkbox specifically (Snow's content is already a superset, so auto-showing both is redundant clutter) — but this only ever suppresses the *auto-trigger*, never touches Cold's checkbox if it's already checked for any reason (manual click or an earlier auto-trigger), consistent with the one-directional "never remove" rule above. Weather lists are ordinary, always-manually-toggleable picker entries regardless of fetch/trigger state — a user can check Rain anytime for planning purposes even with no destination set; the weather engine, when data exists, additionally may auto-check, never gates or restricts manual toggling. **Default-visibility fallback, decided directly (necessary architecture consequence, not optional):** `loadVisibleListIds()` has three synthesized-default branches today (missing key, JSON parse failure, parsed-but-not-an-array), all currently returning "all list ids" — **generalized per developer's sanity-check finding: the `weatherTriggered`-exclusion applies to all three branches consistently, not just the literal missing-key case** (the same "no rhyme or reason to force-show" logic applies equally to a corrupted/malformed stored value as to a genuinely-missing one). Every other (static/activity) list keeps defaulting to visible, unchanged, in all three branches. **Factory Reset (S20) amendment, decided directly, small addendum to already-Done AC, not a reopen of S20's status:** Factory Reset also clears the new `packing-destination-v1` key, consistent with its existing "back to exactly the pristine first-load state" philosophy — same cross-reference pattern S10 used to additively extend S6/S7 without reopening them. **Partial implementation checkpoint, 2026-08-26 (developer):** Rain/Cold/Snow list entries added to `LISTS` with `weatherTriggered: true`, and `loadVisibleListIds()`'s default-fallback now correctly excludes them via a new `defaultVisibleListIds()` helper (verified directly in `script.js`). Destination input, forecast fetch, trigger evaluation, and the `setListVisible` refactor are still to come — developer deliberately stopped here at a clean, self-verified checkpoint rather than starting the riskier fetch/UI work without room to finish it clean. **Formal pass 2026-08-26: 18/18 PASS, zero defects** — independently confirmed developer's 20/20 self-verification via Tester's own separately-written script; both flagged risks (TC16.7's dismissal-tracking one-directional guarantee, TC16.12's Chromium-console.error filtering) were correctly built into the test script before running, not discovered as surprises mid-run. Full regression re-run clean: 208/208 total, including a fallout fix on TC19.1 (was hardcoded to assert "Deleted items" as the literal 3rd sub-section; now asserts its position relative to "Ignored items" instead, so a future reorder can't break it the same way again). **Post-closure defect, 2026-08-26 (real PO usability report, root-caused by main directly against `script.js`):** the destination input's blur-triggered design is correct and intentional per the locked AC (avoids a fetch-per-keystroke storm) — but the input listens for the native `change` event only, with no keydown handler for Enter and no `<form>` wrapper, so pressing Enter after typing is a dead key: does nothing, no fetch, no visible feedback. Not an AC gap (blur-triggering was always the design), a missing-event-handler bug — most users expect Enter to commit a search/destination-style input. **Small, well-scoped fix, routed directly to Developer as a quick fix rather than a fresh sanity-check/testability-check cycle (scrum-master's call, same tier as the "chap stick" quick-fix precedent):** add a `keydown` listener for Enter on the input that calls `input.blur()`, reusing the existing `change` handler verbatim rather than duplicating the commit logic in two places. Zero new persisted state, zero architectural risk, the existing blur-triggered path is completely unchanged — this only adds a second path to the same outcome. Lightweight test-plan update (one new TC in test-plans/S16-weather-recommendations.md) rather than a full re-run, per the same proportionality. | Done | 9 |
| S17 | As a user, I want a "Tools" menu near the top of the page that gathers secondary/settings-style features (show/hide lists, ignored items, and — once built — trip length and weather), so that the main packing-list UI stays clean and these features are easy to find instead of buried at the bottom of the page. | **New/re-scoped story, 2026-08-26 — supersedes the narrower "auto-expand ignored panel" fix logged earlier today (see QUESTIONS.md); this is now the resolution to that PO discoverability report.** A single "Tools" button lives in the page header, near the `<h1>` title (top of page, not bottom), always visible regardless of list collapse/visibility state. Clicking "Tools" toggles a dropdown panel open/closed, reusing the exact same open/close interaction already established by S5's existing checkbox-panel dropdown — not a new modal-overlay pattern, keeping the app's existing plain-HTML/CSS/JS interaction vocabulary consistent (resolved directly, delegated UX-detail authority, not escalated). **"Not a modal" made concrete (main, 2026-08-26, resolving tester's testability-review item 4):** no full-viewport backdrop/overlay element is added; page content outside the panel remains clickable/scrollable while the panel is open (no focus trap); the panel sits in normal document flow anchored near the header, not `position: fixed` centered on the viewport — an objective structural check, not a visual judgment call. The Tools panel is structured as labeled sub-sections (a heading plus that sub-section's existing content each), not a flat control list — establishes the container pattern S15/S16 slot into later without re-architecting Tools itself. At launch, Tools contains exactly two sub-sections: **"Show/hide lists"** — S5's existing checkbox-panel list-picker content, relocated here (same behavior/persistence, `packing-visible-lists-v1` unaffected), removed from its current standalone top-of-page position — Tools is its only home now, not a second entry point alongside the old one (resolves PO's "maybe" to yes, for information-architecture consistency — splitting secondary controls between Tools and a separate location would undercut the PO's stated "keep the main UI clean" goal). **Relocation scope corrected (main, 2026-08-26, resolving tester's testability-review item 1 — supersedes "verbatim" below):** only the reusable checkbox `<ul>` content moves into this sub-section — S5's own `<details>`/`<summary>Show lists</summary>` disclosure wrapper does NOT come along; Tools' own open/close state is the only collapse layer here now. Opening Tools reveals the checkboxes directly in one click, not two — a redundant nested "Show lists" trigger directly under a "Show/hide lists" heading would read as a bug and undercut this story's own discoverability goal. And **"Ignored items"** — S11's existing ignored-items panel, relocated here verbatim (same markup/behavior/persistence, `packing-ignored-items-v1` unaffected, S12's unignore mechanics and exact-position guarantee unaffected), removed from its current standalone bottom-of-page position, same "one home, not two" rule. (Unlike "Show/hide lists" above, "Ignored items" genuinely does keep its own inner `<details>`/`.open` state — that's what the auto-expand behavior below toggles.) Adds auto-expand-when-non-empty behavior (`anyIgnored` reused to set `.open`) so opening Tools for any reason surfaces ignored items automatically if there are any — **wording correction, 2026-08-26 (developer's S17 sanity check):** this is net-new code, not a relocation of already-shipped behavior. S11's original delivery defaults collapsed with no auto-expand (see S11's own row/AC, shipped and now mid formal-test-execution as-is); the earlier-logged narrow auto-expand fix (see QUESTIONS.md, marked Superseded) was *decided* but never actually *built* before being folded into this larger story. This is where that decision first lands in code, alongside the relocation — not a carry-over of existing behavior. Tools button is a plain text button labeled "Tools," no new icon/image asset (consistent with the app's zero-build-step, no-new-dependency precedent to date); S13's dark palette applies to the button and panel exactly as it already does to S5's current dropdown — reuse, no new colors. Reserved (not built yet) sub-sections for **"Trip length"** (S15) and **"Location & weather"** (S16) will be added by their own future stories using this same sub-section container pattern — no placeholder/stub UI required now for content that doesn't exist yet. **Final sub-section order locked by PO, 2026-08-26 (supersedes the "reserved slots append at the end" framing above — this is a position, not just an eventual-existence, decision):** **Show/hide lists, Location & weather, Ignored items, Deleted items, Reset options** — "Location & weather" (S16) inserts at position 2, immediately after "Show/hide lists," not appended after the other three as originally assumed when those slots were merely reserved-but-unspecified. Everything after "Show/hide lists" and its own new position shifts back by one from what S18/S19/S20 originally shipped against (Ignored items 2nd→3rd, Deleted items 3rd→4th, Reset options 4th→5th) — a pure ordering change, no change to any sub-section's own persistence, mechanics, or content. See S16/S19/S20's own rows for the corresponding order-lock note; relayed to Developer directly by main since S16's "Location & weather" sub-section is being actively built right now. Regression guarantees: relocating S5's and S11's controls is a container/placement change only — no change to either's persistence keys, checkbox-panel semantics, unignore mechanics, or the no-DOM-move exact-position guarantee already established for ignore/unignore; S2's collapse behavior for the three main lists is unaffected (Tools and its sub-sections are structurally independent of the lists' own `<details>` elements). Process note: this reopens S5's and S11's UI placement, but their own BACKLOG.md rows stay historically accurate and untouched until this story is actually implemented and formally tested (S11's original delivery is still mid formal-test-execution as of this writing). Binding constraint regardless of sequencing: no edits to `script.js`/`index.html`/`style.css` until sprint 5's in-flight formal S8-S12 Playwright pass concludes (pass or defect report) — don't move the target mid-run. **Formal pass 2026-08-26: 14/14 PASS, zero defects; full regression suite 121/121 clean (including the three stale-selector fixes S17's relocation caused).** One implementation detail flagged during the formal pass (TC17.11 — nested `.ignored-panel` renders on `--bg-page` instead of `--bg-card` post-relocation) ratified directly by main as a confirmed intentional call, not an open item — see the S17 implementation technical note above. | Done | 6 |
| S18 | As a user, I want to delete an item from a list, so that I can remove things I don't want to see at all anymore — stronger than ignoring — while still being able to get PO/permanent items back if I change my mind. | **New story, 2026-08-26, PO requirement relayed by main — split into S18/S19/S20, see technical notes below for the full split rationale.** Every item row gets a "Delete" button, available regardless of source (po/permanent/temp) and regardless of where the item is currently displayed — **decided directly (scrum-master, same UX-detail authority tier as prior S5/S7/S17 calls):** this means the button appears both on the main list row AND on that item's entry in the existing "Ignored items" panel (S11/S17), not just the main list — a user shouldn't have to unignore something first just to delete it. **PO/permanent items:** clicking Delete sets that item deleted in a new, independent `packing-deleted-items-v1` store (shape `{listId:{itemId:true}}`, parallel to and separate from `packing-ignored-items-v1`, same pattern) and hides its row in place (`hidden = true`) — the `<li>` is never removed from or moved within the DOM, same mutate-in-place guarantee S10 already established for ignoring. Checked-state and ignored-state underneath are completely untouched — if a previously-ignored (or checked) item gets deleted then later restored (S19), it comes back exactly as it was, not reset. Does not modify the hardcoded `LISTS` definition or `packing-permanent-items-v1` — deleting is a visibility-filtering layer only, same architecture tier as ignoring, not an un-save (that's Factory Reset's job, see S20). **Temp items:** clicking Delete removes the item outright — spliced out of `list.items`, its `<li>` removed from the DOM, its entry dropped from `itemRowsByListId` — no `packing-deleted-items-v1` entry is ever written (mirrors S8's "never written to any storage key" and the TC8.5 fix's precedent of keeping temp state out of shared persisted objects entirely); no recovery entry exists or is needed, consistent with temp items' existing all-in-memory, vanishes-on-reload lifecycle. **Cross-story requirement, decided directly (same authority tier as S10's original ignored-exclusion decision):** a deleted item is excluded from S6/S7's select-all/deselect-all effect and "is everything checked" label computation, exactly like an ignored item already is — `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` gain a second skip condition (deleted) alongside the existing ignored one; deleting is a strictly stronger removal than ignoring, so the same exclusion applies at least as strongly. **Cross-story requirement, decided directly:** an item that is both ignored AND deleted appears only in S19's "Deleted items" panel, not in the existing "Ignored items" panel — `refreshIgnoredPanel()`'s filter gains a deleted-exclusion alongside its existing ignored-only inclusion, so a deleted item disappears from the Ignored panel the moment it's deleted (its ignored flag stays true underneath, unaffected — it just isn't the panel currently surfacing it). No confirmation dialog on individual delete, for any source — decided directly (PO explicitly scoped confirmation to S20's two reset actions only); po/permanent recoverability via S19, and temp items' inherently low-stakes session-only nature, are why an individual delete doesn't need one. **Formal pass 2026-08-26: 9/9 PASS, zero defects** (part of a combined 27/27 across S18+S19+S20); TC18.6 independently re-proves the dual-state fix (ignore→delete→disappears from Ignored panel live, flag stays true underneath) rather than taking developer's self-verification on its word. | Done | 7 |
| S19 | As a user, I want to view and restore items I've deleted, so that I can get back a PO or permanent item I removed by mistake or changed my mind about (temp items are never recoverable, per S18). | New "Deleted items" sub-section inside S17's Tools panel — third sub-section at the time this shipped, now 4th per the PO's later explicit order-lock (see S17's row: "Location & weather" inserted at position 2, shifting everything after it back by one; a pure ordering change, nothing here changes as a result), positioned after "Ignored items" either way, structured the same way that one is: its own `<details class="deleted-panel">`/`<summary>Deleted items</summary>` (not a flat `<h2>`-only sub-section like "Show/hide lists" — this one has live per-entry content to disclose, so it needs its own toggle state the same way "Ignored items" does). Lists every item with a `packing-deleted-items-v1` entry of `true`, grouped by list (mirrors `refreshIgnoredPanel()`'s exact grouping shape: one group per list with entries, a heading, a `<ul>` of entries), regardless of that list's current S5 visibility (same guarantee S11 already provides for ignored items) — never includes temp items, since S18 guarantees none are ever marked deleted. Each entry has a "Restore" button; clicking it clears only that item's `packing-deleted-items-v1` flag — checked-state and ignored-state are completely untouched (S18's core guarantee), so a restored item reappears exactly wherever its other state already puts it: back in the main list if not ignored, or back in the Ignored Items panel if still flagged ignored underneath. Exact original position guaranteed for free, same "mutate `hidden` in place, never move/rebuild the `<li>`" principle S10/S12 already established — a row's `hidden` attribute now derives from ignored-OR-deleted, so restoring just re-evaluates that and flips it if nothing else is still hiding the row. **Auto-expand-when-non-empty — decided directly (main explicitly delegated this "for consistency"):** yes — same one-directional behavior as the Ignored panel (a `anyDeleted` flag mirrors `anyIgnored`, forces `.open = true` when non-empty, never forces it back closed), for the identical discoverability reasoning that made this worth building for S17 in the first place; a structurally identical recovery panel should behave consistently. Default collapsed otherwise; refreshed whenever deleted-state changes (item deleted, item restored via this panel, or either S20 reset action runs). Regression guarantee: purely additive alongside "Show/hide lists" and "Ignored items" — no change to either's persistence, mechanics, or exact-position guarantees; S2's per-list collapse and S17's Tools open/close stay structurally independent of this new sub-section too. **Formal pass 2026-08-26: 9/9 PASS, zero defects** (part of the combined 27/27); TC19.4 independently re-proves the restore-side half of the dual-state round trip (ignore→delete→restore correctly reappears in the Ignored Items panel, not the main list). | Done | 7 |
| S20 | As a user, I want two one-click reset actions — restoring just the original items I've deleted, or wiping everything back to a fresh install — so that I can undo small mistakes or start completely over without manually toggling every item. | New "Reset options" sub-section inside S17's Tools panel — fourth sub-section at the time this shipped, now 5th (last) per the PO's later explicit order-lock (see S17's row) — a pure ordering change, nothing here changes as a result, after "Deleted items" either way (placement decided directly, same authority tier as S17's own sub-section ordering): a plain `<h2>Reset options</h2>` heading (no inner disclosure needed — unlike "Ignored items"/"Deleted items," this sub-section has no per-item list to hide, so it follows "Show/hide lists"' flat `<h2>`-only pattern) plus two buttons. **"Restore original items":** clears `packing-deleted-items-v1` entries only for items whose *current* `source === 'po'` (checked live against `LISTS`, not a stored tag on the deleted-state entry itself, consistent with this project's "separate concerns, minimal special-casing" pattern) — leaves checked-state, ignored-state, `packing-permanent-items-v1`, and `packing-visible-lists-v1` completely untouched, exactly as the PO specified; a restored po item's visibility respects its other state exactly like S19's individual Restore. **Ratified 2026-08-26 (main, resolving tester's testability-review item A):** "Restore original items" live-updates the DOM immediately, no reload — the app's default "always mutate live" precedent applies here same as everywhere else; Factory Reset's reload approach (below) is a carve-out specific to that action's own risk profile, not a pattern this action also follows. **"Factory reset":** clears `packing-state-v1`, `packing-ignored-items-v1`, and `packing-deleted-items-v1` entirely, AND removes every permanent item both from `packing-permanent-items-v1` (cleared) and from each list's in-memory `items` array — restoring the app to exactly the pristine 3-list, PO-items-only, all-unchecked, nothing-ignored-or-deleted first-load state; any current temp items are also discarded outright. **Also clears `packing-visible-lists-v1` — decided directly (PO explicitly left this open, "a minor detail I'll leave to you/developer"):** "back to exactly the pristine 3-list first-load state" is read literally, and pristine first-load state is all 3 lists visible (missing key already defaults to all-visible per S5) — leaving a previously-hidden list still hidden would contradict Factory Reset's own "exactly pristine" framing. Implementation may achieve this via a full re-render rather than in-place DOM surgery — acceptable specifically because, unlike every other mutate-in-place action in this app, collapse state isn't persisted at all today (every fresh page load already force-opens every list per S2), so a full rebuild introduces no new regression risk the way it would have for S6/S7's bulk actions back in sprint 2. Both actions require a `window.confirm()` before executing (explicit PO ask) — cancelling leaves every relevant storage key byte-for-byte unchanged; confirming proceeds immediately with no further prompt; exact confirm wording is developer's implementation call (same tier as S14's manifest-schema details). Both buttons stay visible/enabled at all times regardless of whether there's currently anything to reset — decided directly, consistent with S7's existing zero-lists-displayed precedent ("clicking it in that state remains a no-op, unchanged from today") — not disabled/hidden based on current state, avoiding a second layer of conditional UI nobody asked for. **Formal pass 2026-08-26: 9/9 PASS, zero defects** (part of the combined 27/27); full regression baseline 154/154 clean across every suite, including S17's own script updated for the expected 4-sub-section count (S18-S20 filled its two reserved slots — not a regression). | Done | 7 |
| S21 | As a user, I want four new activity-specific packing lists (Hiking, Beach, Milly, Running) plus a Skiing list, so that I have ready-made checklists for trips beyond the original 3 general-purpose lists. | New PO content, 2026-08-26 (relayed by main alongside S16's, split into its own story since it's architecturally identical to S1 — more `LISTS` entries, zero new code paths — not the real nuance S16 carries). Five new static/activity lists, content in BACKLOG.md's "Current List Contents" above: **HIKING**, **BEACH**, **MILLY** (PO's dog — "Milly" is a proper name, not a category; decided directly, no special-casing needed, it's just `name: 'Milly'` rendered exactly like `name: 'Clothes'`, same list-title treatment as everything else), **RUNNING** (all four verbatim PO content, no composition), and **SKIING** (composes Snow, which composes Cold — PO's explicit simplification instruction: author the fully flattened, deduplicated item array directly as Skiing's own hardcoded `LISTS` entry, no runtime composition/inheritance engine; content = Snow's 11 flattened items + Skiing's own 11 PO-listed items = 22 total). **Dedup verification requested by PO, done directly (scrum-master, cross-checked against Snow/Cold's own flattened set):** no name-collision exists — "boots" (Skiing's own; ski boots, worn with bindings) and "snow boots" (inherited from Snow; general winter footwear) are genuinely distinct real-world items despite the shared substring, not a duplicate needing dedup; every other item across Skiing/Snow/Cold is a unique string. All five lists are ordinary, always-manually-toggleable entries in the "Show/hide lists" picker exactly like Clothes/Toiletries/Electronics — none are `weatherTriggered` (that flag is exclusive to S16's Rain/Cold/Snow); Skiing sharing content with Snow/Cold is a content-authoring fact only, invisible at runtime — no shared-state, no live link between the two list definitions once authored. Fully reuses every existing piece of per-list infrastructure at zero marginal cost (S2 collapse, S6 per-list bulk control, S8-S12/S18-S20's full item lifecycle, S5/S17's visibility picker) — same "zero code changes needed" guarantee S9's original promotion design already established for new items generally, just applied here at the list level instead of the item level. | In Review | 8 |
| S22 | As a user, I want the "Show/hide lists" picker to stay easy to scan even with many lists, so that adding activity/weather lists doesn't make the picker unwieldy. | **Full AC drafted directly, 2026-09-02 (scrum-master), PO's explicit go-ahead relayed by main — same rigor as every other story, proposed sprint 16.** Genuinely more relevant now than when floated (2026-08-26): the picker has grown from a flat 11-list checkbox layout to 11 static lists plus any number of user-created custom ones (S24), with every row now also carrying a universal "Delete" button (S28) and custom rows additionally carrying "Rename" (S25) — each row is visually heavier than the plain checkbox this story was originally scoped against. **Categories, using the PO's own suggested wording, in this fixed display order:** "Trip essentials" (Clothes, Toiletries, Electronics), "Activities" (Hiking, Beach, Milly, Running, Skiing), "Weather" (Rain, Cold, Snow), **"Custom lists"** (any user-created list — a 4th category the PO's original 3-group suggestion couldn't have anticipated, since custom lists didn't exist yet; decided directly, appended last, matching this app's "new stuff goes last" precedent everywhere else — flagged for override). **Categorization mechanism, decided directly:** a new `category` field (`'essentials'` | `'activity'`) added to the 11 hardcoded static `LISTS` entries only — weather-triggered and custom lists do NOT get a redundant field, their category is derived from the existing `weatherTriggered`/`custom` flags instead (`list.custom ? 'custom' : list.weatherTriggered ? 'weather' : list.category`), reusing signals that already exist rather than duplicating them. **Structure, decided directly:** each non-empty category gets its own `<h3>` heading (nested correctly under the sub-section's existing `<h2>`, no heading-level skip, same care S17 already took) followed by its own `<ul>` of that category's `buildListPickerOption(list)` rows, built via the exact same per-row function every list already uses today — **zero change to `buildListPickerOption` itself**, only `buildListPickerOptions()` (the orchestrator) changes, to partition `LISTS` by category and build one heading+`<ul>` pair per group instead of one flat `<ul>`. Order within a group is unchanged from each list's existing relative order — grouping adds headings, it does not re-sort anything. **"Custom lists" group, required special handling, not optional:** absent entirely (no heading, no empty `<ul>`) only when zero custom lists have *ever* been created (the common case — a fresh install, or right after Factory Reset) — built lazily the moment the first custom list is created; if it already exists, a newly-created custom list's row simply appends to that group's existing `<ul>`, same "append at the end" ordering S24 already established, just scoped to the group's own list now instead of the whole picker. **Required, easy to get wrong, clarified 2026-09-02 (Tester's testability check, folded in directly):** "zero custom lists exist" for this purpose means zero ever created, NOT zero currently-visible-and-not-list-deleted — once built, the group stays in the DOM even if its only member(s) are currently list-deleted (S28) via S28's own individual-row-hiding mechanism, exactly like every other category already tolerates a fully-hidden membership without hiding its own heading (regression guarantee (4) below). A naive "hide the group when its current visible-row count is zero" implementation would incorrectly collapse these two distinct cases. **Regression guarantees, stated explicitly per this project's own habit of never leaving a cross-story consequence unstated:** (1) S23's global "Select all"/"Deselect all" button is unaffected — it stays one control spanning every category (nothing asked for per-category bulk controls, not bundled in here), and its underlying `LISTS`-based computation (`isEverythingVisible()`, `setAllListsVisible()`) is completely blind to visual grouping, zero code change needed there. (2) `visibilityCheckboxesByListId`/`listPickerRowsByListId` are populated identically regardless of which `<ul>` a row physically lives in — `setListVisible` doesn't know or care about grouping. (3) S24's "Create list" form keeps its existing position, inline within this sub-section, below the checkbox picker — with grouping, "below the checkbox picker" now means below every category (i.e., after the last one, Custom), unchanged in spirit from today. (4) A list-deleted (S28) list's row still exists in its category's `<ul>`, just individually `hidden` in place exactly as today — deleting every list in a category does NOT hide that category's own heading (only the "Custom lists" group can ever legitimately be empty, per the rule above; every other category is permanently non-empty by construction, hardcoded content that's never removable from `LISTS`). (5) Factory Reset needs no new logic — its existing full-page reload already rebuilds the picker fresh via `buildListPickerOptions()`, which picks up the new grouped structure automatically. (6) No new collapse/disclosure state — categories are plain, always-expanded headings, not another `<details>` layer; nobody asked for collapsible categories, only for the flat list to "stay easy to scan," so this ships the literal ask and doesn't invent a new interaction nobody requested. No new colors (S13's palette, reused verbatim); `<h3>` styling matches the visual weight already established for nested sub-headings elsewhere in Tools. **Developer's sanity check, 2026-09-02 — both confirmed against current `script.js`, one real implementation shape found and required:** (a) **Confirmed:** `buildListPickerOptions()` is called exactly once (from `buildToolsPanel()`) and is the only place that builds the picker's `<ul>` structure; `buildListPickerOption()` itself is called from exactly two places (the initial build's own `forEach`, and `buildCreateListForm`'s submit handler) — no competing picker-structure builder exists anywhere. Restructuring confined to `buildListPickerOptions()` is safe. (b) **Confirmed it composes cleanly, with exactly one new small helper needed — no duplicated registration logic:** today `buildToolsPanel` does `var listPickerUl = buildListPickerOptions(); listsSection.appendChild(listPickerUl); listsSection.appendChild(buildCreateListForm(listPickerUl))` — a flat `<ul>` passed straight through. Under grouping, **required:** `buildListPickerOptions()` returns a container (e.g. a `<div>`) holding several `<h3>`+`<ul>` pairs instead of one flat `<ul>`; `buildCreateListForm`'s own parameter changes from that flat `<ul>` to this container, and its one append line changes to a new helper, `getOrCreateCustomListsGroupUl(container)`, which either finds the existing "Custom lists" `<h3>`+`<ul>` pair or builds it fresh (appended last) if this is the first custom list ever created — the only new logic required; `buildListPickerOption`'s own internals (checkbox/Rename/Delete wiring, `visibilityCheckboxesByListId`/`listPickerRowsByListId` population) stay completely untouched, still called exactly once per list exactly as today. **Implementation-detail note, not a blocker:** each category's own `<ul>` should keep the existing `.list-picker-options` class so the existing flex-row CSS for each row keeps applying with no new style rules needed. No blockers on either point. **Tester's testability check, 2026-09-02:** drafted `test-plans/S22-picker-grouping.md` (18 TCs) fresh; independently re-confirmed both of Developer's sanity-check call-site counts directly against `script.js` rather than taking them on faith. No AC-level ambiguity found — this row was already fully decided — except the one real "easy to get wrong" distinction folded in directly above (dedicated **TC22.11**). Non-blocking heads-up for whoever runs the eventual formal pass: this restructuring nests the picker's `<ul>` one level deeper, which will break exactly one existing direct-children DOM-scan assertion in Tester's own S23 formal-pass script (every class-based selector across S23/S24/S25/S28's scripts stays unaffected) — noted for that pass, not an AC change. **S22's AC and test plan are both now fully locked** — ready for Developer to implement whenever its turn comes. **Implemented and self-verified, 2026-09-02 (Developer):** `category` field added to the 8 static/activity `LISTS` entries; `listCategory(list)` derives the other two; `buildListPickerOptions()` now returns a `.list-picker-groups` container of `<h3>`+`<ul class="list-picker-options">` pairs (3 always-built, "Custom lists" built lazily via `getOrCreateCustomListsGroupUl()`, reused verbatim by `buildCreateListForm`); zero change to `buildListPickerOption` itself. Self-verified via `c:\tmp\pw-test\vacking-tests-s22.js`: **18/18 PASS.** **Fallout found beyond what this row's own heads-up anticipated, flagged not silently patched (same S1-CR/S17-relocation precedent):** the already-flagged TC23.1 staleness (Tester's S23 formal script) is confirmed real and was also found, independently, in a script the AC's heads-up didn't name — Tester's combined `vacking-tests-tester-s24-s26-s27-formal.js` has the identical direct-children-scan staleness at its own TC24.1. Fixed in Developer's own affected script (`vacking-tests-s23.js`, now 19/19 again); the two Tester-authored scripts (TC23.1, TC24.1) left untouched for Tester's own formal pass. Regression otherwise clean: `vacking-tests-s13.js` 12/12, `vacking-tests-s16-formal.js` 19/19, `vacking-tests-s15.js` 25/25, `vacking-tests-s25.js` 21/21, `vacking-tests-s28-s29.js` 31/31 (3 N/A). **Tester's independent formal Playwright pass, 2026-09-02: 18/18 PASS, zero defects** — independently re-confirms Developer's own 18/18 self-verification rather than taking it on trust; both testability-review-flagged items (category-derivation-from-flags, TC22.11's "never created" vs. "currently all hidden" distinction) independently re-proven, not just cited. Also caught and closed a real regression-baseline citation gap, not silently patched: `vacking-tests-tester-s25-formal.js` (S25's own canonical Tester formal-pass script) had silently dropped out of the canonical-suite citation list after S25 closed — re-ran it directly against the current post-S15/post-S22 `script.js` (still clean, 22/22) and folded it back in as the 12th canonical suite. Full regression baseline independently re-run: **261/261 across all 12 pre-existing canonical suites**, combined with this story's own new 18/18 for a grand session total of **279/279 executable, zero failures, zero collateral regression.** Full Results table with raw output in `test-plans/S22-picker-grouping.md`. | Done | 16 |
| S23 | As a user, I want bulk controls in the Tools sub-sections that don't have one yet, so that I don't have to toggle every list/ignored item/deleted item one at a time. | **New story, 2026-08-26 — main investigated `script.js` directly first and confirmed all three gaps are real: no bulk visibility control exists in "Show/hide lists" (`buildListPickerOptions` only builds per-list checkboxes), and no bulk unignore/restore exists in "Ignored items"/"Deleted items" (only per-row buttons).** Three controls, one per sub-section — same "same rigor as prior batches" review before implementation. **(1) "Show/hide lists":** a single dynamic "Select all"/"Deselect all" button, exact same pattern as S6/S7's dynamic label (label reads "Deselect all" if every list's visibility checkbox is currently checked, else "Select all"; clicking forces every list to the resulting end state), positioned before the checkbox list in that sub-section (mirrors S7's own global-control placement above its scope). **Decided directly (main's suggestion, adopted as-is):** does NOT special-case `weatherTriggered` lists in either direction — an explicit bulk "Select all"/"Deselect all" click is unambiguous manual intent and applies to all 11 lists uniformly, unlike the automatic default-visibility fallback (S16), which does exclude weather lists specifically for first-time users with no signal yet. Recomputes from 3 event sources: each individual picker checkbox's own change handler, this button's own click, and S16's weather-auto-show nudge (once S16 ships) — **sequencing dependency, not optional:** this control should be built calling the same shared `setListVisible(listId, visible)` function S16's sanity check already identified as a required refactor (see S16's AC/technical notes), so the recompute wiring lives in one central place for every caller, not duplicated; building this before S16 would mean doing that exact refactor twice or risking a conflicting parallel edit to the same private closure. One save call for the whole bulk action (`saveVisibleListIds()` once, not once per list), mirroring `setAllChecked`'s existing one-save-per-bulk-click precedent. **(2) "Ignored items":** an "Unignore all" button clearing every currently-ignored item's flag in one action, across every list, all sources shown in that panel today (po/permanent via `ignoredState`, AND temp via `item.ignored` — the panel already displays ignored temp items per `isIgnored`'s existing source-branching, so "all" must match what's actually visible in the panel, not silently exclude temp items) — iterates every currently-ignored item and calls the existing `setIgnored(listId, item, false)` per item (that function already branches correctly on source internally, no new branching needed here), then one combined UI update (un-hide each affected row, one `refreshIgnoredPanel()` call, recompute S6/S7 labels for every affected list) rather than repeating a full refresh cycle per item — implementation-level batching suggestion, not a hard requirement. **(3) "Deleted items":** a "Restore all" button clearing every currently-deleted item's flag in one action, across every list — po/permanent sources only (temp items are never tracked in `packing-deleted-items-v1` at all per S18, so none can ever appear here; no source-branching nuance needed, simpler than (2)). **Distinct from S20's "Restore original items" — do not conflate the two:** S20's action only restores currently-`source:'po'` deleted items (leaves a promoted-then-deleted permanent item deleted); this story's "Restore all" restores every deleted item regardless of current source (po AND permanent) — a strictly broader action living in a different sub-section. **Decided directly for all three (main's suggested defaults, adopted as-is):** no `window.confirm()` on any of them — unlike S20's two reset actions (PO explicitly asked to gate those), all three of these are non-destructive/reversible in the same direction their individual per-row equivalents (Ignore/Delete/Unignore/Restore, and simple visibility toggling) already are without confirmation; restorative bulk actions in particular are the lowest-stakes bulk actions in the app, and "Deselect all" lists is non-destructive too (hiding never touches underlying checked/ignored/deleted state, per S5's original guarantee). All three buttons stay always-visible/enabled regardless of current state, same as S7's/S20's precedent — a no-op click on an empty/fully-toggled scope is harmless, not disabled/hidden. Both (2)'s and (3)'s buttons live inside their panel's `<details>` content, positioned before the grouped per-list entries (same placement logic as (1)), rendered unconditionally even when the panel's own empty-state message is showing. **Developer's sanity check, 2026-09-02 — genuinely never done before now (confirmed directly, not a logging gap), full detail in this row's own Technical Notes below, four real findings folded in here as required, checkable AC, not left as narrative alone:** (1) **"Is everything currently visible" must be computed data-first** (`LISTS.every(function(list) { return isVisible(list.id); })`), never a DOM/checkbox snapshot — required, not optional: satisfies TC24.13's dynamic-list-membership case (a list created after Tools first rendered) by construction, same "fresh `LISTS.filter` every call" pattern S24's own sanity check already confirmed safe elsewhere. (2) **Both "Unignore all" and "Restore all" buttons must be built once as siblings of `ignoredPanelContent`/`deletedPanelContent` inside their `<details>`, never placed inside either content div** — required, not optional: both divs get `textContent = ''` and a full rebuild on every `refreshIgnoredPanel()`/`refreshDeletedPanel()` call, so a button placed literally inside either div (a plausible reading of this row's own original "live inside their panel's `<details>` content" phrasing) would work once and then vanish the first time either panel refreshes. (3) **"Unignore all" must iterate using the exact same filter `refreshIgnoredPanel()` itself uses** (`isIgnored(...) && !isDeleted(...)`), not a raw `isIgnored` check — required, load-bearing: a raw check would incorrectly clear the ignored flag on a dual-state item currently showing only in the Deleted panel (per S18's own rule), unignoring something the user never saw as "ignored" from the panel they clicked the button in. ("Restore all" is already safe with a raw `isDeleted` check — temp items structurally can't reach `isDeleted === true`, same reference-trace S29's own sanity check used.) (4) **Both bulk handlers must call `updateRowHidden(list, item)` per affected item, not just flip the underlying flag** — required: every existing per-item Unignore/Restore handler already does this to actually reveal the row; skipping it would silently desync the flag from the DOM. **One tension in this row's own original text, resolved directly (scrum-master's call, same implementation-detail authority as every prior batch) and ratified by main, 2026-09-02 — no override:** "must call the shared `setListVisible`" and "one save call for the whole bulk action" conflict as written, since `setListVisible` already calls `saveVisibleListIds()` unconditionally on every invocation — looping it across N lists means N saves, not one, but each intermediate save already leaves correct cumulative state, so this is a redundant-I/O concern, not a correctness one. **Decided: relax "one save call" to accept N (cheap, synchronous, harmless) redundant saves rather than adding a batch-mode flag to `setListVisible`**, which would complicate a function whose whole value is staying a simple, unconditional, pure mechanical setter — the exact principle S26 later relied on for the same function. Main confirmed this call sound, implementation-detail authority, no override needed. All four findings plus this decision are locked, ratified, and ready to implement once its turn comes — no PO escalation needed, no further sanity-check round required. **Implemented and self-verified, 2026-09-02 (Developer):** all three controls built exactly per the locked AC. `isEverythingVisible()` (data-first, `LISTS.filter(!isListDeleted).every(isVisible)` — also folds in S28's own cross-story point 1, excluding already-deleted lists) and `setAllListsVisible(visible)` added; the label-recompute call was placed *inside* `setListVisible` itself (a further simplification found during the sanity check, adopted as-is) so all 3 named event sources — individual checkbox, the bulk button's own click, and S16/S26's weather auto-show/removal-prompt — recompute for free with no separate wiring at any of the three call sites. `unignoreAll()`/`restoreAll()` added, both built once as true siblings of `ignoredPanelContent`/`deletedPanelContent` (finding 2), using the exact panel-render filters (finding 3 — `restoreAll()` additionally excludes purged items per S29's own later cross-story narrowing, which postdates this row's original filter note but is already-locked AC), and calling `updateRowHidden()` per affected item (finding 4). Bulk-deselect extends `weatherListProvenance` dismissal-tracking per list (asymmetric resolution — bulk-select does not); "one save call" relaxed to N redundant `setListVisible` calls per the already-ratified decision. Self-verified via `c:\tmp\pw-test\vacking-tests-s23.js`: **19/19 PASS.** Full regression baseline re-run clean (162/162 across the 8 canonical suites, both S28/S29 formal-pass scripts — mine and Tester's independent one — also re-confirmed unaffected: 31/31 + 3 N/A each). **Tester's independent formal Playwright pass, 2026-09-02: 20/20 PASS, zero defects** — confirmed the purge-exclusion fix directly in BACKLOG.md's own row (not just Developer's self-verification note) before adding a new TC23.20 to cover it, then ran the full independent pass. Full regression baseline independently re-run: **193/193 across all 9 canonical suites** (S28/S29's formal-pass script now folded in as the 9th), zero collateral regression. Full Results table with raw output in `test-plans/S23-bulk-tools-controls.md`. | Done | 10 |
| S24 | As a user, I want to create a new custom packing list from within the app, so that I can track items for a trip type the PO's fixed lists don't cover. | **New story, 2026-08-26 — PO reverses an earlier explicit scope decision, relayed by main.** Supersedes BACKLOG.md's own top-of-file note ("creating arbitrary new lists is out of scope for now") and the original "save lists" QUESTIONS.md entry's working interpretation ("custom list creation is out of scope for this MVP") — both explicitly lifted for this one capability, not a general reopening of that interpretation elsewhere. **Architecture (the real nuance here, not just content):** `LISTS` has been a fixed, hardcoded, built-once array since sprint 1; every downstream mechanism (visibility picker, S6/S7 bulk controls, S8-S12/S18-S20 item lifecycle, Tools sub-sections) assumes a static, known-at-load-time set of lists. New persisted key `packing-custom-lists-v1` (array of `{id, name}` pairs) loaded and merged into `LISTS` at init — same phase and pattern as `loadPermanentItems()`/`permanentItems.forEach`'s existing merge, but pushing whole new `{id, name, items: [], custom: true}` entries rather than merging items into an already-existing list. **`custom: true` is a new list-level field** (parallel in spirit to `weatherTriggered: true`) — nothing besides the Factory Reset amendment below needs to check it; every other mechanism (checkable items via S8's existing per-list add-item form, S9 promotion, S10/S18 ignore/delete, S6 per-list bulk control, S5/S17 visibility picker, S7 global control scope) treats a custom list identically to a PO list with zero special-casing, by construction, since it's shape-identical. **Genuinely new capability, the single biggest structural change since S1's original rendering — flagged for Developer's sanity check specifically, not assumed to just work:** creating a list *after* `init()` has already run and built the DOM once is a capability that doesn't exist anywhere in this codebase yet. Every prior "add new content after load" precedent (S8's temp items) only ever appends *within* an already-existing list's already-built `<ul>`; this is the first time a whole new top-level list section needs to be built and inserted into `#lists` (and a corresponding checkbox into the picker's `<ul>`) after the fact. Main's own flagged question applies directly: do the "iterates `LISTS` generically" assumptions Developer already confirmed for S21 actually hold once list *membership itself* is dynamic, not just item content within an already-known list — needs a real answer, not an assumption. Registration bookkeeping this requires at creation time: `sectionsByListId[newId]`, `listControlButtons[newId]`, `visibilityCheckboxesByListId[newId]` (all three maps that S21/S16 already established get populated once per list at build time — this just moves "build time" to "whenever a user clicks Create," not a new pattern). **New list is auto-shown immediately via the existing `setListVisible(newId, true)`** (a third caller for that shared function, after the picker checkbox's own change handler and S16's weather auto-trigger — validates the refactor's own stated purpose of centralizing this logic for exactly this kind of future caller) rather than requiring the user to separately go find and check it in the picker. New list's DOM section and picker checkbox both append at the end (creation order), keeping the two lists' relative ordering in sync the same way it already is today. **Id/name handling, decided directly:** a custom list's id is derived via the *same* `slugify(name)` scheme as PO lists (not an independently-generated scheme like S8's temp-item ids) — deliberate, since unique list names/ids is the desired UX here (unlike items within a list, where duplicate names are already an accepted, legitimate case per S8). A name whose slugified id collides with any existing list's id (PO, custom, or weather-triggered) is a silent no-op on "Create list," same minimal-messaging precedent as S8's empty/whitespace-name no-op, which also applies here identically. No `window.confirm()` — creation isn't destructive, no precedent for confirming a creation action anywhere in this app (S8's add-item has none either). **UI placement, decided directly (scrum-master's call, flagged for override — same authority tier as every prior Tools-layout decision):** inline within the existing "Show/hide lists" Tools sub-section (a name `<input>` + "Create list" button, positioned below the checkbox picker) — not a new 6th Tools sub-section, and not placed in the main page UI outside Tools. Reasoning: tightly coupled to list-visibility management (a natural moment to also want to add one), and keeping list-*creation* in the same sub-section as list-*visibility* keeps all list-management concerns in one place rather than sprawling Tools for a single input+button that has no per-entry content to disclose (same flat, no-inner-disclosure treatment as "Reset options"). **Reload/persistence ordering, explicit for Developer's sanity check:** `packing-custom-lists-v1` must load and merge into `LISTS` *before* permanent items merge and *before* any checked/ignored/deleted state applies — same relative ordering PO lists already have "for free" by being hardcoded first: get this ordering right and every downstream mechanism (which just reads from `LISTS` at render time) picks up custom lists with zero special-casing; get it wrong and permanent items/state tied to a custom list would silently fail to reattach on reload. **Cross-story consequences, decided directly, no PO escalation needed:** Factory Reset (S20, already Done) amended — also removes every custom list, both from `packing-custom-lists-v1` and from in-memory `LISTS` (consistent with "back to exactly the pristine first-load state"; same cross-reference-without-reopening pattern already used for S16's destination-key amendment). "Restore original items" (S20) needs no changes and no special-casing — it only restores deleted items whose *current* `source` is `'po'`, and no item inside a custom list can ever have that source (only `'temp'`/`'permanent'`), so it already correctly never touches custom-list content, as a natural consequence rather than an oversight. **Deliberately out of scope for this story, decided directly, flagged for override (mirrors the S17→S22 "ship the literal ask, park the natural extension" pattern):** renaming or deleting a *custom list itself* (as opposed to deleting an *item within* one, which S18 already covers identically for custom lists too, for free) — logged as a parked backlog candidate below (S25), not bundled into this story now. **All three delegated decisions above (feature-parity-by-construction, inline UI placement, deferring rename/delete to S25) reviewed and confirmed by main, 2026-08-26 — no overrides.** Main also specifically endorsed routing the dynamic-`LISTS` architectural question to Developer's sanity check rather than deciding it directly. **Formal pass, 2026-09-02 (Tester, independent script, not Developer's self-verification):** 13/13 executable PASS; TC24.13 correctly N/A, not failed — S23's bulk picker control doesn't exist yet (confirmed directly), nothing to test there yet, re-run once S23 ships. Both of the AC's own flagged "pending Developer confirmation" scrutiny items (TC24.5 registration-ordering, TC24.6 append-ordering) independently re-proven by Tester, not just taken on Developer's self-verification word. | Done | 11 |
| S25 | As a user, I want to rename a custom list I created, so that I can fix a typo. **(Narrowed 2026-08-31 — "or delete" removed from the story statement itself; see note below.)** | **New backlog candidate, 2026-08-26 — deferred out of S24's initial scope.** Natural follow-on to S24 once custom lists exist; only meaningful once S24 ships (it has — `Done`, 2026-09-02). **Scope narrowed, 2026-08-31:** S28's generic delete-any-list mechanism explicitly covers custom lists too, superseding the "delete" half of this story's original scope entirely — this story is rename-only going forward. **Full AC drafted directly, 2026-09-02 (scrum-master) — flagged for Developer's sanity check + Tester's testability check before lock, same rigor as every prior story; proposed sprint 14, right after S28/S29 (sprint 13) per the PO's confirmed queue order.** UI: "Rename" lives inline on each custom list's own row in the "Show/hide lists" sub-section — the same per-list row S28 puts a universal "Delete" button on — but "Rename" itself appears only on rows where `list.custom === true` (never PO/activity/weather-triggered rows), since only user-created lists are renameable. Row order for a custom list: visibility checkbox, name label, **Rename**, **Delete** (softer/reversible action before the harder one, same left-to-right convention as S19/S20's lighter-before-nuclear ordering) — scrum-master's UI-detail call, flagged for override. **The one real architectural decision this story turns on, decided directly (same tier as S24's dynamic-`LISTS` question):** a custom list's `id` is frozen for its entire lifetime, assigned once at creation (per S24's existing `slugify(name)`-at-creation scheme) and **never regenerated on rename** — rename changes only the `{id, name}` record's `name` field inside the existing `packing-custom-lists-v1` key (and the matching in-memory `LISTS` entry's `.name`), leaving `id` byte-for-byte untouched. Chosen over regenerating `id = slugify(newName)` on every rename (S1 CR's precedent for one-time content edits) specifically because that alternative would require migrating every id-keyed storage entry tied to this list on every single rename — `packing-visible-lists-v1`, `packing-state-v1`, `packing-ignored-items-v1`, `packing-deleted-items-v1`, `packing-permanent-items-v1`, S28's `packing-deleted-lists-v1`/`packing-list-delete-swept-items-v1`, S29's `packing-purged-items-v1`, plus every in-memory id-keyed map (`sectionsByListId`, `listControlButtons`, `visibilityCheckboxesByListId`, `listPickerRowsByListId`, `itemRowsByListId`) — a large, *recurring* migration surface for an action a user might invoke repeatedly, versus zero migration surface and zero orphaning risk by construction if `id` simply never changes. S1 CR's orphaning was explicitly PO-waived as a one-time, bounded cost for a single content edit; rename is a routine, repeatable user action, not a one-time edit — the two risk profiles don't transfer, not in tension. **Confirmed by Developer's sanity check, 2026-09-02 (empirical, not assumed):** grepped every `slugify()` call site in `script.js` — only two exist (PO-item load time, and custom-list creation time inside `buildCreateListForm`'s submit handler); nothing re-derives a list's `id` from its current `name` at render/lookup time, every read site keys off the already-assigned `list.id` property. The frozen-id design is confirmed safe to build against. **Sanity-check gate treated as satisfied by this direct answer (scrum-master's call, same light tier as S27's folded-in confirmatory pass rather than a full separate round, given this story's contained scope once its one real architectural question is resolved) — ready for Tester's testability check.** **Collision handling, symmetric to S24's own creation-time rule, reusing the exact same check rather than inventing a second one:** committing a rename to a name whose `slugify()` form matches any OTHER existing list's `id` (PO, custom, activity, or weather-triggered — not just other custom lists) is a silent no-op, identical precedent to S24's creation-time collision handling. **Edit-mode behavior on a collision no-op, resolved directly, 2026-09-02 (scrum-master, closing a real gap Tester's testability check surfaced — this row previously left it unstated):** groups with the empty/whitespace no-op below, NOT with Escape/Cancel/blur — stays in edit mode with the colliding text still shown, rather than reverting to display mode. Grounded directly in this project's own existing precedent, not a fresh guess: S24's creation-time collision handling was itself explicitly modeled on S8's "input keeps whatever was typed" no-op behavior, and a collision is a failed *commit attempt* (the user typed a real, non-empty value and tried to save it) — the same category as an empty/whitespace commit attempt, not the same category as an explicit abandon-the-edit gesture. **Required, easy to get wrong:** the collision check must exclude the list currently being renamed from its own comparison set, or renaming a list back to a trivial variant of its own existing name would incorrectly and permanently self-collide. **Empty/whitespace-name handling, same silent no-op precedent as S8/S24:** committing (Enter or "Save") with an empty/whitespace-only name is a no-op — trimmed, nothing renamed, no error UI — and specifically **remains in edit mode with the input's current (invalid) content untouched** (same "input keeps whatever was typed" precedent as S8), rather than silently reverting, so the user can see and fix what they typed or explicitly cancel. **Interaction model, decided directly (scrum-master's UI-detail call, flagged for override) — reuses this app's existing inline-input-plus-button vocabulary (S8/S24), not a modal or `window.prompt()`:** clicking "Rename" swaps that list's name label, in place, for a text `<input>` pre-filled with the current name, plus explicit "Save" and "Cancel" buttons. Enter commits (same as clicking "Save"); Escape reverts (same as clicking "Cancel" — discards whatever was typed, restores the original name in display mode); a plain blur with neither Enter nor Escape pressed **also reverts, exactly like Escape** — deliberately the opposite of S16's blur-commits destination-input precedent, because unlike that field (no other state to protect), an accidental click-away here should not silently commit an edit the user may not have intended to finish; no data-loss risk either way since canceling just means try again later. No `window.confirm()` anywhere in this flow — renaming is non-destructive and trivially reversible, same reasoning as S23's three bulk actions and S24's list creation. **On a successful rename (mutate in place, never rebuild — this app's standing precedent since S2):** the main list section's own heading text updates; the picker row's own label updates; and — **required, easy to miss:** `refreshIgnoredPanel()` and `refreshDeletedPanel()` are both called even though neither's underlying ignored/deleted *data* changed, purely so any of that list's entries currently shown in either panel (grouped by list name) don't display a stale name until some unrelated future refresh happens to fix it — same "every mutating action refreshes both panels unconditionally" discipline S18's sanity check already established for a different reason. **Cross-story consequences, resolved directly, no PO escalation needed:** (1) S28 — a list-deleted custom list's picker row is hidden entirely, so its "Rename" control is unreachable until restored, a free consequence of S28's own mechanism; **confirmed directly, 2026-09-02 (scrum-master, read `deleteList()`/`restoreList()` in `script.js` directly now that S28 is `Done`):** neither function references `packing-custom-lists-v1` or the custom-lists registry at all — `deleteList` only touches `packing-deleted-items-v1`/`listDeleteSweptItems`/`packing-deleted-lists-v1`/DOM visibility/weather provenance; `restoreList` mirrors it symmetrically. A list's `name` (including any prior rename) is completely untouched by delete/restore, as expected. (2) S20's Factory Reset already clears `packing-custom-lists-v1` entirely per S24's existing amendment — no new amendment needed. (3) S20's "Restore original items" still never touches custom-list content — unaffected. (4) None of S23's three bulk controls reference list *names* in their own logic — zero interaction, stated explicitly rather than left assumed. (5) S29 (purge) is item-level, orthogonal to list name — no interaction. **Deliberately out of scope:** renaming any non-custom list (PO/activity/weather-triggered) — those names are fixed PO content, not user-editable, consistent with this story's own scope ("a custom list I created"). **Implemented and self-verified, 2026-09-02 (Developer):** `renameCustomList(list, newName)` added (mutates `list.name` + the matching `packing-custom-lists-v1` entry, updates the section's `<summary>` in place, refreshes both Ignored/Deleted panels); `buildListPickerOption` extended with a `list.custom`-gated inline edit mode (Rename/Save/Cancel + a `.rename-list-input`, DOM order checkbox→name→Rename→Delete, all mutating the same `<li>` node). Enter/Save commit, Escape/Cancel/blur revert; empty-whitespace and collision commits both stay in edit mode with the invalid/colliding text shown, per the locked resolution; collision check excludes the list's own current id. One real UI race found and fixed during implementation, not caught by the AC's own text: focus-blur ordering means blur fires BEFORE a just-clicked button's own click handler runs, so a naive blur-reverts handler would revert the edit out from under Save/Cancel's own pending click — fixed with `event.preventDefault()` on Save/Cancel's `mousedown` (keeps focus on the input, so blur never fires when clicking them at all), a standard, foolproof pattern for this exact race. Self-verified via `c:\tmp\pw-test\vacking-tests-s25.js`: **21/21 PASS** — includes TC25.20, which the locked test plan wrote as N/A pending S23; since S23 shipped earlier the same session, re-confirmed it directly as executable rather than leaving the stale N/A (test-plans/S25-rename-custom-list.md's own TC25.20 should be updated to reflect this before Tester's formal pass). Full regression baseline re-run clean across all 9 canonical suites (193/193, per Tester's own just-updated citation count). **Tester's independent formal Playwright pass, 2026-09-02: 22/22 PASS, zero defects** — fixed TC25.20 to executable (independently re-confirmed S23's bulk handlers key by id, not name, rather than taking Developer's note on faith) and added a new **TC25.21** for the blur-vs-click race Developer found and fixed, both before running. Full regression baseline independently re-run: **213/213 across all 10 canonical suites**, zero collateral regression. Full Results table with raw output in `test-plans/S25-rename-custom-list.md`. | Done | 14 |
| S26 | As a user, I want visible confirmation when the weather engine changes what's shown, so that a successful destination lookup doesn't feel like it "didn't do anything." | **New story, 2026-08-26 — direct follow-on to S16, relayed by main; PO already resolved the two core behaviors directly, not re-litigated here.** Today a successful fetch is completely invisible beyond a silently-ticked checkbox — this closes that gap with two distinct behaviors. **(1) Auto-show case — mechanism unchanged, adds a notification only:** when a fetch completes and a trigger fires for a list not already visible, auto-show it exactly as today (one-directional, never fights the user — unchanged), and additionally show a transient, non-blocking, auto-dismissing notification (e.g. "Rain in the forecast for Seattle, WA — added Rain list," PO's own example wording, exact final copy developer's call). **New small reusable component, `showToast(message)`** — this app has no toast/snackbar pattern yet. Placement decided directly: NOT inside the Tools dropdown (would be invisible whenever Tools is closed, defeating the point of "visible confirmation") — anchored in `<header>` or an equivalent always-visible position, same visibility guarantee already established for the Tools button itself. **Clarified during Developer's sanity check, so nobody misreads an existing constraint as blocking this:** S17's "no `position: fixed`" rule was scoped specifically to the Tools panel's own not-a-modal structural check (TC17.12) — not a blanket app-wide ban. A toast is a different affordance entirely (transient, no backdrop, doesn't block interaction, auto-dismisses), where `position: fixed` is the standard, expected implementation and is NOT constrained by S17's AC. Auto-dismisses after a few seconds, no user action required to close it; if a second toast fires while one is still showing, replace its content and restart the dismiss timer rather than queuing (simplest option, nothing asked for multiple simultaneous toasts). If more than one weather list triggers from the *same* fetch (e.g. Rain and Cold both true for one destination), show one combined toast naming all of them, not sequential/competing ones. **Real correctness bug caught during Developer's sanity check, required fix not optional:** the existing trigger-evaluation code calls `setListVisible(id, true)` unconditionally whenever a condition evaluates true, including on a re-fetch that reconfirms an *already*-auto-shown list (e.g. the user retypes the same destination, or a saved destination re-fetches on a later page load while the list is still visible) — if the toast fired from inside that same unconditional block, it would fire on every successful fetch that finds the condition true, not just the first genuine auto-show, producing toast spam on routine re-fetches rather than only on real state changes. **Fix:** check whether the list is *not currently visible* before the existing `setListVisible` call; only on that specific "wasn't visible, now is" transition does the toast fire and does `weatherListProvenance` get written to `'auto'`. `setListVisible` itself keeps running unconditionally exactly as today (already idempotent/harmless when already true) — only the toast and the provenance write are gated on the genuine transition. **(2) No-longer-relevant case — new interactive behavior, decided directly by PO:** when a fetch completes and a *previously auto-shown* weather list's trigger is no longer true, ask directly via `window.confirm()` (PO's own suggestion — reuses the exact native pattern S20's two reset actions already established, zero new component needed, naturally blocks for yes/no), e.g. "No rain in the forecast for Phoenix, AZ. Remove Rain list?" Yes → `setListVisible(id, false)` (same path as any other removal) **and set `weatherListProvenance[id] = 'dismissed'`** (reuses S16's already-built mechanism, renamed/merged per the design note above, rather than inventing a parallel one — without this, a later re-evaluation could immediately auto-re-show the very list the user just agreed to remove, a confusing show/ask/remove/reappear loop). No → leave the list exactly as is, nothing changes. **Necessary tracking prerequisite, made explicit (the PO's own "*previously auto-shown*" phrasing already presupposes this distinction exists — this isn't scrum-master inventing scope, it's naming what the ask already requires):** the app needs to know whether a currently-visible weather list's visibility came from the auto-trigger or from the user's own manual checkbox click, so a list the user deliberately turned on themselves (just to browse it, independent of weather) never gets second-guessed by this prompt. **Design refined during Developer's sanity check, replacing the original "two parallel maps" framing above with one merged map — `weatherListProvenance` (values `'dismissed'` | `'auto'`, key absent = neutral):** confirmed `dismissedWeatherLists` and a separately-proposed `autoShownWeatherLists` would be mutually exclusive by construction anyway (this story's own auto-trigger logic already refuses to fire on anything currently dismissed) — one map with one of three states is the correct shape, not two independent booleans that could otherwise represent an incoherent "both true" state nothing would prevent. Renames/replaces `dismissedWeatherLists` (already-shipped S16 internals) rather than adding a second map alongside it — confirmed safe: the variable is fully closed over by the IIFE, never exposed on `window`, so no existing black-box Playwright script (self-verification or tester's formal one) can reference it by name. Writes: manual uncheck → `'dismissed'`; manual check → delete the key (neutral); auto-trigger fires → `'auto'`; removal-confirm "Yes" → `'dismissed'` (same call path as before, one map write instead of two). **Clearing on manual interaction fires on either direction, check or uncheck, not just re-check** — confirmed correct: a list a user manually re-checks after unchecking is fully user-owned from that point, not left in an ambiguous state that could still trigger a future removal prompt. **Where the provenance write happens, stated explicitly so it isn't misplaced:** at the decision point (the trigger-evaluation code and the confirm handler), never inside `setListVisible` itself — that function stays a pure mechanical setter with no opinion on why it's being called, same principle it already followed before this story. **Re-prompt suppression, decided directly (main flagged this as a real UX wrinkle, left open for scrum-master/developer):** a session-only tracker keyed by `(listId, destination string)` — modeled explicitly on `dismissedWeatherLists`'s own existing session-only shape, not persisted — records "already asked and declined for this exact destination." Prevents re-asking every time the same fetch re-evaluates within one session (the realistic annoyance main was worried about); a genuinely fresh page load naturally starts a new session/tracker, so it can ask again then — decided as acceptable, not a bug, since a fresh return to the app after real elapsed time is a reasonable moment to re-confirm relevance, unlike asking repeatedly within one continuous session. Keying by destination specifically (not just list id) means changing the destination and changing it back doesn't inappropriately carry over a stale answer. **Fetch-failure visibility — decided directly, flagged for override (main left this explicitly open):** yes, also show a toast on fetch failure (reusing the same `showToast()` component, e.g. "Couldn't find weather for [destination] — check the spelling?" for a geocoding miss, or a more generic message for a network failure), in addition to the existing `console.warn` logging (kept, not replaced) — reasoning: the whole point of this story is fixing "doesn't seem to do anything," and a silently-failing bad destination would leave that exact same complaint alive for a different trigger. **Deliberately NOT adding a toast for the common "fetch succeeded, nothing triggered" case** — decided directly, this is expected to be the most frequent outcome, and a toast firing on every ordinary no-op fetch would become noise, unlike the comparatively rare failure case. **Destination display copy, resolved against real data during Developer's sanity check (a real fork, not a guess either way):** a live Nominatim response for "Denver" confirmed a `display_name` field exists (`"Denver, Colorado, United States"`) — a real, human-readable normalized string, currently discarded (`geocodeDestination()` only extracts `lat`/`lon` today), so it's available for free with a one-line addition if wanted. **Decided: use the destination the user actually typed instead** (already available via `packing-destination-v1`/the input's own value, zero new plumbing) — guarantees the toast/confirm copy always matches what the user typed, with no risk of "I typed Denver but the message says something else" confusion, and stays available for reuse in both the toast and the confirm-dialog message consistently. The normalized form remains a legitimate alternative (reassures a sloppily-typed destination was understood correctly) — flagged for override if main/PO would rather see the geocoded form instead. **Sequencing recommendation to main (not yet locked, flagging for override):** logically a direct follow-on to S16, but sprints 10 (S23) and 11 (S24/S25) are already mid-flight/reviewed — this queues behind both (sprint 12) rather than jumping the existing queue, unless main would rather reprioritize it ahead. **All four decisions above (session-only repeat-prompt tracker, extending the toast to fetch failures, routing `autoShownWeatherLists` to Developer's sanity check, sprint 12 sequencing) reviewed and confirmed by main, 2026-08-26 — no overrides; the "right after S16" sequencing note was specifically confirmed to mean thematic follow-on, not queue-jumping ahead of S23/S24.** **Formal pass, 2026-09-02 (Tester, independent script): 18/19 — one genuine, reproducible defect at TC26.12, staying `In Review` until fixed.** Defect: the removal-prompt re-arming logic (the session-only tracker that's supposed to let a fresh page load re-ask about a list whose trigger is still false) breaks specifically when the trigger is *already* false on the very first post-reload fetch — contradicts this row's own AC ("a genuinely fresh page load naturally starts a new session/tracker... it can ask again then"). Full root-cause write-up and a corroborating diagnostic script in test-plans/S26-weather-visible-confirmation.md's Defect section. Routed directly to Developer by main (ahead of Developer's S23 sanity-check work) for a fix, with Tester re-verifying once patched — no further scrum-master routing needed. **Fix landed and independently re-verified, 2026-09-02 (Tester, own diagnostic script + full 41-TC formal suite re-run against the patched build, not just trusting Developer's self-verification): TC26.12 → PASS, 41/41 overall (1 N/A, TC24.13, unrelated). Every TC the fix could plausibly have disturbed (TC26.7/26.10/26.11/26.13/26.19) confirmed unaffected; S24/S27 unaffected too.** Closes out the whole S24/S26/S27 batch clean. | Done | 12 |
| S27 | As a user, I want a link to the real NWS forecast page for my destination, so that I can cross-check the app's read against the original source. | **New story, 2026-08-26 — relayed by main, deliberately kept separate from S26 (scrum-master's call, main left it open):** related in UI location (also "Location & weather") and fetch cycle, but conceptually distinct — S26 is about confirming *visibility changes*, this is about *verifying the underlying data*, and it's independently shippable with zero dependency on any of S26's toast/confirm work. Splitting keeps each story's own review focused and means a snag in one never blocks the other, consistent with this session's established granularity precedent (S8-S12, S18-S20, S24/S25). Scoped as small/low-weight, same tier as S14's manifest/icon story — not given the same review depth as S26. NWS's public human-readable forecast page follows `https://forecast.weather.gov/MapClick.php?lat=<lat>&lon=<lon>`; opens in a new tab (`target="_blank" rel="noopener"`) rather than navigating away from the packing app entirely. **Corrected framing, verified directly against the actual code before writing this row (main's original framing was "data already being fetched," which is true but incomplete):** `geocodeDestination()` does return `{lat, lon}`, but only as an intermediate value flowing through the existing promise chain into the forecast call — nothing today retains it anywhere the UI-building code can read. Requires capturing the most recent successful geocode's `lat`/`lon` into a small retained variable (in-memory only, no new persisted key — decided directly, the link only ever needs to reflect the *current* session's most recent successful lookup, same as everything else in this sub-section already depends on a live fetch), then rendering/updating the link from it. Link is absent/hidden whenever there's no current valid lat/lon (nothing geocoded yet this session, or the last attempt failed) — nothing to link to in that state, same "only show what you actually have" principle already applied elsewhere in this app. **Formal pass, 2026-09-02 (Tester, independent script):** 8/8 PASS plus one extra self-authored edge case, also PASS. | Done | 12 |
| S28 | As a user, I want to delete an entire list (any list — PO, activity, weather-triggered, or custom), so that I can remove one I no longer need, with a way to get the whole thing back if I change my mind. | **New story, 2026-08-31 — PO requirement relayed by main, extends S18-S20's item-level delete/restore mechanics to the list level.** Confirmed by PO: applies to ANY list, not just custom ones (PO/activity/weather-triggered/custom all included) — same universal scope S18 already established at the item level. **New persisted key, `packing-deleted-lists-v1`** (array of list ids, parallel shape to `packing-visible-lists-v1`'s own array — the closest existing analog, both list-level not item-level) tracks which lists are currently deleted. **Deleting a list, mechanics:** (1) every PO/permanent item currently in that list gets deleted exactly via S18's own existing per-item mechanism (`packing-deleted-items-v1` entry set, row `hidden` in place) — reuses `setDeleted(listId, item, true)` verbatim, called once per item, not new logic; (2) every temp item currently in that list is instead removed outright — spliced from `list.items`, `<li>` removed from DOM, `itemRowsByListId` entry dropped — exactly S18's own existing temp-item-delete behavior, since temp items never enter deleted-state at all; this story doesn't change that guarantee, just applies it list-wide instead of one item at a time; (3) the list itself gets an entry in `packing-deleted-lists-v1`; its main `<section>` and its checkbox row in the "Show/hide lists" picker both get `hidden = true` in place (mutate-in-place, same guarantee as every other hide-in-this-app precedent — never removed/rebuilt). **Row-hidden state gains a third OR condition, load-bearing, not optional:** every item row's `hidden` derives from `isIgnored OR isDeleted OR isListDeleted(item.listId)` (extends S18's existing `isIgnored OR isDeleted` derived-hidden helper with one more clause) — so an item whose own `isDeleted` flag has since been individually cleared again (via S19's per-item Restore) while its list is still list-deleted correctly stays hidden anyway, via this third clause alone. **Corrected, 2026-09-02, resolving a self-contradiction Developer's implementation caught (confirmed by main, no override):** this clause does NOT mean a list-delete avoids touching swept items' own deleted flags — per mechanics step (1) above, every PO/permanent item swept in by a list-delete DOES get its own `packing-deleted-items-v1` entry set true (via `setDeleted`, called once per item), required so `refreshIgnoredPanel`'s existing filter (`isIgnored && !isDeleted`, no `isListDeleted` awareness) correctly stops showing an ignored+list-deleted item in the Ignored panel. The third `isListDeleted` clause exists specifically for the individually-restored-while-list-still-deleted case described in this sentence, not as a way to avoid setting the flag on initial delete — an earlier draft of this row implied the latter, incorrectly; that reading is superseded, not adopted. **Restoring a list — the real interaction main flagged for Developer's sanity check specifically, decided directly here rather than left ambiguous:** restoring a list must NOT blanket-undelete items that were ALREADY individually deleted before the list-delete action ran — those stay deleted, since "restore returns to exactly prior state" (S18/S19's own established language) means prior-to-the-list-delete, not prior-to-all-time. Only items the list-delete action itself newly deleted come back. Mechanism: a new tracking key, `packing-list-delete-swept-items-v1` (shape `{listId: [itemId, itemId, ...]}`, persisted, parallel pattern to the other deleted-state keys), snapshotted at delete time — records exactly which items were NOT yet deleted right before the list-delete swept them in. Restoring the list clears the list-level flag, clears the individual deleted flag for every item in that list's swept-set only (not any other already-independently-deleted item in the same list), then clears the swept-set entry itself. **Ratified by main, 2026-08-31 — no override:** confirmed the narrow-restore reading is correct, not just consistent — resurrecting an item the user had already independently, deliberately deleted before the list-delete would be genuinely surprising and would break the "restore returns to exactly prior state" guarantee every other story in this app honors. The alternative blanket-restore reading is not adopted. **Individually restoring one item inside a still-list-deleted list (via S19's existing per-item Restore button, unaffected/unblocked by this story):** clears that item's own deleted flag and removes it from the swept-set if present (it's no longer implicitly tied to the list-delete's sweep, having been independently restored) — but the row stays hidden until the list itself is also restored, per the OR-condition above. No special-casing needed beyond what's already stated. **UI placement (scrum-master's call, flagged for override, same authority tier as S17/S24's placement calls):** a "Delete" text button, visually matching S18's existing per-item Delete button, added next to each list's checkbox row inside the "Show/hide lists" Tools sub-section — keeps list-lifecycle actions (create via S24, delete via this story) colocated with list-visibility management, rather than scattering them between the main-list-section area and Tools. **Restoring** a list lives in the existing Deleted Items panel: each list's existing per-list grouping heading (S19's grouping-by-list, already there) gains a "Restore list" button next to the list-name heading itself, one click restores everything per the mechanics above. **Deleted Items panel grouping — real, necessary consequence, not optional:** today a list only gets a grouping heading in the panel if it has ≥1 individually-deleted item (`refreshDeletedPanel()`'s existing logic). A list deleted with zero items already in deleted-state (e.g. every item in it was swept in fresh, or — rarer — a list with no items at all) still needs a reachable "Restore list" control. Grouping trigger must become "has ≥1 deleted item OR the list itself is deleted," not item-count-driven alone, or a zero-individually-deleted-item list-delete becomes unrecoverable via the panel (Factory Reset would still work, but nothing narrower would). **No `window.confirm()`** — decided directly by main already, PO didn't ask for one, stays fully recoverable via Restore, consistent with S18's own no-confirm-on-individual-delete precedent; not relitigated here. **Cross-story consequences, decided directly, no PO escalation needed (same authority tier as every prior batch):** (1) S23's picker "Select all"/"Deselect all" excludes deleted lists from both its bulk-toggle effect and its "is everything checked" label computation — same exclusion principle already applied to ignored/deleted *items*, just at the list level now. (2) Deleting a weather-triggered list also registers it in S26's `weatherListProvenance` map as `'dismissed'` (same call S23's bulk-deselect already makes) — deleting is at least as strong a "stop fighting the user" signal as an individual uncheck; restoring a deleted weather list clears any stale provenance the same way a manual re-check already does, symmetric with S23's own ratified behavior. **Elevated to an explicit, required 5th AC item, 2026-09-02 (Tester's cross-check during the testability review, escalated by main from "pending Developer confirmation" to a firm requirement — same correctness-gap tier as Developer's own four findings, not a stylistic nitpick):** the clearing logic this clause depends on today lives only inside the picker checkbox's own `change` handler (S26's code) — Restore-list is a completely different button/code path in the Deleted Items panel, and nothing today confirms that path actually calls the same clearing logic. **Required:** if the provenance-clearing logic isn't already extracted into one shared, callable function, extract it (mirrors every prior "one authoritative place, not duplicated logic" extraction this project has already made — S16's `setListVisible`, S24's `buildListPickerOption`, this same story's own `isRowHidden` extraction above) so both the picker checkbox's `change` handler AND Restore-list's own handler call the identical function — not two independently-maintained copies that can drift apart later. **Confirmed by main, 2026-09-02 — no override.** (3) S23's "Restore all" (Deleted items bulk restore) is deliberately NOT amended to also restore whole deleted lists — it stays scoped to individual item-level entries exactly as before (that story predates list-level deletion as a concept); an item that "Restore all" un-deletes but that stays display-suppressed by its still-deleted list is expected, not a bug, exactly analogous to today's normal ignored-item-inside-a-hidden-list case. (4) S20's "Restore original items" is NOT extended to also restore deleted PO lists — stays item-scoped exactly as today; a deleted list needs this story's own list-level Restore control specifically. Deliberate, avoiding unrequested scope creep. (5) Factory Reset (S20, already Done) gets a small addendum: also clears `packing-deleted-lists-v1` and `packing-list-delete-swept-items-v1` — same additive cross-reference pattern already used for S16's destination key and S24's custom-lists key, no reopening of S20's own status. **S25 consequence, noted not decided here (see S25's own row):** this story's delete mechanism applies to custom lists too, per PO's explicit "ANY list" confirmation — narrows S25's original "rename or delete a custom list" scope down to "rename" only once this ships, since the delete half is now covered generically. **Developer's sanity check, 2026-09-02 — three real pre-implementation catches, folded in below as required AC, not left as narrative:** confirmed the individually-deleted-vs-swept-by-list-delete distinction above is cleanly implementable, but tracing every existing read site of the current two-clause `isIgnored OR isDeleted` version surfaced three concrete gaps the three-clause version would otherwise fall into. **(1) `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` (S6/S7/S18's existing fully-checked computation and bulk-setter) must also skip an item whose list is deleted** — the same third clause as the row-hidden fix above, applied here too, required not optional: without it, `setAllChecked` could force-check an item that's invisible inside a deleted list, and `isListFullyChecked`/`isScopeFullyChecked` could let a deleted list's own remaining items block or force a "fully checked" label nobody can currently see or act on — exactly the same category of gap S18's original AC already closed for ignored/deleted items, just missing the third case until now. **(2) `createItemRow`'s own hidden-computation is a separate, duplicated computation from every other site that recomputes an item row's `hidden` attribute after ignore/delete/restore — required refactor, not optional:** extract one shared `isRowHidden(listId, item)` helper (`isIgnored(item) OR isDeleted(listId, item) OR isListDeleted(listId)`), called by `createItemRow` at initial render AND by every ignore/unignore/delete/restore site (including this story's own list-delete/list-restore) — one authoritative place, not logic duplicated in two, the same extraction discipline S16's `setListVisible` and S24's `buildListPickerOption` already established for this exact failure mode. **(3) `setListVisible(listId, visible)` needs `isListDeleted` awareness folded in, plus a new DOM-reference map — required, not optional:** today it only flips a checkbox and a `<section>`'s hidden attribute, with no reference to the picker's own `<li>` row wrapper (only to the checkbox inside it, via the existing `visibilityCheckboxesByListId` map) — hiding just the checkbox while leaving its wrapping `<li>`/label visible would produce a visually broken half-hidden picker row for a deleted list. Fix: (a) new `listPickerRowsByListId` map (parallel to `visibilityCheckboxesByListId`, populated at the same build time) retains each list's whole picker `<li>`, not just its checkbox, so list-delete/list-restore can hide/show the entire row; (b) `setListVisible` itself gains an early no-op guard when called on a currently-deleted list — same idempotent-guard philosophy it already applies to a redundant call on an already-visible list today, since a deleted list's visibility state is frozen/meaningless until restored. **Implemented and self-verified, 2026-09-02 (Developer):** `deleteList`/`restoreList`/`removeFromListDeleteSweptSet` added; picker row's "Delete" button added (`buildListPickerOption`, now populates `listPickerRowsByListId` and calls the shared `markWeatherListDismissed`/`clearWeatherListProvenance` from the checkbox's own `change` handler too — the 5th AC item's shared-logic requirement now holds for all three callers, not just two); `buildListSection`'s initial `hidden` now ORs `isListDeleted` for correct reload persistence; Deleted Items panel gained the "Restore list" button (grouping trigger now "≥1 deleted item OR the list itself is deleted," per finding above) and its individual "Restore" handler now also clears the swept-set entry; Factory Reset clears both new keys. **One AC-internal contradiction found and resolved during implementation (flagged for Tester before the formal pass, not silently picked):** this row's own "reuses `setDeleted(listId, item, true)` verbatim, called once per item" and the row-hidden paragraph's "without needing to touch that item's own deleted flag at all" can't both hold for the same item — implemented the former (every po/permanent item's own flag DOES get set true during a list-delete) because the latter produces a real bug: `refreshIgnoredPanel`'s filter (`isIgnored && !isDeleted`, no `isListDeleted` awareness) would incorrectly keep showing an ignored+list-deleted item in the Ignored panel otherwise — confirmed by direct test. `test-plans/S28-delete-whole-list.md`'s TC28.6 wording ("absent/false") should be corrected before the formal pass runs against it. Self-verified via `c:\tmp\pw-test\vacking-tests-s28-s29.js`: **31/31 executable PASS** (TC28.17/TC28.18 correctly N/A pending S23). Full regression baseline re-run clean (162/162 across the 8 canonical suites, 1 correctly N/A). **Tester's independent formal Playwright pass, 2026-09-02: 31/31 executable PASS, 3 correctly N/A (TC28.17/18, TC29.7 — pending S23), zero defects; full regression baseline independently re-run too, 162/162 across all 8 canonical suites, zero collateral regression.** Applied the TC28.6 correction directly to `test-plans/S28-delete-whole-list.md` before running (confirmed the sweep behavior — own flag set true + swept-set entry — directly against `deleteList()` first, not just taking Developer's note on faith). Also confirmed `restoreList()` genuinely calls `clearWeatherListProvenance()`, resolving TC28.16 from "pending Developer confirmation" to confirmed. Full Results table with raw output in `test-plans/S28-delete-whole-list.md`. **Post-`Done` bug fix, 2026-09-02 (surfaced by S15, not a reopen of this story's own scope):** `restoreList()` only ever called `updateRowHidden` for items in the delete-time swept-set, not every current item in the list — harmless on its own, since nothing in this codebase could add a new item to a list while it was list-deleted (S8's add-item form lives inside that list's own hidden section). S15's trip-length input broke that assumption — it's a *global* Tools control, unscoped to any one list's hidden state, so growing trip length while CLOTHES was list-deleted became the first way to add brand-new rows to a still-deleted list; those rows' `hidden` attribute was set `true` at creation and never got recomputed on a later restore, since they were never in the swept-set `restoreList` iterated. **Fixed by Developer during S15's implementation, caught by S15's own self-verification (TC15.14), not anticipated by either story's AC:** `restoreList` now recomputes `hidden` for every current item in the list, not just the swept ones — safe regardless of scope, since `isRowHidden` already keeps a genuinely still-individually-deleted item hidden on its own separate merits; only which items' `isDeleted` flag flips back to `false` still needs the swept-set scoping, unchanged. Re-verified clean against both `vacking-tests-s28-s29.js` and Tester's own `vacking-tests-tester-s28-s29-formal.js`. Full detail/discovery context in S15's own row. Does not reopen this story's `Done` status — same treatment as S26's TC26.12 fix. **Technical note, 2026-09-02 (Scrum Master's ruling on a stale N/A test marker Tester flagged during S15's formal pass — not a reopen of this story's own scope, same "fix in place" treatment as the `restoreList` bug-fix note above):** `test-plans/S28-delete-whole-list.md`'s TC28.17/TC28.18 were drafted `[N/A pending S23]` back when S23 didn't exist yet. S23 has since shipped and is `Done` (same session). Same shape of staleness as S25's TC25.20 (drafted N/A pending S23, then made executable and re-run once S23 shipped) — same resolution applies here. Confirmed directly against the current `script.js`, not assumed: both TCs test real, already-implemented, already-locked AC clauses that are now fully exercisable. **TC28.17** (S23's picker "Select all"/"Deselect all" excludes deleted lists) is backed by `isEverythingVisible()`'s own `LISTS.filter(function(list){return !isListDeleted(list.id);})` and `setAllListsVisible()`'s own early-return guard (`if (isListDeleted(list.id)) { return; }`) — both confirmed present. **TC28.18** (S23's "Restore all" is NOT extended to restore whole deleted lists) is backed by `restoreAll()`'s own code, which iterates `list.items` and calls `setDeleted`/`removeFromListDeleteSweptSet` per item only — it never references `packing-deleted-lists-v1` and never calls `restoreList()`, confirmed by direct inspection. **Ruling: make both executable and run them — no real reason remains for either to stay N/A.** Directed to Tester: rewrite TC28.17/TC28.18 in `test-plans/S28-delete-whole-list.md` to real assertions — TC28.17: with a mix of visible and list-deleted lists on screen, click the picker's bulk "Select all"/"Deselect all" button both directions and confirm the deleted list's own section/picker-row `hidden` state and `packing-deleted-lists-v1` entry are both untouched either direction, and that the bulk button's own "is everything visible" label computation doesn't count the deleted list either way. TC28.18: delete a whole list that has ≥1 item independently deleted *before* the list-delete ran (same swept-vs-pre-existing distinction TC28.5/TC28.6 already exercise), click "Restore all" from the Deleted Items panel, and confirm the list itself stays list-deleted (section and picker row both still `hidden`) — `restoreAll()` never reads `packing-deleted-lists-v1` at all, so nothing about it can un-delete the list, regardless of what it does to that item's own flag. Run both against the existing `vacking-tests-tester-s28-s29-formal.js` script (a small addendum, not a full rewrite) and update the Results table entries from N/A to PASS/FAIL. **Does not reopen S28's `Done` status regardless of outcome** — a defect found here would be a new, separately-tracked fix on top of already-`Done` code, same precedent as the `restoreList` bug-fix note above, not grounds to revert the status. | Done | 13 |
| S29 | As a user, I want to permanently remove an item from the Deleted Items panel, so that I can declutter it once it's gotten too full. | **New story, 2026-08-31 — PO requirement relayed by main, alongside S28 (delete-a-whole-list); independently shippable, no dependency on S28 despite sharing the same Deleted Items panel UI surface** — implemented in the same sprint mainly to avoid two separate touches to `refreshDeletedPanel()` in quick succession, not because either depends on the other. **Confirmation text, PO-specified verbatim, use exactly as given, no paraphrase:** "This will permanently delete the item. This can only be undone using one of the reset options below." Reuses the existing `window.confirm()` native-dialog pattern already proven for S20's two reset actions and S26's removal-prompt — no new dialog component. **Architecture (main's recommendation, adopted directly, flagged for Developer's sanity check to validate/refine before implementation, not taken as settled):** does not erase anything from `packing-permanent-items-v1` or invent a first-ever true-erasure path. Instead, a new flag layered on top of existing deleted-state: **`packing-purged-items-v1`** (shape `{listId:{itemId:true}}`, parallel to `packing-deleted-items-v1`). Purging an item sets this flag without touching its underlying `packing-deleted-items-v1` entry (stays `true`, untouched) or, for a permanent item, its `packing-permanent-items-v1` entry (stays present, untouched). The Deleted Items panel's render filter changes from "deleted" to "deleted AND NOT purged" — a purged item simply stops rendering there, everything underneath it stays exactly as it was. **Why this makes the confirmation text literally true, not just scary-sounding (main's framing, adopted as accurate, flagged if disagreement surfaces):** a purged PO item reappears exactly at pristine after Factory Reset (which wipes every flag including this new one, and PO items are hardcoded in `LISTS` regardless) — "undone via reset options" holds literally. A purged permanent item is also gone after Factory Reset, but only because Factory Reset already unconditionally strips every permanent item today regardless of this flag — the confirmation text isn't strictly "undoing the purge" in that specific case (there's nothing purge-specific to undo; Factory Reset would have removed it either way), but the *outcome* the text promises (recoverable via one of the reset options) still holds without being false. Adopted as close enough to true either way; flag back to main/PO if tighter wording is wanted for the permanent-item case specifically. **Extending "Restore original items" (S20) to also clear the purge flag — decided directly, ratified by main, 2026-08-31, no override:** for a currently-po-sourced item, "Restore original items" now also clears `packing-purged-items-v1` alongside its existing `packing-deleted-items-v1` clear — main confirmed this is a good refinement, making the confirmation text's plural "one of the reset options below" honestly true via the lighter reset option too, not only the nuclear Factory Reset. Costs nothing architecturally (one more key added to what that action already clears). **Cross-story consequence, decided directly:** S23's "Restore all" (Deleted items bulk restore) scope narrows to exclude purged items — matches its own original framing ("must match what's actually visible in the panel," the exact reasoning already used for that story's temp-item inclusion call) — a purged item isn't visible in the panel anymore, so a bulk action scoped to "every currently-deleted item shown in that panel" shouldn't silently resurrect something deliberately hidden from view. **Developer's sanity check, 2026-09-02:** confirmed directly against the actual render code (`refreshDeletedPanel()`'s own filter, not just convention) that a temp item is genuinely structurally unreachable here — it only ever iterates entries with a `packing-deleted-items-v1` flag, and no code path ever writes one for a temp item (S18's splice-outright behavior for temp deletes is the only temp-delete path that exists) — confirmed non-case, no special-casing needed, matches what was assumed. **Real hygiene catch found while auditing every reset path's key list for completeness, folded in as required AC:** Factory Reset (S20, already Done) needs one more small addendum, alongside S28's own two new keys — also clears `packing-purged-items-v1` entirely. Not a functional bug on its own (a stale purged entry is already inert once Factory Reset clears the item's own `packing-deleted-items-v1` entry, since the Deleted Items panel's render filter is "deleted AND NOT purged" — false-deleted already means it won't render regardless of the purged flag) — but leaving it out would be inconsistent with "Restore original items" explicitly clearing the same flag (this story's own earlier decision) and would contradict Factory Reset's own "back to exactly the pristine first-load state" framing by leaving orphaned flag residue behind indefinitely, the same completeness bar S16's destination key, S24's custom-lists key, and S28's own two keys were already held to. **UI placement:** each entry in the Deleted Items panel gets a "Delete permanently" text button next to its existing "Restore" button (visual/naming continuity with S18's "Delete" button, distinguished by the stronger "permanently" wording) — clicking it fires the verbatim confirm() above; Yes sets the purge flag and removes that entry from the panel immediately (no full refresh needed beyond removing the one row, though a full `refreshDeletedPanel()` call is also acceptable, same tier of implementation-detail latitude every prior panel-update action already gets); No is a hard no-op, nothing changes. **Deliberately not building a bulk "Purge all" here** — not requested, would undercut the whole "declutter selectively" framing of the ask; matches this project's established "ship the literal ask, park the natural extension" precedent (S17→S22, S24→S25). **All of S28/S29's scoping reviewed and confirmed by main, 2026-08-31 — no overrides beyond the two ratifications noted inline above:** sequencing (right after S24, right before S25), S25's narrowing to rename-only, S28's five cross-story resolutions, and S29's S23-"Restore all" exclusion are all sound as scoped. **Developer's sanity check landed 2026-09-02 (four real pre-implementation findings, all folded in above as required AC — zero code changed yet). Tester's testability check landed the same day (22+12 TCs, no AC-level ambiguities, two S28 + one S29 TC correctly N/A pending S23), plus one real correctness gap of its own — see S28's row for the resulting 5th AC item (Restore-list must share S26's weather-provenance-clearing logic, not risk a second, drifting copy). S28/S29 AC is now fully locked — ready for implementation, no further planning round needed.** **Implemented and self-verified, 2026-09-02 (Developer):** `refreshDeletedPanel`'s render filter now excludes purged items ("deleted AND NOT purged"); "Delete permanently" button added next to "Restore" per entry, firing the exact PO-specified confirm text verbatim (`window.confirm('This will permanently delete the item. This can only be undone using one of the reset options below.')`); `restoreOriginalItems` (S20) now also clears the purge flag for currently-po-sourced items; Factory Reset now also clears `packing-purged-items-v1`; no bulk "Purge all" control added anywhere, per this row's own explicit scope. Self-verified via `c:\tmp\pw-test\vacking-tests-s28-s29.js`: **12 TCs, 11/11 executable PASS** (TC29.7 correctly N/A pending S23). Full regression baseline re-run clean (162/162 across the 8 canonical suites, 1 correctly N/A). **Tester's independent formal Playwright pass, 2026-09-02: 11/11 executable PASS, 1 correctly N/A (TC29.7 — pending S23), zero defects; full regression baseline independently re-run too, 162/162 across all 8 canonical suites, zero collateral regression.** Full Results table with raw output in `test-plans/S29-purge-deleted-item.md`. | Done | 13 |

**Technical notes (S26+S27 implementation + self-verification, developer, 2026-08-31):**
Implemented both together, per Scrum Master's locked sequencing (S26 fully locked; S27's own
quick confirmatory sanity-check pass folded into this same kickoff, per the note directly
below). `script.js`: renamed `dismissedWeatherLists` to `weatherListProvenance` throughout
(values `'dismissed'`/`'auto'`/absent) - the picker checkbox's own `change` handler now writes
`'dismissed'` on uncheck / deletes the key on check, exactly as before under the old name. New
`showToast(message)` (module-level `toastEl`/`toastDismissTimer`) - built once in `init()` and
appended directly into `<header>`, NOT inside `buildToolsPanel()`'s returned `<details>`, so it
stays visible regardless of Tools' open/closed state; replace-not-queue via `clearTimeout`+
restart, 5-second auto-dismiss. New `maybeAutoShow(listId, relevant)`/`maybeAskToRemove(listId,
relevant, destination)` helpers factor the three near-identical rain/cold/snow blocks
`applyWeatherTriggers()` used to have into one path each, called three times (mirrors this
codebase's existing "one shared helper over three copy-pasted blocks" precedent, e.g.
`updateRowHidden`) - `maybeAutoShow` returns the list's display name only on a genuine
not-visible-to-visible transition (so the toast-spam fix and the combined-toast wording both
fall out of one small return value), `maybeAskToRemove` only ever fires for
`weatherListProvenance[id] === 'auto'` lists whose raw trigger is currently false and haven't
already been declined for the exact `(listId, destination)` pair this session
(`removalPromptDeclined`, a new session-only map, same shape as the old
`dismissedWeatherLists`). Toast-spam fix implemented exactly as the sanity check specified: the
"wasn't visible, now is" check happens *before* the unconditional `setListVisible` call, not
after. Cold/Snow suppression preserved exactly as S16 shipped it, but now explicitly scoped to
auto-show eligibility only - `maybeAskToRemove('cold', ...)` uses Cold's *raw* relevance
(`hasColdDay(periods)`), not the suppressed version, since an existing Cold list shouldn't get
prompted for removal just because Snow also started triggering. `runWeatherFetch()` also fires
`showToast()` on both failure branches (geocode-not-found and network/HTTP failure), alongside
the pre-existing `console.warn` (kept, not replaced) - no toast on the ordinary
nothing-triggered case, per the AC. **S27, folded into this same pass (see the standalone sanity-
check note directly below for the design questions it resolves):** `geocodeDestination()` now
also sets a new module-level `lastGeocodedCoords` (`{lat, lon}` or `null`) at the exact point it
resolves/rejects, and calls a new `updateForecastLink()` helper each time; a `.catch()` was added
to that function specifically to clear the retained coords on a geocode-level network/HTTP
failure too (it didn't have one before - `getForecastPeriodsForDestination()`'s own lack of a
`.catch` still lets the rejection propagate to `runWeatherFetch()`'s existing handler unchanged,
via `throw err` after clearing). A new `<a class="forecast-link">` is built once inside
`buildWeatherControls()`, alongside the existing destination `<input>`, starting `hidden = true`.
`style.css`: `.weather-controls` changed to a column flex layout (link sits on its own line below
the input, was previously a single-child row); new `.forecast-link` (reuses `--accent`, no new
colors) and `.toast` (`position: fixed`, bottom-center, reuses the existing card-style palette
values) rules added. **One real design gap found and fixed during self-verification, not
anticipated by either sanity check:** `weatherListProvenance` is session-only (never persisted),
but `packing-visible-lists-v1` IS persisted - so the AC's own named scenario ("a saved destination
re-fetching on a later page load while the list is still visible") hit a real edge case: on a
fresh reload, a weather list already visible from a prior session has no provenance yet
(wiped by the reload), and the original `maybeAutoShow` skipped writing provenance whenever
`wasVisible` was already `true` (correctly, to avoid re-toasting) - which meant a previously
auto-shown list would silently become permanently un-promptable for removal the very first time
the page reloaded while it was still relevant, defeating the feature for its single most ordinary
case. Fixed: `maybeAutoShow` now also writes `'auto'` on a `wasVisible === true` reconfirmation
whenever provenance is genuinely unknown (absent) - never overwrites an already-`'auto'` or
`'dismissed'` value, so this is a no-op on every *other* routine same-session re-fetch (confirmed
via TC26.19, unaffected by this fix). Accepted tradeoff, not fully resolvable given
`weatherListProvenance`'s deliberately session-only design (same information limit the original
`dismissedWeatherLists` already had): a list the user manually checked for their own reasons,
which also happens to match a currently-true trigger on the very first fetch of a fresh session,
could get mislabeled `'auto'` and receive one unnecessary (but harmless, single, easily-declined)
removal prompt later if conditions change - the locked test plan's own TC26.7 deliberately tests
the non-ambiguous case (manual check + a fixture that does NOT match), so this doesn't contradict
any locked test case, just an inherent, accepted limit of a deliberately-ephemeral tracking
design. Self-verified with a new dedicated script,
`c:\tmp\pw-test\vacking-tests-s26-s27.js`: **23/23 pass** - covers every TC in
test-plans/S26-weather-visible-confirmation.md and test-plans/S27-nws-forecast-link.md that
doesn't require a second live browser tab, including the three "pending confirmation" scrutiny
items the testability review flagged (TC26.12 fresh-reload reset, TC26.13 cross-destination
independence, TC26.19 toast-spam fix) and S27's own precision check (TC27.5) plus an additional
self-authored case beyond what either test plan specifies: confirmed a *downstream* NWS-forecast
failure (geocode succeeds, the periods fetch itself then fails) does NOT clear the forecast link,
distinct from a geocode-level failure, which does - matches the developer sanity check's own
literal reading of "the last attempt failed" as referring to the geocode attempt specifically.
One real test-script pitfall caught and fixed before it could produce a false-positive, not an app
defect: Playwright's `input.fill()` + `.blur()` doesn't dispatch a native `change` event when the
value being filled is identical to the value already present (browser-native semantics, not a
bug) - several TCs deliberately re-enter an unchanged destination to simulate "the user retypes
the same destination"/"a saved destination re-fetches" per the AC's own named scenarios, so a
`forceRefetchSameDestination()` test helper (dispatches `change` directly) replaced plain
fill+blur at every repeated-value call site to guarantee those TCs actually exercise the code path
under test rather than passing vacuously because nothing ran. Full regression baseline re-run
clean: S1-S4 25/25, S13 12/12, S1(CR)+S21 formal 19/19, S16 21/21, S17 14/14, S18-S20 27/27,
TC8.5-fix 6/6 - **149/149 total (126 pre-existing + 23 new), zero collateral regression.**
Screenshot: `c:\tmp\pw-test\s26-01-toast-and-forecast-link.png` (toast + forecast link + a fresh
Rain auto-show, all visible together). Status set to `In Review` on both S26 and S27 - Tester's
formal pass against the already-locked test plans is what's left before this sprint closes.

**Defect fix, TC26.12 (2026-08-31, developer, from Tester's formal pass):** Tester's formal
Playwright pass found 18/19 passing on S26, one real, reproducible defect: a previously-auto-shown,
previously-declined weather list whose trigger is STILL false on the very first weather fetch
after a page reload never got its removal-prompt eligibility re-armed - `weatherListProvenance`
stayed permanently unset for that list/session, contradicting the AC's own "the prompt CAN fire
again after a genuine fresh load" and defeating the feature for arguably its single most common
real trigger (a returning user checking whether a weather list is still relevant). Root cause,
confirmed directly against the code before touching it, matching Tester's own diagnosis exactly:
the only re-arm path (inside `maybeAutoShow`, added during initial implementation to fix a
*different*, narrower gap - a list re-confirmed *relevant* after a reload) is unreachable whenever
the current fetch's condition is false, because `maybeAutoShow` returns before ever reaching it -
it only ever covered the "reload, then still-relevant" half of the problem, not the
"reload, then still-irrelevant" half, which is what TC26.12's literal steps (and Tester's
diagnostic, `c:\tmp\pw-test\diag-tc26-12.js`) actually exercise. **Fix:** a new one-time, load-time
snapshot, `initiallyVisibleWeatherLists` (which weatherTriggered lists were already visible before
any fetch or interaction this session could run), plus a new `isAutoOrPresumedAuto(listId)`
predicate used by `maybeAskToRemove`'s eligibility check: a list counts as eligible if
provenance is explicitly `'auto'`, OR if provenance is still genuinely unset AND the list was in
that load-time snapshot. Deliberately a *fixed* snapshot, not a live "is it visible now" read -
a list that only becomes visible via THIS session's own manual check is never in it, so the fix
cannot retroactively second-guess a fresh manual check the way a live read would (preserves
TC26.7's guarantee by construction, not by accident). Verified directly against Tester's own
diagnostic before re-running anything else: dialog count now correctly increases after the
reload-with-condition-still-false step (previously stuck at 1, now 2), with steps 4/5 continuing
to behave exactly as before (no double-prompting, existing same-destination suppression still
holds). Self-verified with the existing dedicated script, `vacking-tests-s26-s27.js`: still
**23/23 pass** - confirms TC26.7/26.11/26.13's guarantees are unaffected by this fix, not just
assumed. Full regression baseline re-run clean: S1-S4 25/25, S13 12/12, S1(CR)+S21 formal 19/19,
S16 21/21, S17 14/14, S18-S20 27/27, TC8.5-fix 6/6, S24 13/13 - **160/160 total, zero collateral
regression.** This fix does NOT touch shared trigger-evaluation code (`hasRainyDay`/`hasColdDay`/
`hasSnowDay`/`applyWeatherTriggers`/`maybeAutoShow` are all unchanged) - scoped entirely to
`maybeAskToRemove`'s own eligibility check, per Tester's own note that the other 18 TCs don't need
a full re-run for a fix of this shape. Reported directly to Tester for re-verification of TC26.12
specifically.

**Technical notes (S23, developer sanity check, 2026-09-02):** Genuinely never done before now
(confirmed directly, not a logging gap - see sprint 10's own note) - gave it real weight against
the current `script.js` (already shifted under S24/S26/S27/S28-S29-planning work since this story
was first drafted), not a nod. No blockers, but several real findings, same rigor as S24's own
audit.

**(1) "Show/hide lists" bulk button - real tension found in the AC's own two stated requirements:**
"must call the shared `setListVisible(listId, visible)`" and "one save call for the whole bulk
action (not once per list)" are in direct conflict as written - `setListVisible` itself calls
`saveVisibleListIds(visibleListIds)` unconditionally on every single invocation (confirmed by
reading it directly), so looping it across ~14+ lists means 14+ separate writes, not one.
Reconciling this by adding a batch-mode flag to `setListVisible` would complicate a function
whose whole value is staying a simple, unconditional, "pure mechanical setter" (the exact
principle S26 later relied on) for a purely cosmetic saving of N-1 redundant, cheap, synchronous
localStorage writes - each one leaves the correct cumulative state, so this is a redundant-I/O
concern, not a correctness one. **Recommend relaxing the "one save call" clause** (accept N saves,
keep reusing `setListVisible` as-is) rather than adding batching complexity for a non-issue -
flagged for override if the literal one-save reading actually matters for some reason not yet
stated. **Real simplification found, not just a workaround:** every path that already changes
visibility (the picker checkbox's own `change` handler, S16's weather auto-trigger, S24's
create-list auto-show) already funnels through `setListVisible` - so if this new bulk button's
own label-recompute logic is added as one more line *inside* `setListVisible` itself (alongside
its existing `updateGlobalControlButton()` call), it automatically satisfies all "3 event sources"
the AC names (individual checkbox change, the button's own click, S16's weather nudge) with zero
separate wiring anywhere else, since the bulk button's own click handler will *also* call
`setListVisible` per list internally. Simpler than the AC's own framing implies.
**Bulk-deselect must extend `weatherListProvenance`** (the post-S26 name; QUESTIONS.md's S23
ratification was written against the pre-rename `dismissedWeatherLists`, same behavior, new name)
exactly like the picker checkbox's own individual-uncheck branch already does - confirmed the
ratified asymmetry (bulk-select does NOT need the same treatment) still holds, unaffected by the
rename. **"Is everything currently visible" must be computed data-first** (`LISTS.every(function
(list) { return isVisible(list.id); })`), not a DOM/checkbox snapshot - satisfies TC24.13 (a
list created after Tools first rendered is included) by construction, same "fresh `LISTS.filter`
every call" pattern already confirmed safe for S24's own dynamic-membership question, not by
accident. **Placement confirmed clean:** button goes between the sub-section's `<h2>` and
`buildListPickerOptions()`'s `<ul>` - no conflict with S24's already-landed `buildCreateListForm`,
which sits *after* the `<ul>`, unaffected either way. Needs one new DOM reference (e.g.
`pickerBulkButton`, mirroring `listControlButtons`/`globalControlButton`'s existing pattern) so
`setListVisible` can update its label from inside itself.

**(2)/(3) "Unignore all"/"Restore all" - one real placement bug found by reading the actual render
code, not assumed from the AC's prose:** both `ignoredPanelContent`/`deletedPanelContent` get
`textContent = ''` and fully rebuilt on *every* `refreshIgnoredPanel()`/`refreshDeletedPanel()`
call (confirmed directly). A button placed *inside* either div, as the AC's literal "live inside
their panel's `<details>` content" phrasing could suggest, would work once and then vanish the
first time either refresh function runs, since neither rebuild loop re-adds it. **Required fix:**
both buttons must be appended as siblings of that content div, directly inside the `<details>`
(same tier as `summary` itself) - built once in `buildIgnoredPanel()`/`buildDeletedPanel()`,
never touched by any refresh. **"Unignore all" must iterate using the exact same filter
`refreshIgnoredPanel()` itself uses** (`isIgnored(...) && !isDeleted(...)`), not a raw `isIgnored`
check - confirmed load-bearing, not cosmetic: a raw check would incorrectly clear the ignored flag
on a dual-state item currently showing only in the Deleted panel (per S18's own established rule),
unignoring something the user never even saw as "ignored" from the panel they clicked the button
in. Directly matches the AC's own stated reasoning ("must match what's actually visible in the
panel"), just confirming it needs the *exact* filter, not an approximation. **"Restore all" is
already safe with a raw `isDeleted` check** - confirmed structurally by the same reference-trace
S29's own sanity check used: temp items can never reach `isDeleted===true` while still present in
`list.items` (deletion for temp items always splices them out first), so no filter mismatch risk
exists on this side, matching the AC's own "simpler than (2)" framing. **Both bulk handlers must
call `updateRowHidden(list, item)` per affected item**, not just flip the underlying flag - every
existing per-item Unignore/Restore handler already does this to actually reveal the main-list row;
skipping it would silently desync the flag from the DOM. Recompute both the per-list AND global
S6/S7 labels for every affected list (already ratified in QUESTIONS.md, confirmed unaffected by
anything since).

**Forward-looking note, not a blocker:** S28/S29 (still AC-only, not yet implemented) will touch
these exact same functions (`refreshDeletedPanel`, a future `isListDeleted`) - no special-casing
needed in S23 now, and the sibling-not-inside placement fix above already makes these new buttons
robust against that future refresh-function churn without needing to move again.

Estimate: comparable to S9's original promotion story, no blockers requiring PO escalation -
every finding above is implementation-detail-level, resolved directly within existing authority.
Ready to implement once this note is reviewed.

**Technical notes (S27, developer sanity check, 2026-08-26):** Small, as expected for a story
scoped at S14's tier — but gave it a real check against the actual code, not a nod. Confirmed
directly by reading the current `script.js` (lines ~1200-1246): `geocodeDestination(destination)`
resolves to `{lat, lon}` (strings, straight from Nominatim's `results[0]`) on success, `null` on
a clean "destination not found," or a rejected promise on a network/HTTP failure — that result
only ever flows one step further, into `fetchNwsForecastPeriods(coords.lat, coords.lon)` inside
`getForecastPeriodsForDestination`'s own `.then` chain; nothing today retains it anywhere the UI
can read afterward. Confirms the AC's own corrected framing (lat/lon isn't "already sitting
there," it needs capturing) is accurate, not just plausible. **Plan (developer's call, no
product decision, no signature changes to any existing function):** capture the coords at the
exact point `geocodeDestination()` itself resolves/rejects — a new module-level `lastGeocodedCoords`
var (`{lat, lon}` or `null`), same "own module-level var, mutated in place" shape already used for
`dismissedWeatherLists`/`emptyStateEl` — plus a tiny `updateForecastLink()` helper (mirrors
`updateEmptyState()`'s shape) that sets a retained `<a>`'s `href`/`hidden` from it. Both live
entirely inside `geocodeDestination()`'s own `.then`/`.catch`, not one layer up in
`getForecastPeriodsForDestination()` or `runWeatherFetch()` — preserves the single-abstraction
boundary exactly as-is (still the only thing anything else calls), and, more importantly, gets a
real scope question right that the AC's prose doesn't spell out explicitly: **a downstream NWS
forecast-fetch failure (after a successful geocode) must NOT clear the link.** The AC's own
wording ties absence to "nothing geocoded yet... or the last attempt failed" — "attempt" reads
naturally as the geocode attempt specifically, since lat/lon comes from geocoding, not from the
forecast fetch; a destination that geocoded fine but whose weather lookup then failed still has a
perfectly valid place to cross-check the source, arguably more valuable in that exact moment, not
less. Confirmed by tracing the actual control flow: `fetchNwsForecastPeriods` failures reject up
through `getForecastPeriodsForDestination` unchanged into `runWeatherFetch`'s existing
`console.warn` handling either way — capturing/clearing strictly inside `geocodeDestination()`
means that path is untouched, and only a geocode-level failure or an explicit "not found" result
clears the link, matching TC27.5's literal expected behavior without over-clearing on an unrelated
downstream failure. The `<a>` itself is built once inside `buildWeatherControls()`'s existing
returned div, alongside the destination `<input>` (module-level reference retained the same way,
`hidden = true` at build time so a fresh load with nothing geocoded yet satisfies TC27.1 for
free); `href` templates `https://forecast.weather.gov/MapClick.php?lat=<lat>&lon=<lon>` directly
from the retained strings (no numeric coercion needed); `target="_blank" rel="noopener"`; no new
persisted key (in-memory only, confirmed correct per the AC). Zero interaction with S26 confirmed
— fully independent of `weatherListProvenance`/`showToast`, no shared state or ordering dependency
either direction, consistent with the AC's own "independently shippable" framing. Estimate: tiny,
same tier as S14 — one new module-level var, one small helper, a few lines added inside
`geocodeDestination()`'s existing `.then`/`.catch`, one new `<a>` alongside the existing
weather-controls input. No blockers. Ready to implement once locked, alongside S26.

**Technical notes (S24, developer sanity check, 2026-08-26):** Gave the architectural question
real weight, not a nod — traced all 11 `LISTS`-iterating call sites individually to answer
"does 'iterates LISTS generically' survive dynamic list membership" directly, rather than
asserting it. **Confirmed already-safe, by reading the actual code, not assumed:**
`isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` all do a fresh `LISTS.filter(...)[0]`
on every call (not a cached snapshot) — pick up a newly-created list automatically the next time
they're invoked. `refreshIgnoredPanel`/`refreshDeletedPanel` are full fresh `LISTS.forEach()`
calls on every ignore/delete/restore action — same automatic pickup. `loadVisibleListIds`'s
default-fallback only ever runs once at load, before any dynamic creation could happen, so it's a
non-issue by timing. **`buildListSection(list)` needs zero extraction** — confirmed it's already
a clean, fully reusable single-list builder (registers `listControlButtons[list.id]` internally,
`createItemRow` self-registers `itemRowsByListId` per item), exactly the right shape today, same
as `createItemRow` already is one level down. **The one real, confirmed gap:**
`buildListPickerOptions()` has its per-checkbox logic inlined directly in a `forEach`, no
reusable single-item builder exists (unlike `buildListSection`) — needs extracting into
`buildListPickerOption(list)` (builds one `<li>`, registers
`visibilityCheckboxesByListId[list.id]`), called both by the existing init-time loop and by the
new create-list handler afterward, appending directly to the already-built `<ul>` (same
"append new content into an already-built container" pattern S8's temp-item-add already
established one level down, just at the list level now). **Exact call order that makes
`setListVisible`'s third-caller validation actually work, confirmed load-bearing, not just
tidy:** (1) build `{id, name, items:[], custom:true}`, push to `LISTS`, persist; (2)
`buildListPickerOption(newList)` → append to picker `<ul>`, registers
`visibilityCheckboxesByListId`; (3) `buildListSection(newList)` → append to `#lists`, registers
`sectionsByListId` (the one registration the caller still does manually, exactly like `init()`'s
own loop today); (4) only now call `setListVisible(newList.id, true)` — both maps it needs must
already be populated, or it silently no-ops on both (`if (checkbox)`/`if (section)` guards
swallow a missing registration rather than erroring) — a real silent-fail risk if steps 2-3 run
after step 4 instead of before. **Reload-ordering question confirmed genuinely load-bearing, not
just "probably fine":** read `loadPermanentItems`'s actual merge code directly — its `if (list)`
guard is silent; a permanent item belonging to a custom list not yet pushed into `LISTS` gets
dropped with zero error, forever, every reload, if the ordering is wrong. Fix is purely
mechanical: insert a `packing-custom-lists-v1` load/merge block (new key constant grouped with
the others, load/save functions matching convention) between the existing `LISTS.forEach(...).
map(...)` slugify pass and the `loadPermanentItems()`/`permanentItems.forEach(...)` block — no
async subtlety, synchronous top-level module code, "put this line before that line." **Factory
Reset confirmed to need zero new logic, not just the stated amendment:** it already just clears
storage keys then reloads — adding `packing-custom-lists-v1` to that removal list means custom
lists vanish from in-memory `LISTS` *for free* on the resulting reload (`loadCustomLists()` reads
the now-empty key, nothing gets pushed back) — same reasoning already proven for permanent items
today, one line added to an existing list, not new logic. **UI-structure recommendation
(developer's call, flagged as deliberate):** restructure so the "Show/hide lists" sub-section
appends `buildListPickerOptions()`'s `<ul>`, then a new `buildCreateListForm(ul)` that closes
over that same `<ul>` directly (no re-query, no new module-level DOM variable) — mirrors
`buildAddItemForm(list, ul)`'s existing exact pattern. A real `<form>` (Enter + button both
submit, matching S8's own precedent), not a bare input+button. Trimmed/empty-name and
id-collision cases both leave the input untouched on no-op, extending S8's precedent uniformly;
no `window.confirm()`, matching the AC's own call. **Estimate: smaller than S16, comparable to
S9's original promotion story** — one real extraction, one new function, one new persisted key
with a load-order constraint that's simple to satisfy correctly once named, one trivial Factory
Reset addition. No blockers. Ready to implement once locked.

**Technical notes (S24 implementation + self-verification, developer, 2026-08-31):** Built exactly
per the locked AC and the sanity check's own findings above — no deviations. `script.js`: new
`CUSTOM_LISTS_KEY`/`loadCustomLists()`/`saveCustomLists()` inserted between the PO-item slugify
pass and `loadPermanentItems()`'s merge (the exact load-order the sanity check flagged as
load-bearing); each stored `{id, name}` entry becomes a whole new `{id, name, items: [], custom:
true}` `LISTS` entry. `buildListPickerOptions()`'s per-checkbox logic extracted into
`buildListPickerOption(list)` exactly as recommended — the one real gap the sanity check found —
called both by the existing init-time loop and by the new `buildCreateListForm(ul)` handler. New
`buildCreateListForm(ul)` mirrors `buildAddItemForm(list, ul)`'s exact pattern (a real `<form>`,
closes over the picker's own `<ul>` directly, no re-query/new module-level DOM variable) and is
appended directly below `buildListPickerOptions()`'s returned `<ul>` inside the "Show/hide lists"
sub-section — not a new 6th sub-section. Create handler follows the sanity check's exact
call-order requirement: (1) build `{id, name, items:[], custom:true}`, push to `LISTS`, push
`{id, name}` to `customLists` and persist; (2) `buildListPickerOption(newList)` → append to the
picker `<ul>`, registers `visibilityCheckboxesByListId`; (3) `buildListSection(newList)` → append
to `#lists` (queried fresh via `document.getElementById('lists')`, not threaded through as a
param — simplest option, consistent with how `init()` already grabs `header` the same way),
registers `sectionsByListId`; (4) only then `setListVisible(newList.id, true)`. Empty/whitespace
name and any id collision (PO/custom/weatherTriggered alike) are both silent no-ops, input left
untouched, matching S8's precedent exactly. `factoryReset()` gained a sixth `removeItem()` call
for `CUSTOM_LISTS_KEY` — no other new teardown code, confirming the sanity check's prediction that
custom lists vanish from in-memory `LISTS` for free on the resulting reload. `style.css`: new
`.create-list-form` joined `.add-item-form`'s existing shared rule (own class, shared rule — same
precedent as `.ignored-panel`/`.deleted-panel`), zero new colors. Self-verified with a new
dedicated script, `c:\tmp\pw-test\vacking-tests-s24.js`: **13/13 pass** — covers TC24.1-24.12 and
TC24.14 from the locked test plan (TC24.13 is correctly not runnable yet — it depends on S23's
bulk picker control, which per the priority queue hasn't been implemented; deferred, not skipped
silently, logged directly in the script's own output). Confirmed both of the sanity check's
"pending confirmation" items are exactly as predicted: TC24.5 (new list auto-shows immediately,
DOM/checkbox/storage all agree with no reload) and TC24.6 (new list's section and picker checkbox
both append at the end, in creation order) both pass as written, no registration-ordering surprise
found. One test-script correction made during self-verification, not an app defect: TC24.12 needs
the test item promoted to `source:'permanent'` (via "Save") before deleting it, not left as a
never-saved temp item — S18's existing behavior removes an undeleted temp item's `<li>` from the
DOM outright with zero `packing-deleted-items-v1` trace, so there'd be nothing for "Restore
original items" to even have a chance of incorrectly touching; only a po/permanent deletion stays
hidden-in-place with a real entry, which is what actually exercises the AC's own guarantee.
Full regression baseline re-run clean: S1-S4 25/25, S13 12/12, S1(CR)+S21 formal 19/19, S16 21/21,
S17 14/14, S18-S20 27/27, TC8.5-fix 6/6, S26/S27 23/23 — **160/160 total (147 pre-existing + 13
new), zero collateral regression.** Status set to `In Review` — Tester's formal pass against
test-plans/S24-custom-lists.md is what's left before this sprint closes (TC24.13 stays pending
until S23 exists).

**Technical notes (S1 CR / S16 / S21 / S22, new PO content batch, scrum-master scoping, 2026-08-26):**
Large batch relayed by main with explicit "same rigor as S17/S18-20" instruction — real
architectural nuance here (weather-triggered visibility, content flattening, a network-dependent
fetch), not just content, so scoped as four items rather than folded into one story.

**Split rationale:** (1) S1's CR — content-only, near-zero risk, identical shape to the S6/S7
CR precedent (reopen the shipped row directly with CR notation rather than mint a new number,
since the *behavior* AC is unchanged, only the literal content is). (2) S21 — five new lists,
architecturally identical to S1 (more `LISTS` entries, zero new code paths); split from S1's CR
because it's new scope, not a correction to already-shipped scope, but kept just as low-risk.
(3) S16 — the actual weather engine (finally unblocked): a genuine network dependency, real
trigger-definition ambiguity Developer needs to resolve against live data, and a real
visibility-architecture decision (the one-directional auto-show nudge). This is the one item in
the batch that deserves a real design conversation, not a quick nod. (4) S22 — the picker-
grouping question PO explicitly left optional; logged as a parked candidate rather than decided
into this batch, so a real usability call isn't rushed alongside three items that are either
pure content or already load-bearing enough on their own.

**Sequencing confirmed by main, 2026-08-26 (was a recommendation, now locked; full breakdown —
S1 CR/S21/S16/S22 — reviewed with no overrides):** two sprints, not one, split by risk flavor
rather than by "arrived together" — same
reasoning that split S15 out of S8-S12 and S18-S20 into their own clean slice originally.
**Sprint 8 = S1 (CR) + S21** — pure content, ships fast, minimal review needed. **Sprint 9 =
S16** — the weather engine, given room for its own focused sanity check + testability check
without being rushed alongside a content-only batch. S15 (trip-length, still parked) stays
behind both, unaffected.

**Decisions made directly, none needing PO escalation** (full reasoning inline in S16/S21's AC
above; logged in QUESTIONS.md): weather lists reuse S5's visibility mechanism entirely rather
than getting a separate architecture (one-directional auto-show nudge, mirrors S17's
auto-expand precedent exactly); Cold suppressed only at the auto-trigger step when Snow also
fires, never overriding an already-checked box; the picker's missing-key default excludes
`weatherTriggered` lists specifically (a necessary consequence, not really optional); Factory
Reset (S20, already Done) gets a small addendum clearing the new destination key, same
cross-reference pattern S10 used against S6/S7 without reopening them; "Milly" needs no special
display-casing; the Skiing/Snow "boots" vs. "snow boots" dedup check PO asked for came back
clean, no collision. **One item deliberately NOT decided here, left for Developer's sanity
check:** the exact NWS field(s)/matching approach for "rainy day" and "snow day" — PO explicitly
said not to guess field names now, have Developer check the real response shape against
veather's existing fetch code first.

**Nothing here needs PO escalation** beyond what's already been given — flag any of the above if
you'd rather override, same standing invitation as every prior batch.

Developer sanity check + tester testability check both requested now for all of S1(CR)/S16/S21
(S22 is parked, not being built, so nothing to check yet) — not sequenced one after another, no
active formal-test run to avoid disturbing.

**Technical notes (sprint 8, developer sanity check + tester testability check, 2026-08-26):**
Confirmed rubber stamp, as expected. Developer grepped `script.js`/`style.css`/`index.html` for
any hardcoded assumption about exactly 3 lists (list-count checks, hardcoded ids in CSS
selectors) — found zero; every existing per-list mechanism already iterates `LISTS`/`list.items`
generically, so this really is just literal-array edits, no code path touched. Independently
re-verified (not taken on scrum-master's word) the Skiing/Snow/Cold arithmetic and dedup:
Cold=7, Snow's "7+5-1=11" and Skiing's "11+11=22" both reconcile exactly against the literal
arrays; scanned every new/updated list for internal near-duplicates beyond what was already
caught (Milly's "leash"/"long leash", the three CPAP-* items, etc.) — nothing further found.
Confirmed cross-list name reuse (e.g. "water bottles" across Hiking/Running/Skiing) is a
non-issue regardless of overlap, since every persisted store keys by `{listId:{itemId:...}}` —
ids only need uniqueness within one list, never across lists. Tester's testability check
likewise confirms S1/S21 as clean, direct rewrites of S1's own already-proven "exact items/order"
test pattern against the new literals — no gaps. **No blockers on either side — locking sprint
8 now.**

**Technical notes (sprint 8 implementation + self-verification, developer, 2026-08-26):**
Implemented exactly per the locked AC - pure `LISTS` literal-array edits in `script.js`, zero
other code touched (confirmed by the sanity check above and re-confirmed here: no diff outside
the `LISTS` definition). Clothes/Toiletries/Electronics replaced verbatim with the new content
(11/29/11 items respectively at the time of this self-verification, including the late "canker
sore patches" addition placed after "flossers"); five new
entries appended to `LISTS` for Hiking (9)/Beach (10)/Milly (29)/Running
(9)/Skiing (22), each following the exact same `{id, name, items:[...]}` shape as the original
three - Milly's `name: 'Milly'` renders via the same `<summary>`/list-title path as every other
list, no branching. Self-verified with a new dedicated script,
`c:\tmp\pw-test\vacking-tests-sprint8.js`: **16/16 pass** - all 8 lists render in the correct
order with exact content/counts; every existing per-item/per-list mechanism (S3/S4 checked-state
persistence, S2 collapse, S6 per-list bulk control, S10/S18 ignore+delete, S5/S17 visibility
picker, S7 global control) verified working against the new content and against a brand-new S21
list (Skiing, Milly) with zero special-casing required, exactly as predicted; also confirmed the
PO-waived orphaned-old-id case is genuinely harmless - manually injecting a `packing-state-v1`
entry keyed by the now-gone `"shoes"` id causes no error and renders no phantom row on reload.
Full regression sweep across every prior suite (`vacking-tests.js`, `vacking-tests-s13.js`,
`vacking-tests-s6-s7-v2.js`, `vacking-tests-s8-s12-formal.js`, `vacking-tests-s17.js`,
`vacking-tests-s18-s20.js`, plus `vacking-tests-s14.js` and the TC8.5-fix script which stayed
fully clean) traced every single failure back to the exact same root cause - hardcoded old list
counts/names/ids (`"shoes"`, `"shorts"` no longer exist; 3 lists is now 8; 34 total items is now
130) that this CR explicitly superseded - zero unexplained or novel failures found anywhere.
These old scripts' content assumptions will need updating for their own future runs (tester's
territory, same handling as every prior content/relocation change - S6/S7's CR, S17's
relocation). Status set to `In Review` on S1/S21 - Tester's formal pass grants `Done`, per the
established pattern.

**"Chap stick" follow-up landed (2026-08-26, developer):** added to the Toiletries array
immediately after "canker sore patches," matching BACKLOG.md's canonical content exactly -
Toiletries is now genuinely 30 items in `script.js`, not just in the docs. Verified directly
(spot-checked in `script.js`, not taken on the report alone): confirmed present at the correct
position. Developer's own verification was a direct smoke check (fresh load, 30-item count,
zero console/pageerror) rather than a full re-run of `vacking-tests-sprint8.js` - reasonable
given it's a single literal string with zero logic branches, but that script's own list-count
assertion (8 lists total) is now additionally stale on top of the item-count delta, since S16's
3 weather lists have since been added to `LISTS` too (see below) - needs an update pass before
its next real use, same "old script, new content" handling already flagged for the other
regression scripts above. This closes sprint 8's last open item; only Tester's formal pass
remains before sprint 8 can close.

**Technical notes (sprint 9, developer sanity check + tester testability check, 2026-08-26):**
Developer's findings folded directly into S16's AC above (NWS field-matching resolved against
real live payloads, the Cold day/night bug, the `setListVisible`/`visibilityCheckboxesByListId`
refactor requirement, the three-branch fallback generalization) — see that row for full detail,
not repeated here. Tester's testability check gave S16 the deep-scrutiny treatment it needed:
network calls mocked via Playwright's `page.route()` against the real field names developer's
dig surfaced (`shortForecast`/`detailedForecast`/`probabilityOfPrecipitation.value`/
`temperature`/`isDaytime`) — no automated-test precedent to defer to from veather itself, so
this is genuinely new tooling ground for this project, not a reused pattern. All five items
scrum-master flagged in the original testability-check request got a dedicated TC. Two open
items surfaced and ratified directly (tester + main, no further debate needed): destination
input fetches on blur, not per-keystroke (avoids a fetch-per-character storm); fetch failures log
via `console.warn`, not `console.error` (preserves this app's established zero-`console.error`
convention, asserted by every prior formal pass) — both folded into S16's AC above, no test-case
rewrites needed. **No blockers on either side — locking sprint 9 now.**

**Technical notes (S16 implementation + self-verification, developer, 2026-08-26):** Implemented
in two checkpoints (a deliberate pause for the night in between, see SPRINT_LOG.md sprint 9's
Resume Notes for the full done/not-started split at that point) - full detail here covers the
final, complete state. `script.js`: three new `LISTS` entries (`rain`/`cold`/`snow`, each
`weatherTriggered: true`, content per the locked AC); `loadVisibleListIds()` refactored to a
shared `defaultVisibleListIds()` helper (excludes `weatherTriggered` lists) used by all three
synthesized-default branches. **`setListVisible`/`visibilityCheckboxesByListId` refactor**
(required per the sanity check): the visibility-change logic that used to be a private closure
inline inside `init()` is now a shared, named, module-level `setListVisible(listId, visible)` -
mutates `visibleListIds`, persists, flips the section's `hidden`, ticks the picker's own checkbox
via the new map, updates the empty-state/global-label derived UI; `updateEmptyState()`/
`emptyStateEl` promoted to module level for the same reason. Weather engine: `getForecastPeriodsForDestination()`
is the single small abstraction (PO-mandated) - internally chains `geocodeDestination()` (Nominatim)
and `fetchNwsForecastPeriods()` (api.weather.gov), but nothing else in the app calls either of
those directly. `hasRainyDay`/`hasSnowDay` text-match `(shortForecast + ' ' + detailedForecast).toLowerCase()`
against `/rain|shower/i`/`/snow|flurr|blizzard/i`; `hasColdDay` filters to `isDaytime === true`
periods specifically before comparing `temperature <= 32`. `applyWeatherTriggers()` evaluates all
three and applies the one-directional nudge (`setListVisible(id, true)` only, never `false`).
**Real implementation gap found and fixed during self-verification, not just theoretical:** the
AC's "one-directional nudge" language guarantees "never removes," but a dedicated test case
(TC16.7, already locked in tester's test plan) requires the *stronger* guarantee that a manually-
unchecked weather list must not be re-forced back on by a *later* auto-trigger either - my first
implementation passed 18/20 self-checks but genuinely failed this one, confirming it wasn't just
redundant test paranoia. Fixed with a new session-only `dismissedWeatherLists` map, populated only
from the picker checkbox's own `change` event (which only ever fires from a real user click -
`setListVisible`'s own programmatic `checkbox.checked = visible` assignment does not dispatch a
`change` event, so an auto-trigger can never be mistaken for a manual dismissal); cleared again if
the user manually re-checks the list themselves. Cold/Snow suppression and the Factory Reset
`packing-destination-v1` addendum implemented exactly as specified. `style.css`: `.weather-controls`
reuses the add-item-form input's exact styling (no new colors).

**Real environmental finding, affects tester's formal pass on TC16.12 specifically (not an app
defect):** confirmed directly (not assumed) that Chromium/Edge itself emits its own native
`console.error`-level "Failed to load resource" diagnostic for *any* failed network request
(HTTP status >=400, or a true connection failure via `route.abort()` - checked both) -
completely outside any web page's JS control, unsuppressible by application code. This means
TC16.12's original "console.error count=0" framing cannot hold for a genuine network/HTTP-level
failure in *any* browser, for *any* web app - it's a platform characteristic, not something to
chase fixing in `script.js`. The application's own logging is correctly `console.warn`-only
(confirmed via message-content filtering, isolating the app's own log line from the browser's
native one). TC16.11 (geocode-empty) is unaffected and genuinely achieves zero console.error,
since Nominatim returning `[]` is a normal 200 OK response, never a failed resource load - the
distinction is "the destination wasn't found" (clean) vs. "the network request itself failed"
(always noisy at the browser level, regardless of app handling). Recommend Tester's formal
TC16.12 assertion get the same narrowing (application-level `console.warn` call present, no
*application-level* `console.error` call - not "zero console.error events of any origin") before
formal execution, or it will fail for a reason that has nothing to do with the app.

Self-verified with a new dedicated script, `c:\tmp\pw-test\vacking-tests-s16.js`, mocking
Nominatim/NWS via `page.route()` against the real field names/fixture shapes from
test-plans/S16-weather-recommendations.md: **20/20 pass** - covers destination persistence,
change-not-per-keystroke fetch semantics, load-time auto-fetch, Rain/Cold/Snow triggers
(including the day/night filter's specific false-positive case and the precip%-is-not-the-signal
negative-proof case), Cold/Snow suppression in both ordering directions, the one-directional nudge
including the dismissed-list fix, all three `loadVisibleListIds()` fallback branches, both failure
modes (silent, no auto-show, app-level `console.warn` only), the Factory Reset addendum, manual
toggling with zero destination set, and the shared-path persistence-race check. Full regression
baseline: `vacking-tests-tc8.5-fix.js` 6/6, `vacking-tests-s17.js` 14/14 (its sub-section-count
assertion now correctly reads 5, including real "Location & weather" content, not a stub) - both
fully clean. `vacking-tests-sprint8.js` and `vacking-tests-s18-s20.js` hit their own already-
documented, pre-existing staleness from sprint 8's content changes (old "shoes"/8-lists/29-item
assumptions, unrelated to tonight's S16 work) after getting cleanly through everything relevant
first - zero new regressions found anywhere. Status set to `In Review` - Tester's formal pass
(with the TC16.12 narrowing above) is what's left before this sprint closes.

**Addendum, same day - PO reorder (relayed by main, applied directly to code):** `buildToolsPanel()`
now builds sub-sections in the final order Show/hide lists, Location & weather, Ignored items,
Deleted items, Reset options - "Location & weather" moved to position 2 (right after Show/hide
lists, before Ignored items), not appended after the other three as the original "reserved slot"
framing implied. Verified directly in the DOM (not just by construction order in the source):
`.tools-content > .tools-subsection` evaluates to exactly that order. Re-ran the full
verification set after the reorder: `vacking-tests-s16.js` 20/20, `vacking-tests-s17.js` 14/14,
`vacking-tests-tc8.5-fix.js` 6/6 - all clean, zero regressions from the reorder itself.

**Technical notes (S18-S20, new PO requirement — "Delete" feature, scrum-master scoping, 2026-08-26):**
New PO requirement relayed by main, with explicit instruction to scope it with the same rigor as
the S6/S7 reopen and S17 (developer sanity check + tester testability check before
implementation, not a quick patch) — this touches persisted data the user cares about.

**Split rationale (scrum-master's call, main left it open):** three stories, not one, mirroring
this project's established S8-S12 granularity (one story per independently-testable capability)
rather than S17's single-story treatment (S17 was a pure relocation of two *already-shipped*
features into a new container — genuinely one slice; this is net-new data-model behavior, closer
in shape to S8-S12's item-lifecycle work). S18 (delete the mechanic) stands alone as a complete,
testable slice — a user could delete items with zero UI to recover them and that would already be
a coherent (if incomplete) feature. S19 (view + restore) is *not* split further the way S11/S12
were, deliberately: unlike ignore/unignore, where "view" alone had standalone value (review a list
of ignored items without necessarily acting on it), a "Deleted items" panel with no restore button
would be close to pointless — the two are tightly coupled enough here that testing one without the
other doesn't produce a meaningful independent checkpoint, so combining them avoids manufacturing
an artificial seam. S20 (the two reset actions) is its own story because it has no precedent in the
S8-S12 pattern at all (genuinely new capability, different confirm-before-executing UX, different
blast radius/risk profile than anything else in the app) and could ship or slip independently of
S18/S19 without either side caring.

**Cross-story design decisions made directly (scrum-master authority, same tier as the S5/S7/S10/
S17 UX-detail precedents already logged in QUESTIONS.md — none of these needed PO input; see
QUESTIONS.md for the paper-trail entries):**
1. Delete is available from the Ignored Items panel too, not just the main list row.
2. An item that's both ignored and deleted shows only in the new Deleted Items panel while deleted
   (ignored flag stays true underneath, unaffected — it resurfaces in the Ignored panel on Restore
   if still ignored).
3. No `window.confirm()` on individual item delete (PO scoped confirmation to the two reset
   actions only).
4. Deleted Items panel gets the same auto-expand-when-non-empty behavior as Ignored Items, for
   consistency (main explicitly delegated this one).
5. "Factory reset" also clears `packing-visible-lists-v1` (main explicitly delegated this one too)
   — read literally against "back to exactly the pristine 3-list first-load state."
6. Both S20 reset buttons stay always-visible/enabled regardless of current state (no
   disable-when-nothing-to-reset layer) — same precedent as S7's zero-lists-displayed default.
7. Sub-section ordering/placement inside Tools: Show/hide lists, Ignored items, Deleted items,
   Reset options, in that order — Deleted items follows Ignored items since they're the same kind
   of recovery panel; Reset options goes last since it's the highest-blast-radius, least-frequently-
   used content.

**Nothing here needed PO escalation** — every open question in the PO's own request was either
already answered by the PO directly (confirmation scope, delete's universal availability) or
explicitly delegated to scrum-master/developer ("your call," "I'll leave to you/developer"). Main,
please flag if any of the seven decisions above should be overridden — same standing invitation as
every prior batch of scrum-master UX-detail calls this session.

**Sequencing confirmed by main, 2026-08-26 (was a recommendation, now locked):** sprint 7 =
S18-S20 (this feature), ahead of S15 (trip-length) — a fresh, explicit PO ask reasonably takes
priority over S15, which has no urgency and was already sitting parked with no deadline. Main
also reviewed and approved all seven delegated decisions above with no overrides. S16 stays
parked pending PO weather-list
content, unaffected either way.

Developer sanity check + tester testability check both requested now (not sequenced one-after-
another this time — no active formal-test run to avoid disturbing, unlike the S17/sprint-5
overlap). Not yet locked; awaiting tester's testability check (developer's sanity check is in —
see technical note directly below).

**Technical notes (S18-S20, developer sanity check, 2026-08-26):** No blockers, design/
feasibility discussion only, `script.js`/`index.html`/`style.css` untouched so far. Confirmed the
proposed `isDeleted`/`setDeleted` pattern (mirrors `isChecked`/`isIgnored` exactly: item-object
param, branch on `source === 'temp'` for in-memory-only, else a `packing-deleted-items-v1`
lookup) is correct and consistent; `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked`
each get `isDeleted(listId, item)` as a second skip condition alongside the existing `isIgnored`
one - three mechanical call sites. `refreshIgnoredPanel()`'s filter becomes `isIgnored(...) &&
!isDeleted(...)` - one line, confirms the AC's dual-state decision above is directly
implementable as stated.

**Real correctness catch, folded into S18/S19's AC (this note supersedes the AC's original
vaguer "flips it back" framing for restore):** today, Ignore/Unignore set `li.hidden`/
`row.hidden` unconditionally, safe only because nothing else can hide a row. Once Delete exists,
a row can be hidden for two independent reasons at once (ignored, deleted); S19's individual
Restore and S20's "Restore original items" both clear the deleted flag only, and if either then
set `hidden = false` unconditionally, a still-ignored-underneath item would incorrectly reappear
in the main list - a direct, live violation of S19's own "reappears... in the main list if not
ignored, or back in the Ignored Items panel if still ignored" clause. **Required fix, now part of
S18's AC, not left to developer's unilateral implementation call:** row-hidden state must be
computed by a single shared helper (`row.hidden = isIgnored(list.id, item) || isDeleted(list.id,
item)`), called from every mutating path (ignore, unignore, delete, both restore paths) and from
`createItemRow`'s initial `li.hidden = ...` at creation time (currently ignore-only, needs the
OR) - no handler is allowed to set `hidden` directly from a hardcoded boolean anymore. Confirmed
narrower than "audit everything": the Ignored panel's own Unignore button has no live bug as-is,
since the dual-state decision already guarantees a deleted item never renders there to begin
with - the shared helper still gets used there too, for consistency, but it wasn't a live risk.
Also folded in: every mutating action (ignore/unignore/delete/restore/either reset) must refresh
*both* the Ignored and Deleted panels unconditionally, not reason per-case about which one needs
it (e.g. deleting an item from inside the Ignored panel removes it from that panel and must add
it to the Deleted one in the same action) - same "cheap and foolproof over clever" precedent as
the existing `updateListControlButton`+`updateGlobalControlButton` pairing already used
everywhere else in this codebase.

**Factory Reset implementation, resolved (this note replaces S20's original "may achieve via a
full re-render" language with a concrete decision):** confirmed the AC's collapse-state reasoning
is correct (`details.open` is hardcoded at build time for both S2's lists and S17's Tools panel,
never read from storage, so a rebuild reopens/recloses exactly like a real reload already does -
zero new regression there). But a second, separate risk applies: `init()` is only ever invoked
once today and assumes it's building into an empty container; calling it a second time would
append duplicate list sections/duplicate Tools panels alongside the old ones, and every
module-level DOM cache (`sectionsByListId`, `itemRowsByListId`, `listControlButtons`,
`globalControlButton`, `ignoredPanelContent`, `ignoredPanelDetails`, and S19's new
deleted-panel equivalents) would still point at the old, now-orphaned nodes - a quiet
write-into-a-detached-element bug, not a loud duplicate-DOM one. **Decided: Factory Reset does
NOT call `init()`/re-render in place.** It clears the five relevant storage keys, then calls
`window.location.reload()` - re-runs the exact same, already-proven load-time init path from a
clean JS context, zero risk of stale cache references or duplicate DOM, no new teardown code to
write or get subtly wrong, and arguably better UX for an irreversible, confirm-gated wipe (a
visible reload communicates "this really happened," unlike an in-place rebuild that could look
like nothing happened without close inspection). **Confirmed 2026-08-26 (main, resolving tester's
testability-review item B):** since this is a genuine full page reload, the Tools panel (and
every list's collapse state) ends up closed/default post-reset automatically, exactly like any
fresh first load — not a behavior that needs separate handling or its own code path, same as
list-collapse state already isn't special-cased for reload today. "Restore original items" needs
none of this - it's pure per-item flag-clearing via the same mutate-in-place pattern as everything else, no
reload/rebuild question there.

Two implementation-level calls developer is making directly (non-blocking, same "developer's own
call" tier as prior precedents like S14's exact manifest schema details, flagged here so they're
deliberate, not accidental - no objection, no change requested): "Delete" button goes last in
each row's button order (badge, Save-if-temp, Ignore, Delete); exact `window.confirm()` wording
(e.g. "Restore all deleted original items?" / a fuller factory-reset warning naming exactly what
gets erased and that it can't be undone).

No blockers. Ready to implement once this locks and tester's testability check is in.

**Technical notes (S18-S20, tester testability check, 2026-08-26):** S18 and S19 confirmed
testable with no AC gaps — both modeled tightly on S10/S11/S12/S17's already-shipped, already-
proven patterns, so almost every case is a direct analog of an existing passing test. Test plans
drafted: test-plans/S18-delete-item.md, test-plans/S19-view-restore-deleted-items.md,
test-plans/S20-reset-options.md. S20 surfaced two genuine AC-level open items, both ratified by
main directly (folded into S20's AC above): (A) "Restore original items" must live-update the
DOM immediately with no reload — the AC's original wording didn't make explicit that Factory
Reset's reload carve-out is scoped to that action alone, risking a misread that both reset
actions reload; now stated explicitly. (B) Factory Reset closing the Tools panel (and resetting
every list's collapse state) is correct and needs no special handling — an automatic consequence
of it being a genuine full page reload, confirmed directly with tester, no test-case changes
needed since test-plans/S20-reset-options.md's TC20.4/TC20.8 were already written to these
readings. No blockers remain on either developer or tester's side — **locking sprint 7 now.**

**Technical notes (S18-S20 implementation + self-verification, developer, 2026-08-26):**
Implemented exactly per the locked AC and the sanity-check findings above. `script.js`: new
`isDeleted`/`setDeleted` mirror `isChecked`/`isIgnored` exactly (item-object param, branch on
`item.source === 'temp'`); `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` each gained
`isDeleted(...)` as a second skip condition alongside the existing `isIgnored(...)` one;
`refreshIgnoredPanel()`'s filter became `isIgnored(...) && !isDeleted(...)`. **The row-hidden fix
folded into the AC as binding (not left as developer's unilateral call):** a new shared
`updateRowHidden(list, item)` helper computes `row.hidden = isIgnored(...) || isDeleted(...)` and
is called from every mutating path (ignore, unignore, delete, restore, "Restore original items")
instead of any handler hardcoding `true`/`false` — verified this actually matters, not just
theoretical, via TC S19.2 below. New `deleteItem(list, item)` is the single shared delete code
path, called identically whether "Delete" is clicked on a main-list row or on that item's entry
inside the Ignored-items panel (S18's decision #1): temp items get spliced out of `list.items` +
`itemRowsByListId` and their `<li>` removed from the DOM outright (no `packing-deleted-items-v1`
entry ever written); po/permanent items get a `packing-deleted-items-v1` entry and
`updateRowHidden`. New `buildDeletedPanel()`/`refreshDeletedPanel()` mirror
`buildIgnoredPanel()`/`refreshIgnoredPanel()` closely, own `<details class="deleted-panel">`,
own auto-expand via `anyDeleted` (one-directional, identical to the Ignored panel's), distinct
class names throughout (`.deleted-group`/`.deleted-items`/`.deleted-content`/
`.deleted-empty-state`) paired with shared CSS rules alongside their `.ignored-*` equivalents -
same "own class + shared rule" precedent as `.empty-state`/`.ignored-empty-state`, avoiding the
kind of selector collision caught during sprint 5. `buildToolsPanel()` gained two more
sub-sections in the PO-specified order (Show/hide lists, Ignored items, Deleted items, Reset
options): "Deleted items" (own disclosure, like "Ignored items") and "Reset options" (flat
`<h2>`, like "Show/hide lists" - no per-item list to hide there). `restoreOriginalItems()`
iterates every list's items live, clearing `packing-deleted-items-v1` only for entries whose
*current* `item.source === 'po'`, then live-updates via the same `updateRowHidden`/panel-refresh
pattern as everything else - no reload, per the ratified decision. `factoryReset()` clears all
five relevant storage keys (`packing-state-v1`, `packing-ignored-items-v1`,
`packing-deleted-items-v1`, `packing-permanent-items-v1`, `packing-visible-lists-v1`) then calls
`window.location.reload()` - per the developer sanity check's specific recommendation, this
sidesteps needing any new DOM-teardown/module-cache-reset code entirely (a real reload re-runs
the exact same, already-proven load-time init path from a clean JS context), and also means no
explicit in-memory `list.items` splice is needed for permanent items - the reload achieves the
AC's "removes every permanent item from each list's in-memory items array" requirement
implicitly, since a fresh page load rebuilds `LISTS` from the now-empty
`packing-permanent-items-v1`. Both reset buttons live in `buildResetControls()`, each gated by a
`window.confirm()` with concrete wording (developer's call, as delegated): "Restore all deleted
original items? This won't affect anything else." / "Factory reset: this will erase all checked,
ignored, and deleted state and remove every item you've added or saved permanently. This cannot
be undone. Continue?" `style.css`: `.deleted-panel` joined the shared card-style/summary
selectors alongside `.tools-panel`/`.packing-list`/`.ignored-panel`; new `.reset-controls` flex
row (same pattern as `.global-controls`/`.list-controls`, wraps on narrow widths). Self-verified
with a new dedicated script, `c:\tmp\pw-test\vacking-tests-s18-s20.js`: **18/18 pass** - Delete
button present on every row; PO/permanent delete hides in place (no DOM removal) and persists;
checked/ignored state underneath completely untouched by delete; an item both ignored+deleted
shows only in the Deleted panel; temp-item delete removes it outright with zero storage trace,
even before any reload; deleted items excluded from S6/S7 bulk force-actions; Delete works from
inside the Ignored panel and moves the entry to the Deleted panel; Deleted panel auto-expands
when non-empty; **TC S19.2, the specific case the sanity check flagged as a real risk: restoring
a still-ignored deleted item reveals it in the Ignored panel, not the main list** (row stays
hidden, entry moves from Deleted panel to Ignored panel) - confirms the `updateRowHidden` fix is
load-bearing, not just theoretical; restoring a not-ignored deleted item correctly reveals it in
the main list; exact original position preserved through a delete+restore cycle; "Restore
original items" restores only po-sourced deleted items (a deleted permanent item stays deleted),
leaves `packing-permanent-items-v1` untouched, live-updates with no navigation; Factory Reset:
cancelling the confirm leaves every storage key byte-for-byte unchanged, confirming wipes all 5
keys and reloads to the exact pristine 7/17/10-item, all-unchecked, nothing-ignored-or-deleted,
all-3-lists-visible state; both reset buttons stay visible/enabled even with nothing to reset.
Full regression baseline re-run clean: `vacking-tests.js` (S1-S4) 25/25, `vacking-tests-s13.js`
12/12, `vacking-tests-s6-s7-v2.js` 24/24, `vacking-tests-s8-s12-formal.js` 38/38 (both of the
latter two evidently already updated by tester's S17 pass to open Tools first before reaching the
relocated controls - no staleness hit this time), `vacking-tests-s14.js` 8/8, the TC8.5 fix's own
script 6/6 - all fully clean. **Expected, non-regression staleness in my own S17 self-
verification script** (not tester's): `vacking-tests-s17.js`'s TC17.4/TC17.13 now report 4
sub-sections instead of the 2 that existed when that script was written - correct, since S18-S20
legitimately added "Deleted items" and "Reset options" into the exact reserved slots S17's own AC
anticipated ("Reserved... sub-sections for Trip length/Location weather will be added by their
own future stories using this same container pattern" - S18-S20, not S15/S16, ended up being the
ones that actually exercised that reservation first). Every other S17 assertion in that script
(placement, toggle, structure, not-a-modal, S5/S6/S7/S11 regressions, palette, console) still
passes clean, confirming no actual regression, just a stale expected-count in my own earlier
script. Status set to `In Review` (not `Done`) on all three rows - Tester's formal pass is what
grants `Done`, same established pattern as every prior story.

**Technical notes (S17, superseded and re-scoped — real PO follow-up, 2026-08-26):** Originally logged
today as a narrow "auto-expand the ignored-items panel" fix (see prior QUESTIONS.md entry, now
superseded — folded into this larger story rather than pursued standalone, per main's direction). New PO
direction supersedes it: introduce a "Tools" menu near the top of the page housing secondary/
settings-style features — PO explicitly named trip length (S15, not yet built), location + weather (S16,
not yet built, still blocked on PO list content), ignored items (S11), and "maybe" show/hide lists (S5).
Scoped with the same rigor as the S6/S7 redesign reopen per main's direction: full new AC above, developer
sanity check requested (in progress as of this note), tester testability check to follow once sprint 5's
in-flight formal S8-S12 pass concludes — deliberately not interrupting that active run to also draft a new
testability pass right now; scrum-master's sequencing call, flagged to main for override if desired.
Modeled as a new story that absorbs S5's/S11's relevant UI rather than reopening their rows directly
(scrum-master's call, per main's explicit either/or) — keeps both stories' current shipped/in-review AC
historically accurate and untouched while this is only a plan, especially since S11's original delivery is
still mid formal-test-execution right now. Three UX-detail questions resolved directly (delegated
authority, same level as prior S5/S7 edge-case calls, not escalated to PO): dropdown/panel (not modal)
reusing S5's existing interaction pattern; full replacement of S5's/S11's current standalone locations (not
an added shortcut); plain text "Tools" button in the header, no new icon asset. S5's "maybe" resolved to
yes for IA consistency. See QUESTIONS.md for the paper-trail entry. **Sequencing recommendation to main
(not yet locked):** sprint 6 = S17 only (container + relocation of S5/S11) as its own clean,
independently-testable slice; S15 (trip length) becomes sprint 7, once Tools actually exists for its UI to
live inside — mirrors the same clean-slice reasoning that split S15 out of sprint 5 originally, rather than
re-combining two different complexity flavors (a structural IA change vs. a new data-model feature) into
one sprint. Firm constraint regardless of final sequencing: no `script.js`/`index.html`/`style.css` edits
until sprint 5's formal S8-S12 Playwright pass concludes — don't move the target mid-run.

**Technical notes (S8/S10 defect from sprint 5 formal test pass, 2026-08-26):** Tester's formal
S8-S12 Playwright pass: **37/38 PASS** (S8 9/10, S9 7/7, S10 8/8, S11 6/6, S12 7/7). Full
regression baseline re-run clean: S1-S4 25/25, S13 12/12, S6/S7-v2 24/24, S14 8/8 — zero
collateral regression from sprint 5's changes to shared bulk-action/label code. One defect,
TC8.5: checking (or ignoring, S10) a temp item persists a stale entry into
`packing-state-v1`/`packing-ignored-items-v1` keyed by its ephemeral id, never cleaned up on
reload even though the temp item itself correctly vanishes — a genuine violation of S8's existing
"never written to any storage key" clause, not a new AC decision. Root cause (tester, read
directly from `script.js`): the checkbox `change` handler in `createItemRow()` is generic across
every item `source` and unconditionally calls `setChecked()`/`setIgnored()`, which persist
immediately; nothing ever prunes the entry afterward since temp items are never reconstructed
from storage on reload (unlike permanent items). Same root cause independently confirmed in S10's
ignored-state store — previously an open, non-blocking question from S10's own testability
review, now verified as a real, reproducible defect (not just theoretical — the temp-id scheme
guarantees no future collision, so impact is unbounded storage growth over the app's lifetime,
not a correctness/collision risk). Logged directly as an open defect against S8's row
(cross-referenced on S10's), not routed to main/PO — an implementation-completeness issue, same
handling as the S11 `.empty-state`/`.ignored-empty-state` collision developer caught during its
own sprint-5 regression pass. Separate, **not** a defect (tester scored Pass,
documentation-precision note only): S12's `setIgnored()` clears a flag by setting it to `false`
rather than deleting the key — functionally identical since `isIgnored()` checks truthiness; no
BACKLOG.md AC change needed since S12's row doesn't overclaim key deletion, left to tester's own
call whether test-plans/S12-unignore-item.md's wording needs tightening. **Sequencing (code-change
gate lifted 2026-08-26 — Tester's formal pass is done):** Developer fixes TC8.5 (and its S10
equivalent) first, small and well-scoped; then moves to S17 (Tools menu) implementation once the
developer sanity-check exchange on that story is settled. Sprint 5 stays open — S8-S12 remain `In
Review` — until this fix lands and Tester re-verifies TC8.5 specifically. Full repro
steps/raw output: test-plans/S8-add-temp-item.md (Defect section), test-plans/S10-ignore-item.md
(related-finding note).

**Technical notes (TC8.5 fix, developer, 2026-08-26):** Implemented and self-verified. Design
call (no on-disk record of a prior scrum-master ruling was found when this pickup started —
flagged to main; proceeded on the option that's actually required by S8's own unmodified AC
wording, "never written to any storage key," rather than a write-then-prune approach): temp
items (`source:'temp'`) are now kept out of the shared `state`/`ignoredState` objects entirely,
not written in and cleaned up later. `isChecked`/`setChecked`/`isIgnored`/`setIgnored` now take
the item object (not just its id) and branch on `item.source === 'temp'` — for temp items they
read/write `item.checked`/`item.ignored` directly on the in-memory item object instead of
touching `packing-state-v1`/`packing-ignored-items-v1` at all, so there is zero trace in either
key even *before* reload, not just after. All call sites updated (`isListFullyChecked`,
`isScopeFullyChecked`, `setAllChecked`, `createItemRow`'s checkbox/ignore handlers,
`refreshIgnoredPanel`'s filter + unignore handler) — same behavior as before for po/permanent
items, zero change to their code path. One consequence this surfaced, not previously documented
anywhere: S9's "Save" (promote-to-permanent) handler must now migrate a temp item's in-memory
`checked`/`ignored` value into the persisted stores at the moment `source` flips to
`'permanent'` — otherwise a checked-then-saved item would silently look unchecked again on the
next reload, a worse regression than TC8.5 itself. Added and verified (see below); no AC change
needed since S9's existing "behaves identically to an original PO item" clause already implies
this. Self-verified via a new dedicated script
(`c:\tmp\pw-test\vacking-tests-tc8.5-fix.js`, 6/6 pass): checked temp item leaves zero trace in
`packing-state-v1` pre-reload; ignored temp item leaves zero trace in
`packing-ignored-items-v1` pre-reload; both gone from storage post-reload too; original PO item
checked-state write-through/reload-persistence unaffected (regression check); a
checked-then-Saved temp item correctly stays checked after reload (the new S9-migration case).
Also re-ran tester's actual formal script, `c:\tmp\pw-test\vacking-tests-s8-s12-formal.js`:
**38/38 pass** (TC8.5 now passes; the S10-equivalent orphan-check `[INFO]` line now reads
`undefined`/`undefined` instead of `true`/`true`). Full regression baseline re-run also clean:
S1-S4 25/25, S13 12/12, S6/S7-v2 24/24, S14 8/8 — zero collateral regression from the
`isChecked`/`setChecked`/`isIgnored`/`setIgnored` signature change. Status intentionally left at
`In Review` on S8/S10 below — per the sequencing already agreed, this stays until Tester
formally re-verifies TC8.5 (and the S10 orphan) against the actual fix, not self-declared Done
by developer. Handing off to Tester/Scrum Master now; moving on to S17 implementation in the
meantime per main's sequencing.

**Design decision for the TC8.5 fix (scrum-master, 2026-08-26 — superseded same day, see
note below before reading this as current):** Developer's fix ticket carried an open fork —
keep temp items' checked/ignored state out of the shared `state`/`ignoredState` objects
entirely (Option A), vs. let them write in as today but prune temp-id entries immediately
before each object is persisted (Option B — note: labeled "prune pre-save" here originally;
main's later message relabels the *branch-on-item-object* approach as "Option B" and the
*prune-at-persist* approach as "Option A" — see superseding note, which uses main's labels).
Originally decided here: prune-at-persist, for a narrower blast radius (zero changes to any
existing read call site — checkbox render, S6/S7's label helpers, S11's panel — only the
`saveState()`/`saveIgnoredState()` persist functions would change, filtering out temp-id
entries immediately before each `localStorage.setItem()` call).

**Superseded, 2026-08-26 (main):** this decision and Developer's independent implementation
work raced against each other because of the stall — Developer read `BACKLOG.md` before this
note landed and, in good faith, built the other option: `isChecked`/`setChecked`/`isIgnored`/
`setIgnored` (and every call site: `isListFullyChecked`, `isScopeFullyChecked`, `setAllChecked`,
the ignored-items panel, `createItemRow`) now branch on `item.source === 'temp'` and keep a temp
item's checked/ignored value on the in-memory item object itself, never writing it into
`state`/`ignoredState` at all — plus a necessary S9 promotion-time migration step to carry that
in-memory value into the persisted stores at the moment a temp item is saved permanent (so a
checked-then-saved item doesn't silently revert to unchecked on reload). Self-verified: 6/6
targeted assertions plus a full regression re-run at 38/38, including TC8.5 itself now passing.
Main's call: **ship Developer's already-built, already-verified version as-is** — the
blast-radius cost this ticket's original reasoning was trying to avoid has already been paid
and proven safe by the regression pass, so reverting and rebuilding the prune-at-persist
version now would be pure rework with no remaining benefit. Recorded here transparently rather
than quietly rewritten to look like the original decision was followed — the paper trail should
show what actually happened (a good-faith parallel design fork caused by the stall, not a
one-sided override). Applies identically to S10's `packing-ignored-items-v1` equivalent (same
root cause, same fix, same code path).

**Technical notes (S17 implementation + self-verification, developer, 2026-08-26):** Implemented
exactly per the locked AC. `script.js`: `buildListPicker()` replaced with
`buildListPickerOptions(onVisibilityChange)`, returning just the `<ul class="list-picker-options">`
with no `<details>/<summary>` wrapper of its own (that wrapper - `.list-picker` - no longer
exists anywhere); new `buildToolsPanel(onVisibilityChange)` builds
`<details class="tools-panel"><summary>Tools</summary>` with two `.tools-subsection` children -
"Show/hide lists" (an `<h2>` heading + the relocated `<ul>`) and "Ignored items" (S11's
`buildIgnoredPanel()` output relocated verbatim, own `<summary>Ignored items</summary>` intact,
no redundant extra heading added on top of it since the summary already reads as this
sub-section's label). **Resolves Tester's testability-review open item on heading level:** `<h2>`
was chosen over `<h3>` specifically to avoid skipping a level - the page's only other heading is
`<h1>Packing List</h1>`, and S11's own ignored-content already uses `<h3>` one level down for its
internal per-list groupings (Clothes/Toiletries/Electronics), so `<h2>` keeps h1 > h2 (Tools
sub-section) > h3 (per-list group) consistent instead of jumping straight from h1 to h3.
`init()` now does `document.querySelector('header').appendChild(toolsPanel)`
instead of appending the old picker/ignored-panel into `#lists`. Auto-expand implemented as
net-new code in `refreshIgnoredPanel()` (a new `ignoredPanelDetails` module-level reference,
captured in `buildIgnoredPanel()`): whenever a refresh finds `anyIgnored === true`, forces
`ignoredPanelDetails.open = true`; deliberately never forces it back to `false` (a one-directional
nudge, not an auto-collapse, so it never fights a state the user set intentionally). `style.css`:
`header` is now `display:flex; justify-content:space-between; align-items:flex-start` so Tools
sits next to `<h1>`; `.tools-panel` added to the shared card-style selector alongside
`.packing-list`/`.ignored-panel` (same border/background/radius, S13 palette reused verbatim, no
new colors); `.tools-subsection`/`.tools-subsection h3` add sub-section spacing; the nested
`.ignored-panel` gets `background: var(--bg-page)` (one shade darker than the Tools card) purely
so it reads as a visually distinct sub-panel rather than a seam - still one of the 6 approved
palette values, nothing new. **Ratified, 2026-08-26 (main, on Tester's formal-pass flag,
TC17.11):** confirmed as a deliberate, sensible implementation call, not an open item needing
further review or PO escalation — a nested sub-panel reading visually distinct from the
top-level Tools card is normal UI hierarchy, it stays within the 6 approved S13 hexes, and it
changes no functionality. No further action needed; this note closes the item. "Not a modal" is
satisfied by construction (native `<details>`: no
backdrop element ever created, `position: static` always, page stays interactive/scrollable
outside the panel) rather than by extra code - confirmed via computed style, not just visual
inspection. Self-verified with a new dedicated script,
`c:\tmp\pw-test\vacking-tests-s17.js`: **19/19 pass** - header placement + old-locations-removed,
plain-text "Tools" trigger, open/close toggle (default collapsed), the not-a-modal structural
checks, both sub-sections' exact shape (no nested disclosure under "Show/hide lists"; verbatim
`<summary>`/`<details>` under "Ignored items"), one-click reveal of the checkboxes, S5's
visibility-toggle behavior/persistence unchanged from the new location, S10's checked-state
independence unchanged, **S7's hidden-list label-exclusion regression re-proven through the
relocated toggle** (old TC7.6's scenario, new location), **S11's "shows ignored items from a
hidden list" regression re-proven through the relocated toggle** (old TC11.4's scenario, new
location), auto-expand firing and surviving a Tools close/reopen cycle, unignore's exact-position
guarantee (checked via the row's own `hidden` property directly, not `.isHidden()`, since
Playwright's `.isHidden()` also reflects the *list's* separate S5 hidden state and would
conflate the two), reload persistence (Tools' own open state is not persisted, matching S5's/
S11's pre-S17 precedent; relocated visibility/checked state is), and S2's list-collapse
independence from Tools. Zero console/pageerror throughout. Full regression baseline: `vacking-
tests.js` (S1-S4) 25/25 and `vacking-tests-s14.js` 8/8 both fully clean (neither touches the
relocated controls); `vacking-tests-tc8.5-fix.js` 6/6 clean (confirms zero interaction between
this story and the TC8.5 fix). **Expected, intentional breakage - not a regression:**
`vacking-tests-s13.js` (TC13.12's regression re-run) and `vacking-tests-s6-s7-v2.js` (from TC7.6
onward) both fail on `locator('details.list-picker')` timeouts, and `vacking-tests-s8-s12-
formal.js` fails trying to click the ignored panel's `<summary>` directly - all three are stale
selectors assuming the old standalone locations, which the AC explicitly requires removing (S17's
own "one home, not two" rule). `vacking-tests-s6-s7-v2.js` gets to TC7.5 clean first (24
assertions covering the exact-same checked-state/label logic these later TCs also exercise,
just without touching the picker) before hitting the expected wall, and `vacking-tests-s17.js`'s
S17.10/S17.11 independently re-verify those specific TCs' underlying scenarios through the new
location - so this is confirmed to be a selector-staleness issue, not an actual functional
regression, same handling as S6/S7's CR invalidating TC6.1/TC7.1 previously. Tester will need
updated selectors for anything touching the relocated controls when writing S17's formal test
plan (flagged directly to Scrum Master/Tester already). Status set to `In Review` (not `Done`) -
per the established pattern, that's Tester's formal pass to grant, not developer
self-declaration.

**Technical notes (sprint 5, developer follow-up confirmations, 2026-08-26):**
Answered the 5 items tester's testability check surfaced (all folded into the
S8-S12 rows above): duplicate names allowed, no validation, with a data-safety
note independent of that UX call — temp item ids are generated independently of
the `slugify(name)` scheme used for hardcoded PO items, so a same-named temp
item can never collide with/overwrite an existing item's checked-state entry;
empty/whitespace-only name is a trim-and-silent-no-op on "Add" (no new
validation-feedback UI, matches the app's existing minimal-messaging
precedent); S9 promotion cleanup confirmed complete (elements removed outright
via targeted row update, not hidden, nothing to resurface); S11 confirmed
buildable exactly as stated (ignored-state fully independent of
`visibleListIds`); S12's exact-position guarantee confirmed for free (ignore
only toggles `hidden` in place, node never moves). Also confirmed both
regression-scope items tester flagged: S13's palette will be applied explicitly
to every new element (not relying on `color-scheme: dark`'s UA defaults alone) —
add-item `<input>` gets the existing `--bg-card`/`--border`/`--text` custom
properties, Save/Ignore/Unignore are plain `<button>`s that inherit existing
accent styling for free, the ignored-items view reuses the same card-panel
treatment as `.list-picker`/`.packing-list`; and all new per-item controls are
confirmed descendants of each list's `<details>`, so S2 collapse contains them
for free, no extra code. No blockers — ready to implement.

**Technical notes (sprint 5, developer sanity check, 2026-08-26):** Biggest
architectural step so far — first time items get added/removed post-render, not
just mutated in place — but the sprint-1 reserved fields hold up. Refinements
approved (technical/architecture-level, decided directly, no product impact):
temp/permanent items live in the SAME `list.items` array as PO items (tagged by
`source`), not a parallel array — means S6/S7's bulk controls and their dynamic
labels automatically include temp/permanent items for free, zero code changes
there, since they already iterate "every item in `list.items`." `ignored` modeled
as its own persisted state object keyed by listId+itemId (`packing-ignored-items-v1`),
parallel to the existing checked-state store, not a static boolean on the item
definition — cleaner shape, same "separate concerns, separate keys" pattern as
S5/S6/S7, zero migration risk. New storage keys, none touching existing
`packing-state-v1`/`packing-visible-lists-v1`: `packing-permanent-items-v1` (S9,
array of `{listId, id, name}`), `packing-ignored-items-v1` (S10, `{listId:
{itemId: true}}`), `packing-trip-length-v1` (S15, plain number). S15's
`scalesWithTripLength:true` flag is hardcoded in the list definitions (underwear
and socks only), orthogonal to `source`/`ignored`. S15 row ids are stable and
positional (`socks-1`..`socks-N`); shrink removes the highest-numbered rows in
place, growth adds new unchecked ones — no full rebuild either direction.
Three decisions surfaced during this sanity check were resolved by scrum-master
directly (see QUESTIONS.md): S10/S6/S7 ignored-item exclusion, S15's default
trip length (7), and S15's UI treatment (N rows, confirmed per developer's own
recommendation against the AC's already-delegated call). Estimate: largest sprint
so far by a clear margin — S8-S12 together are a moderate-to-large step up from
S6/S7 (first post-init DOM add/remove); S15 is a further, separate moderate lift
on top given the recalculation/state-continuity design. No blockers, but
developer flagged this needs a real testability pass given the surface area.
Sequencing note: developer suggested (not insisting) splitting S8-S12 and S15
into two sprints given combined size — relayed to main for a sequencing call
since main explicitly directed folding S15 into this sprint. **Resolved
2026-08-26: main agreed with developer's risk read — sprint 5 = S8-S12 only;
S15 moves to sprint 6 (Sprint Assigned updated in its row above).** Rationale
(main): better to keep each slice clean and testable than combine for momentum,
especially on the first sprint where items get added/removed dynamically rather
than just mutated.

**Technical notes (sprint 5, tester testability check, 2026-08-26):** All 6
stories (as originally scoped, before the split above) confirmed testable; one
test-plan file per story drafted: test-plans/S8-add-temp-item.md (10 TCs),
S9-save-permanent-item.md (7 TCs), S10-ignore-item.md (8 TCs),
S11-view-ignored-items.md (6 TCs), S12-unignore-item.md (7 TCs),
S15-trip-length-auto-quantity.md (10 TCs) — all placeholders pending
implementation, same as every prior sprint's draft phase. Tester independently
flagged the same S10/S6-S7 exclusion question developer had already surfaced and
scrum-master had already resolved (see QUESTIONS.md and S10's AC above) —
confirms the "exclude ignored items" answer independently; TC10.6 to be updated
to that firm expected value. Tester also flagged a real tradeoff on S15's
already-decided "N rows" UI treatment: under N rows, does a shrink discard
checked state (answer: no — same non-rendered-item tolerance as hidden/ignored
items, state reappears on regrow, per developer's own design) and does growth
correctly trigger a label recompute (answer: yes, now spelled out as S15's 4th
recompute trigger above) — since S15 is now sprint 6, this gets a fresh
confirmation at that sprint's sanity check rather than being re-litigated now.
Smaller open items, all developer-implementation-level, to be confirmed before
sprint 5 (S8-S12) locks: S8/S9 id-collision handling (typed name matching an
existing item), S8 empty/whitespace-name rejection, S9 whether the temp-vs-
permanent visual marker fully disappears post-promotion, S11 whether the
ignored-items view respects S5's list-visibility filter or shows everything
regardless, S12 whether an unignored item returns to its exact original
position (flagged as a real regression risk against S1's exact-order AC).
Regression checks tester wants covered this sprint: S1's exact 34-item
list/order stays intact; S4's `packing-state-v1` schema stays backward-
compatible (no migration needed); S5 visibility filtering keeps working on
lists containing temp/permanent/ignored items; S13's dark palette must extend
to every new element sprint 5 introduces (add-item input, promote/ignore/
unignore controls, ignored-items view) — otherwise unstyled light-mode form
controls would sit on the dark theme, a real visual regression despite S13
itself staying Done; S2 collapse behavior — confirm new per-item controls live
inside each list's `<details>` (so collapsing hides them too) intentionally.

**Technical notes (sprint 4, developer sanity check + tester testability check, 2026-08-26):**
*S6/S7:* Developer confirmed the dynamic label genuinely needs live recompute logic (not
something the existing architecture handles for free) — purely additive/derived UI state,
no persistence-format change, zero risk to S1-S5. Plan: a small helper answering "are all
items in [scope] currently checked?" against the existing `state` object, a DOM reference
per button (same pattern as the existing `sectionsByListId` map), invoked from the three
event sources now captured in each story's AC above. Terminology sweep confirmed fully
covered by the button rework alone — developer grepped `script.js`/`index.html` and found
the *only* user-facing "check" text anywhere today is the 4 button labels themselves being
replaced; no separate audit needed. Estimate: small-to-medium, roughly comparable to S5.
Tester's testability check confirms both reworked test plans (test-plans/S6*.md, 10 TCs;
test-plans/S7*.md, 12 TCs) are ready, including a dedicated TC for the recompute-after-
individual-item-click behavior (S6 TC6.5; S7 TC7.9/7.10) and one genuinely new case for S7
(TC7.6: a hidden list must be excluded from the label's own "is everything checked"
computation, not just from the click's effect — stricter than the old design). AC stands as
literally written (label must reflect current state at all times) — recompute wiring is an
implementation completeness question for developer, not an AC relaxation.

*S14:* Developer pulled up veather's actual `manifest.json` to confirm the real technique:
an `icons` array with two `data:image/svg+xml` URIs (192x192 and 512x512), each a
100x100-viewBox SVG (solid `<rect>` background + centered `<text>` emoji, minimally
percent-encoded), `background_color`/`theme_color` both `#1a1a1a`. One deviation from
veather's own precedent, not a blocker: veather has no `apple-touch-icon` tag, so that part
of our AC is new rather than copied — developer's plan is to reuse the same SVG data URI for
it (consistent with the PNG fallback already being deferred). Estimate: tiny, smaller than
S13. Tester's testability check: test-plans/S14-manifest-icon.md drafted (8 TCs) — manifest
validity, exact `#1a1a1a` values, exact 🧳 in the SVG, required `<link>` tags, no-build-step/
no-new-binary-asset check, full regression re-run. Verifying `manifest.json` via direct
`fs` read rather than in-page `fetch()`, avoiding the `file://` fetch-reliability issue
flagged back at S1. Two minor open schema details (exact `icons[].sizes` convention, exact
`apple-touch-icon` href target) are developer-implementation-level, already covered by
developer's stated plan above — not blocking, same pattern as S13.

No blockers from either developer or tester. Ready to lock.

**Technical notes (S6/S7 change request + S14-S16 new stories, relayed by main, 2026-08-26):**
New PO requirements/CRs came in while S13 was mid-lock-in; per main's instruction, none of
these interrupted S13 — logged here for the next planning cycle.

*CR on S6/S7 (reopen):* PO wants the two-button "Check all"/"Uncheck all" design (both
per-list and global) merged into a single dynamic button per control, label driven by
current state ("Deselect all" if fully selected, else "Select all"), and "check"/"uncheck"
replaced with "select"/"deselect" in user-facing text generally. This invalidates
TC6.1/TC7.1 (which assert 6 and 2 distinct controls respectively) and likely other TCs
referencing the old two-button semantics — test-plans/S6* and S7* both need a fresh
developer sanity check + tester testability pass, not a quick patch, same rigor as an
original story. Also in scope: audit all user-facing UI text app-wide for the word "check"
and swap to "select" terminology (excludes non-user-facing things like the
`packing-state-v1` key name or `<input type="checkbox">`'s HTML semantics); S3's checkbox
widget itself isn't changing structurally, just wording if "check" appears in its copy.

*S14 (manifest/icon):* straightforward, low-risk, independent of everything else; pairs
naturally with S13 since `theme_color`/`background_color` reuse S13's `#1a1a1a`. Sibling
project `veather/manifest.json` has a reusable working technique (confirmed by developer,
2026-08-26): icon embedded as an inline SVG data-URI (emoji rendered as centered SVG
`<text>` over a solid `<rect>` background) — no build step/image tooling needed. Same
technique works for our suitcase emoji, just swap the emoji character; veather's example
already uses `#1a1a1a` for `background_color`/`theme_color`, matching our S13 palette, so
no color translation needed either.

*S15 (trip-length auto-quantity):* will likely need a developer data-model sanity check
before commitment — current item shape is just `{id, name}` (plus reserved `source`/
`ignored` fields per sprint-1 notes), no quantity concept yet; also note a UI-treatment
ambiguity (single item with a quantity badge vs. N individual checkable rows) that needs a
decision at that sprint's planning.

*S16 (weather-based recommendations):* still not ready to scope or estimate — blocked on PO
supplying actual list content; main will ping the team when ready. Resolved (PO, via main,
2026-08-26): domestic (US) coverage is fine for now, no international travel planned — see
QUESTIONS.md and the design constraint folded into the AC above. Sibling project
`veather/veather.html` (~lines 944-1080) has reusable working fetch-based code for the
US-only path — geocoding via OpenStreetMap Nominatim (`countrycodes=us` hardcoded), forecast
via api.weather.gov, both free/keyless — safe to build against directly now, but wrap it in
one small "get forecast for destination"-type function per the PO's flexibility constraint
rather than calling Nominatim/NWS from multiple call sites, so a future worldwide provider
swap (e.g. open-meteo.com) stays a localized change. This is forward-looking guidance for
whenever S16 is actually picked up — no action needed now, still parked on missing list
content.

**Scrum-master sequencing — approved by main, 2026-08-26 (updated same day):** Sprint 3
finished S13; sprint 4 finished S6/S7 reopen + S14. Sprint 5 = S8-S12 only (item lifecycle,
bigger data-model lift). **Update:** originally planned to fold S15 in alongside sprint 5's
data-model work, but developer's sprint-5 sanity check flagged this as the largest
combined lift yet with a genuinely different flavor of complexity (dynamic row
count/recalculation vs. add/flag/hide); main agreed with the risk read and split it —
S15 now gets its own sprint 6, planned separately with its own sanity check + testability
check. S16 stays parked in Backlog until PO supplies content. Each sprint still goes
through the usual developer sanity check + tester testability check before formal lock,
same as sprints 1-4.

**Technical notes (S13 dark color scheme, relaying new PO requirement via main, 2026-08-25):**
Palette sourced verbatim from the PO's sibling projects for visual consistency —
`vapanese/style.css` and `veather/color-palette.html` — do not invent new colors.
Decision (main, within orchestrator authority, not escalated to PO): dark-only, no
light/dark toggle; PO's ask was "a dark color scheme," and a toggle (as vapanese
implements) is more than what was requested. Sprint sequencing note (scrum-master
judgment): slotted S13 ahead of S8-S12 — it's a visual/CSS pass over *existing* UI
only and lower risk to do before S8-S12 adds more elements that would otherwise
need re-touching for dark mode afterward.

**Technical notes (S13, developer's sprint 3 sanity check, 2026-08-26):** Ran actual
WCAG contrast-ratio math against current `style.css`, not just eyeballing. No
feasibility concerns, zero risk to S1-S12 — pure CSS pass, no HTML/JS changes.
Planned approach (developer's call): CSS custom properties in `:root`
(`--bg-page`, `--bg-card`, `--border`, `--text`, `--text-muted`, `--accent`)
referenced via `var()` instead of repeating hex values. Catch found and folded into
the AC above: `style.css:2` currently sets `color-scheme: light dark;`, which is
why the app has no explicit body color/background today (silently follows OS
preference via UA defaults) — must change to `color-scheme: dark;` or native
checkboxes could still render per OS light-mode UA styling against the forced dark
palette. Contrast findings (WCAG AA normal-text floor 4.5:1, UI-boundary floor
3:1): body text `#ddd` ~12.8:1 on `#1a1a1a` / ~10.6:1 on `#2a2a2a` (excellent);
accent `#4da6ff` ~6.8:1 / ~5.6:1 (passes AA); muted `#999` ~6.1:1 on `#1a1a1a` /
~5.05:1 on `#2a2a2a` (passes AA, not AAA — fine for secondary text); checked-item
dim treatment (`opacity: 0.55` on `#ddd` text over `#2a2a2a`) resolves to an
effective ~`#8c8c8c`, only ~4.27:1 — just under the AA floor, confirmed the concern
that prompted this sanity check. Fix (approved, in AC above): checked-item text
color set directly to `#999` instead of opacity, kept with `line-through` — ~5.05:1
passes AA and reuses an existing palette color rather than inventing a new dim
shade. Border range `#444`–`#555` both land under the 3:1 UI-boundary guideline
against these backgrounds (common/deliberate for subtle dark-UI borders, not
treated as a defect) — developer recommended pinning to the single lighter value
`#555` everywhere rather than leaving an ambiguous range; approved, reflected in AC
above. Estimate: small/low complexity, single-session CSS-only pass (~116 lines in
`style.css` today), comparable to or smaller than S2's effort. No blockers —
developer ready to implement once AC is locked.

**Technical notes (from developer, sprint 1 sanity check, 2026-08-24):** Model data
as an array of lists (`{id, name, items:[{id, name}]}`), render via loop rather than
bespoke per-list markup. Give every item a stable string id; store checked/ignored
state keyed by item id in a state object separate from static item definitions
(avoids index-based state breaking when S8/S9 insert temp/permanent items). Reserve
(don't build yet) a `source: 'po'|'temp'|'permanent'` field and an `ignored` boolean
on the item shape now so S5-S12 bolt on without a rewrite. No user-facing or
estimate impact on S1-S4. Implementation detail (developer's call, not a product
decision): native `<details>/<summary>` for collapsible lists, real
`<input type="checkbox">` for items — free keyboard/screen-reader support.

**Technical notes (sprint 2, from developer's S5-S7 review, 2026-08-24):** S5's
selected/visible-lists value stored under its own localStorage key
(`packing-visible-lists-v1`, plain array of visible list ids) rather than nested
into the existing `packing-state-v1` checked-state blob — keeps "what's checked"
and "what's shown" independent, no migration risk. Missing key defaults to all 3
visible (backward compatible, no explicit first-run logic needed). Regression risk
caught and fixed: the existing `render()` unconditionally rebuilds the whole DOM
and forces every `<details>` open — calling it again from S6/S7's bulk-action
handlers would silently re-expand any list the user had collapsed (S2 regression).
Fix: bulk actions update existing checkbox DOM nodes' `.checked` in place instead
of calling `render()` again — no new persisted state, no collapse-state tracking
needed. Markup: developer independently chose a checkbox-panel dropdown (matches
main's steer above) — tester should plan individual checkbox clicks in Playwright,
not `selectOption`/ctrl-click semantics.

**Status values:** `Not Started` / `In Progress` / `Blocked` / `In Review` / `Done`

**Notes:**
- Every story needs testable acceptance criteria before it can be committed to a sprint.
- Blocked stories should reference the relevant entry in QUESTIONS.md.
