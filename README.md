# LLOP — Personal Command Center

A modern dark-mode personal command center for tracking IB Diploma progress, Korean TOPIK preparation for Korea University, active ventures, and live Portal builds.

## Features

- **Home Command Center (`#home`)**: Live synced overview cards for IB Diploma Forecast, Korean TOPIK progress, Opportunities & Ventures balance, and Portal Hub, plus a 4-phase execution roadmap.
- **Authentic IB Diploma Tracker (`#ib-tracker`)**:
  - Real IBO weighting across 6 subjects (`Math AA HL`, `Physics HL`, `Chemistry HL`, `English SL`, `Spanish [Ab Initio] SL`, `Geography SL`) with interactive Exam % and real IA/IO raw score scales (`0–20`, `0–24`, `0–40`, `0–30`, `0–25`).
  - Official IB `TOK × EE` Core Points Matrix (`0–3` points with Grade `E` failing condition detection) and CAS Pass/Fail requirement toggle (`0` bonus points, max total `42 + 3 = 45`).
  - 45-segment visual meter, Reset Defaults, and `localStorage` persistence.
- **Korean for Korea University (`#korean`)**: Interactive TOPIK I/II level selector (`Lv 1`–`Lv 6`), progress ring, Korea University (고려대학교) admission track, level roadmap, and 6 Korean study methods.
- **Opportunities & Ventures (`#bank`)**: `localStorage`-persisted interactive `€` earnings tracker alongside active/pipeline venture cards (Roblox AI Game Creation, Estonia SMB Web Development, Personal Brand Instagram, and COR Pure Non-Alkalized Cocoa).
- **Business & Live Builds (`#business`)**: Clean central showcase card linking directly to [Polygon Portal](https://yaboipolygon.github.io/Portal/).

## Technologies Used

- HTML5 & CSS3 (Obsidian/Indigo dark glassmorphism, responsive CSS Grid, `Space Grotesk`, `Inter`, and `JetBrains Mono`)
- Vanilla JavaScript (ES6+) with `localStorage` state persistence
- Font Awesome Icons

## Setup and Deployment

1. Clone the repository:
   ```bash
   git clone https://github.com/LopDaBop/LLOP.git
   ```
2. Open `index.html` in a modern browser or deploy directly with GitHub Pages from the `main` branch (`/ (root)`).

## License

This project is open source and available under the [MIT License](LICENSE).
