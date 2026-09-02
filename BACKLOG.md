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
2. **S24** — custom lists. AC locked, developer sanity check done (the dynamic-`LISTS`
   architectural question), tester testability check done, no blockers. **Also implemented and
   self-verified alongside S26/S27, 2026-08-31** — now `In Review`, same as S26/S27; awaiting
   Tester's formal pass, not awaiting implementation start.
3. **S28 + S29 (NEW, inserted 2026-08-31)** — delete-a-whole-list + permanently-purge-an-item-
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
   temp-item-unreachability claim) — not yet sanity-checked or testability-checked, next new-
   planning item once S24/S26/S27's formal Tester pass clears (implementation doesn't need to
   wait on that pass, only this story's own planning attention does, same as every prior sprint).
4. **S25** — rename a custom list (**narrowed 2026-08-31** — the "delete" half of this story's
   original "rename or delete" scope is now superseded by S28's generic any-list delete
   mechanism, which explicitly covers custom lists too; S25 going forward is rename-only, see
   S25's own row). Directly behind S24/S28/S29 (only meaningful once S24 ships) — elevated from
   "parked backlog candidate" to a confirmed queue position by the PO's original order; not yet
   scoped with full AC — needs its own AC/sanity-check/testability-check pass before it can lock,
   same rigor as every other story, once its turn comes.
5. **S23** — bulk Tools controls (select/deselect-all lists, unignore-all, restore-all). AC
   locked, tester testability check done. **Developer sanity check confirmed NOT done, 2026-08-26**
   (Developer checked their own record directly rather than assume — traced every sanity check
   actually performed this session and S23 isn't among them; S23's row itself only cites main's
   own direct `script.js` investigation, never a developer citation, unlike S24's row) — genuinely
   outstanding, not a logging gap. Was originally sequenced first (right after S16) but the PO's
   confirmed order moves it behind S24/S25; the real sanity check happens when S23's turn comes
   up, not before.
6. **S15** — trip-length auto-quantity. Flagged directly by the PO as long-neglected and
   worth attention — parked since sprint 4's split-out, never picked back up. Needs a fresh
   sanity-check + testability-check round before locking (the sprint-5-era decisions in its
   row are old context, not a substitute for re-confirming at pickup time, per the standing
   guidance already in this doc's Resume Notes).
7. **S22** — group the "Show/hide lists" picker by category. Explicitly optional per the PO
   — last in the queue, first to drop if time runs out. Still just a backlog candidate, no
   AC drafted.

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
| S15 | As a user, I want to specify my trip length in days, so that the app can auto-calculate quantities for items that scale with trip length (e.g. underwear, socks). | User can input/select a trip length in days somewhere in the UI; **default 7 (one week) before the user sets a value** (resolved 2026-08-26, see QUESTIONS.md — avoids rendering zero rows on first load); persists via a new `packing-trip-length-v1` localStorage key (plain number) across reloads. Items flagged `scalesWithTripLength:true` (hardcoded in the list definitions — underwear and socks only) render as **N individual checkable rows** (one per day, e.g. `socks-1`..`socks-N`), not a single item with a quantity badge — **resolved 2026-08-26** (developer's call per original AC): preserves partial-progress tracking (e.g. "3 of 5 pairs packed"), reuses 100% of existing per-item infrastructure (checkbox, bulk actions, ignore) at zero marginal cost. All other current MVP items (shirts, pants, shorts, hoodie, shoes; all toiletries; all electronics) remain fixed quantity, a single row, unaffected. Changing trip length recalculates immediately, no reload: shrinking removes the highest-numbered rows in place, growing adds new unchecked rows; a row's prior checked value reappears automatically if trip length shrinks then grows back to a prior length (relies on checked-state storage's existing tolerance for currently-not-rendered items, same property already exercised by S5/S10's hide mechanics). Trip-length changes are a 4th recompute trigger for a scaling list's S6/S7 dynamic label (rows added/removed by a trip-length change must recompute that list's — and the global — "is everything checked" label, not just the existing item-checkbox/bulk-click/visibility triggers). | Not Started | 6 |
| S16 | As a user, I want weather-based packing recommendations, so that I get list suggestions relevant to my destination's weather. | **Content delivered 2026-08-26 — unblocked, full AC below supersedes the placeholder scope note beneath it.** Scope confirmed by PO: **domestic (US) destinations only for now** — app looks up weather at a user-specified US destination via a client-side, keyless call using veather's proven pattern (OpenStreetMap Nominatim geocoding + api.weather.gov forecast), behind a single small abstraction function (PO-mandated design constraint, unchanged) so a future worldwide-provider swap stays localized. Three new list entries in `LISTS` (content in BACKLOG.md's "Current List Contents" above), each flagged `weatherTriggered: true` (new list-level field, parallel in spirit to S15's item-level `scalesWithTripLength`): **RAIN**, **COLD**, **SNOW** (Snow's content is Cold's 7 items + Snow's own 4 unique after dedup = 11, hardcoded literally — no runtime composition engine, per PO's explicit simplification instruction; same content-authoring approach as S21's Skiing). **Destination input + fetch:** a text input lives inside S17's reserved "Location & weather" Tools sub-section (this is what finally builds that reserved slot out); destination persists in a new `packing-destination-v1` string key (separate concern, separate key, same pattern as every prior storage decision). **Sub-section position locked by PO, 2026-08-26 (relayed to Developer directly by main since this is being actively built):** "Location & weather" is the 2nd sub-section, immediately after "Show/hide lists" and before "Ignored items" — not appended after Ignored/Deleted/Reset as originally assumed when this slot was merely reserved-but-unpositioned (see S17's row for the full locked order and the resulting position shift for the three sub-sections after it). A fetch runs automatically whenever the destination changes (**resolved 2026-08-26, tester/main: on blur, not per-keystroke** — avoids a fetch-per-character storm) and once on page load if a destination is already saved (so a returning user gets auto-show without re-typing) — no manual "refresh" button required for MVP (developer's call whether to add one anyway, non-blocking). On fetch failure (network down, geocoding finds nothing, etc.): no auto-show fires, silently — logged via **`console.warn`, not `console.error`** (resolved 2026-08-26, tester/main: preserves this app's established zero-`console.error`-events convention, which every prior formal test pass has asserted against), no user-facing error UI, consistent with this app's existing minimal-messaging precedent (S8's empty-name no-op). **Trigger definitions — resolved 2026-08-26 (developer's sanity check, confirmed against real live `api.weather.gov` payloads from two locations, not guessed):** "rainy day" and "snow day" are classified by text-matching `(period.shortForecast + ' ' + period.detailedForecast).toLowerCase()` against `/rain|shower/i` (rain) and `/snow|flurr|blizzard/i` (snow) respectively — confirmed as exactly what veather's own shipped code does for this same classification. **`probabilityOfPrecipitation.value` is explicitly NOT the trigger signal** — verified against real data that it doesn't cleanly separate rain from non-rain days (a "Mostly Sunny" day showed 4-14%, a "Slight Chance Rain Showers" night showed exactly 15%, a "Chance Showers And Thunderstorms" day showed 40% — no clean threshold exists); fine to still surface the number for display/UI purposes if desired, just never as the boolean trigger. "Cold day" is any forecast day whose high temperature is 32°F or below (reads "doesn't get above 32°F" literally — 32 itself counts) — **critical implementation detail, required not optional (developer's sanity check, a genuine load-bearing catch):** NWS forecast periods alternate day/night (e.g. "Thursday" then "Thursday Night", distinguished by `isDaytime: true/false`), and a night period's `temperature` field is that night's LOW, not a day's high — Cold's trigger evaluation MUST filter to `isDaytime === true` periods specifically, or a mild day with a cold overnight low could incorrectly trigger Cold (or vice versa). **Rain/Snow's own trigger evaluation, by contrast, checks every period regardless of `isDaytime`** (developer's own implementation call, adopted as non-blocking) — day and night precipitation both reasonably answer "should I pack rain/snow gear," and it's simpler than adding a day-only filter that only Cold strictly needs. **Auto-show mechanism — decided directly, reuses 100% of S5's existing visibility infrastructure, zero new visibility architecture:** a weather list's checkbox in the "Show/hide lists" picker is not a separate control from any other list's — when a forecast fetch completes and finds a trigger condition true, the app calls the exact same visibility-change path a manual checkbox click already uses (adds the list id to `visibleListIds` if not already present, persists via the existing `packing-visible-lists-v1` key, ticks the checkbox). **Real, necessary refactor identified by developer's sanity check, required not optional (same shape of gap S18's `deleteItem`/`updateRowHidden` extraction hit):** today this logic is a private closure defined inline inside `init()`, wired only to the picker's own checkboxes — there is no existing shared, callable path yet. Must be promoted to a named function, e.g. `setListVisible(listId, visible)`, encapsulating the push/splice-`visibleListIds` + save + flip-`section.hidden` + update-empty-state/global-label sequence, called from both the picker checkbox's own change handler and the new weather-trigger evaluation code. Also needs a new `visibilityCheckboxesByListId` map (parallel to `itemRowsByListId`), populated when each picker checkbox is built in `buildListPickerOptions()`, since no DOM reference to those checkboxes is retained anywhere today — `setListVisible` needs it to flip `.checked` on the right checkbox from outside that checkbox's own change event. Confirmed no persistence-timing race between the manual-toggle and auto-show paths (JS is single-threaded; both funnel through the one shared function mutating/saving the same live array) — a settled non-issue, not something implementation needs to guard against. **One-directional nudge, exactly like S17's `anyIgnored`/`anyDeleted` auto-expand precedent:** auto-show only ever adds a weather list to `visibleListIds`, never removes one, even if a later re-fetch finds the trigger no longer true — "don't fight the user" applies here identically to the panel-auto-expand precedent it's modeled on; a user can always manually uncheck a weather list themselves, same as any other list. **Cold/Snow suppression, resolved per PO's own suggestion:** when evaluating triggers, if Snow's condition is true, skip auto-triggering Cold's checkbox specifically (Snow's content is already a superset, so auto-showing both is redundant clutter) — but this only ever suppresses the *auto-trigger*, never touches Cold's checkbox if it's already checked for any reason (manual click or an earlier auto-trigger), consistent with the one-directional "never remove" rule above. Weather lists are ordinary, always-manually-toggleable picker entries regardless of fetch/trigger state — a user can check Rain anytime for planning purposes even with no destination set; the weather engine, when data exists, additionally may auto-check, never gates or restricts manual toggling. **Default-visibility fallback, decided directly (necessary architecture consequence, not optional):** `loadVisibleListIds()` has three synthesized-default branches today (missing key, JSON parse failure, parsed-but-not-an-array), all currently returning "all list ids" — **generalized per developer's sanity-check finding: the `weatherTriggered`-exclusion applies to all three branches consistently, not just the literal missing-key case** (the same "no rhyme or reason to force-show" logic applies equally to a corrupted/malformed stored value as to a genuinely-missing one). Every other (static/activity) list keeps defaulting to visible, unchanged, in all three branches. **Factory Reset (S20) amendment, decided directly, small addendum to already-Done AC, not a reopen of S20's status:** Factory Reset also clears the new `packing-destination-v1` key, consistent with its existing "back to exactly the pristine first-load state" philosophy — same cross-reference pattern S10 used to additively extend S6/S7 without reopening them. **Partial implementation checkpoint, 2026-08-26 (developer):** Rain/Cold/Snow list entries added to `LISTS` with `weatherTriggered: true`, and `loadVisibleListIds()`'s default-fallback now correctly excludes them via a new `defaultVisibleListIds()` helper (verified directly in `script.js`). Destination input, forecast fetch, trigger evaluation, and the `setListVisible` refactor are still to come — developer deliberately stopped here at a clean, self-verified checkpoint rather than starting the riskier fetch/UI work without room to finish it clean. **Formal pass 2026-08-26: 18/18 PASS, zero defects** — independently confirmed developer's 20/20 self-verification via Tester's own separately-written script; both flagged risks (TC16.7's dismissal-tracking one-directional guarantee, TC16.12's Chromium-console.error filtering) were correctly built into the test script before running, not discovered as surprises mid-run. Full regression re-run clean: 208/208 total, including a fallout fix on TC19.1 (was hardcoded to assert "Deleted items" as the literal 3rd sub-section; now asserts its position relative to "Ignored items" instead, so a future reorder can't break it the same way again). **Post-closure defect, 2026-08-26 (real PO usability report, root-caused by main directly against `script.js`):** the destination input's blur-triggered design is correct and intentional per the locked AC (avoids a fetch-per-keystroke storm) — but the input listens for the native `change` event only, with no keydown handler for Enter and no `<form>` wrapper, so pressing Enter after typing is a dead key: does nothing, no fetch, no visible feedback. Not an AC gap (blur-triggering was always the design), a missing-event-handler bug — most users expect Enter to commit a search/destination-style input. **Small, well-scoped fix, routed directly to Developer as a quick fix rather than a fresh sanity-check/testability-check cycle (scrum-master's call, same tier as the "chap stick" quick-fix precedent):** add a `keydown` listener for Enter on the input that calls `input.blur()`, reusing the existing `change` handler verbatim rather than duplicating the commit logic in two places. Zero new persisted state, zero architectural risk, the existing blur-triggered path is completely unchanged — this only adds a second path to the same outcome. Lightweight test-plan update (one new TC in test-plans/S16-weather-recommendations.md) rather than a full re-run, per the same proportionality. | Done | 9 |
| S17 | As a user, I want a "Tools" menu near the top of the page that gathers secondary/settings-style features (show/hide lists, ignored items, and — once built — trip length and weather), so that the main packing-list UI stays clean and these features are easy to find instead of buried at the bottom of the page. | **New/re-scoped story, 2026-08-26 — supersedes the narrower "auto-expand ignored panel" fix logged earlier today (see QUESTIONS.md); this is now the resolution to that PO discoverability report.** A single "Tools" button lives in the page header, near the `<h1>` title (top of page, not bottom), always visible regardless of list collapse/visibility state. Clicking "Tools" toggles a dropdown panel open/closed, reusing the exact same open/close interaction already established by S5's existing checkbox-panel dropdown — not a new modal-overlay pattern, keeping the app's existing plain-HTML/CSS/JS interaction vocabulary consistent (resolved directly, delegated UX-detail authority, not escalated). **"Not a modal" made concrete (main, 2026-08-26, resolving tester's testability-review item 4):** no full-viewport backdrop/overlay element is added; page content outside the panel remains clickable/scrollable while the panel is open (no focus trap); the panel sits in normal document flow anchored near the header, not `position: fixed` centered on the viewport — an objective structural check, not a visual judgment call. The Tools panel is structured as labeled sub-sections (a heading plus that sub-section's existing content each), not a flat control list — establishes the container pattern S15/S16 slot into later without re-architecting Tools itself. At launch, Tools contains exactly two sub-sections: **"Show/hide lists"** — S5's existing checkbox-panel list-picker content, relocated here (same behavior/persistence, `packing-visible-lists-v1` unaffected), removed from its current standalone top-of-page position — Tools is its only home now, not a second entry point alongside the old one (resolves PO's "maybe" to yes, for information-architecture consistency — splitting secondary controls between Tools and a separate location would undercut the PO's stated "keep the main UI clean" goal). **Relocation scope corrected (main, 2026-08-26, resolving tester's testability-review item 1 — supersedes "verbatim" below):** only the reusable checkbox `<ul>` content moves into this sub-section — S5's own `<details>`/`<summary>Show lists</summary>` disclosure wrapper does NOT come along; Tools' own open/close state is the only collapse layer here now. Opening Tools reveals the checkboxes directly in one click, not two — a redundant nested "Show lists" trigger directly under a "Show/hide lists" heading would read as a bug and undercut this story's own discoverability goal. And **"Ignored items"** — S11's existing ignored-items panel, relocated here verbatim (same markup/behavior/persistence, `packing-ignored-items-v1` unaffected, S12's unignore mechanics and exact-position guarantee unaffected), removed from its current standalone bottom-of-page position, same "one home, not two" rule. (Unlike "Show/hide lists" above, "Ignored items" genuinely does keep its own inner `<details>`/`.open` state — that's what the auto-expand behavior below toggles.) Adds auto-expand-when-non-empty behavior (`anyIgnored` reused to set `.open`) so opening Tools for any reason surfaces ignored items automatically if there are any — **wording correction, 2026-08-26 (developer's S17 sanity check):** this is net-new code, not a relocation of already-shipped behavior. S11's original delivery defaults collapsed with no auto-expand (see S11's own row/AC, shipped and now mid formal-test-execution as-is); the earlier-logged narrow auto-expand fix (see QUESTIONS.md, marked Superseded) was *decided* but never actually *built* before being folded into this larger story. This is where that decision first lands in code, alongside the relocation — not a carry-over of existing behavior. Tools button is a plain text button labeled "Tools," no new icon/image asset (consistent with the app's zero-build-step, no-new-dependency precedent to date); S13's dark palette applies to the button and panel exactly as it already does to S5's current dropdown — reuse, no new colors. Reserved (not built yet) sub-sections for **"Trip length"** (S15) and **"Location & weather"** (S16) will be added by their own future stories using this same sub-section container pattern — no placeholder/stub UI required now for content that doesn't exist yet. **Final sub-section order locked by PO, 2026-08-26 (supersedes the "reserved slots append at the end" framing above — this is a position, not just an eventual-existence, decision):** **Show/hide lists, Location & weather, Ignored items, Deleted items, Reset options** — "Location & weather" (S16) inserts at position 2, immediately after "Show/hide lists," not appended after the other three as originally assumed when those slots were merely reserved-but-unspecified. Everything after "Show/hide lists" and its own new position shifts back by one from what S18/S19/S20 originally shipped against (Ignored items 2nd→3rd, Deleted items 3rd→4th, Reset options 4th→5th) — a pure ordering change, no change to any sub-section's own persistence, mechanics, or content. See S16/S19/S20's own rows for the corresponding order-lock note; relayed to Developer directly by main since S16's "Location & weather" sub-section is being actively built right now. Regression guarantees: relocating S5's and S11's controls is a container/placement change only — no change to either's persistence keys, checkbox-panel semantics, unignore mechanics, or the no-DOM-move exact-position guarantee already established for ignore/unignore; S2's collapse behavior for the three main lists is unaffected (Tools and its sub-sections are structurally independent of the lists' own `<details>` elements). Process note: this reopens S5's and S11's UI placement, but their own BACKLOG.md rows stay historically accurate and untouched until this story is actually implemented and formally tested (S11's original delivery is still mid formal-test-execution as of this writing). Binding constraint regardless of sequencing: no edits to `script.js`/`index.html`/`style.css` until sprint 5's in-flight formal S8-S12 Playwright pass concludes (pass or defect report) — don't move the target mid-run. **Formal pass 2026-08-26: 14/14 PASS, zero defects; full regression suite 121/121 clean (including the three stale-selector fixes S17's relocation caused).** One implementation detail flagged during the formal pass (TC17.11 — nested `.ignored-panel` renders on `--bg-page` instead of `--bg-card` post-relocation) ratified directly by main as a confirmed intentional call, not an open item — see the S17 implementation technical note above. | Done | 6 |
| S18 | As a user, I want to delete an item from a list, so that I can remove things I don't want to see at all anymore — stronger than ignoring — while still being able to get PO/permanent items back if I change my mind. | **New story, 2026-08-26, PO requirement relayed by main — split into S18/S19/S20, see technical notes below for the full split rationale.** Every item row gets a "Delete" button, available regardless of source (po/permanent/temp) and regardless of where the item is currently displayed — **decided directly (scrum-master, same UX-detail authority tier as prior S5/S7/S17 calls):** this means the button appears both on the main list row AND on that item's entry in the existing "Ignored items" panel (S11/S17), not just the main list — a user shouldn't have to unignore something first just to delete it. **PO/permanent items:** clicking Delete sets that item deleted in a new, independent `packing-deleted-items-v1` store (shape `{listId:{itemId:true}}`, parallel to and separate from `packing-ignored-items-v1`, same pattern) and hides its row in place (`hidden = true`) — the `<li>` is never removed from or moved within the DOM, same mutate-in-place guarantee S10 already established for ignoring. Checked-state and ignored-state underneath are completely untouched — if a previously-ignored (or checked) item gets deleted then later restored (S19), it comes back exactly as it was, not reset. Does not modify the hardcoded `LISTS` definition or `packing-permanent-items-v1` — deleting is a visibility-filtering layer only, same architecture tier as ignoring, not an un-save (that's Factory Reset's job, see S20). **Temp items:** clicking Delete removes the item outright — spliced out of `list.items`, its `<li>` removed from the DOM, its entry dropped from `itemRowsByListId` — no `packing-deleted-items-v1` entry is ever written (mirrors S8's "never written to any storage key" and the TC8.5 fix's precedent of keeping temp state out of shared persisted objects entirely); no recovery entry exists or is needed, consistent with temp items' existing all-in-memory, vanishes-on-reload lifecycle. **Cross-story requirement, decided directly (same authority tier as S10's original ignored-exclusion decision):** a deleted item is excluded from S6/S7's select-all/deselect-all effect and "is everything checked" label computation, exactly like an ignored item already is — `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` gain a second skip condition (deleted) alongside the existing ignored one; deleting is a strictly stronger removal than ignoring, so the same exclusion applies at least as strongly. **Cross-story requirement, decided directly:** an item that is both ignored AND deleted appears only in S19's "Deleted items" panel, not in the existing "Ignored items" panel — `refreshIgnoredPanel()`'s filter gains a deleted-exclusion alongside its existing ignored-only inclusion, so a deleted item disappears from the Ignored panel the moment it's deleted (its ignored flag stays true underneath, unaffected — it just isn't the panel currently surfacing it). No confirmation dialog on individual delete, for any source — decided directly (PO explicitly scoped confirmation to S20's two reset actions only); po/permanent recoverability via S19, and temp items' inherently low-stakes session-only nature, are why an individual delete doesn't need one. **Formal pass 2026-08-26: 9/9 PASS, zero defects** (part of a combined 27/27 across S18+S19+S20); TC18.6 independently re-proves the dual-state fix (ignore→delete→disappears from Ignored panel live, flag stays true underneath) rather than taking developer's self-verification on its word. | Done | 7 |
| S19 | As a user, I want to view and restore items I've deleted, so that I can get back a PO or permanent item I removed by mistake or changed my mind about (temp items are never recoverable, per S18). | New "Deleted items" sub-section inside S17's Tools panel — third sub-section at the time this shipped, now 4th per the PO's later explicit order-lock (see S17's row: "Location & weather" inserted at position 2, shifting everything after it back by one; a pure ordering change, nothing here changes as a result), positioned after "Ignored items" either way, structured the same way that one is: its own `<details class="deleted-panel">`/`<summary>Deleted items</summary>` (not a flat `<h2>`-only sub-section like "Show/hide lists" — this one has live per-entry content to disclose, so it needs its own toggle state the same way "Ignored items" does). Lists every item with a `packing-deleted-items-v1` entry of `true`, grouped by list (mirrors `refreshIgnoredPanel()`'s exact grouping shape: one group per list with entries, a heading, a `<ul>` of entries), regardless of that list's current S5 visibility (same guarantee S11 already provides for ignored items) — never includes temp items, since S18 guarantees none are ever marked deleted. Each entry has a "Restore" button; clicking it clears only that item's `packing-deleted-items-v1` flag — checked-state and ignored-state are completely untouched (S18's core guarantee), so a restored item reappears exactly wherever its other state already puts it: back in the main list if not ignored, or back in the Ignored Items panel if still flagged ignored underneath. Exact original position guaranteed for free, same "mutate `hidden` in place, never move/rebuild the `<li>`" principle S10/S12 already established — a row's `hidden` attribute now derives from ignored-OR-deleted, so restoring just re-evaluates that and flips it if nothing else is still hiding the row. **Auto-expand-when-non-empty — decided directly (main explicitly delegated this "for consistency"):** yes — same one-directional behavior as the Ignored panel (a `anyDeleted` flag mirrors `anyIgnored`, forces `.open = true` when non-empty, never forces it back closed), for the identical discoverability reasoning that made this worth building for S17 in the first place; a structurally identical recovery panel should behave consistently. Default collapsed otherwise; refreshed whenever deleted-state changes (item deleted, item restored via this panel, or either S20 reset action runs). Regression guarantee: purely additive alongside "Show/hide lists" and "Ignored items" — no change to either's persistence, mechanics, or exact-position guarantees; S2's per-list collapse and S17's Tools open/close stay structurally independent of this new sub-section too. **Formal pass 2026-08-26: 9/9 PASS, zero defects** (part of the combined 27/27); TC19.4 independently re-proves the restore-side half of the dual-state round trip (ignore→delete→restore correctly reappears in the Ignored Items panel, not the main list). | Done | 7 |
| S20 | As a user, I want two one-click reset actions — restoring just the original items I've deleted, or wiping everything back to a fresh install — so that I can undo small mistakes or start completely over without manually toggling every item. | New "Reset options" sub-section inside S17's Tools panel — fourth sub-section at the time this shipped, now 5th (last) per the PO's later explicit order-lock (see S17's row) — a pure ordering change, nothing here changes as a result, after "Deleted items" either way (placement decided directly, same authority tier as S17's own sub-section ordering): a plain `<h2>Reset options</h2>` heading (no inner disclosure needed — unlike "Ignored items"/"Deleted items," this sub-section has no per-item list to hide, so it follows "Show/hide lists"' flat `<h2>`-only pattern) plus two buttons. **"Restore original items":** clears `packing-deleted-items-v1` entries only for items whose *current* `source === 'po'` (checked live against `LISTS`, not a stored tag on the deleted-state entry itself, consistent with this project's "separate concerns, minimal special-casing" pattern) — leaves checked-state, ignored-state, `packing-permanent-items-v1`, and `packing-visible-lists-v1` completely untouched, exactly as the PO specified; a restored po item's visibility respects its other state exactly like S19's individual Restore. **Ratified 2026-08-26 (main, resolving tester's testability-review item A):** "Restore original items" live-updates the DOM immediately, no reload — the app's default "always mutate live" precedent applies here same as everywhere else; Factory Reset's reload approach (below) is a carve-out specific to that action's own risk profile, not a pattern this action also follows. **"Factory reset":** clears `packing-state-v1`, `packing-ignored-items-v1`, and `packing-deleted-items-v1` entirely, AND removes every permanent item both from `packing-permanent-items-v1` (cleared) and from each list's in-memory `items` array — restoring the app to exactly the pristine 3-list, PO-items-only, all-unchecked, nothing-ignored-or-deleted first-load state; any current temp items are also discarded outright. **Also clears `packing-visible-lists-v1` — decided directly (PO explicitly left this open, "a minor detail I'll leave to you/developer"):** "back to exactly the pristine 3-list first-load state" is read literally, and pristine first-load state is all 3 lists visible (missing key already defaults to all-visible per S5) — leaving a previously-hidden list still hidden would contradict Factory Reset's own "exactly pristine" framing. Implementation may achieve this via a full re-render rather than in-place DOM surgery — acceptable specifically because, unlike every other mutate-in-place action in this app, collapse state isn't persisted at all today (every fresh page load already force-opens every list per S2), so a full rebuild introduces no new regression risk the way it would have for S6/S7's bulk actions back in sprint 2. Both actions require a `window.confirm()` before executing (explicit PO ask) — cancelling leaves every relevant storage key byte-for-byte unchanged; confirming proceeds immediately with no further prompt; exact confirm wording is developer's implementation call (same tier as S14's manifest-schema details). Both buttons stay visible/enabled at all times regardless of whether there's currently anything to reset — decided directly, consistent with S7's existing zero-lists-displayed precedent ("clicking it in that state remains a no-op, unchanged from today") — not disabled/hidden based on current state, avoiding a second layer of conditional UI nobody asked for. **Formal pass 2026-08-26: 9/9 PASS, zero defects** (part of the combined 27/27); full regression baseline 154/154 clean across every suite, including S17's own script updated for the expected 4-sub-section count (S18-S20 filled its two reserved slots — not a regression). | Done | 7 |
| S21 | As a user, I want four new activity-specific packing lists (Hiking, Beach, Milly, Running) plus a Skiing list, so that I have ready-made checklists for trips beyond the original 3 general-purpose lists. | New PO content, 2026-08-26 (relayed by main alongside S16's, split into its own story since it's architecturally identical to S1 — more `LISTS` entries, zero new code paths — not the real nuance S16 carries). Five new static/activity lists, content in BACKLOG.md's "Current List Contents" above: **HIKING**, **BEACH**, **MILLY** (PO's dog — "Milly" is a proper name, not a category; decided directly, no special-casing needed, it's just `name: 'Milly'` rendered exactly like `name: 'Clothes'`, same list-title treatment as everything else), **RUNNING** (all four verbatim PO content, no composition), and **SKIING** (composes Snow, which composes Cold — PO's explicit simplification instruction: author the fully flattened, deduplicated item array directly as Skiing's own hardcoded `LISTS` entry, no runtime composition/inheritance engine; content = Snow's 11 flattened items + Skiing's own 11 PO-listed items = 22 total). **Dedup verification requested by PO, done directly (scrum-master, cross-checked against Snow/Cold's own flattened set):** no name-collision exists — "boots" (Skiing's own; ski boots, worn with bindings) and "snow boots" (inherited from Snow; general winter footwear) are genuinely distinct real-world items despite the shared substring, not a duplicate needing dedup; every other item across Skiing/Snow/Cold is a unique string. All five lists are ordinary, always-manually-toggleable entries in the "Show/hide lists" picker exactly like Clothes/Toiletries/Electronics — none are `weatherTriggered` (that flag is exclusive to S16's Rain/Cold/Snow); Skiing sharing content with Snow/Cold is a content-authoring fact only, invisible at runtime — no shared-state, no live link between the two list definitions once authored. Fully reuses every existing piece of per-list infrastructure at zero marginal cost (S2 collapse, S6 per-list bulk control, S8-S12/S18-S20's full item lifecycle, S5/S17's visibility picker) — same "zero code changes needed" guarantee S9's original promotion design already established for new items generally, just applied here at the list level instead of the item level. | In Review | 8 |
| S22 | As a user, I want the "Show/hide lists" picker to stay easy to scan even with many lists, so that adding activity/weather lists doesn't make the picker unwieldy. | **New backlog candidate, 2026-08-26 — not committed to any sprint, PO explicitly framed this as optional ("your call, not required").** With S16/S21 landing, the picker scales from 3 checkboxes to 11 (3 updated + 5 static/activity + 3 weather-triggered). PO floated grouping (e.g. "trip essentials" / "activities" / "weather") as a usability aid; **scrum-master's recommendation (flagged to main for a product-priority call, not decided unilaterally the way the smaller S16/S21 UX details were):** ship S16/S21 with the existing flat checkbox list unchanged for now — zero new UI structure, lowest risk, fastest path to unblocking the actual weather feature — and treat grouping as a separate, later polish pass once the PO has hands-on time with the flat 11-item picker and can say whether it actually feels unwieldy in practice, rather than presupposing it will. Deliberately not bundled into S16/S21's already-substantial scope. | Not Started | Backlog |
| S23 | As a user, I want bulk controls in the Tools sub-sections that don't have one yet, so that I don't have to toggle every list/ignored item/deleted item one at a time. | **New story, 2026-08-26 — main investigated `script.js` directly first and confirmed all three gaps are real: no bulk visibility control exists in "Show/hide lists" (`buildListPickerOptions` only builds per-list checkboxes), and no bulk unignore/restore exists in "Ignored items"/"Deleted items" (only per-row buttons).** Three controls, one per sub-section — same "same rigor as prior batches" review before implementation. **(1) "Show/hide lists":** a single dynamic "Select all"/"Deselect all" button, exact same pattern as S6/S7's dynamic label (label reads "Deselect all" if every list's visibility checkbox is currently checked, else "Select all"; clicking forces every list to the resulting end state), positioned before the checkbox list in that sub-section (mirrors S7's own global-control placement above its scope). **Decided directly (main's suggestion, adopted as-is):** does NOT special-case `weatherTriggered` lists in either direction — an explicit bulk "Select all"/"Deselect all" click is unambiguous manual intent and applies to all 11 lists uniformly, unlike the automatic default-visibility fallback (S16), which does exclude weather lists specifically for first-time users with no signal yet. Recomputes from 3 event sources: each individual picker checkbox's own change handler, this button's own click, and S16's weather-auto-show nudge (once S16 ships) — **sequencing dependency, not optional:** this control should be built calling the same shared `setListVisible(listId, visible)` function S16's sanity check already identified as a required refactor (see S16's AC/technical notes), so the recompute wiring lives in one central place for every caller, not duplicated; building this before S16 would mean doing that exact refactor twice or risking a conflicting parallel edit to the same private closure. One save call for the whole bulk action (`saveVisibleListIds()` once, not once per list), mirroring `setAllChecked`'s existing one-save-per-bulk-click precedent. **(2) "Ignored items":** an "Unignore all" button clearing every currently-ignored item's flag in one action, across every list, all sources shown in that panel today (po/permanent via `ignoredState`, AND temp via `item.ignored` — the panel already displays ignored temp items per `isIgnored`'s existing source-branching, so "all" must match what's actually visible in the panel, not silently exclude temp items) — iterates every currently-ignored item and calls the existing `setIgnored(listId, item, false)` per item (that function already branches correctly on source internally, no new branching needed here), then one combined UI update (un-hide each affected row, one `refreshIgnoredPanel()` call, recompute S6/S7 labels for every affected list) rather than repeating a full refresh cycle per item — implementation-level batching suggestion, not a hard requirement. **(3) "Deleted items":** a "Restore all" button clearing every currently-deleted item's flag in one action, across every list — po/permanent sources only (temp items are never tracked in `packing-deleted-items-v1` at all per S18, so none can ever appear here; no source-branching nuance needed, simpler than (2)). **Distinct from S20's "Restore original items" — do not conflate the two:** S20's action only restores currently-`source:'po'` deleted items (leaves a promoted-then-deleted permanent item deleted); this story's "Restore all" restores every deleted item regardless of current source (po AND permanent) — a strictly broader action living in a different sub-section. **Decided directly for all three (main's suggested defaults, adopted as-is):** no `window.confirm()` on any of them — unlike S20's two reset actions (PO explicitly asked to gate those), all three of these are non-destructive/reversible in the same direction their individual per-row equivalents (Ignore/Delete/Unignore/Restore, and simple visibility toggling) already are without confirmation; restorative bulk actions in particular are the lowest-stakes bulk actions in the app, and "Deselect all" lists is non-destructive too (hiding never touches underlying checked/ignored/deleted state, per S5's original guarantee). All three buttons stay always-visible/enabled regardless of current state, same as S7's/S20's precedent — a no-op click on an empty/fully-toggled scope is harmless, not disabled/hidden. Both (2)'s and (3)'s buttons live inside their panel's `<details>` content, positioned before the grouped per-list entries (same placement logic as (1)), rendered unconditionally even when the panel's own empty-state message is showing. | Not Started | 10 |
| S24 | As a user, I want to create a new custom packing list from within the app, so that I can track items for a trip type the PO's fixed lists don't cover. | **New story, 2026-08-26 — PO reverses an earlier explicit scope decision, relayed by main.** Supersedes BACKLOG.md's own top-of-file note ("creating arbitrary new lists is out of scope for now") and the original "save lists" QUESTIONS.md entry's working interpretation ("custom list creation is out of scope for this MVP") — both explicitly lifted for this one capability, not a general reopening of that interpretation elsewhere. **Architecture (the real nuance here, not just content):** `LISTS` has been a fixed, hardcoded, built-once array since sprint 1; every downstream mechanism (visibility picker, S6/S7 bulk controls, S8-S12/S18-S20 item lifecycle, Tools sub-sections) assumes a static, known-at-load-time set of lists. New persisted key `packing-custom-lists-v1` (array of `{id, name}` pairs) loaded and merged into `LISTS` at init — same phase and pattern as `loadPermanentItems()`/`permanentItems.forEach`'s existing merge, but pushing whole new `{id, name, items: [], custom: true}` entries rather than merging items into an already-existing list. **`custom: true` is a new list-level field** (parallel in spirit to `weatherTriggered: true`) — nothing besides the Factory Reset amendment below needs to check it; every other mechanism (checkable items via S8's existing per-list add-item form, S9 promotion, S10/S18 ignore/delete, S6 per-list bulk control, S5/S17 visibility picker, S7 global control scope) treats a custom list identically to a PO list with zero special-casing, by construction, since it's shape-identical. **Genuinely new capability, the single biggest structural change since S1's original rendering — flagged for Developer's sanity check specifically, not assumed to just work:** creating a list *after* `init()` has already run and built the DOM once is a capability that doesn't exist anywhere in this codebase yet. Every prior "add new content after load" precedent (S8's temp items) only ever appends *within* an already-existing list's already-built `<ul>`; this is the first time a whole new top-level list section needs to be built and inserted into `#lists` (and a corresponding checkbox into the picker's `<ul>`) after the fact. Main's own flagged question applies directly: do the "iterates `LISTS` generically" assumptions Developer already confirmed for S21 actually hold once list *membership itself* is dynamic, not just item content within an already-known list — needs a real answer, not an assumption. Registration bookkeeping this requires at creation time: `sectionsByListId[newId]`, `listControlButtons[newId]`, `visibilityCheckboxesByListId[newId]` (all three maps that S21/S16 already established get populated once per list at build time — this just moves "build time" to "whenever a user clicks Create," not a new pattern). **New list is auto-shown immediately via the existing `setListVisible(newId, true)`** (a third caller for that shared function, after the picker checkbox's own change handler and S16's weather auto-trigger — validates the refactor's own stated purpose of centralizing this logic for exactly this kind of future caller) rather than requiring the user to separately go find and check it in the picker. New list's DOM section and picker checkbox both append at the end (creation order), keeping the two lists' relative ordering in sync the same way it already is today. **Id/name handling, decided directly:** a custom list's id is derived via the *same* `slugify(name)` scheme as PO lists (not an independently-generated scheme like S8's temp-item ids) — deliberate, since unique list names/ids is the desired UX here (unlike items within a list, where duplicate names are already an accepted, legitimate case per S8). A name whose slugified id collides with any existing list's id (PO, custom, or weather-triggered) is a silent no-op on "Create list," same minimal-messaging precedent as S8's empty/whitespace-name no-op, which also applies here identically. No `window.confirm()` — creation isn't destructive, no precedent for confirming a creation action anywhere in this app (S8's add-item has none either). **UI placement, decided directly (scrum-master's call, flagged for override — same authority tier as every prior Tools-layout decision):** inline within the existing "Show/hide lists" Tools sub-section (a name `<input>` + "Create list" button, positioned below the checkbox picker) — not a new 6th Tools sub-section, and not placed in the main page UI outside Tools. Reasoning: tightly coupled to list-visibility management (a natural moment to also want to add one), and keeping list-*creation* in the same sub-section as list-*visibility* keeps all list-management concerns in one place rather than sprawling Tools for a single input+button that has no per-entry content to disclose (same flat, no-inner-disclosure treatment as "Reset options"). **Reload/persistence ordering, explicit for Developer's sanity check:** `packing-custom-lists-v1` must load and merge into `LISTS` *before* permanent items merge and *before* any checked/ignored/deleted state applies — same relative ordering PO lists already have "for free" by being hardcoded first: get this ordering right and every downstream mechanism (which just reads from `LISTS` at render time) picks up custom lists with zero special-casing; get it wrong and permanent items/state tied to a custom list would silently fail to reattach on reload. **Cross-story consequences, decided directly, no PO escalation needed:** Factory Reset (S20, already Done) amended — also removes every custom list, both from `packing-custom-lists-v1` and from in-memory `LISTS` (consistent with "back to exactly the pristine first-load state"; same cross-reference-without-reopening pattern already used for S16's destination-key amendment). "Restore original items" (S20) needs no changes and no special-casing — it only restores deleted items whose *current* `source` is `'po'`, and no item inside a custom list can ever have that source (only `'temp'`/`'permanent'`), so it already correctly never touches custom-list content, as a natural consequence rather than an oversight. **Deliberately out of scope for this story, decided directly, flagged for override (mirrors the S17→S22 "ship the literal ask, park the natural extension" pattern):** renaming or deleting a *custom list itself* (as opposed to deleting an *item within* one, which S18 already covers identically for custom lists too, for free) — logged as a parked backlog candidate below (S25), not bundled into this story now. **All three delegated decisions above (feature-parity-by-construction, inline UI placement, deferring rename/delete to S25) reviewed and confirmed by main, 2026-08-26 — no overrides.** Main also specifically endorsed routing the dynamic-`LISTS` architectural question to Developer's sanity check rather than deciding it directly. | In Review | 11 |
| S25 | As a user, I want to rename a custom list I created, so that I can fix a typo. **(Narrowed 2026-08-31 — "or delete" removed from the story statement itself; see note below.)** | **New backlog candidate, 2026-08-26 — not committed to any sprint, deliberately deferred out of S24's initial scope (scrum-master's call, flagged to main for override).** Natural follow-on to S24 once custom lists exist; not built now to keep S24's initial slice focused on the one capability actually requested ("create") rather than presupposing rename/delete are needed immediately. Only meaningful once S24 ships. **Scope narrowed, 2026-08-31 (scrum-master, decided directly, no PO escalation needed — a natural consequence, not a new product decision):** S28 (new story, "delete an entire list") ships a generic delete-any-list mechanism, PO-confirmed to explicitly cover custom lists too, not just PO/activity/weather ones — this supersedes the "delete" half of this story's original scope entirely. Once S28 ships, this story is rename-only; no separate delete-a-custom-list mechanism needs building here. Still needs its own full AC/sanity-check/testability-check pass for the rename capability specifically once its turn comes — nothing about rename has been scoped yet, this note only removes delete from what's left to scope. | Not Started | Backlog |
| S26 | As a user, I want visible confirmation when the weather engine changes what's shown, so that a successful destination lookup doesn't feel like it "didn't do anything." | **New story, 2026-08-26 — direct follow-on to S16, relayed by main; PO already resolved the two core behaviors directly, not re-litigated here.** Today a successful fetch is completely invisible beyond a silently-ticked checkbox — this closes that gap with two distinct behaviors. **(1) Auto-show case — mechanism unchanged, adds a notification only:** when a fetch completes and a trigger fires for a list not already visible, auto-show it exactly as today (one-directional, never fights the user — unchanged), and additionally show a transient, non-blocking, auto-dismissing notification (e.g. "Rain in the forecast for Seattle, WA — added Rain list," PO's own example wording, exact final copy developer's call). **New small reusable component, `showToast(message)`** — this app has no toast/snackbar pattern yet. Placement decided directly: NOT inside the Tools dropdown (would be invisible whenever Tools is closed, defeating the point of "visible confirmation") — anchored in `<header>` or an equivalent always-visible position, same visibility guarantee already established for the Tools button itself. **Clarified during Developer's sanity check, so nobody misreads an existing constraint as blocking this:** S17's "no `position: fixed`" rule was scoped specifically to the Tools panel's own not-a-modal structural check (TC17.12) — not a blanket app-wide ban. A toast is a different affordance entirely (transient, no backdrop, doesn't block interaction, auto-dismisses), where `position: fixed` is the standard, expected implementation and is NOT constrained by S17's AC. Auto-dismisses after a few seconds, no user action required to close it; if a second toast fires while one is still showing, replace its content and restart the dismiss timer rather than queuing (simplest option, nothing asked for multiple simultaneous toasts). If more than one weather list triggers from the *same* fetch (e.g. Rain and Cold both true for one destination), show one combined toast naming all of them, not sequential/competing ones. **Real correctness bug caught during Developer's sanity check, required fix not optional:** the existing trigger-evaluation code calls `setListVisible(id, true)` unconditionally whenever a condition evaluates true, including on a re-fetch that reconfirms an *already*-auto-shown list (e.g. the user retypes the same destination, or a saved destination re-fetches on a later page load while the list is still visible) — if the toast fired from inside that same unconditional block, it would fire on every successful fetch that finds the condition true, not just the first genuine auto-show, producing toast spam on routine re-fetches rather than only on real state changes. **Fix:** check whether the list is *not currently visible* before the existing `setListVisible` call; only on that specific "wasn't visible, now is" transition does the toast fire and does `weatherListProvenance` get written to `'auto'`. `setListVisible` itself keeps running unconditionally exactly as today (already idempotent/harmless when already true) — only the toast and the provenance write are gated on the genuine transition. **(2) No-longer-relevant case — new interactive behavior, decided directly by PO:** when a fetch completes and a *previously auto-shown* weather list's trigger is no longer true, ask directly via `window.confirm()` (PO's own suggestion — reuses the exact native pattern S20's two reset actions already established, zero new component needed, naturally blocks for yes/no), e.g. "No rain in the forecast for Phoenix, AZ. Remove Rain list?" Yes → `setListVisible(id, false)` (same path as any other removal) **and set `weatherListProvenance[id] = 'dismissed'`** (reuses S16's already-built mechanism, renamed/merged per the design note above, rather than inventing a parallel one — without this, a later re-evaluation could immediately auto-re-show the very list the user just agreed to remove, a confusing show/ask/remove/reappear loop). No → leave the list exactly as is, nothing changes. **Necessary tracking prerequisite, made explicit (the PO's own "*previously auto-shown*" phrasing already presupposes this distinction exists — this isn't scrum-master inventing scope, it's naming what the ask already requires):** the app needs to know whether a currently-visible weather list's visibility came from the auto-trigger or from the user's own manual checkbox click, so a list the user deliberately turned on themselves (just to browse it, independent of weather) never gets second-guessed by this prompt. **Design refined during Developer's sanity check, replacing the original "two parallel maps" framing above with one merged map — `weatherListProvenance` (values `'dismissed'` | `'auto'`, key absent = neutral):** confirmed `dismissedWeatherLists` and a separately-proposed `autoShownWeatherLists` would be mutually exclusive by construction anyway (this story's own auto-trigger logic already refuses to fire on anything currently dismissed) — one map with one of three states is the correct shape, not two independent booleans that could otherwise represent an incoherent "both true" state nothing would prevent. Renames/replaces `dismissedWeatherLists` (already-shipped S16 internals) rather than adding a second map alongside it — confirmed safe: the variable is fully closed over by the IIFE, never exposed on `window`, so no existing black-box Playwright script (self-verification or tester's formal one) can reference it by name. Writes: manual uncheck → `'dismissed'`; manual check → delete the key (neutral); auto-trigger fires → `'auto'`; removal-confirm "Yes" → `'dismissed'` (same call path as before, one map write instead of two). **Clearing on manual interaction fires on either direction, check or uncheck, not just re-check** — confirmed correct: a list a user manually re-checks after unchecking is fully user-owned from that point, not left in an ambiguous state that could still trigger a future removal prompt. **Where the provenance write happens, stated explicitly so it isn't misplaced:** at the decision point (the trigger-evaluation code and the confirm handler), never inside `setListVisible` itself — that function stays a pure mechanical setter with no opinion on why it's being called, same principle it already followed before this story. **Re-prompt suppression, decided directly (main flagged this as a real UX wrinkle, left open for scrum-master/developer):** a session-only tracker keyed by `(listId, destination string)` — modeled explicitly on `dismissedWeatherLists`'s own existing session-only shape, not persisted — records "already asked and declined for this exact destination." Prevents re-asking every time the same fetch re-evaluates within one session (the realistic annoyance main was worried about); a genuinely fresh page load naturally starts a new session/tracker, so it can ask again then — decided as acceptable, not a bug, since a fresh return to the app after real elapsed time is a reasonable moment to re-confirm relevance, unlike asking repeatedly within one continuous session. Keying by destination specifically (not just list id) means changing the destination and changing it back doesn't inappropriately carry over a stale answer. **Fetch-failure visibility — decided directly, flagged for override (main left this explicitly open):** yes, also show a toast on fetch failure (reusing the same `showToast()` component, e.g. "Couldn't find weather for [destination] — check the spelling?" for a geocoding miss, or a more generic message for a network failure), in addition to the existing `console.warn` logging (kept, not replaced) — reasoning: the whole point of this story is fixing "doesn't seem to do anything," and a silently-failing bad destination would leave that exact same complaint alive for a different trigger. **Deliberately NOT adding a toast for the common "fetch succeeded, nothing triggered" case** — decided directly, this is expected to be the most frequent outcome, and a toast firing on every ordinary no-op fetch would become noise, unlike the comparatively rare failure case. **Destination display copy, resolved against real data during Developer's sanity check (a real fork, not a guess either way):** a live Nominatim response for "Denver" confirmed a `display_name` field exists (`"Denver, Colorado, United States"`) — a real, human-readable normalized string, currently discarded (`geocodeDestination()` only extracts `lat`/`lon` today), so it's available for free with a one-line addition if wanted. **Decided: use the destination the user actually typed instead** (already available via `packing-destination-v1`/the input's own value, zero new plumbing) — guarantees the toast/confirm copy always matches what the user typed, with no risk of "I typed Denver but the message says something else" confusion, and stays available for reuse in both the toast and the confirm-dialog message consistently. The normalized form remains a legitimate alternative (reassures a sloppily-typed destination was understood correctly) — flagged for override if main/PO would rather see the geocoded form instead. **Sequencing recommendation to main (not yet locked, flagging for override):** logically a direct follow-on to S16, but sprints 10 (S23) and 11 (S24/S25) are already mid-flight/reviewed — this queues behind both (sprint 12) rather than jumping the existing queue, unless main would rather reprioritize it ahead. **All four decisions above (session-only repeat-prompt tracker, extending the toast to fetch failures, routing `autoShownWeatherLists` to Developer's sanity check, sprint 12 sequencing) reviewed and confirmed by main, 2026-08-26 — no overrides; the "right after S16" sequencing note was specifically confirmed to mean thematic follow-on, not queue-jumping ahead of S23/S24.** | In Review | 12 |
| S27 | As a user, I want a link to the real NWS forecast page for my destination, so that I can cross-check the app's read against the original source. | **New story, 2026-08-26 — relayed by main, deliberately kept separate from S26 (scrum-master's call, main left it open):** related in UI location (also "Location & weather") and fetch cycle, but conceptually distinct — S26 is about confirming *visibility changes*, this is about *verifying the underlying data*, and it's independently shippable with zero dependency on any of S26's toast/confirm work. Splitting keeps each story's own review focused and means a snag in one never blocks the other, consistent with this session's established granularity precedent (S8-S12, S18-S20, S24/S25). Scoped as small/low-weight, same tier as S14's manifest/icon story — not given the same review depth as S26. NWS's public human-readable forecast page follows `https://forecast.weather.gov/MapClick.php?lat=<lat>&lon=<lon>`; opens in a new tab (`target="_blank" rel="noopener"`) rather than navigating away from the packing app entirely. **Corrected framing, verified directly against the actual code before writing this row (main's original framing was "data already being fetched," which is true but incomplete):** `geocodeDestination()` does return `{lat, lon}`, but only as an intermediate value flowing through the existing promise chain into the forecast call — nothing today retains it anywhere the UI-building code can read. Requires capturing the most recent successful geocode's `lat`/`lon` into a small retained variable (in-memory only, no new persisted key — decided directly, the link only ever needs to reflect the *current* session's most recent successful lookup, same as everything else in this sub-section already depends on a live fetch), then rendering/updating the link from it. Link is absent/hidden whenever there's no current valid lat/lon (nothing geocoded yet this session, or the last attempt failed) — nothing to link to in that state, same "only show what you actually have" principle already applied elsewhere in this app. | In Review | 12 |
| S28 | As a user, I want to delete an entire list (any list — PO, activity, weather-triggered, or custom), so that I can remove one I no longer need, with a way to get the whole thing back if I change my mind. | **New story, 2026-08-31 — PO requirement relayed by main, extends S18-S20's item-level delete/restore mechanics to the list level.** Confirmed by PO: applies to ANY list, not just custom ones (PO/activity/weather-triggered/custom all included) — same universal scope S18 already established at the item level. **New persisted key, `packing-deleted-lists-v1`** (array of list ids, parallel shape to `packing-visible-lists-v1`'s own array — the closest existing analog, both list-level not item-level) tracks which lists are currently deleted. **Deleting a list, mechanics:** (1) every PO/permanent item currently in that list gets deleted exactly via S18's own existing per-item mechanism (`packing-deleted-items-v1` entry set, row `hidden` in place) — reuses `setDeleted(listId, item, true)` verbatim, called once per item, not new logic; (2) every temp item currently in that list is instead removed outright — spliced from `list.items`, `<li>` removed from DOM, `itemRowsByListId` entry dropped — exactly S18's own existing temp-item-delete behavior, since temp items never enter deleted-state at all; this story doesn't change that guarantee, just applies it list-wide instead of one item at a time; (3) the list itself gets an entry in `packing-deleted-lists-v1`; its main `<section>` and its checkbox row in the "Show/hide lists" picker both get `hidden = true` in place (mutate-in-place, same guarantee as every other hide-in-this-app precedent — never removed/rebuilt). **Row-hidden state gains a third OR condition, load-bearing, not optional:** every item row's `hidden` derives from `isIgnored OR isDeleted OR isListDeleted(item.listId)` (extends S18's existing `isIgnored OR isDeleted` derived-hidden helper with one more clause) — so an item that's individually still-not-deleted inside a now-list-deleted list still correctly stays hidden, without needing to touch that item's own deleted flag at all. **Restoring a list — the real interaction main flagged for Developer's sanity check specifically, decided directly here rather than left ambiguous:** restoring a list must NOT blanket-undelete items that were ALREADY individually deleted before the list-delete action ran — those stay deleted, since "restore returns to exactly prior state" (S18/S19's own established language) means prior-to-the-list-delete, not prior-to-all-time. Only items the list-delete action itself newly deleted come back. Mechanism: a new tracking key, `packing-list-delete-swept-items-v1` (shape `{listId: [itemId, itemId, ...]}`, persisted, parallel pattern to the other deleted-state keys), snapshotted at delete time — records exactly which items were NOT yet deleted right before the list-delete swept them in. Restoring the list clears the list-level flag, clears the individual deleted flag for every item in that list's swept-set only (not any other already-independently-deleted item in the same list), then clears the swept-set entry itself. **Ratified by main, 2026-08-31 — no override:** confirmed the narrow-restore reading is correct, not just consistent — resurrecting an item the user had already independently, deliberately deleted before the list-delete would be genuinely surprising and would break the "restore returns to exactly prior state" guarantee every other story in this app honors. The alternative blanket-restore reading is not adopted. **Individually restoring one item inside a still-list-deleted list (via S19's existing per-item Restore button, unaffected/unblocked by this story):** clears that item's own deleted flag and removes it from the swept-set if present (it's no longer implicitly tied to the list-delete's sweep, having been independently restored) — but the row stays hidden until the list itself is also restored, per the OR-condition above. No special-casing needed beyond what's already stated. **UI placement (scrum-master's call, flagged for override, same authority tier as S17/S24's placement calls):** a "Delete" text button, visually matching S18's existing per-item Delete button, added next to each list's checkbox row inside the "Show/hide lists" Tools sub-section — keeps list-lifecycle actions (create via S24, delete via this story) colocated with list-visibility management, rather than scattering them between the main-list-section area and Tools. **Restoring** a list lives in the existing Deleted Items panel: each list's existing per-list grouping heading (S19's grouping-by-list, already there) gains a "Restore list" button next to the list-name heading itself, one click restores everything per the mechanics above. **Deleted Items panel grouping — real, necessary consequence, not optional:** today a list only gets a grouping heading in the panel if it has ≥1 individually-deleted item (`refreshDeletedPanel()`'s existing logic). A list deleted with zero items already in deleted-state (e.g. every item in it was swept in fresh, or — rarer — a list with no items at all) still needs a reachable "Restore list" control. Grouping trigger must become "has ≥1 deleted item OR the list itself is deleted," not item-count-driven alone, or a zero-individually-deleted-item list-delete becomes unrecoverable via the panel (Factory Reset would still work, but nothing narrower would). **No `window.confirm()`** — decided directly by main already, PO didn't ask for one, stays fully recoverable via Restore, consistent with S18's own no-confirm-on-individual-delete precedent; not relitigated here. **Cross-story consequences, decided directly, no PO escalation needed (same authority tier as every prior batch):** (1) S23's picker "Select all"/"Deselect all" excludes deleted lists from both its bulk-toggle effect and its "is everything checked" label computation — same exclusion principle already applied to ignored/deleted *items*, just at the list level now. (2) Deleting a weather-triggered list also registers it in S26's `weatherListProvenance` map as `'dismissed'` (same call S23's bulk-deselect already makes) — deleting is at least as strong a "stop fighting the user" signal as an individual uncheck; restoring a deleted weather list clears any stale provenance the same way a manual re-check already does, symmetric with S23's own ratified behavior. (3) S23's "Restore all" (Deleted items bulk restore) is deliberately NOT amended to also restore whole deleted lists — it stays scoped to individual item-level entries exactly as before (that story predates list-level deletion as a concept); an item that "Restore all" un-deletes but that stays display-suppressed by its still-deleted list is expected, not a bug, exactly analogous to today's normal ignored-item-inside-a-hidden-list case. (4) S20's "Restore original items" is NOT extended to also restore deleted PO lists — stays item-scoped exactly as today; a deleted list needs this story's own list-level Restore control specifically. Deliberate, avoiding unrequested scope creep. (5) Factory Reset (S20, already Done) gets a small addendum: also clears `packing-deleted-lists-v1` and `packing-list-delete-swept-items-v1` — same additive cross-reference pattern already used for S16's destination key and S24's custom-lists key, no reopening of S20's own status. **S25 consequence, noted not decided here (see S25's own row):** this story's delete mechanism applies to custom lists too, per PO's explicit "ANY list" confirmation — narrows S25's original "rename or delete a custom list" scope down to "rename" only once this ships, since the delete half is now covered generically. **Flagged for Developer's sanity check specifically (main's own ask, not yet validated against real code):** the individually-deleted-vs-swept-by-list-delete distinction above, and whether the three-clause `isIgnored OR isDeleted OR isListDeleted` OR-condition composes cleanly with every existing read site of the current two-clause version (S6/S7 label computation, S11/S19 panel filters, S23's bulk actions) without missing one. | Not Started | 13 |
| S29 | As a user, I want to permanently remove an item from the Deleted Items panel, so that I can declutter it once it's gotten too full. | **New story, 2026-08-31 — PO requirement relayed by main, alongside S28 (delete-a-whole-list); independently shippable, no dependency on S28 despite sharing the same Deleted Items panel UI surface** — implemented in the same sprint mainly to avoid two separate touches to `refreshDeletedPanel()` in quick succession, not because either depends on the other. **Confirmation text, PO-specified verbatim, use exactly as given, no paraphrase:** "This will permanently delete the item. This can only be undone using one of the reset options below." Reuses the existing `window.confirm()` native-dialog pattern already proven for S20's two reset actions and S26's removal-prompt — no new dialog component. **Architecture (main's recommendation, adopted directly, flagged for Developer's sanity check to validate/refine before implementation, not taken as settled):** does not erase anything from `packing-permanent-items-v1` or invent a first-ever true-erasure path. Instead, a new flag layered on top of existing deleted-state: **`packing-purged-items-v1`** (shape `{listId:{itemId:true}}`, parallel to `packing-deleted-items-v1`). Purging an item sets this flag without touching its underlying `packing-deleted-items-v1` entry (stays `true`, untouched) or, for a permanent item, its `packing-permanent-items-v1` entry (stays present, untouched). The Deleted Items panel's render filter changes from "deleted" to "deleted AND NOT purged" — a purged item simply stops rendering there, everything underneath it stays exactly as it was. **Why this makes the confirmation text literally true, not just scary-sounding (main's framing, adopted as accurate, flagged if disagreement surfaces):** a purged PO item reappears exactly at pristine after Factory Reset (which wipes every flag including this new one, and PO items are hardcoded in `LISTS` regardless) — "undone via reset options" holds literally. A purged permanent item is also gone after Factory Reset, but only because Factory Reset already unconditionally strips every permanent item today regardless of this flag — the confirmation text isn't strictly "undoing the purge" in that specific case (there's nothing purge-specific to undo; Factory Reset would have removed it either way), but the *outcome* the text promises (recoverable via one of the reset options) still holds without being false. Adopted as close enough to true either way; flag back to main/PO if tighter wording is wanted for the permanent-item case specifically. **Extending "Restore original items" (S20) to also clear the purge flag — decided directly, ratified by main, 2026-08-31, no override:** for a currently-po-sourced item, "Restore original items" now also clears `packing-purged-items-v1` alongside its existing `packing-deleted-items-v1` clear — main confirmed this is a good refinement, making the confirmation text's plural "one of the reset options below" honestly true via the lighter reset option too, not only the nuclear Factory Reset. Costs nothing architecturally (one more key added to what that action already clears). **Cross-story consequence, decided directly:** S23's "Restore all" (Deleted items bulk restore) scope narrows to exclude purged items — matches its own original framing ("must match what's actually visible in the panel," the exact reasoning already used for that story's temp-item inclusion call) — a purged item isn't visible in the panel anymore, so a bulk action scoped to "every currently-deleted item shown in that panel" shouldn't silently resurrect something deliberately hidden from view. **Temp items — routed to Developer's sanity check specifically, not assumed (main's own flagged concern):** temp items never enter deleted-state at all (S18's existing guarantee — they're spliced/removed outright on individual delete, and this story's own S28 sibling preserves that for list-level delete too), so a temp item should be structurally unreachable in the Deleted Items panel and therefore this action's "Delete permanently" button should never have a temp item to apply to in practice. Needs direct confirmation against the actual render code that this is really unreachable, not just conventionally true, before treating it as a non-case. **UI placement:** each entry in the Deleted Items panel gets a "Delete permanently" text button next to its existing "Restore" button (visual/naming continuity with S18's "Delete" button, distinguished by the stronger "permanently" wording) — clicking it fires the verbatim confirm() above; Yes sets the purge flag and removes that entry from the panel immediately (no full refresh needed beyond removing the one row, though a full `refreshDeletedPanel()` call is also acceptable, same tier of implementation-detail latitude every prior panel-update action already gets); No is a hard no-op, nothing changes. **Deliberately not building a bulk "Purge all" here** — not requested, would undercut the whole "declutter selectively" framing of the ask; matches this project's established "ship the literal ask, park the natural extension" precedent (S17→S22, S24→S25). **All of S28/S29's scoping reviewed and confirmed by main, 2026-08-31 — no overrides beyond the two ratifications noted inline above:** sequencing (right after S24, right before S25), S25's narrowing to rename-only, S28's five cross-story resolutions, and S29's S23-"Restore all" exclusion are all sound as scoped. Go-ahead to implement is gated on Developer's sanity check landing (requested in parallel with Tester's S26/S27/S24 formal pass), not on any further review round. | Not Started | 13 |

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
