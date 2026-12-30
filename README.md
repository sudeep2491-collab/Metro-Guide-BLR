# Bengaluru Metro Guide

An independent map and route guide for Bengaluru's Namma Metro. **This is not a BMRCL app.**

- Map of the Purple, Green, Yellow and Pink lines, with future lines you can switch on
- Quickest route and fewest changes, with time, stations and line changes
- Next-train countdown with platform numbers (from the timetable, not live), and first and last trains, for every station
- Fare calculator for any two open stations, with token, QR and smart card prices
- Installs to a phone's home screen and works offline

## Put it online with GitHub Pages

1. Create a public repository, for example `metro-guide`.
2. Upload all the files in this folder. They all sit at the top level.
3. Open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

After a minute or two it opens at `https://YOUR-USERNAME.github.io/metro-guide/`.

## Install it

- **Android (Chrome):** open the menu, then **Add to Home screen** or **Install app**.
- **iPhone (Safari):** tap **Share**, then **Add to Home Screen**.

Open it once while online. After that it works without a connection.

## Updating

If you change any file, also change `VERSION` in `sw.js`, or phones may keep the old saved copy.

## Data and credits

- Timetable: [Vonter/bmrcl-gtfs](https://github.com/Vonter/bmrcl-gtfs), dated 5 December 2026, under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The timetable data inside `index.html` is adapted from it and stays under the same licence.
- Times can be a couple of minutes out. Times on future lines are estimates.
- Fonts: Figtree and Noto Sans Kannada, under the SIL Open Font License (see the two LICENSE files).
