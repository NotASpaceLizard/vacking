// Plain global-variable assignment, same file:// constraint as status.js —
// the Orchestrator hand-maintains this from BACKLOG.md's "Priority Queue"
// section whenever priority or story status actually changes.
window.BACKLOG_STATUS = {
  "updatedAt": "2026-09-03T20:23:00Z",
  "stories": [
    {
      "divider": true,
      "label": "Pre-console history (sprints 1-9, all Done — number badge below is the sprint, not a priority rank)"
    },
    {
      "rank": 8,
      "id": "S1",
      "title": "Render the three fixed MVP lists (Clothes, Toiletries, Electronics)",
      "status": "Done"
    },
    {
      "rank": 1,
      "id": "S2",
      "title": "Collapse/expand each list",
      "status": "Done"
    },
    {
      "rank": 1,
      "id": "S3",
      "title": "Check/uncheck an item",
      "status": "Done"
    },
    {
      "rank": 1,
      "id": "S4",
      "title": "Persist checked/unchecked state across reloads",
      "status": "Done"
    },
    {
      "rank": 2,
      "id": "S5",
      "title": "Dropdown multiselect to show/hide lists",
      "status": "Done"
    },
    {
      "rank": 4,
      "id": "S6",
      "title": "Per-list select/deselect all",
      "status": "Done"
    },
    {
      "rank": 4,
      "id": "S7",
      "title": "Global select/deselect all across displayed lists",
      "status": "Done"
    },
    {
      "rank": 5,
      "id": "S8",
      "title": "Add a temporary (session-only) item",
      "status": "Done"
    },
    {
      "rank": 5,
      "id": "S9",
      "title": "Save a temp item permanently",
      "status": "Done"
    },
    {
      "rank": 5,
      "id": "S10",
      "title": "Ignore an item (hide without deleting)",
      "status": "Done"
    },
    {
      "rank": 5,
      "id": "S11",
      "title": "View ignored items",
      "status": "Done"
    },
    {
      "rank": 5,
      "id": "S12",
      "title": "Unignore an item",
      "status": "Done"
    },
    {
      "rank": 3,
      "id": "S13",
      "title": "Dark color scheme",
      "status": "Done"
    },
    {
      "rank": 4,
      "id": "S14",
      "title": "Home-screen icon (suitcase emoji)",
      "status": "Done"
    },
    {
      "rank": 9,
      "id": "S16",
      "title": "Weather-based packing recommendations",
      "status": "Done"
    },
    {
      "rank": 6,
      "id": "S17",
      "title": "\"Tools\" menu grouping secondary/settings features",
      "status": "Done"
    },
    {
      "rank": 7,
      "id": "S18",
      "title": "Delete an item from a list",
      "status": "Done"
    },
    {
      "rank": 7,
      "id": "S19",
      "title": "View and restore deleted items",
      "status": "Done"
    },
    {
      "rank": 7,
      "id": "S20",
      "title": "Two reset actions (restore originals / factory reset)",
      "status": "Done"
    },
    {
      "rank": 8,
      "id": "S21",
      "title": "Five new activity-specific lists (Hiking, Beach, Milly, Running, Skiing)",
      "status": "Done"
    },
    {
      "divider": true,
      "label": "Priority Queue (PO-confirmed order, 2026-08-26 — number badge below is the queue rank)"
    },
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
      "status": "Done — 4-fix sequence + full-width/animation follow-ups, 21/21 formal pass, zero overflow at every width, 351/351 combined regression"
    },
    {
      "rank": 8,
      "id": "S38",
      "title": "Checkboxes render ~13x13px, under the WCAG AA tap-target floor",
      "status": "Done — formal pass clean, 351/351 combined regression"
    },
    {
      "rank": 8,
      "id": "S39",
      "title": "Renaming a custom list adds further mobile overflow + a hidden-label bug",
      "status": "Done — formal pass clean 21/21, zero overflow/single-line at every width 320-480px, no exceptions — 351/351 combined regression"
    },
    {
      "rank": 9,
      "id": "S30",
      "title": "Malformed localStorage (\"null\") blanks the entire app on load",
      "status": "Done — formal pass clean 8/8, 349/349 combined regression"
    },
    {
      "rank": 9,
      "id": "S31",
      "title": "Same \"null\"-storage bug via purged-items — breaks Delete/Restore/Ignore for the session",
      "status": "Done — formal pass clean 7/7, 349/349 combined regression"
    },
    {
      "rank": 9,
      "id": "S32",
      "title": "Purge confirmation overpromises recoverability for promoted/custom-list items",
      "status": "Done — formal pass clean 6/6, 349/349 combined regression"
    },
    {
      "rank": 9,
      "id": "S33",
      "title": "Weather-destination race can point the forecast link at the wrong city",
      "status": "Done — formal pass clean 7/7, 349/349 combined regression"
    },
    {
      "rank": 9,
      "id": "S34",
      "title": "Custom list can collide with a built-in list's id, orphaning the real list",
      "status": "Done — formal pass clean 7/7, 349/349 combined regression"
    },
    {
      "rank": 9,
      "id": "S35",
      "title": "Emoji/non-Latin-only custom list name collapses to an empty id",
      "status": "Done — formal pass clean 6/6, 349/349 combined regression"
    },
    {
      "rank": 9,
      "id": "S36",
      "title": "Whole-list delete has no confirmation dialog",
      "status": "Done — formal pass clean 6/6, 349/349 combined regression"
    }
  ]
};
