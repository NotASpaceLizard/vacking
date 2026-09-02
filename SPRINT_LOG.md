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

## Sprint 8 — 2026-08-26 (LOCKED IN)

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
- **Outcome:** Implemented and self-verified (16/16) with the "chap stick" follow-up now also
  landed and verified — zero unexplained regression. Only Tester's formal pass remains before
  this sprint can close.
- **Carryover:** Tester's formal S1/S21 pass (against the final 30-item Toiletries count) is the
  one remaining item before sprint 8 closes.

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

## Sprint 10 — 2026-08-26 (DRAFT — tester testability check done, developer sanity check confirmed NOT done, not yet locked)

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
- **Carryover:** A real (not just unlogged) developer sanity check on S23 is the one remaining
  item before this sprint can lock — scheduled for when S23's turn comes up in the priority
  queue, not before.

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

## Sprint 13 — 2026-08-31 (DRAFT — AC drafted directly, developer sanity check + tester testability check both requested, not yet locked)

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
- **Outcome:** AC fully reviewed and ratified by main; awaiting developer sanity check (requested,
  running in parallel with Tester's S26/S27/S24 formal pass) + tester testability check before
  this sprint locks and implementation starts.
- **Carryover:** N/A — sprint not yet started; implementation doesn't begin until the sanity
  check lands, same discipline as every prior new story.

## Priority Queue (PO-confirmed, 2026-08-26; S28/S29 inserted 2026-08-31 — see BACKLOG.md for the authoritative current order)

PO confirmed a firm priority order across everything currently queued or parked. Full detail
and reasoning in BACKLOG.md's "Priority Queue" section (near the top of that file) — this entry
is the SPRINT_LOG-side cross-reference, not a duplicate.

1. S26 + S27 (sprint 12) — **implemented and self-verified, 2026-08-31**, `In Review`, awaiting
   Tester's formal pass (testability check itself was already done pre-restart, confirmed by
   scrum-master's restart-verification note above).
2. S24 (sprint 11) — **implemented and self-verified alongside S26/S27, 2026-08-31**, `In
   Review`, awaiting Tester's formal pass, same as S26/S27.
3. S28 + S29 (sprint 13, NEW 2026-08-31) — delete-a-whole-list + purge-from-Deleted-panel; AC
   drafted, not yet sanity-checked/testability-checked. Inserted here (after S24, before S25) at
   scrum-master's discretion per main's steer to sequence soon given both extend S18-S20/S24
   mechanics directly — see sprint 13 above for full reasoning and BACKLOG.md for full AC.
4. S25 — behind S24/S28/S29, elevated from parked candidate to a confirmed queue position;
   **narrowed 2026-08-31** — S28's generic list-delete supersedes this story's "delete" half, so
   S25 is rename-only going forward; still needs its own full AC/sanity-check/testability-check
   pass before it can lock.
5. S23 (sprint 10) — moved behind S24/S25 from its original "right after S16" sequencing;
   developer sanity-check confirmation still outstanding regardless (see sprint 10 above).
6. S15 — PO flagged directly as long-neglected, worth attention; needs a fresh planning round,
   parked since sprint 4's split-out.
7. S22 — explicitly optional, last, no AC drafted yet.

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
