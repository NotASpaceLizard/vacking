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
- **Outcome:** In Review. Developer reports S5-S7 done and self-verified with
  Playwright (21 assertions, system Edge, one session) before reporting: checkbox-
  panel "Show lists" picker backed by `packing-visible-lists-v1`; hiding a list
  toggles a `hidden` attribute rather than destroying/rebuilding its section (fixes
  the render()-regression risk flagged at sanity-check — confirmed collapsed lists
  stay collapsed through bulk actions); per-list and global check-all/uncheck-all
  each scoped correctly; hidden lists' data confirmed untouched by global actions;
  empty-state message exact text confirmed; reload persists visible-list selection
  + checked state together; zero console errors. Developer sent tester the file
  path (unchanged) and concrete selectors directly. Tester's 3 test plans
  (test-plans/S5-S7*.md, 25 test cases total, all confirmed finalized with real
  markup/selectors) are written and ready. Scrum-master DID give tester the formal
  go-ahead — but tester's execution never actually started (was mid-tooling-recon)
  before an unrelated environment issue (see Resume Notes below) interrupted the
  session. **All 25 S5-S7 test cases are still "Pending" — zero executed.** Do not
  assume sprint 2 is tested just because developer self-verified it.
- **Carryover:** S5-S7 formal test execution carries into next session (see Resume
  Notes).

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

<!-- Copy a block like the above for each new sprint. -->
