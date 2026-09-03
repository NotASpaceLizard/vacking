// Plain global-variable assignment, same file:// constraint as status.js —
// the Orchestrator hand-maintains this from BACKLOG.md's "Priority Queue"
// section whenever priority or story status actually changes.
window.BACKLOG_STATUS = {
  "updatedAt": "2026-09-03T16:07:42Z",
  "stories": [
    {
      "rank": 1,
      "id": "S26",
      "title": "Weather visible feedback (toast on auto-show, confirm-prompt on auto-hide)",
      "status": "Done — 41/41 formal pass after TC26.12 fix, independently re-verified"
    },
    {
      "rank": 1,
      "id": "S27",
      "title": "Link to the NWS forecast page",
      "status": "Done — 8/8 formal pass, +1 edge case"
    },
    {
      "rank": 2,
      "id": "S24",
      "title": "Add a custom list within the app",
      "status": "Done — 13/13 formal pass"
    },
    {
      "rank": 3,
      "id": "S28",
      "title": "Delete a whole list (any list); restore brings back everything it had",
      "status": "Done — 31/31 formal pass, 162/162 regression clean"
    },
    {
      "rank": 3,
      "id": "S29",
      "title": "Permanently purge an item from the Deleted panel (confirm-gated)",
      "status": "Done — formal pass clean, zero defects"
    },
    {
      "rank": 4,
      "id": "S25",
      "title": "Rename a custom list (delete half absorbed by S28)",
      "status": "Done — 22/22 formal pass, 213/213 regression clean"
    },
    {
      "rank": 5,
      "id": "S23",
      "title": "Bulk Tools controls (select/deselect-all, unignore-all, restore-all)",
      "status": "Done — 20/20 formal pass, 193/193 regression clean"
    },
    {
      "rank": 6,
      "id": "S15",
      "title": "Trip-length auto-quantity",
      "status": "Done — redraft formal pass clean 25/25, 265/265 combined regression"
    },
    {
      "rank": 7,
      "id": "S22",
      "title": "Group the Show/hide lists picker by category",
      "status": "Done — formal pass clean 18/18, 279/279 combined regression"
    },
    {
      "rank": 8,
      "id": "S37",
      "title": "Tools panel overflows horizontally on every phone-width viewport",
      "status": "Done — formal pass clean 17/17 (6/6+6/6+7/7), 300/300 combined regression"
    },
    {
      "rank": 8,
      "id": "S38",
      "title": "Checkboxes render ~13x13px, under the WCAG AA tap-target floor",
      "status": "Done — formal pass clean 17/17 (6/6+6/6+7/7), 300/300 combined regression"
    },
    {
      "rank": 8,
      "id": "S39",
      "title": "Renaming a custom list adds further mobile overflow + a hidden-label bug",
      "status": "Done — formal pass clean 17/17 (6/6+6/6+7/7), 300/300 combined regression"
    },
    {
      "rank": 9,
      "id": "S30",
      "title": "Malformed localStorage (\"null\") blanks the entire app on load",
      "status": "Not Started — AC + testability check locked, ready for implementation"
    },
    {
      "rank": 9,
      "id": "S31",
      "title": "Same \"null\"-storage bug via purged-items — breaks Delete/Restore/Ignore for the session",
      "status": "Not Started — resolved by S30's shared fix, ready for implementation"
    },
    {
      "rank": 9,
      "id": "S32",
      "title": "Purge confirmation overpromises recoverability for promoted/custom-list items",
      "status": "Not Started — wording signed off by PO, ready for implementation"
    },
    {
      "rank": 9,
      "id": "S33",
      "title": "Weather-destination race can point the forecast link at the wrong city",
      "status": "Not Started — scope widened (whole trigger path, not just the link), ready for implementation"
    },
    {
      "rank": 9,
      "id": "S34",
      "title": "Custom list can collide with a built-in list's id, orphaning the real list",
      "status": "Not Started — AC + testability check locked, ready for implementation"
    },
    {
      "rank": 9,
      "id": "S35",
      "title": "Emoji/non-Latin-only custom list name collapses to an empty id",
      "status": "Not Started — AC + testability check locked, ready for implementation"
    },
    {
      "rank": 9,
      "id": "S36",
      "title": "Whole-list delete has no confirmation dialog",
      "status": "Not Started — wording signed off by PO, ready for implementation"
    }
  ]
};
