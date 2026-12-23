# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Static HTML5, CSS3 and JavaScript. No framework, package, CDN or build step. Must work by double-clicking `index.html`.

## Users
Anyone travelling by train in India, and above all people who are older or doing it for the first time. They're on a
platform or in a coach, often in sunlight, often in a hurry, often on a cheap phone. Someone at home can also set up a
journey and send the link.

## Product Purpose
Answers two questions: where is my coach, and is my station next. It works if a passenger can stand at the right part of
the platform and get off at the right station without asking anyone.

## Positioning
Says where the coach is in one plain sentence, counted from the engine, and says which end the engine is at by naming the
next station. It never pretends to know where the train is.

## Operating Context
Used next to station name boards, coach display boards and announcements, which always win over this site. Also shown to a
teacher as a course project, where a preview slider plays a 7-hour journey quickly.

## Capabilities and Constraints
- Three trains: 12676 Kovai Express, 12674 and 12673 Cheran Express. Stored timetables, no live data.
- Position comes from the clock, the timetable and the passenger tapping "We are at this station now".
- Alerts stop if the screen locks or the page closes. They are a helper, not an alarm.
- Usual platforms and coach order can change on the day.
- English and Tamil. The big name board always shows both; everything else uses the chosen language.
- The coach part is on top until the train leaves the boarding station. Then the station part moves up.

## Brand Commitments
Name: Platform. Binding look, set by the team: see "Look" in CLAUDE.md.

## Evidence on Hand
Real timetables and coach orders in `js/data/trains.js`, with sources. No testimonials, user numbers or photos exist.

## Product Principles
- The sentence matters more than the drawing.
- If it doesn't help with the two questions, leave it out.
- Say what we don't know.
- If it works for a grandmother in a hurry, it works for everyone.

## Accessibility & Inclusion
The heart of the project: large text, large touch targets, strong contrast, full keyboard use, screen-reader support,
reduced motion, and never meaning by colour alone.
