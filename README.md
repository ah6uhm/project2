# CCT360 Project 2 - 2026 FIFA World Cup Final

An interactive, responsive web app about Spain's 2026 World Cup win, built with Bootstrap 6 and plain JavaScript. It extends my Project 1 site (Option A) and runs entirely in the browser.

- **Live site:** https://ah6uhm.github.io/project2/
- **Repository:** https://github.com/ah6uhm/project2
- **Figma:** https://www.figma.com/design/lybJ5muzFiVKNic7jPZRMl

## Theme

A recap of Spain's road to the 2026 World Cup title and its rise to No. 1 in the men's world ranking. The home page lists Spain's 8 matches, the Matches & Stats page covers the final and the tournament, and the contact page lets visitors write to the editors.

## Pages

| Page | What it has |
| --- | --- |
| `index.html` | Hero with the top 10 world ranking, live search, category filter and 8 match cards drawn from `js/data.js` |
| `detail.html` | Matches & Stats: final score, tournament stats, results table, photo, FAQ accordion and a team details sidebar |
| `contact.html` | Contact form with validation, a live character counter and a confirmation message |
| `design.html` | Design Blueprint: the embedded Figma file and PNG exports of each frame (linked from the footer) |

## Features

**JavaScript (`js/main.js`)**

1. **Dark mode toggle:** a moon / sun button switches `data-bs-theme` on `<html>` and updates its label and `aria-pressed`.
2. **Saved items counter:** each card's Save button toggles to Saved and updates the count in the navbar and next to the filters.
3. **Read more / Show less** on the Matches & Stats page.
4. **Live character counter** on the contact message.
5. **Dynamic content:** the 8 match cards are rendered from `js/data.js` with `map()`, with a category filter, live search, a live result count and a no-results message.
6. **Form validation:** required fields, email format and minimum message length, with an error under each field and a thank-you message after a valid send.

All events use `addEventListener` and work with the keyboard.

**Bootstrap 6 components:** navbar with drawer menu, hero, cards, accordion, form fields, grid (`row`, `md:col-*`, `lg:col-*`, `xl:col-*`).

**Custom CSS (`css/style.css`):** design tokens as CSS variables that match the Figma style guide, an override of the Bootstrap primary theme, a custom CSS Grid layout (the "Tournament at a Glance" stats) and a custom Flexbox layout (the footer and award winner rows).

## File structure

```
index.html   detail.html   contact.html   design.html   README.md
css/bootstrap.min.css   css/style.css
js/bootstrap.bundle.min.js   js/data.js   js/main.js
images/   design/ (Figma PNG exports)
```

## Image credits

- `images/hero.jpg` (Spain celebrating with the trophy): [Wikipedia](https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_final#/media/File:Spain_World_Cup_Winners_Argentina_v_Spain_19_July_2026-1.jpg)
- `images/detail.jpg` (Spain team line-up): [ForzaFootball](https://images2.minutemediacdn.com/image/upload/c_crop,w_4839,h_2721,x_0,y_90/c_fill,w_2160,ar_16:9,f_auto,q_auto,g_auto/images%2FvoltaxMediaLibrary%2Fmmsport%2Fsi%2F01m2tt1mvqd08yn5nkkw.jpg)
- `images/logo.webp` (FIFA logo): [FIFA](https://digitalhub.fifa.com/transform/befe3a64-328b-453c-8b58-0faeb9103684/FIFA_Logo_White_Generic)
- Country flags: [flagcdn.com](https://flagcdn.com)
- Match and ranking information: [Wikipedia](https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_final) and the [official FIFA ranking page](https://inside.fifa.com/fifa-rankings/world-ranking/men)

This is an unofficial student project for CCT360 and is not affiliated with FIFA.

## AI tools statement

I completed all design, coding, and content for this project independently. I used an AI assistant only to review my finished work against the assignment requirements and confirm I had met all criteria.
