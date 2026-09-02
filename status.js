// Plain global-variable assignment, not JSON + fetch — file:// blocks fetch/XHR
// of local files (same reason script.js itself avoids ES modules). A <script>
// tag has no such restriction, so the Orchestrator updates this file directly
// and status.html re-injects it on a timer to "poll" for changes.
window.STATUS_DATA = {
  "updatedAt": "2026-09-02T12:49:23Z",
  "agents": {
    "orchestrator": {
      "role": "Orchestrator",
      "status": "active",
      "task": "Building the live status console (this page)."
    },
    "scrumMaster": {
      "role": "Scrum Master",
      "status": "working",
      "task": "Scoping two new stories: delete-a-whole-list, permanently-remove-from-Deleted-panel."
    },
    "developer": {
      "role": "Developer",
      "status": "standing by",
      "task": "S26/S27/S24 implemented and self-verified (160/160). Waiting for the next sanity-check handoff."
    },
    "tester": {
      "role": "Tester",
      "status": "standing by",
      "task": "Waiting for the S26/S27/S24 formal-pass handoff from Developer via Scrum Master."
    }
  },
  "events": [
    { "time": "2026-09-02T12:49:23Z", "who": "Orchestrator", "text": "Live status console created per PO request — this file starts the feed." },
    { "time": "2026-09-02T12:48:00Z", "who": "Orchestrator", "text": "Team resumed after a hard stop; all three agents confirmed and re-synced." },
    { "time": "2026-09-02T12:40:00Z", "who": "Orchestrator", "text": "Two new stories dispatched to Scrum Master: delete-a-whole-list (any list, contents move to Deleted panel), permanently-remove-item-from-Deleted-panel (confirm-gated)." },
    { "time": "2026-09-02T12:20:00Z", "who": "Developer", "text": "S26 (weather visible feedback), S27 (NWS forecast link), S24 (custom lists) implemented and self-verified — 160/160 regression clean." },
    { "time": "2026-09-02T12:10:00Z", "who": "Orchestrator", "text": "Committed and pushed S26/S27/S24 to GitHub (3c262f6)." }
  ]
};
