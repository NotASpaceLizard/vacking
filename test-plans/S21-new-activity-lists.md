# Test Plan — S21: Five new activity-specific lists (Hiking, Beach, Milly, Running, Skiing)

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 9/9 PASS, zero defects.** Sprint 8,
alongside S1's CR. Developer implemented and self-verified S1(CR)+S21
together (16/16, see `vacking-tests-sprint8.js`). Formal pass below is
tester's own independent script (`vacking-tests-s1cr-s21-formal.js`). Both
non-blocking ordering notes below are now resolved by the real
implementation — see the correction inline.

**Story:** As a user, I want four new activity-specific packing lists
(Hiking, Beach, Milly, Running) plus a Skiing list, so that I have ready-made
checklists for trips beyond the original 3 general-purpose lists.

**Acceptance criteria:** see BACKLOG.md S21 row (2026-08-26) for full verbatim
text; content itself lives in BACKLOG.md's "Current List Contents" section.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented. Architecturally identical to S1 (more
`LISTS` entries, zero new code paths) — same test pattern applies directly.

**Content verification (done directly, not re-derived — per scrum-master's
own note that this was already dedup-checked):** independently spot-checked
the arithmetic scrum-master already did, not the composition logic itself:
Cold = 7 items; Snow = Cold's 7 + 4 unique (after "extra thick socks"
dedup) = 11; Skiing = Snow's 11 flattened + Skiing's own 11 = 22. Counted
Skiing's literal array in BACKLOG.md directly: 22 entries, matches. The
"boots" (Skiing) vs. "snow boots" (inherited from Snow) non-collision call
is scrum-master's product judgment, not something I re-litigate — my job is
confirming the *rendered* list matches the *documented* literal array
exactly, which is what TC21.5 below does.

**Tooling:** Playwright, same setup as S1-S20.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **All five lists' content is fully specified, literal, ordered.** Direct
  analog of S1's TC1.4-1.6 pattern — read item text nodes in DOM order,
  compare against the exact array, for each of Hiking (9), Beach (10), Milly
  (29 — corrected from this draft's original "(28)" undercount once
  independently re-verified against the real implementation), Running (9),
  Skiing (22).
- **"Milly" needs no special-casing.** Just `name: 'Milly'`, rendered
  identically to `name: 'Clothes'` — testable as a plain string-equality
  check on the `<summary>` text, same as any other list. No pluralization,
  no "the Milly list," no special treatment to verify *for* — the test here
  is really confirming the absence of unwanted special-casing, not the
  presence of some feature.
- **None of the five are `weatherTriggered`.** Testable via the same
  mechanism S16 introduces for Rain/Cold/Snow (see
  test-plans/S16-weather-recommendations.md) — these five should default to
  *visible* under S16's new fallback rule (which excludes only
  `weatherTriggered` lists), unlike Rain/Cold/Snow. Cross-referenced here,
  not duplicated — S16 is where the fallback-rule assertion actually lives,
  but worth confirming that assertion covers Hiking/Beach/Milly/Running/
  Skiing too, not just the original 3.
- **Zero new code paths — full reuse of existing per-list infrastructure.**
  Testable as a straight regression re-run: S2 collapse, S6 per-list bulk
  control, S8-S12/S18-S20's full item lifecycle, S5/S17's visibility picker,
  all exercised against these 5 new lists using the exact same TCs already
  proven against Clothes/Toiletries/Electronics, just pointed at new
  `data-list-id` values. No new assertions needed beyond content/order.

### Non-blocking implementation-level notes (not escalated)

1. **List-of-lists display order isn't explicitly stated.** Same soft note
   S1's own test plan carries (and has carried since sprint 1, never an
   issue at 3 lists) — now genuinely worth a concrete assumption rather than
   a shrug, since the page goes from 3 lists to 11. Reasonable default
   (documented, not guessed): the exact order `LISTS` entries appear in
   BACKLOG.md's "Current List Contents" section — Clothes, Toiletries,
   Electronics, Hiking, Beach, Milly, Running, Rain, Cold, Snow, Skiing.
   Flagging so TC21.1 below has a concrete order to assert against rather
   than "any order" — cheap to confirm now, same tier as S17's "near the
   `<h1>`" structural-reading note.
2. **Skiing's position relative to the weather lists.** Documented right
   after Snow's own content in BACKLOG.md (both in the "Current List
   Contents" section and in the assumed order above), even though Skiing
   itself is a static/activity list, not weather-triggered — presumably
   grouped there for authoring convenience (it shares content with Snow),
   not necessarily meant as a rendering-order signal. Same non-blocking tier
   as note 1; TC21.1's assumed order treats this as intentional (Skiing
   rendering last) unless corrected.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC21.1 | 11 lists render, correctly ordered (per the assumed order in note 1 above) | Query DOM for `details.packing-list`; read `data-list-id`/`<summary>` order | Exactly 11, in the order: clothes, toiletries, electronics, hiking, beach, milly, running, rain, cold, snow, skiing (pending confirmation of note 1) |
| TC21.2 | Hiking items exact/order | Read item text nodes within Hiking in DOM order | Exactly the 9-item array: 10 essentials bag, hiking backpack, water bottles, binoculars, binocular phone adapter, maps, guide book, body glide, hiking shoes |
| TC21.3 | Beach items exact/order | Read item text nodes within Beach in DOM order | Exactly the 10-item array: bathing suits, beach blanket, beach umbrella, beach chair, beach towel, sun hoodie, crocs, hat, ziplock bags, beach backpack |
| TC21.4 | Milly items exact/order, "Milly" rendered verbatim as list title | Read Milly's `<summary>` text; read item text nodes in DOM order | `<summary>` reads exactly "Milly" (no special-casing); items exactly match the 28-item documented array, in order |
| TC21.5 | Running items exact/order | Read item text nodes within Running in DOM order | Exactly the 9-item array: running shoes, running socks, running shorts, running tanks, sunglasses, hat, water bottles, running sleeves, body glide |
| TC21.6 | Skiing items exact/order, matches the documented flattened 22-item array | Read item text nodes within Skiing in DOM order | Exactly the 22-item array from BACKLOG.md (Snow's 11 flattened + Skiing's own 11); "boots" and "snow boots" both present as genuinely distinct entries, no accidental collision/dedup at render time |
| TC21.7 | None of the 5 new lists are `weatherTriggered` | Fresh load, no destination ever set (S16 not yet exercised) | All 5 checked/visible by default in the "Show/hide lists" picker (see S16's fallback-rule TC for the full 8-vs-11 picture) |
| TC21.8 | Full per-list infrastructure reuse (regression) | Exercise S2 collapse, S6 bulk control, S8 add-item, S10 ignore, S18 delete on at least one new list (e.g. Hiking) | All behave identically to an original list — same assertions as their already-proven S2/S6/S8/S10/S18 test cases, just against a new `data-list-id` |
| TC21.9 | No console/pageerror | Load and interact with all 5 new lists | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC21.1-TC21.9 | Pending — not yet implemented (TC21.7 also depends on S16's fallback rule existing) | | | |

**Overall verdict:** Not yet executed — testability review only. No AC-level
ambiguities found requiring a product/design decision; content-verification
arithmetic double-checked and confirmed consistent with BACKLOG.md. Two
non-blocking notes on list-of-lists display order, neither escalated (a
reasonable documented-order default is already written into TC21.1). Ready
to build and test as written.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
