# Platform: An Accessible Train Journey Companion

UI design course project, team B13. This file is the agreed spec and the state between sessions.
Update it whenever a decision changes, and update Progress at the end of every chunk of work. This repo is public.

## What it's for
Two questions: **where is my coach?** and **is my station next?** Designed for the traveller, any age.
Test for every screen: a grandmother on a cheap phone, in sunlight, in a hurry. If it doesn't help with those two
questions, it probably shouldn't be there.

## Fixed rules
- Plain HTML5, CSS3, JS. No frameworks, packages, CDN or build step.
- Must work by double-clicking `index.html`: classic scripts, data in `.js` files, no `fetch()`, no ES modules.
- No inline CSS or JS. Scripts share one global, `Platform`. Translatable text is marked with `data-i18n`.
- Languages: English and Tamil. A Tamil reader must check every string before it counts as done.
- Never call anything "live", "smart" or "AI-powered". No PNR field.
- Never invent train data. Look it up in two places.
- Never say left or right for the coach position.
- Never show meaning by colour alone.

## Files, by owner (each member must be able to explain their part)
- Harshith: `index.html`, `journey.html`, `stations.html`, `help.html`
- Rithvik: `css/base.css` (theme), `css/layout.css` (responsive), `css/modes.css` (high contrast, large text)
- Vipin: `js/data/{trains,stations,strings}.js`, `js/{time,form,coach-map,timeline,alerts,i18n,storage}.js`
- Shared: `fonts/` (Anek Latin, Anek Tamil, self-hosted), `tests/`

## Behaviour
- **Form:** train picker, coach, from, to, boarding date, and a "Try an example journey" button. Says which trains are covered.
- **Form submit:** plain GET to `journey.html`, so the fields become the shareable URL.
- **Journey page order:** the coach part is on top until the train leaves the boarding station, then the station part moves
  up. The script moves the elements inside `#journey-parts`, so reading order and visual order stay the same.
- **Station names:** the yellow board always shows Tamil and English. Everywhere else uses the chosen language.
- **Answers survive Back and refresh** because `form.js` keeps them in the home page's own address, without the language.
- **Language order:** the link's `lang`, then the choice saved on the device, then English.
- **Checking a journey:** `Platform.form.validate(values, now)` is for the journey page too. A journey counts as over a day
  after its arrival time, in case the train is very late.
- **Time:** always IST, whatever the device says. Stops have a day number. Start date = boarding date minus
  (boarding stop's departure day - 1). Case: Erode 00:25 on 12674.
- **Position:** never faked. Say "between Perambur and Chennai Central".
- **Late trains:** "We are at this station now" button. Delay = now minus scheduled arrival, never below 0 (departure at the
  first station). It suggests the expected station and lets the user change it. The timeline can't go back before a
  tapped stop. Typing minutes is the backup. No GPS.
- **Coach sentence:** "C1 is the 4th coach behind the engine, near the front. The engine is at the end towards Tiruppur."
  Flip button on the drawing. "Check the display board" is always visible.
- **General coaches (GN):** highlight all of them and list positions. ENG, PWR, GRD and PC can't be picked.
- **Alerts:** station is next, then about 10 minutes before arrival. Merged if they'd land together. On screen, announced to
  screen readers, and sound once turned on. A helper, not an alarm: the site says alerts stop if the screen locks or the page closes.
- **Share:** the URL holds train, coach, from, to, date and language only. Delay and display settings stay in localStorage.
  Say links don't work when the site is opened as a local file.
- **Preview slider:** moves a pretend clock, clearly labelled as a preview.

## Look
Yellow name board `#F6C400` with heavy ink `#15171A` lettering in Tamil and English is the one bold element. Coach blue
`#1D4380`, pale grey `#F3F5F7`, everything else quiet. No gradients, glass, emoji icons, marketing hero or rows of
identical cards. Must not look AI-made.

### What the CSS expects from the scripts
- `<html>`: `data-text="large"` and `data-contrast="high"`. Remove the attribute for normal.
- Each `.stop`: `data-state` is `past`, `here`, `next` or `ahead`. `data-mine` marks the passenger's station.
- Coach drawings: `<g class="coach">` holding a `.coach-shape` and a `.coach-label`, plus `is-mine`, `is-engine` or
  `is-closed` (not for passengers).
- Invalid fields: `aria-invalid="true"`. The error text goes in the matching `#...-error`.
- Scripts that write their own text use `Platform.i18n.t()` and redo it in `Platform.i18n.onChange()`.
- Put a non-breaking space between a number and its word ("2 stops"), so the big sentences wrap well.

## Design tool
The impeccable skill is used as a guide. Not `overdrive`, `bolder`, `delight`, `hooks` or `live`. Ignore advice to add
packages, frameworks or a CDN. Keep the CSS simple enough to explain in a viva.

## Workflow
- One branch and PR per chunk; another Claude reviews on GitHub. Never push to main. No AI attribution anywhere.
- Don't touch Claude Code settings. Hosting on GitHub Pages needs V's yes.
- Tests: `node --test`

## Progress
- [x] 1. Train data, time logic, tests (PR #1). `js/data/trains.js` says where each number came from
- [x] 2. HTML pages (PR #2). Buttons, dropdowns and the journey view do nothing until chunks 4 to 6
- [x] 3. CSS theme and modes (PR #3). V still has to react to the look before it's polished in chunk 7
- [x] 4. Form, languages, storage (PR #4). `storage.js` also runs the larger text and high contrast buttons
- [ ] 5. Coach map
- [ ] 6. Timeline, tap button, alerts, preview, sharing
- [ ] 7. Accessibility pass

## Found out
- All three trains run daily. No source shows a reversal on the way, so the engine always faces the next stop.
- 12673 at Jolarpettai: ConfirmTkt and RailYatri say 01:03 (used), EaseMyTrip and TotalTrainInfo 01:10, etrain 01:13.
- Perambur to Chennai Central is 6 km in 35 minutes. Timetables have slack, which is why positions stay "between X and Y".
- `stations.html` is hand-editable HTML. If a time changes in `trains.js`, change it there too: a test fails if they differ.

## Open
- Tamil: V checked the 14 station names. **All the Tamil in `strings.js` was written by Claude and is unchecked**
- For chunk 7: the Tamil timetable's platform column needs a sideways swipe at 360 px
- Review dates · whether a report or ppt is needed
