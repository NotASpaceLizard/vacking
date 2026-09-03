# Sprint Log

Template only. One entry per half-day sprint.

## Sprint 0 — 2026-08-24

- **Goal:** Team setup only — no requirements existed yet.
- **Committed stories:** None (backlog/sprint-log/questions templates created; team introductions).
- **Outcome:** Done. Templates created, developer/tester reachable and protocol confirmed.
- **Carryover:** None.

## Sprint 1 — 2026-08-24 (LOCKED IN)

- **Goal:** Core packing-list experience: render the three fixed MVP lists (Clothes,
  Toiletries, Electronics) with their PO-specified items, make each list collapsible,
  support check/uncheck per item, and persist checked state across browser reloads.
- **Committed stories:** S1, S2, S3, S4 (see BACKLOG.md, incl. literal item lists and
  developer's data-model notes). Follow-on work (dropdown multiselect, check/uncheck-all,
  add-temp/save-permanent/ignore/unignore) intentionally deferred to later sprints per
  scrum-master slicing, starting suggestion from main.
- **Outcome:** DONE — all 4 committed stories (S1-S4) pass. Developer built and
  self-verified S1-S4; tester independently executed the formal Playwright pass
  (25/25 assertions, S1 8/8, S2 6/6, S3 5/5, S4 6/6) — zero defects. Evidence in
  test-plans/S1..S4*.md (results tables, raw output, screenshots at
  c:\tmp\pw-test\). Team paused mid-sprint (PO offline) and resumed cleanly with
  no rework needed. BACKLOG.md S1-S4 moved to "Done".
- **Carryover:** None — sprint 1 goal fully met.

## Sprint 2 — 2026-08-24 (DRAFT — pending developer technical sanity check)

- **Goal:** Give users control over what's visible and let them bulk-toggle checked
  state, building directly on sprint 1's rendering/checkbox foundation: a persistent
  multiselect dropdown to show/hide the three lists (S5), a per-list check-all/
  uncheck-all control (S6), and a global check-all/uncheck-all across all currently
  displayed lists (S7).
- **Committed stories:** S5, S6, S7 (see BACKLOG.md). Deferred: S8-S12 (add-temp/
  save-permanent/ignore/unignore item lifecycle) — bigger data-model lift per
  developer's sprint-1 notes (source/ignored fields), proposed as sprint 3.
- **Outcome:** DONE — all 3 committed stories (S5-S7) pass. Developer built and
  self-verified S5-S7 (21 Playwright assertions) before handoff: checkbox-panel
  "Show lists" picker backed by `packing-visible-lists-v1`; hiding a list toggles a
  `hidden` attribute rather than destroying/rebuilding its section (fixes the
  render()-regression risk flagged at sanity-check); per-list and global
  check-all/uncheck-all each scoped correctly; hidden lists' data confirmed
  untouched by global actions; empty-state message exact text confirmed; reload
  persists visible-list selection + checked state together; zero console errors.
  Session was then interrupted (unrelated environment issue, see prior Resume
  Notes) before tester's formal pass began — resumed cleanly on 2026-08-25 with no
  re-planning needed. Tester independently executed the formal Playwright pass
  against the unchanged index.html/script.js/style.css: **25/25 test cases PASS,
  zero defects, zero console/pageerror events** (S5 9/9, S6 8/8, S7 8/8). Evidence
  in test-plans/S5..S7*.md (results tables, raw output), script at
  c:\tmp\pw-test\vacking-tests-s5-s7.js, screenshots at c:\tmp\pw-test\
  (s5-formal-01-empty-state.png, s6-formal-01-collapsed-regression.png,
  s7-formal-01-hidden-list-untouched.png). Notably confirmed at the data level (not
  just visually): hidden lists' localStorage entries are byte-for-byte untouched by
  global bulk actions (TC7.5), and collapsed lists stay collapsed through both
  per-list and global bulk actions (TC6.8/TC7.8 — the render()-regression risk from
  sanity-check does not reproduce). BACKLOG.md S5-S7 moved to "Done".
- **Carryover:** None — sprint 2 goal fully met.

## Sprint 3 — 2026-08-26 (LOCKED IN)

- **Goal:** Apply the PO's new dark-color-scheme requirement across the whole app,
  reusing the exact palette values from their sibling projects (vapanese/style.css,
  veather/color-palette.html) rather than inventing new colors — covering base
  page/card backgrounds, borders, text, accents, and the S5-S7 controls and S3
  checked-item dim treatment. Dark-only by default, no toggle (main's call, within
  orchestrator authority, not escalated to PO — see QUESTIONS.md).
- **Committed stories:** S13 (see BACKLOG.md for full acceptance criteria and
  palette values). Deferred: S8-S12 (add-temp/save-permanent/ignore/unignore item
  lifecycle) — remains proposed for a following sprint; sequenced after S13 per
  scrum-master reasoning (theme the existing UI once, before S8-S12 adds more
  elements that would otherwise need re-touching for dark mode).
- **Planning:** Developer's technical sanity check (2026-08-26) came back clean —
  no feasibility concerns, zero risk to S1-S12, small/low complexity (comparable to
  or smaller than S2). Ran actual WCAG contrast-ratio math and found/fixed two real
  gaps: border collapsed from an ambiguous `#444`-`#555` range to a single
  confirmed `#555`; the S3 checked-item dim treatment (`opacity: 0.55`, which
  measured ~4.27:1 — failing WCAG AA) replaced with an exact `#999` text color
  (~5.05:1, passes AA) combined with the existing `line-through`. Also caught that
  `:root`'s `color-scheme: light dark` needs to become `color-scheme: dark` so
  native form controls don't silently follow OS light-mode preference. All folded
  into BACKLOG.md's S13 AC. Tester's testability check (2026-08-26) followed:
  test-plans/S13-dark-color-scheme.md drafted, 9 of 12 test cases fully specified
  and executable as-is; 3 remain open (which CSS property carries the button accent;
  whether `<summary>` elements count as "headers" for accent purposes; whether
  `#999` muted text applies anywhere besides checked items, e.g. `.empty-state`) —
  all developer implementation calls, none needing PO, none blocking sprint lock.
  Mirrors the S5 pattern: lock now, developer resolves and reports concrete
  choices during implementation, tester finalizes exact assertions before formal
  execution. QUESTIONS.md's S13 testability-gap entry (tester) marked Answered.
- **Outcome:** DONE — S13 passes. Developer implemented S13 as a CSS-only pass
  (`style.css` only, `index.html` unchanged) using CSS custom properties in `:root`
  (`--bg-page:#1a1a1a`, `--bg-card:#2a2a2a`, `--border:#555`, `--text:#ddd`,
  `--text-muted:#999`, `--accent:#4da6ff`); `color-scheme` changed to `dark`;
  resolved the 3 open implementation items from tester's testability review:
  button accent is text color (bg stays transparent, border `#555`), `<summary>`
  elements do NOT get the accent (inherit `#ddd` body text — only `<h1>` is
  accented), and `#999` muted text also applies to `.empty-state` (replacing its
  old `opacity: 0.75`). Self-verified (12/12 Playwright). Tester then ran the
  formal pass: **12/12 test cases PASS, zero product defects, zero console/
  pageerror events** — every palette value confirmed exact via computed style,
  no colors outside the approved 6-hex palette anywhere, no theme-toggle control
  exists. TC13.12 regression re-ran S1-S4 and S5-S7 suites unmodified against the
  themed build: 25/25 and 26/26 pass, confirming zero functional regression from
  a CSS-only change. Evidence in test-plans/S13-dark-color-scheme.md (results
  table, raw output), script at c:\tmp\pw-test\vacking-tests-s13.js, screenshots
  at c:\tmp\pw-test\ (s13-01-empty-state-dark.png, s13-02-full-page-dark.png).
  Tooling note (transparency, not a product defect): the first TC13.12 run
  crashed due to a stale, unscoped selector in `vacking-tests.js` left over from
  before S5 added the "Show lists" picker `<details>` as a sibling under
  `#lists` — that test script was never re-run against a post-S5 build until
  now. Tester fixed it (scoped to `#lists > details.packing-list`, matching the
  pattern already used in later scripts) and re-ran clean; no app code involved.
  BACKLOG.md S13 moved to "Done".
- **Carryover:** None — sprint 3 goal fully met.

## Sprint 4 — 2026-08-26 (LOCKED IN)

- **Goal:** Two small, independent items sequenced together as a "polish" sprint
  right after theming: (1) reopen S6/S7 per PO change request — collapse each
  story's two separate "Check all"/"Uncheck all" buttons into a single dynamic
  button whose label reflects what will happen next based on current state
  ("Deselect all" if everything in scope is already checked, else "Select all"),
  plus an app-wide "check" -> "select" terminology sweep in user-facing text; (2)
  S14 — add a web app manifest and suitcase-emoji icon so the app gets a proper
  home-screen icon on mobile instead of a generic browser one, reusing S13's
  `#1a1a1a` for `theme_color`/`background_color`.
- **Committed stories:** S6 (reopen), S7 (reopen), S14 (see BACKLOG.md for full
  acceptance criteria). Deferred: S8-S12 (item lifecycle, bigger data-model lift)
  and S15 (trip-length auto-quantity, to be revisited alongside S8-S12's data-model
  work) remain proposed for sprint 5; S16 (weather recommendations) stays parked
  pending PO input on US-only vs. international scope.
