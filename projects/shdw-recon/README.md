# SHDW Recon Center — independent tracker reconstruction

This folder contains a **new, independently written** web experience inspired by the navigation patterns of Last Asylum Tracker. It is **not** the site's source code and does not imply an affiliation.

## Purpose
- Rebuild the searchable home/server/map workflow with functional player selection, zoom, pan, layer filters, and full-world fit.
- Use exact **published city X/Y coordinates** from https://lastasylum.gg/en/map/cities.
- Import the user's own player or alliance JSON locally; do not commit saved rosters, API keys, or player movement histories to this public repository.
- Integrate authorized Last Asylum Tracker free player/alliance API requests from a local backend in a later milestone.

## Launch
Open `index.html` in a modern browser (or run `python -m http.server 8765` in this folder). This is a working **frontend prototype**, not a live kingdom scan. It has no backend, so Refresh does not make API calls.

**Use the "Import JSON" control** to load the earlier saved `C:\SHDWRecon\Player.json` or an alliance roster. Supported shapes include `alliance_members`, `members`, `Players`, and a plain JSON array.

## Source of truth and caveats
- **Actual game terrain, alliance territory polygons, and roughly 15,000 live Sanctuary placements are NOT reproduced or fetched.** Do not interpret the schematic dark field as official world imagery.
- The browser map shows 91 fixed published city/turret coordinate positions and locally imported player markers; markers can be independently clicked/selected.
- Current API docs: https://api.lastasylumtracker.com/docs. `/v1/players/{uid}` and `/v1/alliances/{server}/{tag}` are permitted with a valid key; `/v1/map/{server}` requires Pro. API credentials belong only in a local/server-side secret store, never in JS sent to browsers.
- The reference layout and behavior were studied from the published pages https://www.lastasylumtracker.com/ and https://www.lastasylumtracker.com/map. No first-party JavaScript, graphics, logos, or restricted API traffic are copied.

## Repository relationship
`Chriis716/rea` is a fork of the **Reverse Engineer Anything** toolkit. This prototype lives under `projects/shdw-recon/` so no REA source, scripts, or package files are overwritten. REA itself can be used locally to inspect permitted public behavior independently of this app.

## Next milestones
1. Capture permitted browser-level reference behavior (URL state, navigation, viewport/zoom interactions, responsive layout, visible map layers) and publish a parity checklist.
2. Implement a local PowerShell 7 backend using the existing DPAPI-encrypted credential to retrieve target profile and alliance records. Add rate limits and timestamps.
3. Add a server-side observation database, durable watchlists, alliance membership changes, and movement timeline.
4. Obtain authorized game-world geometry/assets, if available, before claiming exact terrain/territory parity.
5. Add accessibility, tests for world X/Y transformations, browser interaction tests, and regression checks.

**Security:** This repository is currently **public**. Never commit your real `api-credential.xml`, `Player.json`, or `TLMRoster.csv` here.
