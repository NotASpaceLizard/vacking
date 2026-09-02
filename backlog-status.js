// Plain global-variable assignment, same file:// constraint as status.js —
// the Orchestrator hand-maintains this from BACKLOG.md's "Priority Queue"
// section whenever priority or story status actually changes.
window.BACKLOG_STATUS = {
  "updatedAt": "2026-09-02T19:56:53Z",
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
      "status": "Reopened — redraft done (single collapsed row w/ \"(N)\" label), blocked on PO decision: all-or-nothing checkbox vs. new partial-pack counter"
    },
    {
      "rank": 7,
      "id": "S22",
      "title": "Group the Show/hide lists picker by category",
      "status": "Done — formal pass clean 18/18, 279/279 combined regression"
    }
  ]
};
