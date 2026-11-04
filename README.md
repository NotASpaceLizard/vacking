# vacking
 
A trip packing list that builds itself from your destination's forecast and your trip length. Snow in the forecast adds snow boots; a 7-day trip adds 7 pairs of underwear, shown as one row with a quantity.
 
**[Live demo](https://notaspacelizard.github.io/vacking/)** | **[Team status console](https://notaspacelizard.github.io/vacking/status.html)** | Status: _Active_
 
## Why I built it
 
I built this because I forgot to bring a bathing suit to the beach twice in one summer. This web app allows me to throw things onto a stored packing list whenever I think of them instead of trying A) relying on my notoriously horrible memory or B) trying to sit down and make a list, which is only slightly more effective than A.
 
This project was also an experiment in running a whole software team out of AI agents, with me as the Product Owner. The app is small; the process around it is the more interesting part (see below).
 
## Features
 
- **Weather-aware lists:** Enter a destination and the app geocodes it (OpenStreetMap Nominatim), pulls the forecast from the National Weather Service, and adds weather-dependent items automatically. It shows you what the forecast triggered, and links to the full NWS forecast.
- **Trip-length quantities:** Items like underwear and socks scale with trip length and show as one row with a count.
- **Lists you control:** Built-in lists (clothes, toiletries, electronics, and activity lists), plus custom lists you can create, rename, and delete.
- **Per-item control:** Check, add a one-off item, save an item permanently, ignore an item, delete it, restore it, or purge it for good.
- **Bulk tools:** Check or uncheck everything, per list or across all lists, with reset options.
- **Accessibility:** Dark color scheme, large tap targets, and a colorblind-safe palette (Okabe-Ito, chosen from a side-by-side picker simulating three types of color blindness). Icons and text carry meaning; color is a secondary cue.
- **Installable on a phone:** Includes a web app manifest so it can be added to a home screen.
## How it was built
 
I acted as **Product Owner** for a team of Claude agents, each with a defined role:
 
| Role | Who | Responsibility |
|------|-----|----------------|
| Product Owner | Me | Sets requirements, answers blocking questions, tests on a real device |
| Orchestrator | Claude (main session) | Only agent that talks to me; relays requirements, decides implementation details, escalates product decisions |
| Scrum Master | Claude agent | Owns the backlog, acceptance criteria, and sprint planning |
| Developer | Claude agent | Implements stories and raises technical concerns |
| Tester | Claude agent | Writes and runs test plans with evidence; reports defects but doesn't fix them |
| QA | Claude agent | Audits docs for contradictions, flags untested edge cases, and sanity-checks real-world usefulness |
 
**By the numbers:** 18 sprints, 39 user stories, and a test plan for every story, run with Playwright and recorded under `test-plans/`.
 
**What the process artifacts show:**
- [`BACKLOG.md`](BACKLOG.md): stories with acceptance criteria and status
- [`SPRINT_LOG.md`](SPRINT_LOG.md): goals and outcomes per sprint
- [`QUESTIONS.md`](QUESTIONS.md): decisions the agents escalated to me, and my answers
- [`QA_FINDINGS.md`](QA_FINDINGS.md): issues the QA agent raised, with severity
- [`TEAM_LOG.md`](TEAM_LOG.md): a running record of how the agents actually worked together, including what went wrong
- [`status.html`](status.html): a live team status console
- [`process-diagram.html`](process-diagram.html): how work flows between roles
**What I learned:** [YOUR WORDS, 1 to 3 sentences. The logs record real problems: agents that couldn't address each other, a story reopened after I tested on a real phone, status pages drifting out of sync with the backlog. Pick the lesson that matters most to you.]
 
## Run it locally
 
1. Download or clone this repo.
2. Open `index.html` in a browser. No build step or server is required.
To run the Playwright tests or the backlog consistency check (`node tools/check-backlog-console-sync.js`), you'll need Node.js.
 
## Data and credits
 
- Geocoding: [OpenStreetMap Nominatim](https://nominatim.org/)
- Forecasts: [National Weather Service API](https://www.weather.gov/documentation/services-web-api)
- Everything else is plain HTML, CSS, and JavaScript with no dependencies.
## Known limitations
 
- Forecast data comes from the National Weather Service, so weather-based suggestions work for US destinations only.
- Your lists and settings are stored in your browser (localStorage). They don't sync between devices, and clearing site data erases them.
- The app can be installed to a home screen, but it doesn't yet have a service worker, so it isn't fully offline-capable.
## Contact
 
David Sheldon | [LinkedIn](https://www.linkedin.com/in/DavidMSheldon/)
 