- **Planning:** Developer's technical sanity check (2026-08-26) came back clean —
  no blockers. Confirmed the dynamic label genuinely needs live recompute logic
  (purely additive/derived state, zero risk to S1-S5): a helper checks "are all
  items in [scope] currently checked?" against existing `state`, wired to 2 event
  sources for S6 (per-list) and 3 for S7 (global, plus S5's visibility-picker
  handler since that changes global scope). Terminology sweep confirmed already
  fully covered by the button-label rework alone (grepped script.js/index.html —
  no other "check" wording exists). Surfaced one small product-facing edge case
  (S7: what the global label should say with zero lists displayed) — scrum-master
  decided directly (same authority as the S5 empty-state call): default to
  "Select all", logged in QUESTIONS.md. Estimate: small-to-medium for S6/S7
  (comparable to S5), tiny for S14. S14: developer confirmed veather's exact
  manifest technique (two SVG data-URI icons, 192x192/512x512, `#1a1a1a`
  theme/background) and flagged the `apple-touch-icon` tag as new (not copied
  from veather, which doesn't have one) — not a blocker. Tester's testability
  check (2026-08-26) followed: test-plans/S6*.md fully reworked (10 TCs),
  test-plans/S7*.md fully reworked (13 TCs after adding TC7.13 for the zero-lists
  empty-scope edge case, including a new TC7.6 for hidden-list
  exclusion from the label's own state computation), test-plans/S14-manifest-icon.md
  drafted new (8 TCs). Two minor S14 schema details left as developer's call,
  already covered by developer's stated plan. Nothing needs PO. Both dev and
  tester confirm no blockers — locking now.
- **Outcome:** DONE — all 3 committed stories (S6, S7, S14) pass. Developer
  implemented S6/S7/S14 exactly per the sanity
  check: `listControlButtons`/`globalControlButton` DOM refs,
  `isListFullyChecked`/`isScopeFullyChecked`/`labelFor` helpers, recompute wired
  into all 3 trigger points (individual item checkbox change, bulk-action click,
  and S5's visibility-picker change for the global control only); empty-scope
  default ("Select all") implemented as approved; no new localStorage keys, no
  persistence-format change. S14's manifest.json reuses veather's exact
  inline-SVG-data-URI technique (🧳, `#1a1a1a` bg/theme, `#4da6ff` accent fill);
  two `<link>` tags added to index.html (manifest + apple-touch-icon, both
  pointing at the same SVG data URI, no separate PNG per the deferred-fallback
  AC). Self-verified: 30/30 Playwright assertions, zero console/page errors —
  covers both dynamic labels through every recompute trigger, hidden-list data
  AND label exclusion, empty-scope default, reload persistence of the dynamic
  label (recomputes correctly from loaded state, not just live interaction), and
  manifest/icon link + content validity. Evidence:
  c:\tmp\pw-test\vacking-tests-s6-s7-s14.js,
  c:\tmp\pw-test\s6-s7-01-dynamic-labels.png. Developer flagged (not a defect):
  a `file://` page can't `fetch()` its own sibling `manifest.json` (CORS-blocked,
  same root cause as this app avoiding module scripts) — confirmed separately
  that the manifest `<link>` itself produces zero console errors under
  `file://`; tester should validate manifest.json content via direct file read,
  not in-page `fetch()`. Developer sending tester concrete selectors/behavior
  now, same handoff pattern as before. Awaiting tester's formal Playwright pass.

  **Formal test execution (2026-08-26):** Tester independently verified developer's
  reported selectors/values against the actual `index.html`/`script.js`/
  `manifest.json` on disk before writing test scripts — everything matched
  exactly. Result: **31/31 test cases PASS** (S6 10/10, S7 13/13, S14 8/8), zero
  product defects, zero console/pageerror events. Notably confirmed at the data
  level, not just visually: TC7.6 (a hidden list is excluded from the global
  label's own "is everything checked" computation, not just from the click's
  effect — a case that didn't exist under the old two-button design) and TC7.13
  (zero-lists-displayed correctly defaults to "Select all", click is a genuine
  no-op with `packing-state-v1` byte-identical before/after). Full regression
  baseline re-run: S1-S4 25/25, S13 12/12, S6/S7-v2 24/24 — zero collateral
  regression from S14's additive changes (old `vacking-tests-s5-s7.js`
  deliberately not re-run — it asserts the now-superseded two-button design,
  same historical-evidence handling as sprint 2's record). Tooling note
  (transparency, not a product defect): `vacking-tests-s13.js`'s TC13.5 was
  filtering buttons by the old static label text "Check all", which no longer
  exists post-rework — tester fixed it (selects the lone button directly) and
  re-ran clean, 12/12. Evidence in test-plans/S6*.md, S7*.md, S14*.md (results
  tables, raw output), scripts at c:\tmp\pw-test\vacking-tests-s6-s7-v2.js and
  vacking-tests-s14.js, screenshots at c:\tmp\pw-test\ (s6v2-01-collapsed-
  regression.png, s7v2-01-hidden-list-excluded.png, s14-01-load-with-
  manifest.png). BACKLOG.md S6/S7/S14 moved to "Done".
- **Carryover:** None — sprint 4 goal fully met.

## Sprint 5 — 2026-08-26 (LOCKED IN)

- **Goal:** Item-lifecycle management — let users add a one-off item for the
  current session (S8), promote it to a permanent list item (S9), ignore any
  item without deleting it (S10), review everything currently ignored (S11), and
  unignore an item back to its normal list (S12).
- **Committed stories:** S8, S9, S10, S11, S12 (see BACKLOG.md for full
  acceptance criteria). This is the biggest data-model lift so far: item shape
  moves from the sprint-1 `{id, name}` (plus reserved `source`/`ignored` fields
  that were deliberately never built until now) to something supporting
  temp/permanent provenance and an ignored flag. **S15 (trip-length
  auto-quantity) descoped from this sprint, 2026-08-26** — originally directed
  to fold in alongside this sprint's data-model work, but developer's sanity
  check flagged it as a genuinely different flavor of complexity (dynamic row
  count/recalculation) on top of an already-large lift; main agreed with that
  risk read and moved S15 to its own sprint 6. S16 (weather recommendations)
  remains parked pending PO's list content.
- **Outcome:** Pending. Developer's technical sanity check (2026-08-26) came back
  with no blockers — see BACKLOG.md technical notes for full detail. Summary:
  sprint-1's reserved `source`/`ignored` fields hold up, with a cleaner
  refinement (unified `list.items` array, `ignored` as its own keyed state
  store) approved directly. One decision resolved by scrum-master (logged in
  QUESTIONS.md): ignored items excluded from S6/S7's bulk effect and label
  computation. Tester's testability check (2026-08-26) followed: all stories
  confirmed testable, one test-plan file drafted per story (S8 10 TCs, S9 7 TCs,
  S10 8 TCs, S11 6 TCs, S12 7 TCs — S15's draft, 10 TCs, is a head start for
  sprint 6, not part of this sprint's scope). Tester independently confirmed the
  ignored-item-exclusion answer. Remaining before lock: a handful of small
  developer-implementation-level items (id-collision handling, empty/whitespace-
  name rejection, temp-marker removal on promotion, whether S11 respects S5's
  visibility filter, S12's exact-position regression risk) plus a
  regression-scope confirmation (S13 dark palette extending to all new sprint-5
  UI elements, S1/S4/S5 compatibility) — relayed to developer for confirmation.
  Developer's follow-up (2026-08-26) resolved all 5 cleanly: duplicate names
  allowed with no validation (temp item ids generated independently of the
  `slugify()` scheme, so no checked-state collision risk regardless); empty/
  whitespace name is a silent no-op on "Add"; S9 promotion cleanup confirmed
  complete (elements removed outright, not hidden); S11 confirmed buildable
  ignoring S5's visibility filter exactly as specified; S12's exact-position
  guarantee confirmed for free (ignore only toggles `hidden`, never reorders
  the DOM). Both regression-scope points also confirmed: S13's palette will be
  applied explicitly to every new element, and all new per-item controls are
  confirmed descendants of each list's `<details>` (S2 collapse contains them
  for free). Tester finalized test-plans/S10-ignore-item.md's TC10.6 to a firm
  expected value and added a clear deferred-to-sprint-6 note to
  test-plans/S15-trip-length-auto-quantity.md. No blockers from either side —
  locking now.

  **Self-verification (2026-08-26):** Developer implemented S8-S12 exactly per
  the locked AC: unified `list.items` array (po/temp/permanent tagged via
  `source`), `ignoredState` as its own persisted store parallel to checked-state,
  2 new localStorage keys (`packing-permanent-items-v1`, `packing-ignored-items-v1`).
  Ignored-item exclusion from S6/S7 wired directly into
  `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked`. Self-verified: 35/35
  Playwright assertions across all 5 stories, zero console/page errors. Regression
  re-run of prior self-verification scripts (S6/S7/S14: 30/30, S13: 12/12) also
  clean — relevant since this sprint touched shared bulk-action/label-computation
  code and shared CSS. One real fix caught during developer's own regression pass
  (not part of the original AC): S11's "No ignored items" message initially reused
  S5's `.empty-state` class, which would have broken that class's previous
  page-wide selector uniqueness — given its own `.ignored-empty-state` class
  instead (same visual styling via a shared CSS rule), already relayed to tester.
  Evidence: c:\tmp\pw-test\vacking-tests-s8-s12.js,
  c:\tmp\pw-test\s8-s12-01-full-state.png. Developer sent tester concrete
  selectors/behavior directly. BACKLOG.md S8-S12 moved to "In Review". Awaiting
  tester's formal Playwright pass — not yet executed as of this note.

  **Formal test execution (2026-08-26):** Tester executed the formal Playwright pass against
  S8-S12's finalized test plans: **37/38 test cases PASS** (S8 9/10, S9 7/7, S10 8/8, S11 6/6,
  S12 7/7). Full regression baseline re-run clean: S1-S4 25/25, S13 12/12, S6/S7-v2 24/24, S14
  8/8 — zero collateral regression from sprint 5's changes to shared bulk-action/label-computation
  code. **One defect, TC8.5 (S8):** checking or ignoring a temp item (`source:'temp'`) writes an
  entry into `packing-state-v1` and/or `packing-ignored-items-v1` keyed by that temp item's
  ephemeral id; the item itself correctly vanishes on reload per S8's AC, but the storage entry
  is never cleaned up — a genuine violation of S8's existing "never written to any storage key"
  clause. Root cause (tester, read directly from `script.js`): the checkbox `change` handler
  inside `createItemRow()` is generic across every item `source` and unconditionally calls
  `setChecked()`, which persists immediately, before any reload; nothing ever prunes the entry
  afterward because temp items are never reconstructed from storage (unlike permanent items).
  Repro: add a temp item, check it, inspect `packing-state-v1` (contains the temp id's entry),
  reload (item vanishes from UI, entry remains in `packing-state-v1` unchanged). Tester
  independently confirmed the identical pattern in S10's `packing-ignored-items-v1` store
  (previously an open, non-blocking question from S10's own testability review — "could an
  orphaned entry ever affect a future temp item" — now verified as a real, reproducible defect,
  not just theoretical; the temp-id scheme guarantees no future collision, so impact is
  storage-growth only, not correctness). No visible symptom to the user; low severity, but a real
  AC violation, not a design gap needing a product decision. Separate, **not** a defect (tester
  scored Pass, documentation-precision note only): S12/TC12.4 — `setIgnored()` clears a flag by
  setting it to `false` rather than deleting the key; functionally identical since `isIgnored()`
  checks truthiness, left to tester's own call whether test-plans/S12-unignore-item.md's wording
  needs tightening. Full write-ups/raw output in test-plans/S8-add-temp-item.md (Defect section)
  and test-plans/S10-ignore-item.md (related-finding note). **Sprint NOT closed** — BACKLOG.md
  S8-S12 stay "In Review." Code-change gate on `script.js`/`index.html`/`style.css` is lifted as
  of this note (Tester's formal pass concluded) — Developer's sequencing: (1) fix TC8.5 and its
  S10 equivalent first, small and well-scoped; (2) then move to S17 (Tools menu) implementation
  once the developer sanity-check exchange on that story is settled. Tester, now free, assigned
  to draft the S17 testability check in the meantime (not blocked on the TC8.5 fix landing first).
- **Outcome:** 37/38 formal test cases pass, zero regression — one open defect (TC8.5, temp-item
  storage-key leak in `packing-state-v1`/`packing-ignored-items-v1`, also confirmed in S10)
  pending Developer's fix and Tester's re-verification before sprint 5 can formally close. See
  "Formal test execution" above for full detail/evidence.

  **TC8.5 fix + self-verification (2026-08-26, developer):** On pickup, no on-disk record of a
  prior scrum-master design-fork ruling was found (checked BACKLOG.md/QUESTIONS.md/TEAM_LOG.md/
  both S8/S10 test-plan defect writeups) — flagged to main rather than blocking on it, then
  proceeded on the option required by S8's own unmodified AC text ("never written to any storage
  key"): keep temp items out of the shared `state`/`ignoredState` objects entirely (tracked
  in-memory on the item object instead), not a write-then-prune approach. Implemented in
  `script.js`: `isChecked`/`setChecked`/`isIgnored`/`setIgnored` now take the item object and
  branch on `source === 'temp'`; all call sites updated. Also added a migration step to S9's
  "Save" handler (not previously documented anywhere) so a checked/ignored temp item that gets
  promoted to permanent correctly carries its current value into the persisted stores at that
  moment, rather than silently reverting on the next reload. Self-verified: new dedicated script
  `c:\tmp\pw-test\vacking-tests-tc8.5-fix.js`, **6/6 pass** (zero trace in either storage key
  both pre- and post-reload for a checked+an ignored temp item; PO-item persistence regression
  check; S9-migration case). Re-ran tester's actual formal script
  `vacking-tests-s8-s12-formal.js`: **38/38 pass** (TC8.5 now passes; S10's informational orphan
  check now reads undefined/undefined). Full regression baseline re-run clean: S1-S4 25/25, S13
  12/12, S6/S7-v2 24/24, S14 8/8. BACKLOG.md's S8/S10 rows deliberately left at `In Review` —
  Tester's formal re-verification of TC8.5 is still needed before sprint 5 formally closes.

  **Re-verification and sprint closure (2026-08-26, tester + main):** Tester re-ran its own
  unmodified formal script against the fix: TC8.5 and its S10 counterpart now both resolve to
  `undefined` in their respective storage keys, before AND after reload — never written at all,
  a stronger result than "written then cleaned up." Independently corroborated against
  Developer's own dedicated fix script (6/6, including the S9-migration edge case) — zero
  discrepancy between the two independently-written scripts. TC8.5/S10: **PASS, re-verified.**
  Full detail/raw output in test-plans/S8-add-temp-item.md's "Re-verification" section. Tester
  also flagged, transparently, that the previously-reported "clean full regression baseline" is
  no longer reproducible as of re-verification time: S17 (Tools menu) had already landed in
  `script.js` (not merely "starting," as reported at the developer→scrum-master handoff) and
  removed the `.list-picker` `<details>` element that `vacking-tests-s13.js` and
  `vacking-tests-s6-s7-v2.js` depend on — both now fail/crash on a selector that no longer
  exists. Confirmed this is expected S17 relocation fallout, not a new product defect (same
  pattern as the S6/S7 change request invalidating its own predecessor's test scripts) — and
  confirmed it does not touch TC8.5/S10's own PASS verdict (tester's S8/S9/S10 assertions don't
  reference `.list-picker`/`.ignored-panel` at all). **Main's ruling:** close sprint 5 now on
  TC8.5/S10-specific evidence alone; don't hold sprint 5 open for the stale regression-script
  selectors, since fixing them requires S17's own relocated markup to test against anyway — that
  work is folded into Tester's upcoming S17 formal pass instead (updating
  `vacking-tests-s13.js`/`vacking-tests-s6-s7-v2.js` to open Tools first, same "fold the fix into
  the story that caused it" pattern already used for S6/S7's own predecessor scripts).
- **Outcome:** **CLOSED, 2026-08-26.** All 5 stories (S8-S12) formally pass: S8 10/10 (TC8.5
  fixed and re-verified), S9 7/7, S10 8/8 (S10-equivalent fixed and re-verified), S11 6/6, S12
  7/7 — zero open defects. BACKLOG.md S8-S12 moved to "Done". The one defect found this sprint
  (TC8.5, temp-item storage-key leak) was root-caused, fixed, and independently re-verified via
  two separate scripts before closure — same rigor as every prior sprint's closeout, just with
  a real defect in the loop this time instead of a clean first pass.
- **Carryover:** None into sprint 5's own scope. Two items carry forward into sprint 6, already
  in progress: S17 (Tools menu) implementation, which is what caused the regression-script
  selector staleness noted above — folding the selector fix into Tester's S17 formal pass rather
  than reopening sprint 5 for it (main's explicit ruling). S15 (trip-length) remains parked for
  its own future sprint per the existing sequencing.

## Sprint 6 — 2026-08-26 (LOCKED IN)

- **Goal:** Real PO follow-up on hands-on use: introduce a "Tools" menu/section near
  the top of the page to house secondary/settings-style features (currently
  scattered/buried), so the main packing-list UI stays clean. PO explicitly named
  trip length (S15), location + weather (S16), and ignored items (S11); said
  "maybe" for show/hide lists (S5) too.
- **Committed stories (proposed):** S17 (new — see BACKLOG.md for full AC). This
  supersedes an even smaller fix logged earlier the same day (auto-expand the
  ignored-items panel when non-empty) — see QUESTIONS.md, marked Superseded, not
  pursued standalone since S17 solves the same root complaint by relocating the
  panel to a prominent top-of-page menu instead. S17 is modeled as a new story
  that absorbs S5's and S11's relevant UI (scrum-master's call, per main's
  explicit either/or) rather than reopening their rows directly — both stay
  historically accurate/untouched at their current shipped/in-review state until
  S17 is actually implemented and formally tested. **Recommended (not yet
  locked):** S15 (trip length) deliberately NOT folded into this sprint — proposed
  as its own sprint 7 once Tools actually exists for its UI to live inside, same
  clean-slice reasoning that split S15 out of sprint 5 originally. S16 stays
  parked pending PO list content.
- **Planning status:** AC drafted directly by scrum-master (BACKLOG.md S17) per
  main's direction to scope this with the same rigor as the S6/S7 redesign reopen.
  **Update, 2026-08-26 (post sprint-5 formal pass):** sprint 5's formal S8-S12 pass
  has since concluded (37/38, one defect — TC8.5, see sprint 5 entry above) and the
  code-change gate on `script.js`/`index.html`/`style.css` that was blocking this
  story is lifted — the sequencing reason for holding Tester's testability check
  back no longer applies. Developer ran its own S17 sanity check in the meantime
  (while waiting on a handoff): no blockers, one AC-wording correction (BACKLOG.md
  S17's "auto-expand" clause described it as existing/retained behavior; it was
  actually never built before being folded into S17, so it's net-new code — fixed
  in BACKLOG.md). Tester's testability-check assignment for S17 was prepared but,
  per this session's recovery notes, not confirmed delivered before a stall —
  resent after recovery, and Tester (already independently mid-review from the
  direct-proceed instruction given at respawn) confirmed its own two open
  testability-review items resolved: (1) "Show/hide lists" relocation is
  content-only, S5's own `<details>`/`<summary>` trigger dropped, one click not
  two; (2) "not a modal" now has an objective structural check (no full-viewport
  backdrop, page stays interactive outside the panel, panel in normal document
  flow near the header). Tester also independently caught, cross-checked against
  three sources (S11's own finalized test-plan TC11.1, TEAM_LOG.md's
  developer-sanity-check entry, and scrum-master's message), and corrected its own
  `test-plans/S17-tools-menu.md` — the "auto-expand" bullet and TC17.7 now read
  "first-time functional check, not a regression carry-forward" (spot-checked
  directly against the file, confirmed accurate, not just taken on Tester's word).
  **S17's AC and test plan are now fully locked and mutually consistent — zero
  open items on either side.** Binding constraint unchanged: S17 implementation
  is sequenced behind Developer's TC8.5/S10 fix (self-verified 6/6 targeted + 38/38
  regression per Developer's report; formal evidence write-up still pending from
  Developer before this sprint-log entry can cite it directly).
- **Outcome:** Planning fully locked (AC + test plan) — implementation not yet
  started, sequenced behind TC8.5/S10's fix wrap-up.

  **Implementation + self-verification (2026-08-26, developer):** Built once TC8.5/S10's fix was
  done and self-verified (see sprint 5 entry above). `script.js`: `buildListPicker()` replaced
  with `buildListPickerOptions(onVisibilityChange)` (returns just the checkbox `<ul>`, no
  `<details>/<summary>` wrapper — the old `.list-picker` no longer exists anywhere); new
  `buildToolsPanel()` builds the header dropdown with two `.tools-subsection` children -
  "Show/hide lists" (`<h2>` heading + the relocated `<ul>`) and "Ignored items" (S11's panel
  relocated verbatim, own `<summary>` intact); `init()` appends it into `<header>` next to `<h1>`
  instead of into `#lists`. Auto-expand implemented as genuinely new code in
  `refreshIgnoredPanel()` (one-directional - forces `.open = true` when non-empty, never forces it
  back closed). `style.css`: header becomes a flex row, `.tools-panel` joins the shared card-style
  selector (S13 palette reused verbatim), new `.tools-subsection`/`.tools-subsection h2` spacing
  rules. Resolved both of Tester's implementation-level testability-review open items directly:
  Tools/`<h1>` share the same `<header>` parent (TC17.1's proposed reading, confirmed); sub-section
  heading is `<h2>` not `<h3>`, avoiding a skip from `<h1>` straight to S11's existing internal
  `<h3>` per-list groupings. Self-verified with a new script,
  `c:\tmp\pw-test\vacking-tests-s17.js`: **19/19 pass** — covers every draft TC in
  test-plans/S17-tools-menu.md (TC17.1-TC17.14) plus extra depth on the auto-expand/close-reopen
  interaction and the exact-position unignore check (verified via the row's own `hidden` property
  directly, not Playwright's `.isHidden()`, since that also reflects the list's separate S5
  hidden state and would conflate the two). One real bug caught and fixed during this
  self-verification pass, not left for tester to find: an early edit accidentally dropped the
  `listsSection` variable declaration inside `buildToolsPanel`, throwing `ReferenceError:
  listsSection is not defined` and silently preventing the entire Tools panel from rendering
  (`header details.tools-panel` count 0) — caught immediately via a direct page-error check
  before it reached the verification script, fixed, re-verified clean (19/19 again, plus a
  targeted h2-heading smoke check). Full regression baseline: `vacking-tests.js` (S1-S4) 25/25,
  `vacking-tests-s14.js` 8/8, and the TC8.5 fix's own `vacking-tests-tc8.5-fix.js` 6/6 — all fully
  clean, confirming zero interaction between the two changes. **Expected, non-regression
  breakage:** `vacking-tests-s13.js` and `vacking-tests-s6-s7-v2.js` (from TC7.6 onward) time out
  on the now-removed `details.list-picker` selector, and `vacking-tests-s8-s12-formal.js` fails
  clicking the ignored panel's `<summary>` directly (now only reachable after opening Tools first)
  — exactly the selector-staleness risk Tester's own testability review flagged in advance ("Still
  open" item 3), not an app defect; `vacking-tests-s17.js`'s TC17.6/S17.10/S17.11-equivalent
  checks independently re-prove the underlying S5/S7/S11 behavior still works correctly through
  the new location. BACKLOG.md's S17 row set to `In Review` (not `Done`) — Tester's formal pass
  against test-plans/S17-tools-menu.md (with updated selectors for the relocated controls) is
  still needed.

  **Formal test execution + sprint closure (2026-08-26, tester + main):** Tester executed the
  formal Playwright pass against the locked test-plans/S17-tools-menu.md: **14/14 test cases
  PASS, zero defects** (TC17.1-TC17.14, including the not-a-modal structural checks and the
  auto-expand-fires-independent-of-Tools-open-state distinction at TC17.7). Folded in all three
  stale-selector fixes caused by S17's relocation (not two, as first relayed — Developer's fuller
  report named a third): `vacking-tests-s13.js` and `vacking-tests-s6-s7-v2.js` (both hit the
  removed `.list-picker` selector) plus `vacking-tests-s8-s12-formal.js` (the ignored panel's
  `<summary>` is now reachable only after opening Tools first). Full regression baseline
  re-established across the whole suite: S1-S4 (25/25), S13 (12/12), S6/S7-v2 (24/24), S14
  (8/8), S8-S12 formal (38/38, includes TC8.5/S10's already-confirmed fix), S17 (14/14) — **121/121
  total, zero collateral regression.** One implementation detail flagged during the pass (TC17.11:
  the nested `.ignored-panel` now renders on `--bg-page` rather than `--bg-card` post-relocation)
  — ratified directly by main as a deliberate, sensible call (normal UI hierarchy for a nested
  sub-panel, still within the approved S13 palette, no functional change), logged in BACKLOG.md's
  S17 technical notes as closed, not left open. **Sprint 6 CLOSED, 2026-08-26.** BACKLOG.md's S17
  row moved to `Done`.
- **Outcome:** **CLOSED.** S17 formally passes 14/14, zero defects, full 121/121 regression clean.
  The Tools menu now consolidates S5's list-visibility picker and S11's ignored-items panel into a
  single header dropdown, with the auto-expand-when-non-empty behavior (genuinely new code, not a
  carry-forward, per the earlier wording correction) working as specified.
- **Carryover:** S15 (trip-length auto-quantity) remains parked for its own future sprint, now
  that Tools exists for its UI to live inside per the original sequencing rationale. S16 (weather
  recommendations) stays parked pending PO list content.

## Sprint 7 — 2026-08-26 (LOCKED IN)

- **Goal:** New PO requirement, relayed by main with explicit "same rigor as S6/S7 and S17"
  instruction: a "Delete" feature for items — stronger than S10's ignore, with a recovery path
  for PO/permanent items via a new Tools sub-section, and outright removal for temp items (never
  recoverable, matching their existing all-in-memory lifecycle) — plus two confirm-gated reset
  actions ("Restore original items," "Factory reset").
- **Committed stories (proposed):** S18 (delete the mechanic), S19 (view + restore deleted items —
  new "Deleted items" Tools sub-section), S20 (the two reset actions — new "Reset options" Tools
  sub-section). See BACKLOG.md for full AC. Split into three, not one, mirroring S8-S12's
  granularity rather than S17's single-story treatment — full rationale in BACKLOG.md's S18-S20
  technical notes (S18 stands alone as a complete testable slice; S19's view+restore aren't split
  further the way S11/S12 were, since a restore-less deleted-items panel would be near-pointless
  here; S20 is its own story since the two reset actions have no precedent in the app and could
  ship or slip independently of S18/S19).
- **Planning status:** AC drafted directly by scrum-master (BACKLOG.md S18/S19/S20) per main's
  instruction to scope with full rigor before implementation. Seven cross-story/UX-detail
  decisions resolved directly within scrum-master's existing delegated authority (Delete's
  availability from the Ignored panel; ignored+deleted dual-state panel priority; no confirm on
  individual delete; Deleted-items auto-expand parity with Ignored items; Factory Reset also
  clearing `packing-visible-lists-v1`; both reset buttons staying always-enabled; the four
  sub-sections' final ordering) — logged in QUESTIONS.md, none needed PO escalation, several were
  explicitly left open by the PO's own request for scrum-master/developer to decide. Developer
  sanity check and tester testability check both requested now, in parallel rather than
  sequenced — unlike the S17/sprint-5 overlap, there's no active formal-test run right now to
  avoid disturbing. **Sequencing confirmed by main, 2026-08-26 (was a recommendation, now
  locked):** this sprint ahead of S15 (trip-length) — a fresh, explicit PO ask reasonably
  outranks S15, which has no urgency and was already sitting parked. Main also reviewed and
  approved all seven delegated decisions with no overrides (see QUESTIONS.md/BACKLOG.md). S16
  stays parked regardless, pending PO weather-list content.

  **Developer sanity check (2026-08-26):** No blockers. Confirmed the proposed `isDeleted`/
  `setDeleted` pattern (mirrors `isChecked`/`isIgnored` exactly) is correct; `isListFullyChecked`/
  `isScopeFullyChecked`/`setAllChecked` each get a second skip condition; `refreshIgnoredPanel()`'s
  filter becomes one added clause. **Real correctness catch:** row-hidden state must become a
  single derived helper (`hidden = isIgnored(...) || isDeleted(...)`), not a hardcoded boolean per
  handler — without it, S19's individual Restore and S20's "Restore original items" would
  incorrectly un-hide a still-ignored item in the main list, a live AC violation. Folded into
  BACKLOG.md's S18 AC as a required fix, not left to unilateral implementation judgment. Also:
  every mutating action must refresh both the Ignored and Deleted panels unconditionally. **Factory
  Reset decision:** clears the 5 relevant storage keys then `window.location.reload()`, rather than
  re-invoking `init()` in place — a second call would append duplicate DOM and leave every
  module-level cache pointing at orphaned nodes, a real risk the AC's original "may use a full
  re-render" language hadn't accounted for. Full detail in BACKLOG.md's S18-S20 technical notes.
  Estimate: comparable to, maybe slightly larger than, S8-S12 — mainly Factory Reset's system-wide
  blast radius. No blockers — ready to implement once locked and tester's check lands.

  **Tester testability check (2026-08-26):** S18/S19 confirmed testable with no AC gaps — both
  modeled tightly on S10/S11/S12/S17's already-proven patterns. Test plans drafted:
  test-plans/S18-delete-item.md, test-plans/S19-view-restore-deleted-items.md,
  test-plans/S20-reset-options.md. S20 surfaced two genuine open items, both ratified by main
  directly (no PO escalation, same tier as every prior edge-case call): "Restore original items"
  live-updates with no reload (Factory Reset's reload approach is a carve-out specific to that
  action, not a shared pattern); Factory Reset closing Tools/resetting collapse state is an
  automatic, correct consequence of the real page reload, needing no special handling. Confirmed
  directly with tester — no test-case rewrites needed, both TCs were already written to these
  readings. No blockers.

  **Sprint 7 LOCKED, 2026-08-26.** Both checks landed clean; every open item resolved with no PO
  escalation needed. Developer to begin implementation next.

  **Implementation + self-verification (2026-08-26, developer):** Built exactly per the locked AC
  and the sanity check's binding fixes. `script.js`: `isDeleted`/`setDeleted` mirror
  `isChecked`/`isIgnored`; `isListFullyChecked`/`isScopeFullyChecked`/`setAllChecked` each gained
  the second (deleted) skip condition; `refreshIgnoredPanel()`'s filter excludes deleted items. A
  new shared `updateRowHidden(list, item)` helper (`hidden = isIgnored(...) || isDeleted(...)`) is
  called from every mutating path instead of any handler hardcoding a boolean - the fix the
  sanity check flagged as binding. New `deleteItem(list, item)` is the single shared delete path
  for both the main-row and Ignored-panel "Delete" buttons: temp items spliced out of
  `list.items`/`itemRowsByListId` and their `<li>` removed outright (zero storage trace, ever);
  po/permanent items get a `packing-deleted-items-v1` entry and stay hidden in place. New
  `buildDeletedPanel()`/`refreshDeletedPanel()` mirror the Ignored panel closely (own
  `<details>`, own one-directional auto-expand via `anyDeleted`, distinct
  `.deleted-*` class names paired with shared CSS rules). `buildToolsPanel()` gained "Deleted
  items" and "Reset options" in the PO-specified order. `restoreOriginalItems()` clears
  `packing-deleted-items-v1` only for currently-`source:'po'` items, live-updates, no reload.
  `factoryReset()` clears all 5 relevant storage keys then `window.location.reload()` exactly as
  planned - sidesteps needing any new DOM-teardown/cache-reset code, and the reload alone
  satisfies "remove permanent items from `list.items`" with no explicit splice needed. Both
  reset buttons gated by `window.confirm()` with concrete wording (developer's call, as
  delegated). `style.css`: `.deleted-panel` joined the shared card/summary selectors; new
  `.reset-controls` flex row. Self-verified with a new script,
  `c:\tmp\pw-test\vacking-tests-s18-s20.js`: **18/18 pass**, including the specific case the
  sanity check flagged as a real risk (TC S19.2: restoring a still-ignored deleted item reveals
  it in the Ignored panel, not the main list - confirms the `updateRowHidden` fix is actually
  load-bearing) plus full coverage of delete/restore for all three sources, the ignored+deleted
  dual-state priority, both reset actions (including Factory Reset's cancel-leaves-untouched and
  confirm-wipes-and-reloads-to-pristine paths), and both buttons' always-enabled state. Full
  regression baseline re-run clean: S1-S4 25/25, S13 12/12, S6/S7-v2 24/24, S8-S12-formal 38/38
  (both of the latter two already updated by tester's S17 pass to open Tools first - no
  staleness hit this round), S14 8/8, TC8.5-fix script 6/6. One expected, non-regression
  staleness noted in the developer's own S17 self-verification script (not tester's): its
  sub-section-count assertions now correctly read 4 instead of 2, since S18-S20 filled exactly
  the reserved slots S17's AC anticipated for future stories - every other S17 assertion in that
  script still passes. Status set to `In Review` on S18/S19/S20 - Tester's formal pass grants
  `Done`, per the established pattern.

  **Formal test execution + sprint closure (2026-08-26, tester + main):** Tester executed the
  formal Playwright pass against its own independently-written script, covering all three
  finalized test plans: **27/27 test cases PASS, zero defects** (S18 9/9, S19 9/9, S20 9/9).
  Specifically re-proved, independently rather than taken on developer's self-verification word,
  the exact dual-state interaction developer's own sanity check had flagged as the real risk in
  this sprint: TC18.6 (ignore → delete → item disappears from the Ignored panel live, ignored
  flag stays `true` underneath) and TC19.4 (the round-trip's other half — ignore → delete →
  restore correctly reappears in the Ignored Items panel, not the main list). Full regression
  baseline re-run clean: **154/154 total** across every suite (S1-S4, S13, S6/S7-v2, S8-S12
  formal, S14, TC8.5-fix, S17, S18-S20 combined) — zero collateral regression from this sprint's
  changes to shared row-hidden/panel-refresh logic. Two tester-script bugs caught and fixed
  transparently during this pass, neither a product defect: an overly-broad checkbox selector in
  TC20.6, and a Playwright dialog-listener leak (both tooling-only, same disclosure discipline as
  every prior sprint's tooling notes, e.g. sprint 3's stale-selector catch). S17's own
  self-verification script also updated for the expected 4-sub-section count now that S18-S20
  fill its two previously-reserved slots — confirmed non-regression, not a defect. **Sprint 7
  CLOSED, 2026-08-26.** BACKLOG.md's S18/S19/S20 rows moved to `Done`.
- **Outcome:** **CLOSED.** S18/S19/S20 formally pass 27/27, zero defects, full 154/154 regression
  clean. The Delete feature (individual delete for every item source, a "Deleted items" recovery
  panel mirroring "Ignored items," and two confirm-gated reset actions) ships complete, with the
  dual ignored+deleted state interaction independently re-verified rather than assumed.
- **Carryover:** None into sprint 7's own scope. S15 (trip-length auto-quantity) remains parked
  for its own future sprint per the confirmed sequencing (this sprint was run ahead of it at
  main's confirmation). S16 (weather recommendations) stays parked pending PO list content.

## Sprint 8 — 2026-08-26 (CLOSED 2026-08-26, status flip missed at the time — corrected 2026-09-03)

- **Goal:** PO delivered a large content batch (relayed by main, "same rigor as S17/S18-20"
  instruction). Split into two sprints by risk flavor: this sprint is the low-risk content half —
  a CR updating the original 3 lists' content verbatim, plus 5 new static/activity lists
  (Hiking, Beach, Milly, Running, Skiing) architecturally identical to S1. The real nuance (the
  weather engine) is sprint 9 instead, so it isn't rushed alongside pure content work.
- **Committed stories (proposed):** S1 (CR, reopened — new Clothes/Toiletries/Electronics
  content), S21 (new — Hiking/Beach/Milly/Running/Skiing). See BACKLOG.md for full AC and the
  "Current List Contents" section for the literal item arrays. Renamed/removed items from S1's CR
  orphan old checked/ignored/deleted/permanent-item storage entries — PO explicit, not a
  regression, no cleanup needed (distinct from TC8.5's defect, see BACKLOG.md's note on why the
  two aren't in tension). **Late additions, 2026-08-26:** PO added two more Toiletries items.
  "Canker sore patches" landed before this sprint locked — folded directly into S1's CR content,
  no separate follow-up CR needed. "Chap stick" landed after Developer had already implemented
  and self-verified this sprint (see below) — routed as a small explicit follow-up to
  already-shipped code instead of reopening the CR (scrum-master's call); Developer to fold the
  one-line addition in, Tester's still-pending formal pass picks up the final count directly, no
  separate re-verification cycle needed. Toiletries is now 30 items.
- **Planning status:** AC drafted directly by scrum-master (BACKLOG.md S1's CR / S21). Skiing's
  flattened-content dedup check (PO explicitly asked for verification) done directly: no
  collision against Snow/Cold's own flattened set — "boots" (Skiing's own, ski boots) and "snow
  boots" (inherited from Snow, general winter footwear) are genuinely distinct items. Developer
  sanity check and tester testability check both requested now, in parallel with sprint 9's
  requests below — no active formal-test run to avoid disturbing. **Sequencing confirmed by
  main, 2026-08-26 (was a recommendation, now locked):** this sprint ships first, ahead of
  sprint 9 (S16) — pure content, no architectural risk, fastest path to being done; S15
  (trip-length) stays parked behind both. Main also reviewed the full S1(CR)/S21/S16/S22
  breakdown with no overrides.

  **Developer sanity check + tester testability check (2026-08-26):** Confirmed rubber stamp, as
  expected. Developer grepped the whole codebase for any hardcoded "exactly 3 lists" assumption —
  found zero, every per-list mechanism already iterates `LISTS` generically, so this is purely
  literal-array edits with no code path touched. Independently re-verified (not taken on faith)
  the Skiing/Snow/Cold arithmetic and dedup, and confirmed cross-list item-name reuse is a
  complete non-issue (ids only need uniqueness within one list, never across lists). Tester
  confirms S1/S21 as clean, direct rewrites of S1's own already-proven test pattern — no gaps. No
  blockers either side. **Sprint 8 LOCKED, 2026-08-26.**

  **Implementation + self-verification (2026-08-26, developer):** Pure `LISTS` literal-array
  edits in `script.js`, zero other code touched (confirmed: no diff outside the `LISTS`
  definition). Clothes/Toiletries/Electronics replaced verbatim (11/29/11 items at the time of
  this self-verification, including "canker sore patches" — "chap stick" arrived after this ran,
  see the late-additions note above, tracked as a separate small follow-up); five new entries
  appended for Hiking (9)/Beach (10)/Milly (29)/Running (9)/Skiing (22). Self-verified with a new
  script, `c:\tmp\pw-test\vacking-tests-sprint8.js`: **16/16 pass** — all 8 lists render correctly,
  every existing per-item/per-list mechanism (checked-state, collapse, bulk controls,
  ignore/delete, visibility picker) verified working against the new content and against brand-new
  S21 lists with zero special-casing required. Also confirmed the PO-waived orphaned-old-id case
  is genuinely harmless (no error, no phantom row). Full regression sweep across every prior test
  script found failures, but traced every single one back to the exact same expected root cause —
  hardcoded old list counts/names/ids that this CR explicitly superseded (3 lists is now 8, 34
  total items is now 130+) — zero unexplained or novel failures. Those old scripts' content
  assumptions need updating for their own future runs — tester's territory, same handling as every
  prior content/relocation change. Status set to `In Review` on S1/S21 — Tester's formal pass
  grants `Done`.

  **"Chap stick" follow-up landed (2026-08-26, developer):** added to Toiletries after "canker
  sore patches" — verified directly in `script.js`, matches BACKLOG.md's canonical content
  exactly, genuinely 30 items now, not just documented as such. Smoke-verified (fresh load,
  30-item count, zero console/pageerror) rather than a full `vacking-tests-sprint8.js` re-run —
  reasonable for a single literal-string addition with zero logic branches. That script's own
  list-count assertion (8 total) is now additionally stale on top of the item-count delta, since
  S16's 3 weather lists have since been added to `LISTS` too — needs an update pass before its
  next real use, same handling as the other stale regression scripts noted above.
- **Outcome (superseded below, kept for the historical record):** Implemented and self-verified
  (16/16) with the "chap stick" follow-up now also landed and verified — zero unexplained
  regression. Only Tester's formal pass remains before this sprint can close.
- **Carryover (superseded below):** Tester's formal S1/S21 pass (against the final 30-item
  Toiletries count) is the one remaining item before sprint 8 closes.

- **Formal test execution, 2026-08-26 (genuinely happened at the time — this entry catches the
  paper trail up, corrected 2026-09-03):** Tester executed the formal Playwright pass against
  `test-plans/S1-render-fixed-lists.md`/`test-plans/S21-new-activity-lists.md`, written fresh
  (`vacking-tests-s1cr-s21-formal.js`) against the actual on-disk S1(CR)+S21 content rather than
  reused from Developer's self-verification script. **S1: 11/11 PASS. S21: 9/9 PASS. Zero
  defects.** Full regression baseline re-run: 154/154 across 6 independently-updated scripts
  (each fixed for the new 8-list/131-item content this sprint introduced), zero collateral
  regression.
- **Outcome:** **CLOSED.** S1(CR) and S21 formally pass 11/11 and 9/9, zero defects, full 154/154
  regression clean. **Real housekeeping gap, caught 2026-09-03 by QA's first sweep (finding R8),
  independently verified before acting on it:** BACKLOG.md's S1/S21 rows were never actually
  flipped to `Done` at the time despite the pass being real and clean — both status columns sat
  at `In Review` for roughly a week while this exact script kept getting cited as a clean
  canonical regression suite in nearly every subsequent sprint. Flipped to `Done` now, evidence
  cited directly in each row. Separately, `test-plans/S21-new-activity-lists.md` had its own
  internal self-contradiction (STATUS line said "9/9 PASS" while the Results table below it still
  read "Pending") — a distinct doc bug from the BACKLOG.md status-flip gap, already fixed by
  Tester during the same QA sweep (re-ran the script fresh 2026-09-03, zero drift, still 9/9).
- **Carryover:** None into sprint 8's own scope — closed out, just later than it should have been.

## Sprint 9 — 2026-08-26 (LOCKED IN)

- **Goal:** S16 (weather-based packing recommendations) — finally unblocked, PO delivered the
  actual list content and confirmed the one open design question that mattered most (composed
  lists render as one merged, flattened list, not multiple simultaneous ones). Split from sprint
  8's content batch because this one carries real architectural nuance: a network-dependent
  forecast fetch, real trigger-definition ambiguity, and a genuine visibility-architecture
  decision — deserves its own focused review, not a quick nod alongside pure content work.
- **Committed stories (proposed):** S16 (see BACKLOG.md for full AC). Three new weather-triggered
  lists (Rain, Cold, Snow — Snow's content is Cold's 7 + Snow's own 4 unique, hardcoded
  flattened, no runtime composition engine per PO's explicit simplification instruction), a
  destination input + forecast-fetch abstraction living in S17's reserved "Location & weather"
  Tools sub-section, and an auto-show mechanism that reuses S5's existing visibility
  infrastructure entirely rather than inventing a parallel one.
- **Planning status:** AC drafted directly by scrum-master (BACKLOG.md S16). Key architecture
  decisions already resolved and folded into the AC (full reasoning there, summarized in
  QUESTIONS.md): weather lists are ordinary, always-manually-toggleable picker entries; a
  forecast trigger just programmatically flips the same visibility-change path a manual click
  uses; the nudge is one-directional (only ever adds a list to `visibleListIds`, mirrors S17's
  auto-expand precedent, never fights a user's own unchecking); Cold's auto-trigger specifically
  suppresses itself when Snow's also fires (PO's own suggestion); the picker's missing-key
  default now excludes `weatherTriggered` lists (a necessary consequence, not optional); Factory
  Reset (S20, already Done) gets a small addendum clearing the new destination key. **Deliberately
  left open for Developer's sanity check, not guessed here (PO's explicit instruction):** the
  exact NWS forecast-response field(s)/matching approach for classifying "rainy day" and "snow
  day" — Developer to confirm against real data via veather's existing fetch code. Developer
  sanity check and tester testability check both requested now, alongside sprint 8's. **Sequencing
  confirmed by main, 2026-08-26 (was a recommendation, now locked):** runs after sprint 8, ahead
  of S15 — a fresh, explicit PO ask reasonably outranks S15, same reasoning already applied to
  S18-S20's sequencing. Main also reviewed the full S1(CR)/S21/S16/S22 breakdown with no
  overrides, and specifically called out the default-visibility exclusion for weather-triggered
  lists as a real necessary fix, not an optional nice-to-have.

  **Developer sanity check (2026-08-26):** Real findings, all folded directly into BACKLOG.md's
  S16 AC (full detail there, summarized here): the NWS "rainy day"/"snow day" classification is
  confirmed against real live `api.weather.gov` payloads (two locations) — text-match
  `shortForecast`+`detailedForecast` against `/rain|shower/i`/`/snow|flurr|blizzard/i`, exactly
  what veather's own shipped code does; `probabilityOfPrecipitation.value` explicitly does NOT
  work as a clean trigger signal (verified: a "Mostly Sunny" day showed 4-14%, a "Slight Chance
  Rain Showers" night showed exactly 15% — no clean threshold). **Genuine load-bearing catch:**
  NWS periods alternate day/night; a night period's `temperature` is that night's LOW, not a
  day's high — Cold's trigger MUST filter to `isDaytime === true` periods specifically, or a
  mild day with a cold overnight low could wrongly trigger Cold. Rain/Snow, by contrast, check
  every period regardless of `isDaytime` (developer's own call, adopted). On the specific
  question asked (is reusing S5's visibility path actually clean): no — a real, necessary
  refactor is required, not optional: the visibility-change logic is currently a private closure
  inside `init()` with no shared, callable path; needs promotion to a named `setListVisible`
  function plus a new `visibilityCheckboxesByListId` map (same shape of gap S18's
  `deleteItem`/`updateRowHidden` extraction hit). Confirmed no persistence-timing race (JS is
  single-threaded). Also generalized the missing-key fallback fix to all three of
  `loadVisibleListIds()`'s synthesized-default branches, not just the literal missing-key case.
  Estimate: real, moderate-to-large lift — new fetch/geocoding abstraction, destination
  input+persistence, trigger evaluation with the day/night nuance, the visibility-function
  promotion, Cold/Snow suppression, the S20 amendment. No blockers.

  **Tester testability check (2026-08-26):** Gave S16 the deep-scrutiny treatment it needed —
  network calls mocked via Playwright's `page.route()` against the real field names developer's
  dig surfaced, genuinely new testing ground for this project (veather itself has no automated-
  test precedent to defer to). All 5 items scrum-master flagged got a dedicated TC. Two open
  items ratified directly (tester + main): destination input fetches on blur, not per-keystroke;
  fetch failures log via `console.warn`, not `console.error` (preserves this app's established
  zero-`console.error` convention). Both folded into BACKLOG.md's S16 AC, no TC rewrites needed.
  No blockers.

  **Sprint 9 LOCKED, 2026-08-26.** Both checks landed clean, every open item resolved with no PO
  escalation needed.
- **Outcome:** Locked — AC, sequencing, developer sanity check, and tester testability check all
  clean. Implementation **started, deliberately stopped at a clean checkpoint** partway through
  (PO wrapping up for the night) rather than pushing into the larger, riskier remaining pieces.

  **Resume Notes — 2026-08-26, end of day (deliberate pause, not an incident):** PO signed off for
  the night; Developer picked the smallest safe, fully self-contained slice of S16 rather than
  starting the bigger interdependent work with no guarantee of finishing before being cut off.

  **Done and self-verified tonight:**
  - Three new `LISTS` entries added — `rain`/`cold`/`snow`, each with `weatherTriggered: true` (a
    new list-level field). Content hardcoded literally per the locked AC: Rain (6 items), Cold (7
    items), Snow (11 items = Cold's 7 + Snow's own 5, deduped by name). Total list count is now
    11.
  - `loadVisibleListIds()` refactored to a shared `defaultVisibleListIds()` helper (filters out
    `weatherTriggered` lists) used by all three synthesized-default branches (missing key, JSON
    parse failure, parsed-but-not-an-array) — per the sanity check's generalization, not just the
    literal missing-key case.
  - Small unrelated follow-up folded in at the same checkpoint (Scrum Master's request, landed
    mid-session): added "chap stick" to the Toiletries array (after "canker sore patches", same
    lip/mouth grouping) — Toiletries is now 30 items, not 29.
  - Self-verified directly: fresh load renders all 11 lists correctly (Toiletries confirmed at 30
    items); Rain/Cold/Snow confirmed hidden by default while all 8 non-weather lists stay visible,
    checked identically across all three fallback branches (missing key, corrupt JSON, non-array
    value) — not just the happy path. Zero console/pageerror throughout. Re-ran the TC8.5-fix
    regression script (6/6 clean) to confirm the checked/ignored/deleted persistence machinery is
    completely unaffected, since nothing touched tonight overlaps with it.

  **Update, next session — `setListVisible`/`visibilityCheckboxesByListId` refactor now DONE and
  self-verified (no longer in the "not started" list below):** the visibility-change logic that
  used to be a private closure inline inside `init()` (wired only to the picker's own checkboxes)
  is now a shared, named, module-level `setListVisible(listId, visible)` function - mutates
  `visibleListIds`, persists, flips the section's `hidden`, ticks the picker's checkbox via the
  new `visibilityCheckboxesByListId` map (nothing retained a DOM reference to those checkboxes
  before this), and updates the empty-state/global-label derived UI. `updateEmptyState()` and its
  `emptyStateEl` reference were promoted to module level too, for the same reason. Self-verified:
  manual checkbox toggle still works end-to-end (hides section, persists, ticks correctly);
  S7's hidden-list label-exclusion regression re-confirmed after the refactor; reload persistence
  of both visibility and checked-state confirmed intact; TC8.5-fix regression script re-run clean
  (6/6); zero console/pageerror throughout. Not yet exercised from any caller *other than* the
  picker checkbox itself, since no second caller exists yet (that's next) - but the function has
  no branch on "who called it," so this is a structural, not just empirical, confirmation.

  **Still NOT started as of this note — do not assume partial progress exists on any of this:**
  - The forecast-fetch abstraction (Nominatim geocoding + api.weather.gov forecast, behind the
    PO-mandated single small function).
  - The destination `<input>` + `packing-destination-v1` persistence, and its Tools "Location &
    weather" sub-section markup.
  - Trigger-evaluation logic itself (the `/rain|shower/i`/`/snow|flurr|blizzard/i` text-matching,
    Cold's `isDaytime`-filtered threshold check) - this is what will give `setListVisible` its
    first real second caller.
  - Cold/Snow mutual-suppression logic, the Factory Reset `packing-destination-v1` addendum, and
    the fetch-failure `console.warn` handling.
  - No test-plan-shaped fixtures (RAINY/COLD-ONLY/etc. per test-plans/S16-weather-recommendations.md)
    have been built or run against yet.

  `script.js` is left in a fully valid, working state — confirmed via the self-verification above,
  not just assumed. **Correction (scrum-master, after main's resume):** BACKLOG.md's S16 row status
  was moved from `Not Started` to `In Progress` once this checkpoint was independently verified —
  real, working code exists for part of the story now, which is exactly what `In Progress` means
  per this doc's own status legend; that's a separate question from whether tonight's slice is
  independently *shippable* (it isn't, and nothing above claims otherwise). This note's original
  "status is unchanged" line, written before that verification pass, is superseded — left visible
  here rather than silently edited, so the record shows the actual sequence rather than a
  retroactively-tidied one.
- **Carryover (superseded by completion below):** Everything in the "explicitly NOT started" list
  above, in roughly that order — the `setListVisible` refactor is the natural next step (unblocks
  both the rest of S16 and S23). No blockers, nothing needs re-deciding; pick back up directly
  against the already-locked AC.

  **Implementation completed + self-verified, same session resumed (2026-08-26):** Everything
  from the "still NOT started" list above is now done. Fetch abstraction
  (`getForecastPeriodsForDestination()`, the single small function anything else calls, chaining
  `geocodeDestination()`/`fetchNwsForecastPeriods()` internally); destination input +
  `packing-destination-v1` persistence in a new "Location & weather" Tools sub-section; trigger
  evaluation (`hasRainyDay`/`hasSnowDay` text-matching, `hasColdDay`'s `isDaytime`-filtered
  threshold); Cold/Snow suppression; Factory Reset's `packing-destination-v1` addendum; fetch
  failures logged via `console.warn`. **Real gap found and fixed during self-verification, not
  just theoretical:** the locked test plan's TC16.7 requires a *stronger* one-directional
  guarantee than the AC text alone specified — a manually-unchecked weather list must not be
  re-forced back on by a *later* auto-trigger, not just "never actively removed." First
  implementation pass genuinely failed this specific case (18/20); fixed with a new session-only
  `dismissedWeatherLists` tracking map, populated only from the picker checkbox's own real
  `change` event (confirmed that `setListVisible`'s programmatic `.checked` assignment doesn't
  dispatch one, so auto-triggers can never be mistaken for manual dismissals). **Real environmental
  finding, not an app defect:** confirmed directly that Chromium/Edge emits its own unsuppressible
  native `console.error` for any failed network request (HTTP error status or connection failure,
  checked both) — affects the locked test plan's TC16.12 specifically, which needs its
  "console.error count=0" assertion narrowed to "no *application-level* console.error," or it will
  fail for a browser platform reason unrelated to the app; TC16.11 (geocode-empty) is unaffected
  and genuinely achieves a clean zero. Self-verified with a new script,
  `c:\tmp\pw-test\vacking-tests-s16.js`: **20/20 pass**, mocking Nominatim/NWS via `page.route()`
  against the real fixture shapes in test-plans/S16-weather-recommendations.md. Full regression
  clean: TC8.5-fix 6/6, S17 14/14 (5 sub-sections now, real content not stubs). Two pre-existing,
  already-documented staleness hits (`vacking-tests-sprint8.js`, `vacking-tests-s18-s20.js`) from
  sprint 8's earlier content changes, unrelated to tonight's work, after getting cleanly through
  everything relevant first.

  **Same-day reorder (PO, relayed by main):** final Tools sub-section order is Show/hide lists,
  Location & weather, Ignored items, Deleted items, Reset options — "Location & weather" moved to
  position 2, not appended last as originally built. Applied directly to `buildToolsPanel()`,
  verified in the actual DOM order (not just source order), full regression re-run clean
  (S16 20/20, S17 14/14, TC8.5-fix 6/6) after the reorder specifically.
- **Outcome:** Implemented and self-verified in full (20/20 dedicated + full regression clean),
  including the PO's same-day sub-section reorder.

  **Formal test execution + sprint closure (2026-08-26, tester + main):** Tester executed the
  formal Playwright pass against its own independently-written script: **18/18 test cases PASS,
  zero defects**, independently confirming developer's 20/20 self-verification. Both flagged
  risks were correctly built into the test script before running, not discovered as surprises:
  TC16.7's stronger one-directional dismissal-tracking guarantee, and TC16.12's narrowing to
  application-level-only `console.error` filtering (the Chromium-platform environmental finding).
  Full regression re-run clean: **208/208 total** across every suite — zero collateral regression
  from S16's implementation or the same-day sub-section reorder. One tester-script fallout fix,
  not a product defect: `vacking-tests-s18-s20.js`'s TC19.1 had hardcoded "Deleted items" as the
  literal 3rd sub-section; updated to assert its position relative to "Ignored items" instead, so
  a future reorder (like this sprint's own) can't break that assertion the same way again — a
  more robust fix than just patching the number, re-ran clean (27/27). **Sprint 9 CLOSED,
  2026-08-26.** BACKLOG.md's S16 row moved to `Done`.
- **Outcome:** **CLOSED.** S16 formally passes 18/18, zero defects, full 208/208 regression
  clean. Weather-based packing recommendations (destination input, forecast fetch, Rain/Cold/Snow
  auto-show via the reused S5 visibility infrastructure, Cold/Snow suppression) ship complete,
  with both risk areas developer's own self-verification flagged independently re-confirmed by
  Tester rather than taken on trust.
- **Carryover:** None into sprint 9's own scope. S15 (trip-length) remains parked. Sprint 10
  (S23) and sprint 11 (S24/S25) continue per their own entries below.

  **Post-closure defect (2026-08-26, real PO usability report):** destination input's Enter key
  was a dead key (no keydown handler, no `<form>` wrapper — only the intentional `change`/blur
  listener existed). Not an AC gap, a missing-event-handler bug. Routed directly to Developer as
  a quick fix (add a keydown-Enter listener calling `input.blur()` to reuse the existing handler)
  rather than a fresh sanity-check/testability-check cycle — same proportionality as the earlier
  "chap stick" quick fix. See BACKLOG.md's S16 row for full detail. Sprint 9 stays closed; this
  is a hotfix on already-shipped code, not a reopen.

## Sprint 10 — 2026-08-26 (CLOSED 2026-09-02 — S23 `Done`)

- **Goal:** Three bulk controls for the Tools sub-sections that didn't have one yet — main
  investigated `script.js` directly and confirmed all three gaps were real. Deliberately
  sequenced after sprint 9 (S16) so the "Select all"/"Deselect all" lists control can build on
  the shared `setListVisible` function S16's own sanity check already required, rather than that
  extraction happening twice.
- **Committed stories (proposed):** S23 (see BACKLOG.md for full AC) — "Select all"/"Deselect
  all" for "Show/hide lists," "Unignore all" for "Ignored items," "Restore all" for "Deleted
  items." All three: no `window.confirm()` (lowest-stakes bulk-action category in the app),
  always-visible/enabled regardless of state, "Select all lists" does not special-case
  `weatherTriggered` lists (explicit bulk intent overrides the automatic fallback's conservative
  default). "Restore all" is explicitly broader than S20's existing "Restore original items" —
  restores every deleted item regardless of source, not just po-sourced ones.
- **Planning status:** AC drafted directly by scrum-master, adopting main's three suggested
  defaults as-is with reasoning confirmed (see QUESTIONS.md). Developer sanity check and tester
  testability check both requested; per Developer's own note, this is correctly queued behind
  the `setListVisible` refactor (done, see sprint 9) and the rest of S16's implementation.
- **Outcome:** Pending — planning only so far, not locked. **Housekeeping note:** this sprint's
  SPRINT_LOG.md entry was missed when S23 was originally scoped (BACKLOG.md had it, this file
  didn't) — added retroactively now, no content lost, just a documentation gap closed.
  **Second housekeeping catch, 2026-08-26:** test-plans/S23-bulk-tools-controls.md says "no
  blockers remain — ready to lock," but that's tester's own testability-review verdict, not
  confirmation of a developer sanity check — no matching technical note exists in BACKLOG.md's
  S23 row (unlike S24's, which has one). **Confirmed definitively, 2026-08-26 (developer, checked
  their own record rather than relying on memory):** it never happened — not "happened but wasn't
  logged." Developer traced every sanity check actually performed this session (TC8.5, S17
  self-verification, S18-S20, sprints 8/9, S24, S26) and S23 isn't among them; independently,
  S23's own row opens with "main investigated `script.js` directly," main's own investigation,
  not a developer citation, with no equivalent language anywhere in the row the way S24's has
  throughout. Genuinely outstanding, not a documentation gap. Not urgent given the PO's priority
  queue sequences S23 behind S24/S25 anyway (see BACKLOG.md's Priority Queue section) — Developer
  will do the real sanity check when S23 comes up in the queue, not treat tester's testability
  verdict as a substitute for it.

  **Developer sanity check (2026-09-02), the real one, against current `script.js` post-S24/S26/
  S27 (the bulk-action code this story touches has genuinely shifted since S23 was first drafted -
  confirmed directly, not assumed unchanged):** No blockers, but real findings, full detail in
  BACKLOG.md's new S23 technical note. Summary: (1) a genuine tension in the AC's own text - "must
  reuse the shared `setListVisible`" vs. "one save call for the whole bulk action" conflict,
  since `setListVisible` already saves unconditionally on every call; recommends accepting N
  redundant-but-harmless saves over adding batching complexity, flagged for override. Also found
  a real simplification: putting the new button's label-recompute call *inside* `setListVisible`
  itself satisfies all "3 event sources" the AC names for free, with zero separate wiring. (2) A
  real placement bug caught by reading the actual render code: `ignoredPanelContent`/
  `deletedPanelContent` get fully wiped and rebuilt on every panel refresh - a bulk button placed
  naively "inside the panel content" per a literal AC reading would vanish after the first
  refresh; must be a sibling of that div instead, built once. (3) "Unignore all" must iterate
  using the exact same `isIgnored && !isDeleted` filter the panel itself uses, not a raw
  `isIgnored` check, or it could incorrectly unignore a dual-state item currently showing only in
  the Deleted panel. "Restore all" confirmed already safe with a raw `isDeleted` check (temp items
  structurally can't reach it, same trace S29's own sanity check used). Both bulk handlers
  confirmed to need per-item `updateRowHidden()` calls, not just a flag flip. Estimate: comparable
  to S9's original promotion story. Reported directly to Scrum Master (raw ID) and main; TEAM_LOG.md
  updated with this entry.
- **Scrum Master's review, 2026-09-02:** all four findings folded into BACKLOG.md's S23 row
  itself as required, checkable AC — not left only in this log's narrative or the row's own
  Technical Notes: (1) the "is everything visible" computation must be data-first
  (`LISTS.every(isVisible)`), not a DOM/checkbox snapshot; (2) "Unignore all"/"Restore all" must
  be built once as siblings of their panel's content div, never placed inside it (or a
  full-refresh rebuild would silently delete them); (3) "Unignore all" must use the exact
  `isIgnored && !isDeleted` filter, not a raw check; (4) both handlers must call
  `updateRowHidden()` per item, not just flip a flag. Also decided the one real tension directly
  (implementation-detail authority): relaxed "one save call for the whole
  bulk action" to accept N harmless redundant saves, adopting Developer's recommendation rather
  than complicating `setListVisible` with a batch-mode flag for a non-correctness concern.
  **Ratified by main, 2026-09-02 — no override**, both this decision and the four findings
  themselves confirmed sound.
- **Outcome:** AC locked and ratified — developer sanity check done, all findings folded in as
  required AC, the one open tension decided directly and confirmed by main. Requesting Tester do
  a quick confirmatory pass against the existing `test-plans/S23-bulk-tools-controls.md` (drafted
  before these findings existed) — not a full re-review, but items (2)/(3)/(4) above are real
  enough clarifications/fixes that the existing TCs are worth a quick check against, same tier as
  S27's own light confirmatory pass.

  **Tester's confirmatory pass landed, 2026-09-02 (same day, picked up independently on
  respawn):** genuinely found something, not a rubber stamp — 3 real coverage gaps against
  Developer's new findings, closed with new TC23.17-19, plus 2 existing TCs tightened.
  `test-plans/S23-bulk-tools-controls.md` is now fully locked alongside the AC.
- **Outcome:** **AC + test plan both fully locked, 2026-09-02.** Ready to implement whenever
  S23's turn comes up in the priority queue (still behind S24/S28-S29/S25 per the PO's original
  firm order — being fully ready doesn't jump it ahead of S25, same discipline this project has
  held to throughout).
- **Execution-order call, main, 2026-09-02:** with S28/S29 already `Done` and S25 still waiting on
  Tester's testability check (no technical dependency either direction - confirmed against both
  rows' own scope), main sent Developer to implement S23 now rather than sit idle. Scrum Master
  concurred, no objection - same "don't idle Developer" precedent as S26/S27/S24 earlier.
- **Implementation, 2026-09-02 (Developer):** all three controls built exactly per the locked AC.
  `isEverythingVisible()` (data-first `LISTS.filter(function(l){return !isListDeleted(l.id);}).
  every(isVisible)` - the deleted-list exclusion doubles as S28's own cross-story point 1) and
  `setAllListsVisible(visible)` added to the visibility section; the bulk button's label-recompute
  call was placed *inside* `setListVisible` itself (the sanity check's own "real simplification,"
  adopted as-is) so all 3 named event sources - individual checkbox, the bulk button's own click,
  S16/S26's weather auto-show/removal-prompt - recompute for free, no separate wiring at any call
  site. `unignoreAll()`/`restoreAll()` added, both built once as true siblings of
  `ignoredPanelContent`/`deletedPanelContent` inside their own `<details>` (finding 2), using each
  panel's exact own render filter (finding 3 - `restoreAll()` additionally excludes purged items,
  since S29 landed after this story's original AC text was drafted and its own cross-story
  narrowing is already-locked AC), calling `updateRowHidden()` per affected item (finding 4).
  Bulk-deselect marks each forced-off weatherTriggered list dismissed via the same
  `markWeatherListDismissed` function the picker checkbox and S28's `deleteList` already call;
  bulk-select deliberately does not touch provenance (the asymmetric resolution, unchanged). "One
  save call" stays relaxed to N redundant per-list `setListVisible` calls, per the already-ratified
  decision.
- **Self-verification:** new dedicated script `c:\tmp\pw-test\vacking-tests-s23.js` -
  **19/19 PASS**, covering every locked TC including all three added by Tester's confirmatory pass
  (TC23.17-19). Two rounds of test-script bugs caught and fixed before this - not app defects: the
  first full run surfaced 6 apparent failures, all traced to the test script's own wrong
  assumption that the default-visibility baseline is "everything visible" (S16's own default
  fallback excludes Rain/Cold/Snow, so it isn't) and one row-visibility ordering mistake (clicking
  a just-hidden item's own "Delete" button instead of its still-reachable Ignored-panel entry) -
  fixed by explicitly forcing a genuinely-fully-visible baseline before each affected assertion and
  routing the dual-state setup through the Ignored panel's own Delete button, same S18 precedent
  `vacking-tests-s18-s20.js` already established. Full regression baseline re-run clean: 162/162
  across the 8 canonical suites, plus both S28/S29 formal-pass scripts (mine and Tester's own
  independent one) re-confirmed unaffected (31/31 + 3 N/A each). BACKLOG.md's S23 row and Priority
  Queue entry flipped to `In Review`.
- **Tester's formal pass, 2026-09-02:** confirmed the purge-exclusion fix directly against
  BACKLOG.md's own S23 row (not just Developer's self-verification note) before adding a new
  **TC23.20** to `test-plans/S23-bulk-tools-controls.md` to cover it — a real, genuine coverage
  gap Scrum Master had independently caught and flagged (S29's purge-exclusion narrowing postdates
  S23's original test-plan draft, so nothing in the file mentioned "purge" at all before this).
  **20/20 PASS, zero defects.** Full regression baseline independently re-run: **193/193 across
  all 9 canonical suites** (S28/S29's formal-pass script now folded in as the 9th), zero
  collateral regression. Full Results table with raw output in the test-plan file.
- **Outcome:** **CLOSED.** S23 formally passes 20/20, zero defects, full 193/193 regression clean.
  All three bulk controls (picker select/deselect-all, Ignored-panel unignore-all, Deleted-panel
  restore-all) ship complete, including the cross-story purge-exclusion fix S29's later narrowing
  required — caught, implemented, and test-covered before formal execution, not discovered as a
  surprise mid-run. BACKLOG.md's S23 row and Priority Queue entry flipped to `Done`.
- **Carryover:** None into sprint 10's own scope. S25 (AC + test plan both already fully locked)
  is next up for Developer.

## Sprint 11 — 2026-08-26 (LOCKED IN)

- **Goal:** New PO requirement, reversing an earlier explicit scope decision: let users create a
  custom packing list from within the app. Supersedes BACKLOG.md's own "arbitrary new lists is
  out of scope" note and the original "save lists" working interpretation — both explicitly
  lifted for this one capability. Sequenced after sprint 10 (S23), per main's suggested default
  sequencing, since neither depends on the other but S23 was already further along.
- **Committed stories (proposed):** S24 (see BACKLOG.md for full AC) — new `packing-custom-lists-v1`
  key, merged into `LISTS` at init the same way permanent items already merge into their parent
  list, but as whole new `{id, name, items:[], custom:true}` entries. Full feature parity with PO
  lists guaranteed by construction (shape-identical). New list auto-shown via the existing
  `setListVisible` (a third caller, validating S16's refactor). UI lives inline in "Show/hide
  lists," not a new Tools sub-section. Deliberately excludes rename/delete-the-list itself —
  parked as S25, not bundled in.
- **Planning status:** AC drafted directly by scrum-master. **Real architectural question
  flagged for Developer's sanity check, not assumed:** creating a list after `init()` has already
  built the DOM once is a capability that doesn't exist anywhere in this codebase yet — every
  prior "add content after load" precedent (S8's temp items) only ever appends within an
  already-existing list's already-built `<ul>`. Do the "iterates `LISTS` generically"
  assumptions already confirmed for S21 actually hold once list *membership itself* is dynamic,
  not just item content within an already-known list? This is the single thing this sanity check
  needs to answer with real confidence, not a quick nod. Developer sanity check and tester
  testability check both requested now.

  **Breakdown confirmed by main, 2026-08-26:** reviewed the S24/S25 split and all three
  delegated decisions (feature-parity-by-construction, inline UI placement in "Show/hide lists,"
  deferring rename/delete to S25) — all sound, no overrides. Main specifically endorsed routing
  the dynamic-`LISTS` architectural question to Developer's sanity check rather than deciding it
  directly. Cleared to lock once both checks land.

  **Developer sanity check (2026-08-26):** Real answer, not a nod — traced all 11
  `LISTS`-iterating call sites individually. Confirmed already-safe: the bulk-action/label
  helpers and both refresh panels re-iterate `LISTS` fresh on every call, so they pick up a new
  list automatically; `buildListSection` needs zero extraction, already a clean reusable
  single-list builder. **The one real gap:** `buildListPickerOptions()` has its per-checkbox
  logic inlined with no reusable single-item builder — needs extracting into
  `buildListPickerOption(list)`. Confirmed the exact call order required for `setListVisible`'s
  third-caller validation to actually work (registration maps must be populated *before* calling
  it, or it silently no-ops on both — a real risk if the order's wrong). Confirmed the
  reload-ordering concern is genuinely load-bearing: `loadPermanentItems`'s merge has a silent
  `if (list)` guard that would drop a permanent item forever if a custom list isn't in `LISTS`
  yet when it runs. Confirmed Factory Reset needs zero new logic beyond one key added to its
  existing removal list — custom lists vanish for free on the resulting reload. Full detail in
  BACKLOG.md's S24 technical note. Estimate: smaller than S16, comparable to S9's original
  promotion story. No blockers — ready to implement once locked.

  **Tester testability check (2026-08-26) — housekeeping catch, confirmed via
  test-plans/S24-custom-lists.md directly rather than assumed:** review complete, all 14 test
  cases have firm expected values; the one AC-level gap it surfaced (empty/whitespace-name
  handling) was resolved directly by main the same day, no TC changes needed since TC24.9 was
  already written to that reading. No blockers. **This confirmation should have been logged
  here when it happened — closing that gap now, no content lost, same housekeeping category as
  sprint 10's missed entry above.** **Sprint 11 LOCKED, 2026-08-26.** Both checks confirmed
  clean with no blockers on either side.
- **Outcome:** **LOCKED.** Breakdown, sequencing, developer sanity check, and tester testability
  check all confirmed clean. Ready for Developer to implement — sequenced per the PO's priority
  queue (see BACKLOG.md), which places S24 second overall, right after S26/S27.

  **Implementation + self-verification (2026-08-31, developer):** Built immediately after S26/S27,
  per Scrum Master's locked implementation order, straight from the already-locked sanity check —
  no re-check needed, none done. Full detail in BACKLOG.md's new S24 technical note; summary:
  `packing-custom-lists-v1` loads/merges into `LISTS` between the PO-item slugify pass and S9's
  permanent-item merge (the exact ordering the sanity check flagged as load-bearing);
  `buildListPickerOptions()` extracted into a reusable `buildListPickerOption(list)`; new
  `buildCreateListForm(ul)` (mirrors `buildAddItemForm`'s pattern) lives inline below the checkbox
  picker in "Show/hide lists"; the create handler follows the sanity check's exact required call
  order (register picker option + list section, *then* call `setListVisible`). Factory Reset
  gained one more `removeItem()` call, no other new logic. Self-verified with a new script,
  `c:\tmp\pw-test\vacking-tests-s24.js`: **13/13 pass** (TC24.13 correctly deferred — depends on
  S23, not yet built). Full regression baseline re-run clean: **160/160 total (147 pre-existing +
  13 new), zero collateral regression.** BACKLOG.md's S24 row set to `In Review` — Tester's formal
  pass against test-plans/S24-custom-lists.md is what's left before this sprint closes.
- **Carryover:** Tester's formal S24 pass (TC24.1-24.12, 24.14) is the one remaining item before
  sprint 11 closes; TC24.13 stays pending until S23 is implemented.

## Sprint 12 — 2026-08-26 (S26 LOCKED 2026-08-31; S27 implements right behind it — see restart-verification note below)

- **Goal:** Direct follow-on to S16: today a successful weather fetch is completely invisible to
  the user beyond a silently-ticked checkbox — PO reported it "doesn't seem to do anything."
  Adds visible confirmation for both directions the weather engine can change what's shown.
- **Committed stories (proposed):** S26 and S27 (see BACKLOG.md for full AC on both). S26: two
  PO-resolved behaviors — (1) auto-show gets a new transient, auto-dismissing toast notification
  (new `showToast()` component — no toast pattern exists in this app yet — anchored outside the
  Tools dropdown so it's visible regardless of Tools' open/closed state); (2) a
  previously-auto-shown list whose trigger is no longer true gets a `window.confirm()` asking to
  remove it, reusing S20's existing native-dialog pattern. Yes removes it and registers with the
  existing `dismissedWeatherLists` map (prevents an immediate confusing re-show); No leaves it
  as-is. S27: a link to the real NWS forecast page for the current destination, so the PO can
  cross-check the app's read against the source — deliberately kept as its own story rather than
  folded into S26 (related UI area/fetch cycle, but a conceptually distinct, independently
  shippable concern; same granularity precedent as S8-S12/S18-S20/S24-S25), scoped small/low-weight
  like S14's manifest story rather than given S26's full review depth. Corrected during scoping,
  verified directly against `geocodeDestination()`: the lat/lon it returns isn't currently
  retained anywhere the UI can read — needs capturing into a small in-memory variable, not "just
  render what's already sitting there" as originally framed.
- **Planning status:** AC drafted directly by scrum-master. Two design questions main left open,
  both resolved directly (see QUESTIONS.md): a session-only "already declined for this
  destination" tracker (keyed by listId+destination, modeled on `dismissedWeatherLists`)
  suppresses repeat-prompting within one session but naturally resets on a fresh page load —
  decided as correct behavior, not a limitation. Fetch failure also gets a toast now (flagged for
  override, a real scope call) — reusing the same component, `console.warn` kept alongside it.
  **Necessary new tracking, made explicit not invented:** a new `autoShownWeatherLists` map is
  required to distinguish an auto-triggered list from a manually-checked one, since the PO's own
  "previously auto-shown" phrasing already presupposes that distinction — without it, the removal
  prompt could wrongly target a list the user turned on themselves for their own reasons.
  Developer investigation point, not assumed: whether a formatted "city, state" display string
  already exists from the geocoding step to reuse in message copy. Developer sanity check and
  tester testability check both requested now. **Sequencing recommendation to main (not yet
  locked):** logically follows S16 directly, but queues behind sprints 10 (S23) and 11 (S24/S25)
  since both are already mid-flight/reviewed — not jumping the existing queue unless main would
  rather reprioritize.

  **Breakdown confirmed by main, 2026-08-26:** reviewed all four S26 decisions (session-only
  repeat-prompt tracker, extending the toast to fetch failures, routing `autoShownWeatherLists`
  to Developer's sanity check, sprint 12 sequencing) — all sound, no overrides. Confirmed the
  "right after S16" note meant thematic follow-on, not queue-jumping ahead of S23/S24, resolving
  the sequencing question directly rather than leaving it ambiguous. S27 added to this same
  sprint after the fact (small, related, same sequencing) — not yet reviewed by main separately
  given how low-weight it is, will flag if that changes.

  **Developer sanity check on S26 (2026-08-26):** Real weight given, three findings, all
  verified directly and folded into BACKLOG.md's S26 row (full detail there): (1) **design
  simplification** — `dismissedWeatherLists` and the originally-proposed `autoShownWeatherLists`
  are mutually exclusive by construction, so replaced with one merged `weatherListProvenance`
  map (`'dismissed'` | `'auto'` | absent) instead of two independent booleans that could
  otherwise represent an incoherent "both true" state; confirmed safe to rename the already-
  shipped `dismissedWeatherLists` internals since the variable is fully IIFE-closed, never
  exposed on `window`, so no existing black-box test can reference it by name. (2) **Real
  correctness bug caught before any code existed:** the existing trigger-evaluation code calls
  `setListVisible` unconditionally whenever a condition is true, so gating the toast on that same
  unconditional call would have produced toast spam on every routine re-fetch, not just genuine
  new auto-shows — fixed by checking "wasn't visible, now is" before firing the toast/writing
  provenance, `setListVisible` itself stays unconditional and idempotent as today. (3)
  **Destination display-copy fork resolved against real data:** confirmed a `display_name` field
  exists in a live Nominatim response, but recommended (and adopted) using the user's own typed
  destination instead, to guarantee message copy always matches what they typed. Also confirmed
  by exhaustive reference-check (not "I don't see how it could") that no code path bypasses the
  picker checkbox's own change-event handler for visibility changes, and clarified that S17's
  "no `position: fixed`" rule is scoped to its own not-a-modal check, not a blanket ban that
  would block the toast's natural implementation. No blockers — ready to implement once locked.
- **Outcome:** S26's breakdown, sequencing, and developer sanity check all confirmed clean.

  **Restart-verification note, 2026-08-31 (scrum-master, respawned after a deliberate team
  restart to pick up a `.claude/settings.json` permission-allowlist update):** the line above
  ("still awaiting tester testability check") was stale — re-verified directly against
  test-plans/S26-weather-visible-confirmation.md and test-plans/S27-nws-forecast-link.md
  themselves rather than trusting that belief forward. Both are actually complete: S26 has all
  19 TCs (TC26.1-TC26.19) with a full testability-review summary and rendered verdict; S27 has
  all 8 TCs (TC27.1-TC27.8) with the same. Both files' own closing "no blockers to starting
  developer sanity check" line is leftover boilerplate predating each check's own completion,
  not a live status. **S26 is fully locked** (AC + developer sanity check, three named findings
  above + tester testability check, all confirmed done) — first in the implementation queue.
  **S27's testability check is done too, but it has no recorded developer sanity check**
  anywhere (this entry names three findings for S26 specifically; S27's own BACKLOG.md row and
  this log have none) — given S27's AC scopes it as small/low-weight (same tier as S14, which
  shipped with no separate sanity-check ceremony either), that quick confirmatory pass is
  folded into Developer's S27 implementation kickoff rather than held as a separate blocking
  round behind S26.

  **Implementation + self-verification (2026-08-31, developer):** Built both S26 and S27
  together, per Scrum Master's locked implementation order (S26, then S27, then S24). Full
  technical detail in BACKLOG.md's S26/S27 technical notes; summary here: `weatherListProvenance`
  replaces `dismissedWeatherLists`; new `showToast()` anchored in `<header>` (not inside Tools);
  `maybeAutoShow`/`maybeAskToRemove` helpers implement the toast-spam fix and the removal-prompt
  flow; S27's `lastGeocodedCoords`/`updateForecastLink()`/`.forecast-link` added at the same time,
  per Scrum Master's instruction to fold S27's own confirmatory sanity check into this kickoff.
  **One real design gap found and fixed during self-verification** (not anticipated by either
  sanity check): a previously-auto-shown weather list that's still visible when a fresh session's
  first fetch reconfirms it had no provenance to re-establish (session-only tracking wiped by the
  reload), which would have silently made it permanently un-promptable for removal going forward —
  fixed by having `maybeAutoShow` also (re-)write `'auto'` on a reconfirming fetch when provenance
  is genuinely unknown, not just on a fresh not-visible-to-visible transition. Self-verified with a
  new script, `c:\tmp\pw-test\vacking-tests-s26-s27.js`: **23/23 pass**, including all three of the
  testability review's "pending confirmation" scrutiny items (TC26.12/26.13/26.19) and S27's own
  precision check (TC27.5) plus a self-authored case confirming a downstream NWS-fetch failure
  (as opposed to a geocode-level one) correctly leaves the forecast link untouched. One test-script
  pitfall caught and fixed before it produced false-positive passes, not an app defect: Playwright
  doesn't dispatch a native `change` event when `.fill()`-ing an input with the value it already
  has, which several TCs needed to exercise deliberately (per the AC's own "user retypes the same
  destination" scenario) — fixed via a `forceRefetchSameDestination()` helper that dispatches
  `change` directly. Full regression baseline re-run clean: S1-S4, S13, S1(CR)+S21 formal, S16,
  S17, S18-S20, TC8.5-fix — **149/149 total, zero collateral regression.** Screenshot:
  `c:\tmp\pw-test\s26-01-toast-and-forecast-link.png`. BACKLOG.md's S26/S27 rows set to `In
  Review` — Tester's formal pass against the already-locked test plans is what's left before this
  sprint closes.
- **Carryover:** Tester's formal S26/S27 pass is the one remaining item before sprint 12 closes.
  Developer moving on to S24 next, per Scrum Master's locked implementation order.

## Sprint 13 — 2026-08-31 (CLOSED 2026-09-02 — S28/S29 both `Done`)

- **Goal:** Two new PO requirements relayed by main, both extending S18-S20/S24's existing
  delete/restore mechanics rather than introducing a new concept: (1) delete an entire list (any
  list, not just custom ones) with a way to restore it whole; (2) permanently remove ("purge") a
  single item from the Deleted Items panel once it's gotten too full to scan comfortably.
- **Committed stories (proposed):** S28 and S29 (see BACKLOG.md for full AC on both — drafted at
  the same rigor as every prior batch). **S28:** new `packing-deleted-lists-v1` key marks a whole
  list deleted; every PO/permanent item in it gets individually deleted via S18's existing
  mechanism, every temp item in it gets spliced outright (same as S18's existing temp-delete path,
  just list-wide); the list's own section and picker checkbox hide in place. Row-hidden state
  gains a third OR-clause (`isIgnored OR isDeleted OR isListDeleted`). Restoring a list restores
  only the items *that specific list-delete action* swept in — not items already independently
  deleted beforehand — via a new `packing-list-delete-swept-items-v1` snapshot taken at delete
  time; this reading was flagged as the one real ambiguity in main's own ask and decided directly
  (favoring "restore returns to exactly prior state," this app's established guarantee, over a
  blanket-restore-everything reading) rather than left silently assumed — flagged for override.
  UI: a "Delete" button per list in the "Show/hide lists" sub-section (alongside S24's existing
  create-list control); "Restore list" lives on each list's existing grouping heading in the
  Deleted Items panel. Cross-story consequences resolved directly, no PO escalation: S23's picker
  bulk control excludes deleted lists; deleting a weather list also registers `'dismissed'`
  provenance (S26); S23's "Restore all" and S20's "Restore original items" are both deliberately
  NOT extended to also restore whole lists (avoids scope creep, no bug — an un-deleted item inside
  a still-deleted list just stays display-suppressed, same as an ignored item inside a hidden list
  today); Factory Reset gets a small addendum clearing the two new keys. **S29:** new
  `packing-purged-items-v1` flag (parallel shape to `packing-deleted-items-v1`) hides an item from
  the Deleted Items panel without touching its underlying deleted-state or (for permanent items)
  its `packing-permanent-items-v1` entry — keeps the PO's own verbatim confirmation text ("This
  will permanently delete the item. This can only be undone using one of the reset options
  below.") literally true via Factory Reset, rather than inventing a first-ever real-erasure path.
  "Restore original items" (S20) also clears the purge flag for po-sourced items, per the same
  literal-truth reasoning, extended to the lighter reset option too — decided directly, flagged
  for override. S23's "Restore all" scope narrows to exclude purged items, matching its own
  original "match what's actually visible in the panel" framing. Deliberately no bulk "Purge all"
  — not requested, ships the literal ask only, same precedent as S17→S22/S24→S25.
- **Planning status:** AC drafted directly by scrum-master, both stories flagged for Developer's
  sanity check per main's own explicit ask — not a courtesy flag, main specifically asked for real
  validation on: S28's individually-deleted-vs-swept-by-list-delete distinction and whether the
  new three-clause row-hidden OR-condition composes cleanly with every existing read site (S6/S7
  label computation, S11/S19 panel filters, S23's bulk actions); S29's purge-flag architecture
  (does it actually keep the confirmation text true the way reasoned, any gap main's own framing
  missed) and the temp-item-unreachability claim (confirm directly against the actual render code
  that a temp item genuinely cannot appear in the Deleted Items panel, not just conventionally).
  Tester testability check requested now too, same timing as every prior batch — no active
  formal-test run currently in flight to avoid disturbing (Tester's next formal work is S26/S27's
  pass, unrelated files).
- **Sequencing (scrum-master's discretion, per main's explicit steer "soon rather than behind
  S15/S22"):** slotted into the priority queue right after S24 and right before S25 — after S24
  specifically because S28's "any list including custom" scope needs real custom-list mechanics
  to sanity-check/test against (S24 reached `In Review` same day this was scoped); before S25
  because S28 supersedes the "delete" half of S25's original scope, narrowing S25 to rename-only
  before S25 gets its own AC pass, rather than after. Does not reorder S23/S15/S22's relative
  positions to each other or to S25 — those follow the PO's original 2026-08-26 firm order
  unchanged. See BACKLOG.md's Priority Queue section for the full updated queue.
- **Breakdown confirmed by main, 2026-08-31:** reviewed both narrow decisions specifically —
  S28's narrow-restore reading (only what the list-delete itself swept back, not items already
  independently deleted beforehand) ratified as correct, not just consistent, since the blanket
  reading would resurrect a deliberate independent choice and break this app's standing "restore
  returns to exactly prior state" guarantee; S29's extension of "Restore original items" to also
  clear the purge flag ratified as a good refinement, making the confirmation text's plural
  "one of the reset options below" honestly true via the lighter option too. Everything else
  (sequencing, S25's narrowing, S28's five cross-story resolutions, S29's S23-exclusion) confirmed
  sound as scoped, no further overrides. Go-ahead to implement is gated on Developer's sanity
  check landing, not any additional review round.
- **Developer's sanity check, 2026-09-02 — four real pre-implementation findings, zero code
  changed:** (1) S28's row-hidden three-clause fix also has to reach `isListFullyChecked`/
  `isScopeFullyChecked`/`setAllChecked` (S6/S7/S18's fully-checked computation and bulk-setter),
  not just the row's own `hidden` attribute — same exclusion principle, one more read site found
  by tracing every caller rather than assuming the row-hidden fix alone was sufficient. (2)
  `createItemRow` duplicates the hidden-computation logic rather than sharing it with every other
  ignore/delete/restore site — required extraction: one shared `isRowHidden(listId, item)` helper,
  same discipline as S16's `setListVisible`/S24's `buildListPickerOption` extractions. (3)
  `setListVisible` needs `isListDeleted` awareness folded in, plus a new `listPickerRowsByListId`
  map retaining each list's whole picker `<li>` (not just its checkbox, which is all
  `visibilityCheckboxesByListId` currently retains) — without it, hiding a deleted list's checkbox
  alone would leave a visually broken half-hidden picker row. (4) S29's Factory Reset addendum
  was incomplete — it needs to also clear `packing-purged-items-v1`, not just S28's two new keys,
  for the same orphaned-residue-hygiene reasoning already applied to every prior addendum. All
  four folded into BACKLOG.md's S28/S29 rows as required, checkable AC, not left as narrative in
  this log alone.
- **Tester's testability check, 2026-09-02:** drafted `test-plans/S28-delete-whole-list.md` (22
  TCs) and `test-plans/S29-purge-deleted-item.md` (12 TCs) directly against the locked rows, not
  from a summary. All four of Developer's named findings got a dedicated TC each. No AC-level
  ambiguities needing escalation. Two S28 TCs + one S29 TC correctly marked N/A, not fail — their
  S23 prerequisites (picker bulk control, Deleted-panel "Restore all") don't exist yet, same
  handling as S24's TC24.13. **One real correctness gap found by Tester's own cross-check, not
  covered by any of Developer's four findings:** S28's AC says restoring a deleted weather list
  clears stale `weatherListProvenance` "the same way a manual re-check already does" — but that
  clearing logic today lives only inside the picker checkbox's own `change` handler (S26's code);
  Restore-list is a different button/code path entirely, and nothing confirmed that path calls
  the same logic. Main escalated this from "pending Developer confirmation" to a required,
  explicit **5th AC item for S28** (same correctness-gap tier as Developer's four findings, not a
  stylistic nitpick) — Restore-list must call the identical shared provenance-clearing logic,
  extracted into one function if it isn't already, so the two callers can't drift apart later.
  Folded into BACKLOG.md's S28 row. Also flagged directly to Developer by main ahead of
  implementation starting, not left to be discovered mid-build.
- **Outcome:** AC fully reviewed/ratified by main, developer-sanity-checked, tester-testability-
  checked, and the one correctness gap Tester's cross-check found is now folded in as a required
  AC item. **S28/S29 AC is fully locked as of 2026-09-02 — ready for implementation, no further
  planning round needed.**
- **Implementation, 2026-09-02 (Developer):** found the working tree already carried substantial
  uncommitted S28/S29 backend groundwork from an earlier session (the four storage keys,
  `isRowHidden`, `isListDeleted`, `updateListVisibilityDom`, `setListVisible`'s deleted-list
  no-op guard, `isPurged`/`setPurged`, `markWeatherListDismissed`/`clearWeatherListProvenance`,
  and the `listPickerRowsByListId` map declaration) — confirmed via `git diff --stat script.js`
  (262 insertions before this session's own edits) rather than trusting the "untouched" framing
  in the kickoff brief, which turned out to describe `buildListPickerOption` specifically (true)
  but not the whole file (not true). Built the remaining, genuinely-missing pieces: `deleteList`/
  `restoreList`/`removeFromListDeleteSweptSet` functions; the picker row's "Delete" button
  (`buildListPickerOption`, now also populates `listPickerRowsByListId` and fixes the checkbox's
  `change` handler to call `markWeatherListDismissed`/`clearWeatherListProvenance` instead of
  inlining the same two lines a third time — closes the gap the already-uncommitted code's own
  comment claimed was already closed); `buildListSection`'s initial `hidden` computation now ORs
  `isListDeleted` (persists correctly across a reload); `refreshDeletedPanel`'s render filter
  ("deleted AND NOT purged"), grouping trigger ("≥1 deleted item OR the list itself is deleted"),
  "Restore list" button (inside each group's heading), "Delete permanently" button (PO's exact
  verbatim confirm text), and the individual "Restore" handler now also clears the swept-set entry;
  `restoreOriginalItems` also clears the purge flag for po-sourced items; `factoryReset` now clears
  all three new keys (`packing-deleted-lists-v1`, `packing-list-delete-swept-items-v1`,
  `packing-purged-items-v1`). Two small `style.css` additions so the new buttons lay out on one
  row instead of wrapping (`.list-picker-options li`/`label` flex fix; `.deleted-group h3` flex fix
  for "Restore list").
- **One AC-internal contradiction found and resolved, flagged for Scrum Master/Tester's
  awareness before the formal pass:** S28's own row says both "reuses `setDeleted(listId, item,
  true)` verbatim, called once per item" (mechanical, every po/permanent item in a deleted list)
  AND, separately, that the new third OR-clause exists "without needing to touch that item's own
  deleted flag at all." These can't both hold for the same item. Implemented the former (every
  item's own flag does get set true) because the latter reading produces a real bug:
  `refreshIgnoredPanel`'s filter (`isIgnored(item) && !isDeleted(item)`) has no `isListDeleted`
  awareness, so an ignored item inside a newly-list-deleted list would incorrectly keep showing in
  the Ignored panel unless its own flag actually flips true — confirmed by direct test (self-
  verification's TC28.6). `test-plans/S28-delete-whole-list.md`'s own TC28.6 wording ("its own
  packing-deleted-items-v1 entry is absent/false") should be corrected before Tester's formal pass
  runs against it, or it will read as a defect against correct, necessary behavior.
- **Self-verification, 2026-09-02:** new dedicated script
  `c:\tmp\pw-test\vacking-tests-s28-s29.js` — **31/31 executable PASS** (TC28.17/TC28.18/TC29.7
  correctly N/A pending S23, same handling as TC24.13). Full regression baseline re-run clean:
  `vacking-tests.js` 25/25, `vacking-tests-s13.js` 12/12, `vacking-tests-s1cr-s21-formal.js`
  19/19, `vacking-tests-s16-formal.js` 19/19, `vacking-tests-s17.js` 14/14,
  `vacking-tests-s18-s20.js` 27/27, `vacking-tests-tc8.5-fix.js` 6/6,
  `vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - see test-plans/S24-custom-lists.md's own reconciliation note; the underlying sums here already used 40, only the label text was wrong] — zero collateral regression, zero
  console/pageerror anywhere. BACKLOG.md's S28/S29 rows flipped to `In Review`.
- **Tester's formal pass, 2026-09-02:** applied the TC28.6 correction to
  `test-plans/S28-delete-whole-list.md` before running — confirmed the actually-implemented sweep
  behavior (own flag set true + swept-set entry) directly against `deleteList()` itself first,
  not just Developer's note. **31/31 executable PASS, 3 correctly N/A (TC28.17/18, TC29.7 —
  pending S23), zero defects.** Also confirmed `restoreList()` genuinely calls
  `clearWeatherListProvenance()`, resolving TC28.16 from "pending Developer confirmation" to
  confirmed — the 5th AC item's requirement holds in practice, not just in the code's own intent.
  Full regression baseline independently re-run: 162/162 across all 8 canonical suites, zero
  collateral regression. Full Results tables with raw output in both test-plan files.
- **Outcome:** **CLOSED.** S28 and S29 both formally pass (31/31 and 11/11 executable, 3 total
  correctly N/A), zero defects, full regression clean. BACKLOG.md's S28/S29 rows and this sprint's
  header flipped to `Done`/CLOSED. The one AC-internal contradiction Developer's implementation
  caught got corrected directly in each row's own text (not just narrated here), so a future
  reader hits the resolved reading, not the original contradiction.
- **Post-closure note, 2026-09-02 (does not reopen this sprint):** a real, pre-existing bug in
  `restoreList()` (only recomputed `hidden` for delete-time swept items, not every current item)
  was found and fixed during S15's implementation, which was the first story capable of adding a
  new item to a still-list-deleted list — see sprint 15's own entry and BACKLOG.md's S28 row for
  full detail. Same "fix in place, cross-reference from the row that surfaced it, don't reopen the
  closed sprint" treatment as S26's TC26.12 fix.
- **Carryover:** None into sprint 13's own scope. S25's one flagged sanity-check item (id-frozen-
  on-rename safety) was answered by Developer directly during this sprint's wrap-up (empirical
  `slugify()` call-site grep) and the S28-delete/restore-leaves-`packing-custom-lists-v1`-untouched
  follow-up was confirmed directly by Scrum Master once S28 shipped — both folded into sprint 14
  below. Tester's S25 testability check and Developer's S23 implementation are proceeding in
  parallel now (main's sequencing call, 2026-09-02 — no dependency between the two, no reason for
  either to wait on the other; see BACKLOG.md's Priority Queue for the full reasoning).

## Sprint 14 — 2026-09-02 (CLOSED 2026-09-02 — S25 `Done`)

- **Goal:** S25 — rename a custom list (fix-a-typo use case). Directly behind S28/S29 in the
  PO's confirmed priority queue; only meaningful now that S24 (custom lists) is `Done`. Narrowed
  since 2026-08-31 to rename-only (S28's generic list-delete already covers deleting a custom
  list).
- **Committed stories (proposed):** S25 (see BACKLOG.md for full AC). Full AC drafted directly
  by Scrum Master on restart-recovery, while Developer/Tester were mid-flight on S23's
  confirmatory pass and TC26.12 corroboration — no idle time wasted waiting for peer IDs to be
  brokered.
- **Planning status:** AC drafted. Headline decision: a custom list's `id` is frozen for life at
  creation time and never regenerated on rename — only the `name` field in
  `packing-custom-lists-v1` (and the matching in-memory `LISTS` entry) changes. Chosen specifically
  to avoid a recurring migration burden across every id-keyed storage key and in-memory map this
  codebase has accumulated (`packing-visible-lists-v1`, `packing-state-v1`,
  `packing-ignored-items-v1`, `packing-deleted-items-v1`, `packing-permanent-items-v1`, S28's two
  keys, S29's purge key, plus `sectionsByListId`/`listControlButtons`/
  `visibilityCheckboxesByListId`/`listPickerRowsByListId`/`itemRowsByListId`) — a real, repeatable
  cost the id-regeneration alternative would pay on every single rename, not just once like S1's
  CR. Collision/empty-name handling mirrors S24's creation-time rules exactly, reusing the same
  check rather than inventing a second one (with an explicit required self-exclusion fix: the
  collision check must exclude the list being renamed from its own comparison set). Interaction
  model (inline text input + explicit Save/Cancel buttons, Enter commits, Escape or a plain blur
  reverts) deliberately reuses this app's existing S8/S24 vocabulary rather than a modal or
  `window.prompt()` — and deliberately inverts S16's blur-commits precedent, since an inline
  rename has no other state worth protecting from an accidental click-away the way S16's
  destination field does. Cross-story consequences (S28's picker-row-hidden making Rename
  unreachable on a list-deleted custom list; S20's Factory Reset/"Restore original items" already
  correctly unaffected; S23's three bulk controls having zero interaction with list names; S29
  being orthogonal) all resolved directly, no PO escalation needed. **Flagged specifically for
  Developer's sanity check:** confirm no existing code path re-derives a list's `id` from its
  current `name` at render/lookup time — the one empirical fact the whole "id frozen" design rests
  on, needs verifying against real `script.js`, not assumed.
- **Developer's sanity check, 2026-09-02:** answered the one flagged question directly and
  empirically — grepped every `slugify()` call site in `script.js`; only two exist (PO-item load
  time, custom-list creation time inside `buildCreateListForm`'s submit handler); nothing
  re-derives a list's `id` from its current `name` at render/lookup time. The frozen-id design is
  confirmed safe. Scrum Master treats this as satisfying the sanity-check gate (same light tier as
  S27's folded-in confirmatory pass, given how contained the rest of the story is once this one
  architectural risk is resolved) and separately confirms the one remaining flagged cross-story
  item directly once S28 shipped: read `deleteList()`/`restoreList()` in `script.js` — neither
  references `packing-custom-lists-v1` at all, so a list's `name` (including any prior rename) is
  completely untouched by S28's delete/restore, as the AC assumed.
- **Tester's testability check, 2026-09-02:** drafted `test-plans/S25-rename-custom-list.md` (21
  TCs) directly against the locked row. Independently re-confirmed both of Developer's/Scrum
  Master's own empirical checks rather than taking either on faith: the frozen-id sanity-check gate
  (re-grepped `script.js` directly) and the S28-noninterference item (only 3 references to the
  custom-lists storage key exist total — load, save-on-create, Factory Reset — confirmed
  `deleteList`/`restoreList` touch none of them). **One real AC gap found:** the row never stated
  which edit-mode behavior a collision no-op follows (grouped with empty/whitespace, staying in
  edit mode, or with Escape/Cancel/blur, reverting) — genuinely ambiguous as originally written.
  Scrum Master resolved it directly, grounded in existing precedent rather than a fresh guess:
  groups with empty/whitespace (stays in edit mode, colliding text preserved), since S24's own
  creation-time collision handling was itself explicitly modeled on S8's "input keeps whatever was
  typed" behavior, and a collision is a failed commit attempt, not an abandon-the-edit gesture.
  Folded into BACKLOG.md's S25 row directly.
- **Outcome:** **AC and test plan both fully locked, 2026-09-02** — ready for Developer to
  implement whenever its turn arrives. S23 is currently ahead of it in execution order (main's
  sequencing call, sprint 10 above) but this doesn't change the PO's underlying value-priority —
  S25 still outranks S23 in the confirmed queue.
- **Implementation, 2026-09-02 (Developer):** `renameCustomList(list, newName)` added - mutates
  `list.name` and the matching `packing-custom-lists-v1` entry, updates the section's `<summary>`
  in place, unconditionally refreshes both the Ignored and Deleted panels so any of that list's
  grouped entries don't show a stale name. `buildListPickerOption` extended with a
  `list.custom`-gated inline edit mode (Rename/Save/Cancel buttons plus a `.rename-list-input`,
  DOM order checkbox->name->Rename->Delete, everything mutating the same `<li>` node throughout -
  never rebuilt). Enter/Save commit; Escape/Cancel/a plain blur all revert (deliberately the
  opposite of S16's blur-commits precedent); empty-whitespace and collision commit attempts both
  stay in edit mode with the invalid/colliding text left visible, per the locked resolution; the
  collision check explicitly excludes the list's own current id from its comparison set.
- **One real UI race found and fixed during implementation, not anticipated by the AC's own
  text:** focus-blur ordering means an input's `blur` event fires BEFORE a just-clicked button's
  own `click` handler runs (when focus shifts to that button) - a naive "blur reverts" handler
  would have reverted the edit out from under Save/Cancel's own pending click, since blur would
  already have hidden them by the time their click tried to fire. Fixed with the standard,
  cross-browser-safe pattern: `event.preventDefault()` inside a `mousedown` listener on both Save
  and Cancel, which keeps focus on the input entirely (blur never fires when clicking them), so
  the input's own blur handler only ever runs for a genuine click-away elsewhere on the page.
- **Self-verification:** new dedicated script `c:\tmp\pw-test\vacking-tests-s25.js` -
  **21/21 PASS**, including TC25.20 (S23's bulk controls don't reference list names) - the locked
  test plan wrote this one N/A pending S23, but S23 shipped earlier the same session (sprint 10
  above), so it was re-confirmed directly as genuinely executable rather than left stale; flagged
  to Tester to update the test plan's own N/A marking before the formal pass. Two test-script bugs
  caught and fixed along the way, not app defects: TC25.11 initially used a temp item to check
  reload-survival (temp items are explicitly never persisted, per S8/S18 - would have timed out
  waiting for a vanished row) and TC25.14 initially used a temp item for its "deleted" half
  (deleting a temp item removes it outright, per S18 - it can never appear in the Deleted panel at
  all) - both fixed by promoting the relevant item to permanent first, same S18/S19 precedent every
  prior sprint's own test scripts already establish for this exact distinction. Full regression
  baseline re-run clean across all 9 canonical suites (193/193, per Tester's own just-updated
  citation count after S23's formal pass). BACKLOG.md's S25 row and Priority Queue entry flipped
  to `In Review`.
- **Tester's formal pass, 2026-09-02:** confirmed S23's flip to `Done` directly (grepped
  BACKLOG.md/SPRINT_LOG.md) before treating it as settled. Fixed TC25.20 to executable —
  independently re-confirmed S23's bulk handlers key by id, not name, rather than taking
  Developer's note on faith — and added a new **TC25.21** covering the blur-vs-click race
  Developer found and fixed, both before running. **22/22 PASS, zero defects.** Full regression
  baseline independently re-run: **213/213 across all 10 canonical suites**, zero collateral
  regression. Full Results table with raw output in `test-plans/S25-rename-custom-list.md`.
- **Outcome:** **CLOSED.** S25 formally passes 22/22, zero defects, full 213/213 regression clean.
  BACKLOG.md's S25 row and Priority Queue entry flipped to `Done`. This closes out everything
  currently in the priority queue except S15 (AC locked, Tester's testability check now starting)
  and S22 (still fully unscoped).
- **Carryover:** None into sprint 14's own scope.

## Sprint 15 — 2026-09-02 (CLOSED 2026-09-03 — S15 `Done` on the redraft; original N-rows closure
superseded 2026-09-02 by a stop-the-line PO change request, kept below for history)

- **Goal:** S15 — trip-length auto-quantity. With S24/S26/S27/S28/S29/S23/S25 all `Done`, this and
  S22 are the only unscoped items left in the priority queue. Main's explicit call: start S15's
  planning now as a genuinely fresh round, not a resume of the sprint-4/5-era decisions sitting in
  its row — those predate almost every mechanic this codebase now has (delete/restore, custom
  lists, purge, bulk controls, the weather engine, the Tools panel's own restructuring).
- **Committed stories (proposed):** S15 (see BACKLOG.md for full AC). Story scope unchanged from
  the original ask (underwear/socks in CLOTHES render as N individual checkable rows, driven by a
  user-settable trip-length input, default 7) — what's new is everything the story now has to
  interact with correctly, and one genuinely open placement question the PO's later Tools
  order-lock never actually resolved.
- **Planning status:** AC drafted directly by scrum-master. **Headline generalization:** the
  original "checked-state survives a shrink-then-regrow" guarantee now must extend to *every*
  per-item storage concern — ignored (S10), deleted (S18), purged (S29) — none of which existed in
  2026-08-26. Required: a regenerated row on regrow must go through the exact same shared
  `createItemRow`/`isRowHidden` path every other row uses, not a parallel scaling-specific
  construction path. Six cross-story consequences (S18/S19, S28, S29, S23, S24/S8/S9, S16/S21)
  resolved directly, all either "free consequence, no special-casing" or "confirmed zero
  interaction" — no PO escalation needed on any of them. **One deliberate non-expansion, flagged
  for override:** scaling stays limited to the original two items (underwear/socks) — several
  newer lists have plausibly-scaling consumables (Milly's food, CPAP-water) but extending scope
  there is a separate product decision, not bundled in here, same "ship the literal ask" precedent
  as S17→S22/S24→S25. **One genuine placement gap found and resolved directly:** S17 reserved a
  "Trip length" Tools sub-section, but the PO's later explicit 5-sub-section order-lock never
  actually names it — read as an omission (that lock's own conversation was about repositioning
  "Location & weather" while S15 was still parked), not a deliberate drop. Decided: Trip length
  inserts as the Tools panel's 2nd sub-section, immediately after "Show/hide lists" and before
  "Location & weather," pushing everything else back by one — same insertion mechanics S16's own
  position-2 insertion already used. Input mechanics (plain number input, floor of 1 silently
  clamped, commits on blur/Enter reusing S16's exact pattern) decided directly too. **Flagged
  specifically for Developer's sanity check, not assumed:** (a) confirm `createItemRow`/
  `isRowHidden` really is the one shared construction path a regenerated row would go through; (b)
  confirm shrinking a scaling list actually removes DOM nodes/array entries rather than merely
  toggling `hidden` — a different mechanic than this app's usual precedent, needs to be a confirmed
  intentional design choice; (c) confirm whether any sprint-5-era partial implementation still
  exists in `script.js` needing rework, or whether this is a clean-slate build.
- **Ratified by main, 2026-09-02 — no override on either flagged call:** the non-expansion of
  scaling scope confirmed as the right conservative read, not scope creep dressed up as
  thoroughness; the Tools sub-section placement confirmed as a UX-ordering call well within
  existing delegated authority, same tier as every prior sub-section placement decision. Both
  annotated directly in BACKLOG.md's S15 row.
- **Developer's sanity check, 2026-09-02 — all three confirmed, one real finding folded in:**
  (a) `createItemRow` confirmed as the sole main-list item-row builder (every other
  `document.createElement('li')` in `script.js` is a separate, display-only panel/picker
  surface) — a regenerated scaling row on regrow is safe by construction. (b) Shrinking's
  DOM/array removal is confirmed as the right mechanic, and — the real finding — it's structurally
  identical to `deleteItem`'s already-proven temp-item-splice branch (splice `list.items`, remove
  the `<li>`, delete the `itemRowsByListId` entry); **required: reuse that shape (or extract one
  tiny shared helper) rather than write new logic.** Since every storage lookup keys by
  `item.id`, not object identity, a regrow's fresh object correctly picks up whatever state
  persisted under that id — confirms the generalization holds structurally. Bonus: no
  "highest-length-ever-reached" bookkeeping needed, `list.items` always holds exactly the current
  count. (c) Confirmed clean-slate — no `packing-trip-length-v1` key or `scalesWithTripLength`
  flag exists anywhere yet, nothing to rework. No blockers. All folded into BACKLOG.md's S15 row.
- **Tester's testability check, 2026-09-02:** fully rewrote `test-plans/S15-trip-length-auto-quantity.md`
  (25 TCs) against the new AC, replacing the stale sprint-4/5 draft entirely, as instructed.
  Independently re-confirmed Developer's sanity check rather than taking it on trust (own
  clean-slate grep; separately confirmed `deleteItem`'s temp-branch shape already includes
  unconditional panel refreshes — resolves what would've been a real gap around shrink needing to
  refresh the Ignored/Deleted panels, already covered by construction). **Two real gaps found by
  direct inspection, both resolved directly and folded into BACKLOG.md's S15 row:** (1) Factory
  Reset never mentioned clearing `packing-trip-length-v1`, unlike every other key added since S20
  — required fix, same completeness bar. (2) Load-time handling of a corrupted stored value was
  unaddressed (the floor-of-1 clamp only covers a live commit) — required fallback to default (7),
  generalized the same way S16's own `defaultVisibleListIds()` covers all three synthesized-default
  branches. Also flagged, non-blocking: S15's new Tools sub-section will make S16/S19/S20's own
  sub-section-order assertions stale once it ships, same shape as S16's own reorder fallout — noted
  for whoever runs the formal pass, not an AC change.
- **Outcome:** **AC and test plan both fully locked, 2026-09-02** — ready for Developer to
  implement.
- **Implementation, 2026-09-02 (Developer):** `underwear`/`socks` removed from CLOTHES' raw
  content literal; generated instead right after the main slugify pass via a new
  `SCALING_BASE_NAMES` block (`scalingItemId`/`buildScalingItem`, `loadTripLength`/
  `saveTripLength` - the latter falling back to the default 7 for every invalid load-time case per
  finding 2). `applyTripLength(newLength)` added: shrink reuses `deleteItem`'s exact temp-item-
  removal shape (splice/remove/delete-map-entry) per the required finding, storage entries for
  removed ids left completely untouched; grow builds new rows via `createItemRow` plus a new
  `insertScalingRowsAfter()` helper that threads the DOM/array insertion point right after the
  previous highest-numbered row of the same base name, so new rows land clustered with their
  siblings rather than scattered to the literal end of the whole list (an implementation-detail
  choice neither AC needed to specify). New "Trip length" Tools sub-section inserted at position
  2 (`buildTripLengthControls()`); later sub-section-order comments in `buildToolsPanel`
  renumbered 3-6 for accuracy. Factory Reset clears the new key.
- **One real bug found and fixed, not anticipated by either story's own AC - a pre-existing gap
  in already-`Done` S28 code, only exposed by a genuinely new S15 capability:** `restoreList()`
  only ever called `updateRowHidden` for items present in the delete-time swept-set. This was
  harmless for S28 alone, since nothing could add a new item to a list while it was list-deleted -
  S8's own add-item form is physically unreachable behind a hidden `<section>`. S15's trip-length
  input is a *global* Tools control, not scoped to any one list's own visibility/deleted state, so
  growing trip length while CLOTHES is list-deleted is the first way to inject brand-new items
  into a still-deleted list. Those new rows' own `isDeleted` flag is correctly `false` (never
  swept in), but their `hidden` attribute (set `true` at creation via the `isListDeleted` clause)
  was never recomputed once the list-level flag cleared on restore, since `restoreList` never
  touched anything outside the swept-set. **Fix:** `restoreList` now recomputes `hidden` for every
  current item in the list unconditionally, not just the swept ones - safe regardless of scope,
  since `isRowHidden` already keeps a genuinely still-individually-deleted (non-swept) item hidden
  on its own merits; only which items' own `isDeleted` flag actually flips back to `false` still
  needs the narrower swept-set scoping. Found by TC15.14 failing in self-verification (not
  foreseen by review), fixed, re-verified: TC15.14 and the full 25-case suite both pass clean
  afterward, and the fix was independently re-run against both existing S28/S29 formal-pass
  scripts (mine and Tester's) with zero collateral regression to any of their own already-passing
  assertions.
- **Self-verification:** new dedicated script `c:\tmp\pw-test\vacking-tests-s15.js` -
  **25/25 PASS** (24/25 before the `restoreList` fix above, 25/25 after).
- **Significant, flagged-not-silently-patched regression-suite fallout, same precedent as S1
  CR/S17's relocation (Developer flags real fallout from a content-changing story; Tester fixes
  its own canonical scripts during the formal pass, not Developer):** `underwear`/`socks` turn out
  to have been the de facto "pick literally any ordinary Clothes item" stand-in across nearly
  every test script written since sprint 1, since they were the PO's original first two items.
  Removing them as single fixed items (they're now N individual rows) breaks six of Tester's
  pre-existing canonical scripts: `vacking-tests.js` (3 TC failures), `vacking-tests-s1cr-s21-
  formal.js` (crashes outright - `slugify(undefined)`), `vacking-tests-tc8.5-fix.js` (crashes),
  `vacking-tests-s17.js` (crashes), `vacking-tests-s18-s20.js` (crashes), and `vacking-tests-
  tester-s28-s29-formal.js` (crashes) - all left untouched, not edited by Developer. Developer's
  own two affected self-verification scripts (`vacking-tests-s23.js`, `vacking-tests-s28-s29.js`)
  were fixed directly (now using `hoodie`/`shirts`/`sunglasses` in place of `socks`/`underwear`,
  re-verified clean: 19/19 and 31/31+3N/A respectively). Full regression baseline otherwise clean
  where unaffected: `vacking-tests-s13.js` 12/12, `vacking-tests-s16-formal.js` 19/19,
  `vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - see test-plans/S24-custom-lists.md's own reconciliation note; the underlying sums here already used 40, only the label text was wrong], `vacking-tests-s25.js` 21/21. This is
  *in addition to* the already-flagged Tools-sub-section-order staleness (S16/S19/S20's own
  assertions) noted in this row's planning section above - two independent staleness vectors from
  the same story, both expected, neither a defect.
- **Tester's formal pass, 2026-09-02:** independently re-confirmed the S28 `restoreList()` fix
  directly against `script.js` (the `updateRowHidden` loop moved out of the swept-set-only
  `forEach` into a separate pass over all `list.items`) before adding a new **TC15.26** to
  `test-plans/S15-trip-length-auto-quantity.md` to cover the exact scenario, rather than taking
  Developer's self-verification report on faith. Absorbed both flagged staleness vectors as
  carried over: fixed all six regression scripts named by Developer
  (`vacking-tests.js`, `vacking-tests-s1cr-s21-formal.js`, `vacking-tests-tc8.5-fix.js`,
  `vacking-tests-s17.js`, `vacking-tests-s18-s20.js`, `vacking-tests-tester-s28-s29-formal.js`),
  plus two more found independently while re-running the baseline (`vacking-tests-s17.js`'s
  TC17.13 still asserting a not-yet-built "Trip length" stub — the same S16/S19/S20-reorder
  fallout this sprint's own testability review had proactively flagged, now materialized for
  real; `vacking-tests-s18-s20.js`'s TC20.6 hardcoded pre-S15 total-item count). Also discovered
  and absorbed S22's own picker-grouping fallout, which had landed independently during this same
  session and broke a structural DOM-nesting assertion in two more Tester-authored scripts
  (`vacking-tests-tester-s23-formal.js`'s TC23.1, `vacking-tests-tester-s24-s26-s27-formal.js`'s
  TC24.1) — both fixed. Wrote an independent formal-pass script
  (`c:\tmp\pw-test\vacking-tests-tester-s15-formal.js`, all 26 TCs, fixtures varied for
  independent coverage). **Result: 26/26 PASS, zero defects.** Full regression baseline
  independently re-run, all 11 canonical suites clean: **239/239 executable, zero failures.**
  Full Results table with raw output in `test-plans/S15-trip-length-auto-quantity.md`.
  **Flagged, deliberately left for a deliberate team call, not unilaterally decided:**
  `vacking-tests-tester-s28-s29-formal.js`'s TC28.17/TC28.18 are still hardcoded N/A "pending
  S23," but S23 shipped earlier the same session — the identical shape of staleness already
  fixed for S25's TC25.20. Resolved separately below (Scrum Master's ruling).
- **Outcome (superseded below, kept for the historical record):** **CLOSED.** S15 formally passes
  26/26, zero defects, full 239/239 regression clean across all 11 canonical suites. BACKLOG.md's
  S15 row and Priority Queue entry flipped to `Done`.
- **Carryover (superseded below):** None into sprint 15's own scope. The TC28.17/TC28.18 stale-N/A-
  marker question Tester flagged above is resolved as its own item, not folded into this sprint's
  scope — see Scrum Master's ruling on S28's row in BACKLOG.md and the note added below.

- **STOP-THE-LINE REOPEN, 2026-09-02 (main relaying direct PO feedback on the live app):** the
  `Done` closure above is superseded, not deleted. PO's exact words looking at CLOTHES with a
  multi-day trip length set: "this was not what i had intended with respect to multi-day packing.
  wanted something more like 'underwear (7)' not 'underwear 1, underwear 2, ..., underwear 7'." The
  just-shipped N-individual-rows display model — the entire subject of this sprint's formal pass
  above — is rejected on sight as a display model, independent of its 26/26-clean test evidence
  (the tests correctly confirmed the AC as written; the AC itself is what the PO is now overriding).
- **Redraft, done directly in BACKLOG.md's S15 row (full detail there, summarized here):** exactly
  one row per scaling base name (`underwear`, `socks`), plain `slugify(baseName)` id (reverting to
  the same id scheme every ordinary PO item uses — no more `-N` suffix), label recomputed as
  `baseName + ' (' + tripLength + ')'` on every trip-length change, no DOM/array churn at all. This
  is a genuine simplification of the shipped mechanism, not an addition to it — `SCALING_BASE_NAMES`/
  `scalingItemId`/`buildScalingItem`/`insertScalingRowsAfter`/`applyTripLength`'s grow/shrink
  branches in `script.js` get substantially cut down, not extended. Ignore/Delete/Restore/Purge stay
  mechanically unchanged (booleans on the one row) — confirmed NOT a new ambiguity, since no item
  anywhere in this app has ever had partial ignore/delete semantics; collapsing to one row just
  means the existing flag now covers the whole quantity by construction. TC15.14/TC15.26 (which
  specifically exercised growing/shrinking a *range* of row ids) are now moot and need rewriting,
  not just re-running, once Tester's testability check resumes on the redraft.
- **One genuinely open question, deliberately NOT decided here, per main's own explicit
  instruction not to silently guess on something this user-facing:** searched for an existing
  quantity-bearing or partial-progress single-row precedent first (grepped `script.js` for
  `quantity`/`qty`/`stepper`/`counter`, BACKLOG.md for the same plus `badge`/`partial pack`) —
  zero hits; the only prior "badge" discussion anywhere is this exact quantity-badge-vs-rows fork
  being reopened right now (never built), and the file's one other "badge" reference is the
  unrelated source-provenance badge on S18's row. **No precedent exists anywhere in this app to
  build against — this is a genuinely new design decision.** Two live readings: **(A)** the row's
  existing boolean `isChecked` stays exactly as-is, meaning "all N packed" — zero new mechanics.
  **(B)** the boolean is replaced by a 0..N partial-pack count with its own new UI (a stepper),
  its own persisted shape, a redefinition of S6/S7's "fully checked" test, and a shrink-clamping
  rule — a materially new feature. The superseded AC's own original reason for choosing N-rows over
  a badge was explicitly to preserve partial-progress tracking; the PO's complaint is about display
  clutter, which doesn't by itself settle whether they still want that tracking preserved via (B) or
  are fine losing it via (A). Recommendation offered, not adopted unilaterally: (A) is simpler and
  matches the literal wording of the complaint (a label, not a counter widget) — flagged to main to
  put to the PO directly, logged as a new Blocking entry in QUESTIONS.md.
- **Status:** BACKLOG.md's S15 row and Priority Queue entry reverted from `Done` to `In Progress`.
  Developer's sanity check requested on everything settled above (the single-row id/label model,
  the no-new-ambiguity finding for ignore/delete/restore/purge, the cross-story restatement, the
  `script.js` simplification) plus Developer's read on implementation cost/risk for options (A) vs
  (B), to help inform main's question to the PO — not a decision Developer makes unilaterally.
  Implementation is explicitly on hold for the checked-state mechanic specifically until that
  answer lands; everything else can proceed once Developer's sanity check clears.
- **Checked-state semantics resolved same day, 2026-09-02 (PO, relayed by main):** all-or-nothing
  (option A) — no partial-pack counter, the existing boolean `isChecked` stays completely
  unchanged, matching Scrum Master's own recommendation above. Folded into BACKLOG.md's S15 row
  and QUESTIONS.md's Blocking entry (flipped to Answered) directly. Developer's sanity check
  (already in progress, was pricing out both options in parallel) proceeds on this basis with
  nothing left pending a PO answer — drops the partial-pack-counter costing.
- **Developer's sanity check on the full redraft, 2026-09-02 — clean, no blockers, five points**
  (single-row id/label model confirmed sound plus one required addition, `updateScalingLabels()`;
  ignore/delete/restore/purge confirmed to need no new AC; the cross-story restatement holds and
  is strengthened, the shrink/regrow risk category disappears outright; the S6/S7 4th-recompute
  clause marked non-required, not dropped; the all-or-nothing decision costs nothing extra). Full
  detail folded into BACKLOG.md's S15 row.
- **Tester's testability check on the redraft, 2026-09-02:** fully rewrote
  `test-plans/S15-trip-length-auto-quantity.md` against the redrafted AC, superseding the prior
  25/26-TC drafts entirely. **One real, genuine gap found and flagged, not guessed past:**
  `updateScalingLabels()` (Developer's finding 1) is described as rewriting only the main-list
  row's own `.item-name` span — no mention of also calling `refreshIgnoredPanel()`/
  `refreshDeletedPanel()`. If a scaling row is currently sitting in an already-open Ignored/Deleted
  panel when trip length changes, does that panel's own rendered text live-update, or does it stay
  stale until some unrelated action next forces a rebuild? `item.name` itself is correct either
  way (per finding 1) — this is specifically about whether an already-rendered, already-open panel
  reflects it live. TC15.11/TC15.12 written to record whichever answer comes back, not to assume
  one — routed to Scrum Master/Developer for a decision, same handling as TC28.16 before it was
  resolved.
- **Developer's answer, 2026-09-02, grounded in the actual code, not a preference (relayed by
  main):** staleness-until-next-refresh is NOT fine — a real regression, not a neutral
  simplification. Every other mutating action in the app (`deleteItem`, `deleteList`,
  `restoreList`, `unignoreAll`, `restoreAll`) already calls both panel-refresh functions
  unconditionally, and the currently-shipped `applyTripLength()` already does exactly this too.
  If `underwear` is ignored, its main-list row is hidden, so an already-open Ignored panel is the
  ONLY place a user would see the updated "(N)" label — skipping the refresh is a real, visible
  bug, not a cosmetic gap. Cost is zero: both refresh functions already no-op safely when their
  panel isn't open. **Required, folded into BACKLOG.md's S15 row (finding 1 amended):**
  `updateScalingLabels()` must end with the same four calls the currently-shipped
  `applyTripLength()` already ends with — `updateListControlButton('clothes')`,
  `updateGlobalControlButton()` (harmless no-ops, kept for parity), `refreshIgnoredPanel()`,
  `refreshDeletedPanel()` (these two resolve the actual open question). Relayed to Tester to lock
  TC15.11/TC15.12 to "live-updates immediately in an already-open panel."
- **Outcome:** AC redraft now fully locked, no open items remaining. **Locked, 2026-09-03
  (Tester):** TC15.11/TC15.12 updated to expect "live-updates immediately in an already-open
  panel" — test plan has zero open items. **Main sent Developer the implementation go-ahead
  directly; Developer is implementing now.** Same pipeline as any other story, no step skipped,
  just resuming mid-flight on a story that had already reached `Done` once. The TC28.17/TC28.18
  stale-N/A-marker question is unaffected by this reopen and still resolved on its own, separate
  track (see the note below).

- **Redraft implementation + self-verification, 2026-09-03 (Developer):** Built exactly per the
  locked redraft. `script.js`'s S15 block rewritten: `scalingItemId`/`buildScalingItem` collapsed
  to single-arg (plain `slugify(baseName)` id, no `-N` suffix); new `scalingLabel(baseName)`
  computes `baseName + ' (' + tripLength + ')'`; the CLOTHES-injection IIFE now builds exactly one
  row per base name (`SCALING_BASE_NAMES.map(buildScalingItem)`) instead of a loop over N;
  `insertScalingRowsAfter()` removed outright; `applyTripLength()` replaced by
  `updateScalingLabels()` — rewrites `item.name` and the existing row's live `.item-name` span text
  directly (same DOM node throughout, zero `list.items` splice), then ends with
  `updateListControlButton('clothes')`/`updateGlobalControlButton()`/`refreshIgnoredPanel()`/
  `refreshDeletedPanel()` per the locked panel-live-update requirement. `buildTripLengthControls()`'s
  change handler updated to call it directly. Confirmed via grep before/after: zero remaining
  references to the old two-arg signature or to `insertScalingRowsAfter`/`applyTripLength`
  anywhere in the file; `node --check` clean throughout.
  Self-verified with a new dedicated script, `c:\tmp\pw-test\vacking-tests-s15-redraft.js`
  (supersedes `vacking-tests-s15.js`, kept on disk for the historical record, not deleted):
  **25/25 PASS** — covers every locked TC including TC15.11/TC15.12's live-panel-update
  requirement (panel opened BEFORE the trip-length change, checked that its already-rendered text
  updates after) and TC15.8's item.name-vs-painted-text distinction (verified via an
  independently-built Ignored-panel entry created fresh AFTER the label change). Two test-script
  bugs caught and fixed before the clean run, not app defects: the create-list form lives inside
  the closed Tools dropdown, needing an explicit `openTools()` call first.
  Full regression baseline re-run across all 12 canonical suites, **257 executable cases total**:
  `vacking-tests-s13.js` 12/12, `vacking-tests-s16-formal.js` 19/19, `vacking-tests-s17.js` 14/14,
  `vacking-tests-tc8.5-fix.js` 6/6, `vacking-tests-tester-s24-s26-s27-formal.js` 40/40 (1 N/A) [corrected 2026-09-03 from a mislabeled "41/41" - see test-plans/S24-custom-lists.md's own reconciliation note; the underlying sums here already used 40, only the label text was wrong],
  `vacking-tests-tester-s23-formal.js` 20/20, `vacking-tests-tester-s25-formal.js` 22/22,
  `vacking-tests-tester-s28-s29-formal.js` 34/34, `vacking-tests-tester-s22-formal.js` 18/18 — all
  fully clean, zero collateral regression outside CLOTHES' own scaling rows.
  **Expected, non-regression fallout, flagged not silently patched (mirror image of v1's own
  original rollout, same root cause reversed):** reverting the id/label scheme breaks the same
  three canonical scripts v1's rollout previously fixed to accommodate the N-rows shape, now stale
  in the opposite direction — `vacking-tests.js` (TC1.4/TC4.1/TC4.2, 3 failures),
  `vacking-tests-s1cr-s21-formal.js` (TC1.4/TC1.7, 2 failures), `vacking-tests-s18-s20.js`
  (TC20.6's hardcoded total-item count, now 155 not 167, 1 failure) — 6 failures total, every one
  independently traced via its own diff output to this single root cause, zero unexplained/novel
  failures. Left untouched per the established ownership precedent (Tester's own canonical
  scripts, Tester's formal pass fixes them). `vacking-tests-s15.js`/
  `vacking-tests-tester-s15-formal.js` (the v1-specific scripts) deliberately not re-run — they
  test the now fully-superseded N-rows model, same handling as S6/S7's redesign superseding its
  own predecessor scripts.
  BACKLOG.md's S15 row and Priority Queue entry updated to `In Review` — Tester's formal pass
  against the locked test plan is what's left.
- **Tester's formal pass, 2026-09-03:** independent Playwright pass against the redraft's locked
  test plan — **25/25 PASS, zero defects**, independently re-confirming the TC15.11/TC15.12
  panel-live-update requirement is actually built, not just self-reported. Fixed the 6 expected
  regression failures in its own canonical scripts (root cause: a scaling row's id could no
  longer derive from `slugify(fullLabel)` once the label started carrying trip length — fixed
  with an explicit id override in each affected script). Full regression baseline independently
  re-run: 240/240 pre-existing suites + this story's own 25/25 = **265/265, zero collateral
  regression.** Full Results table with raw output in
  `test-plans/S15-trip-length-auto-quantity.md`.
- **Outcome:** **CLOSED.** S15 formally passes 25/25, zero defects, full 265/265 regression
  clean. BACKLOG.md's S15 row and Priority Queue entry flipped to `Done`.
- **Carryover:** None into sprint 15's own scope.
- **Carryover:** Tester's formal pass on the redraft (25 TCs) is next, plus fixing the 6 flagged
  fallout TCs across 3 canonical scripts (same shape as every prior content-reversal round this
  project has absorbed cleanly).

- **TC28.17/TC28.18 ruling (2026-09-02, Scrum Master):** Tester flagged these as still hardcoded
  N/A "pending S23" in `vacking-tests-tester-s28-s29-formal.js`/`test-plans/S28-delete-whole-list.md`,
  even though S23 shipped earlier the same session — the identical shape of staleness already
  fixed for S25's TC25.20. Confirmed directly against `script.js`, not assumed: both TCs test
  real, already-implemented AC clauses that are now fully exercisable — `isEverythingVisible()`/
  `setAllListsVisible()` both explicitly skip list-deleted lists (TC28.17), and `restoreAll()`
  only ever touches item-level `packing-deleted-items-v1` entries, never `packing-deleted-lists-v1`
  or `restoreList()` (TC28.18). **Ruling: make both executable and run them — no real reason
  remains for either to stay N/A.** Full ruling and exact TC rewrites directed to Tester logged
  directly in BACKLOG.md's S28 row (new technical note). Does not reopen S28's `Done` status
  either way. This is unaffected by S15's stop-the-line reopen above — a separate, independent
  finding from the same formal-pass run.
- **Resolved, 2026-09-03 (Tester):** TC28.17/TC28.18 rewritten to real executable assertions per
  the ruling above and run — both PASS. Tester independently caught the identical stale-N/A shape
  in S29's own TC29.7 (S23's "Restore all" excluding purged items — same "pending S23" marker,
  same resolution) and fixed it the same pass, folded into BACKLOG.md's S29 row. Combined,
  `vacking-tests-tester-s28-s29-formal.js` now runs **34/34 PASS, 0 N/A** (up from 31/31
  executable + 3 N/A). Neither S28 nor S29's `Done` status reopened.

## Sprint 16 — 2026-09-02 (CLOSED 2026-09-02 — S22 `Done`)

- **Goal:** S22 — group the "Show/hide lists" picker by category. Last item in the priority
  queue; PO gave an explicit go-ahead (relayed by main) to scope it properly now rather than
  leave it a backlog candidate, same rigor as every other story despite being explicitly
  optional/lowest-priority.
- **Committed stories (proposed):** S22 (see BACKLOG.md for full AC). Genuinely more relevant
  now than when floated 2026-08-26 — the picker has grown from a flat 11-checkbox layout to 11
  static lists plus any number of custom ones (S24), with every row now also carrying a
  universal "Delete" button (S28) and custom rows additionally carrying "Rename" (S25).
- **Planning status:** AC drafted directly by scrum-master. Four categories using the PO's own
  original suggested wording (Trip essentials, Activities, Weather) plus a 4th, "Custom lists,"
  the PO's original 3-group suggestion couldn't have anticipated since custom lists didn't exist
  yet — appended last, same "new stuff goes last" precedent as everywhere else, flagged for
  override. Categorization mechanism: a new `category` field on the 11 hardcoded static `LISTS`
  entries only; weather-triggered/custom lists derive their category from their existing
  `weatherTriggered`/`custom` flags instead of a duplicate field. Structural change confined to
  `buildListPickerOptions()` (the orchestrator) — `buildListPickerOption()` (the per-row builder
  S24 already extracted) is untouched, one heading+`<ul>` pair built per non-empty category
  instead of one flat `<ul>`. **Required, easy to miss:** the "Custom lists" group must hide
  entirely (no heading, no empty `<ul>`) whenever zero custom lists exist — the common case, a
  fresh install or right after Factory Reset — and build lazily the moment the first one is
  created, same "build lazily when the first relevant thing exists" pattern already used for
  Ignored/Deleted panel auto-expand. Six regression guarantees stated explicitly in the AC itself
  (S23's global bulk button unaffected; the two list-id-keyed maps indifferent to which `<ul>` a
  row lives in; S24's create-list-form position unchanged in spirit; every non-Custom category
  permanently non-empty by construction so this rule only ever applies to Custom; Factory Reset
  needs zero new logic, its existing reload already rebuilds the picker fresh; no new
  collapse/disclosure layer invented, since nobody asked for collapsible categories). Developer
  sanity check requested now: confirm `buildListPickerOptions()` is the single call site needing
  this restructure, confirm the lazy-build-on-first-creation logic composes cleanly with S24's
  existing creation handler without duplicating registration logic.
- **Developer's sanity check, 2026-09-02 — both confirmed against current `script.js`, one real
  implementation shape required:** (a) `buildListPickerOptions()` confirmed as the single call
  site building the picker's `<ul>` structure (called exactly once, from `buildToolsPanel()`);
  `buildListPickerOption()` itself is called from exactly two places (the initial build, and
  `buildCreateListForm`'s submit handler) — no competing structure-builder exists. (b) Confirmed
  it composes cleanly with exactly one new small helper, no duplicated registration logic:
  `buildListPickerOptions()` must return a container of `<h3>`+`<ul>` pairs instead of one flat
  `<ul>`; a new `getOrCreateCustomListsGroupUl(container)` helper finds-or-builds the "Custom
  lists" group on demand — `buildListPickerOption`'s own internals (checkbox/Rename/Delete
  wiring, both id-keyed maps) stay completely untouched. Implementation-detail note: each
  category's `<ul>` should keep the existing `.list-picker-options` class so existing CSS applies
  with no new rules. No blockers. All folded into BACKLOG.md's S22 row.
- **Tester's testability check, 2026-09-02:** drafted `test-plans/S22-picker-grouping.md` (18 TCs)
  fresh; independently re-confirmed both of Developer's sanity-check call-site counts directly
  against `script.js` rather than taking them on faith. No AC-level ambiguity found — one real
  "easy to get wrong" distinction caught and folded in directly (a dedicated **TC22.11**): the
  "Custom lists" group must stay in the DOM once built even if its only member is currently
  list-deleted (S28) — absent only when zero were *ever* created, a genuinely different case a
  naive "hide when currently empty" implementation would collapse incorrectly. Also flags,
  non-blocking: this restructuring nests the picker's `<ul>` one level deeper, breaking exactly
  one existing direct-children DOM-scan assertion in Tester's own S23 formal-pass script (every
  class-based selector across S23/S24/S25/S28's scripts stays unaffected) — noted for whoever
  runs S22's formal pass, not an AC change.
- **Outcome:** **AC and test plan both fully locked, 2026-09-02** — ready for Developer to
  implement, right behind S15.
- **Implementation, 2026-09-02 (Developer):** `category` field added to the 8 static/activity
  `LISTS` entries; `listCategory(list)` derives `'custom'`/`'weather'` from existing flags for the
  other two. `buildListPickerOptions()` rewritten to return a `.list-picker-groups` container of
  `<h3>`+`<ul class="list-picker-options">` pairs (the 3 permanent categories built
  unconditionally; "Custom lists" via the new `getOrCreateCustomListsGroupUl()` helper, reused
  verbatim by `buildCreateListForm`'s own create-list handler) instead of one flat `<ul>`.
  `buildListPickerOption` itself genuinely untouched, exactly as required.
- **Self-verification:** new dedicated script `c:\tmp\pw-test\vacking-tests-s22.js` -
  **18/18 PASS.**
- **Fallout found beyond this row's own anticipated staleness, flagged not silently patched:** the
  already-named TC23.1 staleness (Tester's S23 formal script) is confirmed real; the SAME
  direct-children-scan pattern also breaks TC24.1 in a script the AC's own heads-up didn't name -
  Tester's combined `vacking-tests-tester-s24-s26-s27-formal.js`. Fixed in Developer's own affected
  script (`vacking-tests-s23.js`, re-verified 19/19); both Tester-authored scripts left untouched
  for Tester's own formal pass, per the established S1-CR/S17-relocation precedent. Regression
  otherwise clean: `vacking-tests-s13.js` 12/12, `vacking-tests-s16-formal.js` 19/19,
  `vacking-tests-s15.js` 25/25, `vacking-tests-s25.js` 21/21, `vacking-tests-s28-s29.js` 31/31
  (3 N/A).
- **Carryover (superseded below):** Tester's formal pass is next, needing to fix two scripts
  (TC23.1, TC24.1) in addition to executing S22's own 18 TCs. BACKLOG.md's S22 row and Priority
  Queue entry updated to `In Review`.
- **Tester's formal pass, 2026-09-02:** independent script `c:\tmp\pw-test\vacking-tests-tester-s22-formal.js`
  (selectors/behavior re-derived directly from `script.js`), fixing both flagged stale scripts
  (TC23.1, TC24.1) before running. Independently re-confirms both testability-review-flagged items
  (category-derivation-from-flags; TC22.11's "never created" vs. "currently all hidden"
  distinction) rather than taking Developer's self-verification on trust. **Result: 18/18 PASS,
  zero defects.** Also caught and closed a real regression-baseline citation gap, not silently
  patched: `vacking-tests-tester-s25-formal.js` (S25's own canonical formal-pass script) had
  silently dropped off the canonical-suite citation list after S25 closed — re-ran it directly
  (still clean, 22/22) and restored it as the 12th canonical suite. Full regression baseline
  independently re-run: **261/261 across all 12 pre-existing canonical suites**, combined with
  this story's own 18/18 for a grand session total of **279/279 executable, zero failures, zero
  collateral regression.** Full Results table with raw output in `test-plans/S22-picker-grouping.md`.
- **Outcome:** **CLOSED.** S22 formally passes 18/18, zero defects, full 279/279 combined
  regression clean (261/261 pre-existing + this story's own 18/18). BACKLOG.md's S22 row and
  Priority Queue entry flipped to `Done`. This closes out everything currently in the priority
  queue except S15, which reopened the same day on a stop-the-line PO change request after
  briefly reaching `Done` — see sprint 15's entry above for full detail.
- **Carryover:** None into sprint 16's own scope.

## Sprint 17 — 2026-09-03 (CLOSED 2026-09-03 — S30-S36 `Done`)

- **Goal:** QA's first-ever sweep (new 4th role, `QA_FINDINGS.md`) landed a consolidated report
  with 7 real, app-facing findings (R1-R7) beyond the doc-hygiene items already routed elsewhere.
  PO's decision, relayed by main: queue all 7 as new backlog stories, same full rigor as every
  other story — sanity check, testability check, QA's own bounded gate, lock, implement, formal
  test. No PO steer on ordering; scrum-master's own call.
- **Committed stories (proposed):** S30-S36 (see BACKLOG.md for full AC, repro detail, and
  required-fix specifics per story — grounded directly in `script.js` line numbers, not just
  QA's prose). Sequenced by severity/impact/fix-cost: **S30** (`"null"`-string corruption in
  `packing-ignored-items-v1`/`packing-deleted-items-v1`/`packing-state-v1` blanks the entire app
  on reload — `loadState()`/`loadIgnoredState()`/`loadDeletedState()` all share the same
  `return raw ? JSON.parse(raw) : {}` pattern with no post-parse type check); **S31** (identical
  root cause via `packing-purged-items-v1`/`loadPurgedState()`, silently breaks nearly every
  mutating action for the rest of the session instead of blanking on load) — cross-referenced
  with S30, sequenced adjacent since one fix will very likely resolve both; **S32** (purge
  confirmation dialog overpromises recoverability for promoted/custom-list items —
  `restoreOriginalItems()` only restores `source:'po'` items); **S33** (weather-destination race:
  `geocodeDestination()`'s `lastGeocodedCoords` write has no request-ordering check, so a fast
  retype can leave the NWS forecast link pointing at a stale city); **S34** (`loadCustomLists()`'s
  reload-time merge has no collision check against existing `LISTS` ids, unlike the create-list
  button's own guard — can silently orphan a built-in list); **S35** (`slugify()` collapses an
  emoji/non-Latin-only list name to an empty id, silently rejecting a second such list with no
  error message); **S36** (whole-list delete has no `window.confirm()` gate, unlike every other
  comparable-or-smaller-blast-radius action in the app — the one genuine product-decision item of
  the seven, sequenced last for that reason).
- **Planning status:** AC drafted directly by scrum-master, grounded in direct `script.js`
  inspection for every finding (function names/line numbers cited in each row, not taken on QA's
  word alone). One open product-facing wording decision flagged for override in S32's row (exact
  confirm-dialog text for non-`po`-sourced purged items) and one in S36's row (exact whole-list-
  delete confirm wording) — both same authority tier as every prior confirm-dialog wording call
  in this project (S18/S20/S29's own). Developer's sanity check and Tester's testability check
  both requested now, batched together same as S18-S20/S28-S29's own precedent rather than
  sequenced one-by-one. QA's own bounded pass applies to each story before Scrum Master's final
  lock, per this session's newly-added pipeline step.
- **Developer's sanity check, 2026-09-03 — landed on all 7, sequencing confirmed sound; 3 clean
  confirmations, 4 with real findings, all folded directly into each story's own BACKLOG.md row:**
  **S30/S31 narrower than feared** — audited all 9 loaders directly, only 4 are actually
  unvalidated (the 3 named in S30 + S31's `loadPurgedState`), no undiscovered 5th; recommended
  (adopted) one shared `parseStoredObject()` helper resolves both in one commit; corrected a
  wording error in S30's own text that incorrectly implied `loadCustomLists()` needed a
  shape-validation fix (it doesn't — S34 is a separate, collision-check-only bug); traced the
  actual crash chain (`buildGlobalControls()` line 3080 throws, `buildToolsPanel()` line 3077
  never touches it) rather than assuming QA's "Tools stays reachable" claim. **S32 confirmed
  clean** — `restoreOriginalItems()`'s condition is exactly `item.source === 'po'`; one AC
  simplification (wording only): the two-branch "permanent or custom-list" reading collapses to a
  single `source === 'po'` vs. not check, since a custom list can never contain a `po`-sourced
  item. **S33 real finding, scope widened, required before lock:** the race isn't just the
  forecast link — `runWeatherFetch()` itself has no identity tracking, so a stale destination's
  toast/auto-show/removal-prompt evaluation can also land on top of a fresher one; the guard
  belongs at `runWeatherFetch()`'s own entry point covering both the link update AND
  `applyWeatherTriggers()`, not narrowly inside `geocodeDestination()`; confirmed zero interaction
  with S16's Cold/Snow suppression. Story statement itself widened to match. **S34 confirmed
  clean**, plus a required implementation-shape note: the collision check must run per-entry
  inside the same `customLists.forEach` loop so two colliding custom entries also catch each
  other for free. **S35 correction + recommendation:** traced `commitRename()` directly — it
  never reassigns `list.id`, so renaming to an empty-slugifying name is NOT "identical risk" to
  creation's failure mode, only reproducing when a pre-existing empty-id list already exists to
  collide against (AC corrected to say so); recommended reusing the existing `showToast()`
  component (S26) instead of inventing a new inline-error convention, since zero such convention
  exists anywhere in the app today — adopted. **S36 confirmed clean** — `deleteList()` has exactly
  one call site, gate belongs in the button's own click handler, same structure as S20/S29's own
  gates.
- **Two open product-facing wording decisions, both now resolved, 2026-09-03:** S32's
  non-`po`-source purge-dialog text and S36's whole-list-delete confirm text were both drafted
  directly (scrum-master), tightened into firm ready-to-approve recommendations, and **signed off
  by the PO as-is, no changes** — S32: *"This will permanently delete the item, with no way to
  get it back — not even Factory Reset."* S36: *"Delete the entire '<list name>' list and all its
  items? You can restore it later from the Deleted Items panel."* Both rows locked in BACKLOG.md
  with the sign-off noted directly; nothing left open on either.
- **Outcome:** Developer's sanity check complete on all 7, zero blockers anywhere; S32/S36's
  wording locked with PO sign-off. **AC and all 7 test plans fully locked, 2026-09-03** (Tester's
  testability check landed clean, S34's own open storage question resolved directly by main:
  leave a skipped colliding entry's stored data untouched, only skip the in-memory push).

- **Implementation + self-verification, 2026-09-03 (Developer):** all 7 built in the sequenced
  order (S30+S31 together, then S32, S33, S34, S35, S36), `script.js` only. **S30/S31:** new shared
  `parseStoredObject(raw)` helper, wired into `loadState`/`loadIgnoredState`/`loadDeletedState`/
  `loadPurgedState`. **S32:** the purge button's confirm text now branches on `item.source === 'po'`
  using the two PO-signed-off strings. **S33:** a new `weatherFetchGeneration` counter, incremented
  once per `runWeatherFetch()` call, threaded through `geocodeDestination()` and re-checked in
  `runWeatherFetch()`'s own final handling before either the link-write or `applyWeatherTriggers()`
  fires — one shared guard covering the widened scope. **S34:** `loadCustomLists()`'s merge loop
  now checks `LISTS.some(l => l.id === entry.id)` per entry before pushing, the required
  per-entry-inside-the-loop shape. **S35:** both `buildCreateListForm` and `commitRename()` now
  reject an empty-after-`slugify()` name via `showToast()`, before their own collision check.
  **S36:** the picker's Delete button's click handler now wraps `deleteList(list)` in a
  `window.confirm()` gate using the PO-signed-off wording, `deleteList()` itself untouched.
  Self-verified with a new dedicated script, `c:\tmp\pw-test\vacking-tests-s30-s36.js`: **45/45
  PASS** across all 47 locked TCs (some grouped per-record). Full regression baseline re-run across
  all 14 current canonical suites: **10 clean (201/201)** — `vacking-tests.js`,
  `vacking-tests-s13.js`, `vacking-tests-s1cr-s21-formal.js`, `vacking-tests-s16-formal.js`,
  `vacking-tests-s17.js`, `vacking-tests-s18-s20.js`, `vacking-tests-tc8.5-fix.js`,
  `vacking-tests-tester-s24-s26-s27-formal.js`, `vacking-tests-tester-s23-formal.js`,
  `vacking-tests-tester-s37-s38-s39-formal.js`. **4 hit S36's own pre-flagged fallout, exactly as
  its testability review anticipated, not a surprise** — `vacking-tests-tester-s28-s29-formal.js`
  (named explicitly in the row), plus two more independently found hitting the identical cause:
  `vacking-tests-tester-s25-formal.js` and `vacking-tests-tester-s22-formal.js`, and
  `vacking-tests-tester-s15-redraft-formal.js`. All four use the picker's Delete button as an
  unconfirmed setup step; the new `window.confirm()` auto-dismisses with no listener registered, so
  `deleteList()` never runs and the downstream assertion that assumed it had times out or reads
  null — zero unexplained/novel failures, left for Tester's own formal pass to fix (add a
  dialog-accept step at each setup call site), same ownership precedent as every prior
  content/behavior-shift fallout. BACKLOG.md's S30-S36 rows all updated to `In Review`.
- **Carryover (superseded below):** Tester's formal pass against the 7 locked test plans is what's
  left, plus fixing the 4 flagged fallout scripts (same shape as every prior content-reversal
  round this project has absorbed cleanly).
- **Tester's formal pass, 2026-09-03:** independent Playwright pass against all 7 locked test
  plans — **47/47 PASS, zero defects** (S30 8/8, S31 7/7, S32 6/6, S33 7/7, S34 7/7, S35 6/6, S36
  6/6). Fixed all 4 flagged canonical-script fallout scripts (dialog-accept step added at each
  list-delete setup call site). **Two genuinely new, required corrections caught along the way,
  not part of the 4 expected fallout scripts above:** S22's TC22.14 and S28's TC28.14 both now
  correctly expect 1 confirm dialog instead of 0 — S36's new confirm legitimately fires at exactly
  the point those TCs exercise, a deliberate cross-story supersession (S36 postdates both stories'
  own original test-plan drafts), not a regression in either already-`Done` story. Corrected
  directly on each row in BACKLOG.md, not just noted here. Full regression: **302/302
  pre-existing + this batch's own 47/47 = 349/349, zero collateral regression.**
- **Outcome:** **CLOSED.** S30-S36 formally pass 47/47, zero defects, full 349/349 regression
  clean. BACKLOG.md's S30-S36 rows flipped to `Done`; S22's and S28's rows carry the TC22.14/
  TC28.14 correction notes without reopening either.
- **Carryover:** None into sprint 17's own scope.

## Sprint 18 — 2026-09-03 (RE-CLOSED 2026-09-03 — S37 reopened on real-device PO testing, then
formally re-verified 19/19 and back to `Done`; S38/S39 were `Done` throughout, unaffected)

- **Goal:** QA's second sweep (Sweep 2, `QA_FINDINGS.md`), a PO-requested mobile-viewport audit —
  triggered because the PO uses this app primarily on their phone and `style.css` had zero
  `@media` queries, meaning no narrow-screen behavior had ever been deliberately considered.
  Landed 3 real findings (MV-1/MV-2/MV-3). PO's decision, relayed by main: queue all 3 as new
  stories, **high priority, sequenced ahead of the S30-S36 batch** (sprint 17) — a PO priority
  call, not scrum-master's own severity ordering (which would have placed them relative to
  S30-S36 differently; the PO's call overrides that by explicit instruction).
- **Committed stories (proposed):** S37, S38, S39 (see BACKLOG.md for full AC, measurements, and
  required-fix specifics — grounded directly in `style.css` line numbers and QA's own direct
  on-page measurements, not taken on QA's prose alone). **S37** — `.tools-panel` never overrides
  the flex-default `min-width: auto`, so `header`'s `justify-content: space-between` layout can't
  shrink it below its own content's intrinsic width (~321-329px); `document.documentElement.scrollWidth`
  pegs at exactly 450px for every viewport 320-440px, overflowing every phone in portrait mode
  including large ones. The PO's own stated primary use case, failing 100% of the time Tools is
  opened — highest priority of the three. **S38** — every checkbox renders at ~13x13px
  (`.items input[type="checkbox"]` and the picker's own checkboxes both affected identically),
  under both the WCAG AA tap-target floor (24x24) and the comfortable-size guideline (44x44);
  universal, not width-dependent, but a real fingertip-vs-mouse severity multiplier on this app's
  longer lists (Toiletries 30 items, Milly 29). **S39** — the rename-a-custom-list row (5
  interactive elements, no `flex-wrap` in `.list-picker-options li`) adds a further, independently
  measured ~129px of overflow on top of S37's own baseline (450px → 579px at 320px) — sequenced
  right after S37 since it's explicitly additive, not independent, and should be tested against
  S37's fix once it lands rather than in isolation.
- **Planning status:** AC drafted directly by scrum-master, grounded in direct `style.css`
  inspection for every finding (confirmed `header`'s flex rules, `.tools-panel`'s missing
  `min-width` override, `.list-picker-options li`'s missing `flex-wrap`, and the exact
  `.items input[type="checkbox"]` sizing rule that computes smaller than its own stated value)
  rather than taken on QA's prose alone. Developer's sanity check and Tester's testability check
  both requested now, batched together same as this session's other multi-story batches.
- **Developer's sanity check, 2026-09-03 — landed on all 3, this time with live browser
  measurement (Playwright/msedge), not just reading CSS; sequencing confirmed sound:**
  **S37 confirmed exactly, fix verified live, no blockers.** Live-measured `scrollWidth` with
  Tools open at 320/375/390px: exactly 450 at all three, matching QA precisely. Applied the
  candidate fix (`header > * { min-width: 0; }`) and re-measured: zero overflow at all three
  widths, genuine no-op at 600px desktop. Ready as-is. **S38 — real correction needed, not a
  nitpick:** the row's original framing ("both checkbox types affected identically by the same
  rule") was wrong in a way that mattered for the fix. `.items` checkboxes measure 17.59x17.59px —
  exactly matching their authored CSS, zero compression, refuting the original "native rendering
  compression" theory. `.list-picker-options` checkboxes measure ~13x13px for a completely
  different reason — no CSS rule targets that selector anywhere, it's the literal unstyled
  browser default. Two independent gaps, not one shared cause; the fix needs one rule explicitly
  naming both selectors together, not widening the existing `.items` rule alone (which would
  leave the picker's checkboxes completely untouched). Corrected directly in S38's own row.
  **S39 confirmed real, but for a sharper reason than originally stated:** applying only S37's
  fix also happens to eliminate the page-level `scrollWidth` overflow in rename mode, making a
  scrollWidth-only test look like S37's fix alone is sufficient. It isn't — the actual rendered
  rename `<input>` crushes to ~40px (2-3 characters) under S37's fix alone, unusable rather than
  non-overflowing. S39's own `flex-wrap` fix is still fully required, for usability at a
  non-overflowing-but-crushed width, not to prevent overflow per se — reworded in S39's own row
  to make this the stated reason, not "fully independent, additive problem." Also noted a modest,
  transparently-flagged measurement discrepancy (548px vs. QA's 579px), not a blocker.
- **New bug found incidentally during the sanity check, scoped into S39 rather than given its own
  story (scrum-master's call):** `.list-picker-options label[hidden]` has no CSS override —
  `.list-picker-options label` sets `display: flex`, tying the browser's own `[hidden] { display:
  none }` rule at equal specificity, so the label never actually hides during rename despite JS
  correctly setting `hidden=true`. Real effect: the checkbox and the list's old name text show
  simultaneously alongside the rename input during rename, a confusing visual duplication, and
  the un-hidden label is a 6th visible element S39's own "5 elements" count hadn't accounted for.
  Folded into S39 rather than split out, since fixing it changes what S39's own layout fix needs
  to handle — a separate story could too easily ship out of sequence and leave the wrap fix
  designed against the wrong element count. One-line fix:
  `.list-picker-options label[hidden] { display: none; }`.
- **Outcome:** Developer's sanity check complete on all 3, zero blockers anywhere. Sent to Tester
  for the testability check next. **AC and all 3 test plans fully locked, 2026-09-03** (Tester's
  testability check landed clean, zero AC-level ambiguity) — implementation go-ahead given.

- **Implementation + self-verification, 2026-09-03 (Developer):** all three built, `style.css`
  only, `script.js` untouched. **S37:** `header > * { min-width: 0; }` added, exactly the
  already-verified candidate. **S38:** one rule naming both checkbox selectors together, sized to
  44x44 (the HIG/AAA comfort target, confirmed to fit with zero regression on Toiletries/Milly at
  320px, not just the 24x24 AA floor) — `flex-shrink: 0` had to be added on the picker half
  specifically, a real finding beyond the locked AC's own text: without it, a crowded custom-list
  row silently compresses the picker checkbox back below its set size (measured as low as 13px at
  a 44px setting). **S39:** `flex-wrap: wrap` on `.list-picker-options li`, the
  `.list-picker-options label[hidden] { display: none; }` override, and **one real required
  addition found during implementation, not anticipated by the AC's own mechanism description:**
  `flex-wrap` alone never wrapped the rename `<input>` onto its own line, since its shared
  `flex: 1; min-width: 0` gives it a flex-basis of 0, and a flex-basis:0 item doesn't trigger
  wrapping on its own — fixed with a scoped `.rename-list-input { min-width: 10rem; }` override,
  the largest value confirmed by a live sweep to stay clean at 320/375/390px (11rem was the first
  value observed to reintroduce page-level overflow, so 10rem keeps real margin below that edge).
  Self-verified with a new dedicated script, `c:\tmp\pw-test\vacking-tests-s37-s38-s39.js`:
  **17/17 PASS** across all three test plans' TCs, including the load-bearing TC39.2 (measures the
  rename input's own rendered width against a canvas-measured realistic-character floor, never
  `scrollWidth` alone, per Scrum Master's explicit instruction — exactly the false-positive the
  sanity check itself had found and flagged). Full regression baseline, all 12 canonical suites
  (283 executable cases), re-run clean — zero collateral regression from a purely CSS-scoped
  change set. BACKLOG.md's S37/S38/S39 rows updated to `In Review`.
- **Tester's formal pass, 2026-09-03:** independent Playwright pass against all three locked test
  plans — **17/17 PASS (6/6, 6/6, 7/7), zero defects** — independently confirms Developer's own
  numbers, including TC39.2 (the rename-input usable-width check) via a different measurement
  technique that converged on the same answer, not a re-run of Developer's own script. Full
  regression: 265/265 pre-existing (Tester's own fresh re-run) + this pass's own 17/17 =
  **282/282.** Full Results tables with raw output in
  `test-plans/S37-tools-horizontal-overflow.md`/`S38-checkbox-tap-target.md`/
  `S39-rename-row-mobile-usability.md`.
- **Citation-reconciliation note, 2026-09-03 (flagged by Tester, not blocking):** Developer's own
  283-count and Tester's fresh 265-pre-existing-count don't reconcile (283 vs. 282 combined) —
  every individual suite re-ran clean on both sides, so the gap is in the summary arithmetic/which-
  scripts-count-as-canonical, not a real failure anywhere. Traced Developer's own listed 13
  scripts and confirmed they do sum to exactly 283, so the discrepancy is in *which* scripts belong
  in the canonical list, not an addition error. Leading suspect: Developer's list cites
  `vacking-tests-s15-redraft.js` (Developer's own self-verification script) for S15's slot, where
  this project's own standing convention says Tester's independently-authored formal-pass script
  should be the sole canonical citation instead — not yet confirmed, routed to Tester as
  test-evidence-hygiene territory, same division of labor as the earlier 149-vs-160 case. Full
  trace in BACKLOG.md's S39 row.
- **Outcome:** **CLOSED.** S37/S38/S39 formally pass 17/17 total, zero defects, 282/282 regression
  clean (pending the above reconciliation, non-blocking). BACKLOG.md's S37/S38/S39 rows flipped to
  `Done`.
- **Carryover:** None into sprint 18's own scope. The citation-reconciliation note above is a
  standalone, non-blocking follow-up for Tester, not carried as sprint debt.

- **STOP-THE-LINE REOPEN, 2026-09-03 (PO, real-device testing):** the PO tested on a real phone
  and found S37's shipped fix doesn't fully solve the mobile Tools problem — exactly the class of
  gap Playwright emulation was already flagged, from the start, as unable to catch. Screenshot on
  record: `mobil layout issue.png`. Two symptoms: (1) the Tools panel doesn't span the full mobile
  viewport width (dead space to its left), and the destination input's right edge overflows its
  own container — a different, more contained overflow than the page-level scrollbar S37 already
  fixed. (2) Opening Tools makes `<h1>` wrap to 2 lines, described as jarring — plausibly the same
  root cause as (1), not confirmed yet.
- **Confirmed reproducible on a plain desktop Chrome window narrowed as far as it goes** — no
  phone or emulation needed, handed to Developer as the fastest repro path, with an explicit ask
  to confirm this reproduces that way first and check whether Playwright's original measurement
  environment differs from a real narrow window in some relevant way.
- **Grounded technical leads drafted directly (scrum-master), from code inspection, not guessed —
  for Developer to confirm/refute, not a decided fix:** (a) `.weather-controls input[type="text"]`
  is `width: 100%` and shares a rule adding `padding`+`border`; **no `box-sizing: border-box`
  exists anywhere in `style.css`** — under the default `content-box`, this makes that one input's
  total rendered width exceed its container by a fixed ~26px regardless of viewport width, which
  would also explain why a page-level `scrollWidth` check (all S37's original TCs measured) could
  miss it. (b) `header`'s flex layout (`justify-content: space-between`, `<h1>` + `.tools-panel`
  as its only children) plus S37's own shipped `min-width: 0` fix explains shrinking but not
  full-width — once Tools' open content needs more room than the row provides, default
  flex-shrink squeezes both siblings, `<h1>` wraps and its own box shrinks, and `space-between`
  then inserts the leftover space *between* them — plausibly the reported "dead space." These may
  be two independent fixes, not one — Developer's investigation should say so explicitly if the
  evidence doesn't support a single shared root cause, rather than forcing one.
- **Also folded in, explicitly low priority, not to slow the real fix (main's framing, adopted as
  given):** the PO wants a CSS transition when Tools opens (currently snaps with no animation).
  Nice-to-have; keep it in this same pass if trivial once Developer's already in there, split into
  its own tiny low-priority story if it adds any real complexity — Developer's call.
- **Does not reopen S38/S39** — both unrelated to `.tools-panel`'s sizing or the weather-controls
  input, no evidence either is affected. Status reverted to `In Progress` on S37 only.
- **Developer's investigation, 2026-09-03 — confirmed two independent root causes, not one
  forced narrative, reproduced at every width 320-800px (phone and desktop, matching the "plain
  narrowed Chrome window" repro):** Symptom 1 (destination input overflowing its own container)
  confirmed as lead (a) above exactly — `box-sizing: content-box` (the default; `box-sizing`
  appears nowhere in `style.css`) combined with `width: 100%` plus padding/border produces a
  fixed 26px overflow at every width, never viewport-dependent. Confirmed why the original TCs
  missed it: they checked "stays under the viewport's own edge," never "stays under its own
  container's edge" — a different, narrower bar. Symptom 2 (`<h1>` wraps) confirmed as a direct,
  unintended side effect of S37's own original fix, not lead (b)'s header-layout theory: scoping
  `min-width: 0` to `header > *` instead of `.tools-panel` specifically stripped `<h1>`'s own
  prior shrink protection too. Playwright-vs-real-browser question answered honestly: a real
  difference exists (no scrollbar-width deduction in Playwright's viewport sizing) but wasn't the
  actual cause here — confirmed via a screenshot of the real mechanism (the wrapped, shorter
  second line leaves a gap before the Tools card, since the card's own position is set by `<h1>`'s
  widest line).
- **Two fixes approved and implemented, 2026-09-03 — but re-verification (not assumption) found
  they weren't sufficient, and surfaced a third, more severe regression requiring two more
  fixes.** (1) Global `box-sizing: border-box` — implemented, fully fixes symptom 1 at every
  width. (2) `min-width: 0` narrowed to `.tools-panel` — implemented, but alone did NOT fix
  symptom 2: `<h1>`'s restored `min-width: auto` only floors shrinkage at its widest single word,
  not the whole phrase, so it could still wrap under enough pressure. **Third fix, found and
  applied:** `white-space: nowrap` on `header h1`, forcing all header-row shortage onto
  `.tools-panel` instead — confirmed closes symptom 2 cleanly at every width. **Required pixel
  re-check on S38/S39/S15, actually run, not assumed:** S38's 44x44 checkboxes unaffected (no
  padding/border on that rule). S15's trip-length cap shrinks 26px, zero functional issue. **S39's
  own re-check surfaced a real, severe, previously-undiscovered cascading regression:** fixing
  symptom 1 removed an accidental prop that had been keeping `.tools-panel`'s own resolved width
  wider than its true minimum. Without it, `.tools-panel` collapses to ~138px at 320px — narrower
  than every picker row's own natural content width (~307px measured unconstrained) — producing
  genuinely illegible overlapping text (list names rendering on top of "Delete") across **every
  row in the picker**, confirmed via screenshot, not an edge case. Root cause: the picker row
  label's own `min-width: 0` meant its flex-basis was treated as 0 for `flex-wrap` purposes, the
  identical mechanism already fixed once for S39's rename input, just never exposed here before.
  **Fourth fix, built and verified, same pattern as the rename-input's own:** `.list-picker-options
  label { min-width: 7rem; }` (restores the wrap trigger) plus `.list-picker-options label span`
  given its own `min-width: 0` + ellipsis truncation. Verified via actual 2D rect-intersection:
  zero overlap at every width now.
- **One residual, disclosed gap, not decided unilaterally — needs a call:** the ordinary picker
  row's own content (~307px) mathematically exceeds the entire available body width at 320px
  (~288px) even before `<h1>` takes any share — no CSS value alone keeps it single-line at 320px
  without shrinking the row's own content or a bigger redesign. The shipped fix accepts wrapping
  (readable, zero overlap, taller) over forcing single-line. Re-running the locked test plan under
  this: **15/17 PASS.** TC39.1 fails only at 320px specifically in rename mode (343 vs 320, 23px
  over) — 375/390/414px all measure clean, so S37's own original AC text's actual hard requirement
  ("zero overflow at 375px+ at minimum, 320px if the fix reaches that far") is still met; only the
  explicitly-optional 320px stretch goal is missed for that one interaction. TC39.5 fails because
  its own "no wrap for the ordinary case" assumption is now factually superseded by what this
  investigation found. Both need Scrum Master's review before re-lock, not a unilateral Developer
  rewrite. Full regression baseline re-run clean across all 10 non-S36-affected canonical suites
  plus the S30-S36 self-verification script (45/45, confirms zero interaction). `script.js`
  untouched — `style.css` only.
- **Carryover:** Scrum Master's call on TC39.1/TC39.5 (accept the new reality and update the two
  TCs, or pursue a bigger redesign of the picker row itself), then Tester's formal re-verification
  once that's settled.
- **Developer's investigation, 2026-09-03 — answers the explicit question directly: two
  independent root causes, confirmed by measurement, not a forced single narrative.** Both
  reproduce at every width tested (320-800px), neither is viewport-dependent. **Symptom 1**
  (input overflow): `box-sizing: content-box` (the default — confirmed absent anywhere in
  `style.css`) plus `.weather-controls input[type="text"]`'s `width: 100%` and its own
  padding+border produces a fixed 26px overflow at every width — confirms lead (a) exactly. The
  original per-element check only ever tested "stays under the viewport's edge," never "stays
  under its own container's edge" — that narrower check simply never existed. **Symptom 2**
  (h1 wraps, dead space): NOT lead (b) — a different bug, a direct side effect of S37's own
  original fix. Scoping `min-width: 0` to `header > *` (every child) instead of `.tools-panel`
  specifically stripped `<h1>`'s own prior shrink protection too; opening Tools squeezes it into
  two lines, and `.tools-panel`'s left edge is positioned by `<h1>`'s widest line, not its
  current wrapped one, leaving the gap. Present at 320-500px, gone at 600px+. Playwright-vs-real-
  browser scrollbar-width difference confirmed real but not the cause here.
- **Two fixes, both approved as-is:** (1) global `box-sizing: border-box` on `*, *::before,
  *::after` — standard practice, Developer confirmed zero blast radius on existing behavior.
  **Approved with one required addition:** confirm this doesn't shift any of this project's own
  already-locked exact pixel values (S38's 44x44 checkboxes — expected unaffected, no
  padding/border on that rule; S39's `min-width: 10rem` rename input — expected to render ~26px
  smaller under `border-box`, re-verify TC39.2 still passes; S15's `max-width: 6rem` trip-length
  input) before calling this a clean global change. (2) narrow `header > * { min-width: 0; }`
  down to just `.tools-panel` — restores `<h1>`'s protection, no downside found. **Approved.**
  **Go-ahead to implement both.**
- **Implementation, 2026-09-03 (Developer) — grew from the 2 approved fixes to 4, fully
  disclosed, not silently expanded:** (1) global `box-sizing: border-box` applied, confirmed
  fixes the destination-input overflow at every width. Required-check results actually re-run:
  S38's 44x44 checkboxes unaffected (no padding/border on that rule); S15's 6rem trip-length cap
  shrinks as predicted with zero functional issue. (2) `min-width: 0` narrowed to `.tools-panel`
  — re-verified rather than assumed, and this alone did NOT stop `<h1>` wrapping (`min-width`
  only floors shrinkage at the widest single word, not the whole phrase). **Required 3rd fix:**
  `header h1 { white-space: nowrap; }`, the direct correct fix — confirmed `<h1>` stays
  single-line at every width. **Required 4th fix, a real cascading regression, not a pixel
  nuance:** fixing (1) removed an "accidental prop" — the input's own old overflow had been
  inflating `.tools-panel`'s resolved width without anyone knowing. With that gone, `.tools-panel`
  drops from ~200px to ~138px at 320px, which is below an ORDINARY picker row's own true minimum
  content width (~307px, checkbox+name+Delete, regardless of list-name length) — not just the
  crowded rename row. Because the row's label already had `min-width: 0` + `flex: 1`, `flex-wrap`
  never triggered (same flex-basis:0 mechanism already hit once for the rename input) — the name
  text visually overlapped the Delete button, illegibly, on EVERY row, not an edge case. Fixed
  with `.list-picker-options label { min-width: 7rem; }` (gives wrap something real to detect)
  plus a new rule on the name span (`min-width: 0; overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap;`) so a genuinely long name truncates instead of overlapping. Verified via
  actual bounding-box intersection checks, not just an X-axis check that would false-flag a
  correctly-wrapped row.
- **The actual tradeoff, disclosed not smoothed over:** an ordinary row's true minimum (~307px)
  exceeds 320px's entire available body width (~288px after padding) *before* `<h1>` even takes a
  share — a physical shortage no CSS value alone can close without changing the row's own content.
  The fix accepts wrapping as the answer. **Self-verified: 15/17 PASS** — TC39.1 (no page-level
  scroll while renaming) clean at 375/390/414px, a small ~23px overflow remains at 320px
  specifically while actively renaming. TC39.5 (an ordinary row stays single-line) no longer holds
  at 320px specifically — rows wrap to 2 lines there by design now, to stay readable instead of
  illegible; holds at 375px+. Full regression baseline clean across 10 canonical suites plus the
  S30-S36 self-verification script (45/45, zero interaction). `script.js` untouched, `style.css`
  only.
- **Scrum Master's ruling, 2026-09-03 — accept the new reality, update the two tests; not
  pursuing a bigger picker-row redesign as part of this story:** the math is decisive — no CSS
  value can make content that doesn't physically fit fit; only shrinking the content itself
  (smaller Delete button, icon instead of text) could, and that's a real, separate redesign with
  its own visual tradeoffs, not a same-day fold-in to a reopen that already grew from 2 fixes to
  4. The shipped result (readable, zero overlap, just taller at the single narrowest width) is the
  correct, honest outcome — the thing this reopen exists to prevent (illegible overlap) is what's
  actually fixed. TC39.1's own 375px+ scroll-overflow claim holds; 320px was explicitly scoped as
  a stretch goal in the original AC, not a hard floor, so this lands exactly where the spec
  already anticipated it might not reach. **Required: rewrite (not delete) TC39.1/TC39.5 to the
  now-correct expected values**, full detail in BACKLOG.md's S37 row. **Parked, not committed —
  a genuine future consideration named for main/PO, same "ship the fix, park the extension"
  precedent as S17→S22/S24→S25:** a picker-row visual redesign (icon-only Delete, tighter
  spacing) so even 320px could go single-line, if that ever becomes a real priority — not
  scoped, not required now.
- **Correction, 2026-09-03 (Tester's formal re-verification, direct measurement — the decision
  above is unaffected, only these specific numbers were wrong):** the single-line breakpoint
  (TC39.5's own concern, distinct from TC39.1's scroll-overflow metric) is type-dependent and
  wider than "375px+" as originally stated — measured via vertical-center comparison, not the
  top-Y comparison that had falsely flagged everything as wrapped. **Ordinary rows go single-line
  only at 414px+** (still wrap at both 375px and 390px); **custom-list rows (extra Rename button)
  need 480px+.**
- **Tester's formal re-verification, 2026-09-03:** full pass against the 4-fix build — **19/19
  PASS, zero defects**, TC39.1/TC39.5 rewritten per the ruling and breakpoint correction above,
  both pass. Zero overlap confirmed at every width for every row type — the actual defect this
  reopen existed to prevent is genuinely fixed everywhere, not just the two originally-reported
  spots.
- **Outcome:** **CLOSED (again).** S37 formally passes 19/19, zero defects. BACKLOG.md's S37 row
  flipped back to `Done`.
- **Two small follow-ups, routed directly to Developer as quick fixes 2026-09-03, not new story
  numbers (bundled per main's own request, tracked here so neither drifts a second time):**
  (A) the Tools open/close CSS transition, never actually built (consumed by the overflow
  firefighting) — small, cosmetic, zero functional risk. (B) making `.tools-panel` genuinely
  full-width on mobile — the PO's *original* ask, confirmed still wanted, distinct from what S37
  actually shipped (which only fixed sizing/wrapping *within* whatever space the header gave it).
  Flagged as not purely cosmetic: more room could push the just-corrected wrap breakpoints
  (414px/480px) down further — Developer to re-measure after shipping, not assume unchanged.
  Scope decisions made directly (full width = matches `body`'s content width, not raw viewport;
  scoped to narrow widths via what would be `style.css`'s first-ever `@media` rule, not applied
  universally; targets the open-panel state specifically, not the collapsed button) — exact
  breakpoint value and mechanism left to Developer. Full detail in BACKLOG.md's S37 row. Developer
  to implement + self-verify, then Tester gives a light confirmatory look, not a fresh testability
  round. Does not block anything else in the queue.
- **Carryover (superseded by completion below):** The two follow-ups above, once Developer picks
  them up.

- **Both quick fixes implemented and self-verified, 2026-09-03 (Developer):** `style.css` only,
  `script.js` untouched. **Item A:** a 0.15s opacity+translateY fade on `.tools-content` for
  OPENING only, via `@starting-style` (the standard no-JS technique for animating a native
  `<details>`'s own reveal; degrades silently in a browser without support). **Deliberately does
  not animate closing too** — an initial symmetric version (adding `display` to the transition via
  `allow-discrete`) hit a real, reproducible edge case live: touching the panel's own content right
  before closing (e.g. toggling a visibility checkbox — completely ordinary use) left the content
  stuck at `display: block` after closing, confirmed across 3 repeated runs. Since "zero functional
  risk" was the actual bar for this item, dropped the close-side animation rather than chase the
  edge case; closing reverts to the existing, already-safe instant behavior. Verified live:
  mid-transition opacity samples show real intermediate values (a genuine fade, not an instant
  jump), checkbox interactions inside the open panel stay fully functional through and after the
  transition, and the exact checkbox-then-close sequence that broke the symmetric version now
  reliably settles to `display: none` on repeat. **Item B:** `style.css`'s first-ever `@media`
  rule, `@media (max-width: 480px)`, making `header details.tools-panel[open]` span the body's own
  content width instead of squeezing beside `<h1>` (collapsed summary unaffected, stays inline).
  480px chosen empirically — comfortably covers every phone width this project has tested, and
  confirmed live as a clean cutover (the existing side-by-side layout already had comfortable room
  on its own at 500px+). **Required re-measurement, done, not assumed — the result is better than
  the earlier ruling anticipated, not just different:** giving Tools ~288-448px of room instead of
  the ~138-183px it was squeezed into eliminates the space shortage entirely for the ordinary
  picker row — the just-locked TC39.1/TC39.5 tolerances (a small accepted 320px-specific
  rename-mode overflow, and accepted sub-414px row-wrapping) are now moot: re-ran the full locked
  test plan with both quick fixes in place and got zero overflow AND single-line rows at every
  width 320-480px, for every row type, beyond what the ruling had already accepted as sufficient.
  Full regression baseline re-run clean across all 10 previously-clean canonical suites plus the
  S30-S36 self-verification script (45/45). BACKLOG.md's S37 row updated with the full detail.
- **Scrum Master's follow-up call, 2026-09-03:** since this is a strictly better, now-achievable
  bar (not just a nice bonus) and Tester's already doing a light confirmatory pass on these two
  items anyway, converting Developer's own "may be worth it" flag into a direct instruction:
  **fold tightening TC39.1/TC39.5 into that same pass** — both should assert zero overflow /
  single-line at every tested width now, not the 375px+/414px+/480px+ tiers the earlier ruling
  settled for, rather than leaving a known "this could be tighter" gap for a future round to
  rediscover. Also closes the loop on the parked picker-row-redesign idea from the earlier
  ruling — Item B's full-width fix solves the 320px space shortage without touching the row's own
  content/design at all, so the redesign consideration is now moot, not just deprioritized; no
  longer dangling for main/PO to wonder about.
- **Carryover (superseded below):** Tester's light confirmatory look, folding in the tightened
  TC39.1/TC39.5 assertions per the call above — not a fresh testability round.
- **Tester's confirmatory pass, 2026-09-03 — evidence upgrade only, S37/S38/S39 stayed `Done`
  throughout, no reopen:** two new TCs added and passing — **TC37.9** confirms the open animation
  is genuine (real intermediate opacity/transform values, not an instant jump) and safe (checkbox
  interactions inside the open panel work through and after it), and that close correctly stays
  instant. **TC37.10** confirms Tools is genuinely full-width at ≤480px — caught and fixed a
  test-script bug (wrong reference width compared first) before landing clean, not taken on
  Developer's report alone. **TC39.1/TC39.5 tightened per instruction, verified live before
  touching test code:** re-measured directly, confirmed zero overflow and single-line rendering
  at every tested width 320-480px for both row types with no exception — rewritten to require
  exactly that, no accepted tolerance band, superseding the earlier ruling's accepted 320px gap
  entirely (the ruling's own ratifying logic — a real physical shortage no CSS could close — is
  moot now that Item B's full-width fix removed the shortage, exactly as flagged when Item B
  landed). **Combined S37+S38+S39 suite: 21/21 PASS** (up from 19/19), zero defects. **Full
  regression, corrected: 330 pre-existing + this batch's own 21 = 351/351** — supersedes the
  earlier 349/349 citation; a stale sub-count in S36's own test-plan file was corrected in place
  as part of this reconciliation, not a new regression.
- **Carryover:** None — this was a confirmatory evidence upgrade, not new sprint scope.

## Priority Queue (PO-confirmed, 2026-08-26; S28/S29 inserted 2026-08-31 — see BACKLOG.md for the authoritative current order)

PO confirmed a firm priority order across everything currently queued or parked. Full detail
and reasoning in BACKLOG.md's "Priority Queue" section (near the top of that file) — this entry
is the SPRINT_LOG-side cross-reference, not a duplicate.

1. S26 + S27 (sprint 12) — **Done.** Tester's formal pass: S27 8/8+1 PASS. S26 initially 18/19
   (TC26.12 defect, removal-prompt re-arming) — Developer fixed it, Tester independently
   re-verified (own diagnostic + full 41-TC suite) 2026-09-02, both now `Done`.
2. S24 (sprint 11) — **Done.** Tester's formal pass, 2026-09-02: 13/13 executable PASS (TC24.13
   correctly N/A — its S23 prerequisite wasn't implemented yet at the time).
3. S28 + S29 (sprint 13) — **Done, 2026-09-02.** AC locked (developer's 4 findings + tester's
   22+12 TCs + an escalated 5th AC item on S28), implemented + self-verified, then Tester's
   independent formal pass: 31/31 + 11/11 executable PASS, 3 correctly N/A pending S23 (now moot —
   see item 5), zero defects, 162/162 regression clean. One AC-internal contradiction Developer's
   implementation caught got corrected directly in BACKLOG.md's S28 row.
4. S25 — rename a custom list. **narrowed 2026-08-31** (S28's generic list-delete covers the
   "delete" half now, rename-only going forward). **Done, 2026-09-02.** Formally passes 22/22
   including a new TC25.21 covering a real blur-vs-click race Developer caught and fixed, 213/213
   regression clean.
5. S23 (sprint 10) — **Done, 2026-09-02.** Implemented ahead of S25 in execution order only (main's
   call, no dependency between the two, doesn't change the PO's underlying value-priority);
   formally passes 20/20 including a new TC23.20 covering S29's later purge-exclusion narrowing,
   193/193 regression clean.
6. S15 (sprint 15, NEW 2026-09-02) — trip-length auto-quantity. Implemented, formally passed
   (26/26, 239/239 regression), briefly flipped `Done` — then **REOPENED same day, 2026-09-02**:
   stop-the-line PO change request on the live app rejects the shipped N-individual-rows display
   model in favor of one row per item with a "(N)" quantity label. Redraft done directly in
   BACKLOG.md's S15 row; the one open sub-question (checked-state semantics) was flagged to main
   for the PO rather than guessed at, and resolved the same day — all-or-nothing, no partial-pack
   counter. **Developer's sanity check on the full redraft landed clean the same day, no blockers.**
   **Tester's testability check landed the same day too** — one real gap found (already-open
   Ignored/Deleted panel live-update on a trip-length change), routed to Developer, resolved same
   day (required, unconditional panel refresh, matching every other mutating action). **AC and
   test plan both now fully locked, no open items.** **Locked, 2026-09-03 (Tester):**
   TC15.11/TC15.12 finalized. Main sent Developer the implementation go-ahead directly. **Redraft
   implemented and self-verified, 2026-09-03 (Developer):** 25/25 PASS, 257/257 full regression
   clean across all 12 canonical suites, plus the expected mirror-image fallout (6 failures across
   3 Tester-owned canonical scripts, same root cause each, left for Tester's own formal pass per
   established ownership precedent). **Done, 2026-09-03.** Tester's formal pass: 25/25 PASS, zero
   defects, fixed the 6 expected regression failures (explicit id override), 265/265 total
   regression clean (240/240 + 25/25).
7. S22 (sprint 16, NEW 2026-09-02) — explicitly optional, last. **Done, 2026-09-02.** Formally
   passes 18/18, zero defects, 279/279 combined regression clean (also closed a real
   regression-citation gap: S25's own canonical formal-pass script had silently dropped off the
   count, now restored).
8. S37-S39 (sprint 18, NEW 2026-09-03) — three real mobile-viewport findings from QA's second
   sweep (`QA_FINDINGS.md` MV-1/MV-2/MV-3), PO-requested audit, queued **high priority ahead of
   S30-S36 per the PO's own explicit sequencing call.** AC drafted directly, grounded in
   `style.css` line numbers and QA's own direct on-page measurements. Implemented and
   self-verified same day (Developer): 17/17 PASS, `style.css`-only change (`script.js`
   untouched). **Done, 2026-09-03.** Tester's independent formal pass: 17/17 PASS (6/6, 6/6,
   7/7), zero defects, 282/282 regression clean (a minor Developer-vs-Tester citation gap,
   283 vs. 282, flagged for reconciliation, not blocking). **S37 REOPENED same day — stop-the-line,
   PO real-device testing found the shipped fix incomplete** (Tools not full-width on mobile,
   destination-input overflowing its own container, related `<h1>`-wrap jarring). Investigation
   found two independent root causes; the fix cascaded to 4 changes total (a real, disclosed
   regression along the way), plus a genuine product tradeoff decided (accept row-wrapping at
   narrow widths rather than a same-day picker-row redesign). **Re-closed, 2026-09-03 — Tester's
   formal re-verification: 19/19 PASS, zero defects, zero overlap confirmed at every width for
   every row type.** `Done` again. S38/S39 stayed `Done` throughout, unaffected. See sprint 18's
   entry above for full detail.
9. S30-S36 (sprint 17, NEW 2026-09-03) — seven real app-facing findings from QA's first sweep
   (`QA_FINDINGS.md` R1-R7), queued as full stories per the PO's explicit instruction. **Resequenced
   behind S37-S39, 2026-09-03, per the PO's own priority call — not a real-vs-less-real judgment.**
   Developer's sanity check complete on all 7 (see BACKLOG.md's own rows); S32/S36's confirm-dialog
   wording drafted, tightened, and signed off by the PO as-is. **AC + all 7 test plans fully
   locked, 2026-09-03** — implemented and self-verified same day (Developer): 45/45 PASS,
   201/201 regression clean across 10 of 14 canonical suites, `script.js`-only change. 4
   Tester-owned suites hit S36's own pre-flagged confirm-dialog fallout, left for Tester's formal
   pass. **Done, 2026-09-03.** Tester's independent formal pass: 47/47 PASS (per-story breakdown
   in BACKLOG.md), zero defects, 349/349 regression clean. Two new required corrections (S22's
   TC22.14, S28's TC28.14 — both now expect 1 confirm dialog, a deliberate cross-story
   supersession) applied to those rows directly. See sprint 17's entry above for full detail.

**Sprint numbers reflect scoping chronology, not build order** — do not infer priority from
ascending sprint number alone anymore; this queue is authoritative. S28/S29's insertion reorders
only where the two new stories sit — S23/S15/S22's relative order to each other and to S25 is
unchanged from the PO's original 2026-08-26 firm order.

## Resume Notes — 2026-08-24, end of day

Environment issue, not a product/scope issue: the Claude CLI wasn't on the PO's
system PATH (only found at `C:\Users\d-david.m.sheldon\.local\bin\claude.exe`),
which caused background-agent launch failures. Scrum-master and tester agents were
stopped as a side effect (confirmed unintentional by PO); developer survived but
won't survive a full computer restart either. PO has fixed the PATH and expects to
restart their computer next.

**On resume, in order:**
1. Respawn all three agents (scrum-master, developer, tester) — do not assume any
   survived a computer restart. Give each the working directory and have them read
   BACKLOG.md / SPRINT_LOG.md / QUESTIONS.md / test-plans/ for full context rather
   than re-explaining everything from scratch.
2. Tester's next action is straightforward: execute the S5-S7 Playwright pass
   against the existing index.html/script.js/style.css (already built, self-verified
   by developer, untouched) and fill in the three test-plan result tables. No new
   planning/sanity-check round needed — sprint 2 is already locked.
3. A project permissions allowlist exists at `.claude/settings.json` (git/npm/npx/
   node/Write/Edit). It was created mid-session so may not have taken effect yet;
   PO also did a round of "always allow" warm-up grants on representative commands
   in each category. If prompts are still frequent after resume, that's the first
   thing to check — don't re-diagnose from zero.
4. Repo has never been committed (`git init` only, everything untracked) — consider
   an initial commit early next session.

## Resume Notes — 2026-08-26, mid-sprint-5 (context compaction, not an incident)

PO is compacting this session's context on purpose (not an environment failure like
the 2026-08-24 PATH incident) — no work lost, just memory reset. Exact state as of
this note, verified accurate against BACKLOG.md/SPRINT_LOG.md immediately before
writing it (nothing rounded up):

**Sprint 5 (S8-S12) — LOCKED IN, implemented and self-verified by developer,
NOT yet formally tested by tester.** Planning is fully done (developer sanity
check + follow-up round, tester testability check, all 5 open items resolved,
all folded into BACKLOG.md's S8-S12 rows). Developer then implemented and
self-verified: 35/35 Playwright assertions across all 5 stories, zero
console/page errors, plus a clean regression re-run of S6/S7/S14 (30/30) and
S13 (12/12) since this sprint touched shared bulk-action/label-computation code
and shared CSS. One real fix came out of that regression pass (not in the
original AC): S11's "No ignored items" message initially reused S5's
`.empty-state` class, which would have broken that class's page-wide
uniqueness — given its own `.ignored-empty-state` class instead. Developer has
already sent tester concrete selectors/behavior directly (same handoff pattern
as every prior sprint). BACKLOG.md shows S8-S12 as "In Review" (accurate,
just updated to reflect this). **What's NOT done yet: tester's formal
Playwright pass has not run.** Test-plans/S8..S12*.md are finalized (TC10.6 has
its firm expected value) but still show zero executed results as of this note
— do not advance BACKLOG.md/SPRINT_LOG.md to "Done" until that formal pass
actually completes and its evidence is verified, same verification discipline
used for every prior sprint's closeout.

**Sprint 6 (S15, trip-length auto-quantity) — NOT started, no SPRINT_LOG draft
entry exists yet.** Sequencing is settled (main split it out of sprint 5 on
2026-08-26 per developer's risk read — see sprint 5 entry above and BACKLOG.md's
sequencing notes) but no sanity-check/testability-check round has begun.
test-plans/S15-trip-length-auto-quantity.md (10 TCs) exists as a head start from
before the split, not a finalized plan. S15's AC in BACKLOG.md already includes
resolved decisions (7-day default, N-rows UI treatment, 4th recompute trigger) —
these came out of the sprint-5 sanity check before the split and should still
hold, but re-confirm at sprint 6's own planning round rather than skipping it.

**S16 (weather recommendations)** — still parked in Backlog, blocked on PO
supplying actual list content; scope (US-only + flexibility constraint) already
resolved in QUESTIONS.md/BACKLOG.md whenever it does get picked up.

**QUESTIONS.md** — no Blocking entries. One long-standing non-blocking entry
("save lists" scope interpretation) is still `Open — proceeding on working
interpretation`, unchanged since sprint 1; not urgent, just not formally closed.
Everything else logged is Answered.

**On resume, in order:**
1. Reconnect scrum-master, developer, tester with raw agent IDs from main (get
   them fresh — do not assume names resolve, per the established protocol from
   the 2026-08-24 incident). Have each re-read BACKLOG.md/SPRINT_LOG.md/
   QUESTIONS.md/test-plans/ rather than re-deriving context from scratch.
2. No new planning needed for sprint 5 — it's already locked, and developer has
   already self-verified S8-S12 and handed tester concrete selectors (see
   above; BACKLOG.md already shows "In Review"). Concrete next action is
   simply to wait for tester's formal Playwright pass on
   test-plans/S8..S12*.md, verify the evidence once it lands (same spot-check
   discipline as every prior sprint — read the actual result tables before
   trusting a summary), then close the sprint out (BACKLOG.md "Done",
   SPRINT_LOG.md outcome filled in) and report the checkpoint to main.
3. Sprint 6 (S15) planning has not started — that's the next new work after
   sprint 5 closes, not before. Kick it off the same way as every prior sprint
   (developer sanity check + tester testability check) rather than assuming the
   sprint-5-era decisions are still fully final.
4. Git commit hygiene wasn't tracked by scrum-master through sprints 3-5 (that's
   dev/tester territory, outside this role's write access) — worth a `git
   status`/`git log` check early next session to confirm nothing's sitting
   uncommitted, same housekeeping flagged after the 2026-08-24 incident.

<!-- Copy a block like the above for each new sprint. -->
