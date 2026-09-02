// Plain global-variable assignment, not JSON + fetch — file:// blocks fetch/XHR
// of local files (same reason script.js itself avoids ES modules). A <script>
// tag has no such restriction, so the Orchestrator updates this file directly
// and status.html re-injects it on a timer to "poll" for changes.
window.STATUS_DATA = {
  "updatedAt": "2026-09-02T13:00:30Z",
  "agents": {
    "orchestrator": {
      "role": "Orchestrator",
      "status": "active",
      "task": "Committed S28/S29 scoping docs; refreshing this console."
    },
    "scrumMaster": {
      "role": "Scrum Master",
      "status": "standing by",
      "task": "S28 (delete any list) and S29 (purge from Deleted panel) scoped and ratified. Waiting on Developer's sanity check for both."
    },
    "developer": {
      "role": "Developer",
      "status": "working",
      "task": "S28/S29 sanity check in progress. S26/S27/S24 already implemented and self-verified (149/149 regression clean), awaiting Tester's formal pass."
    },
    "tester": {
      "role": "Tester",
      "status": "standing by",
      "task": "Waiting on the S26/S27/S24 formal-pass handoff from Developer."
    }
  },
  "events": [
    { "time": "2026-09-02T13:00:30Z", "who": "Orchestrator", "text": "Committed and pushed S28/S29 scoping docs (565cd9e); refreshed this console after finding it had gone stale (PO's own screenshot caught it)." },
    { "time": "2026-09-02T12:57:00Z", "who": "Scrum Master", "text": "S28 (delete any list, restore-scoped-to-what-was-swept) and S29 (purge item, extends S20's Restore original items to also un-purge) scoped, both flagged decisions ratified by Orchestrator." },
    { "time": "2026-09-02T12:55:00Z", "who": "Orchestrator", "text": "PO asked whether the console could show a pending permission prompt — added a reactive 'blocked' status color; no live detection is possible from here." },
    { "time": "2026-09-02T12:49:00Z", "who": "Orchestrator", "text": "Live status console created per PO request." },
    { "time": "2026-09-02T12:40:00Z", "who": "Orchestrator", "text": "Two new stories dispatched to Scrum Master: delete-a-whole-list, permanently-remove-item-from-Deleted-panel (confirm-gated)." },
    { "time": "2026-09-02T12:20:00Z", "who": "Developer", "text": "S26 (weather visible feedback), S27 (NWS forecast link), S24 (custom lists) implemented and self-verified — 160/160 regression clean at the time." },
    { "time": "2026-09-02T12:10:00Z", "who": "Orchestrator", "text": "Committed and pushed S26/S27/S24 to GitHub (3c262f6)." }
  ]
};
