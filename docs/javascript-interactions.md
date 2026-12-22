# JavaScript learning guide

## 1. DOM and events
HTML creates elements; JavaScript finds them with querySelector and listens for events with addEventListener.
Example: click a filter button → update selected category → call filterProjects → hide nonmatching cards.
Practice: add another project and its category.
Interview: querySelector returns the first match; querySelectorAll returns a static NodeList.

## 2. Theme and browser storage
Click theme toggle → read current data-theme → update attribute → CSS variables change → save theme to localStorage. Storage can fail, so try/catch prevents the theme feature from crashing.
Practice: change a theme color and verify that it survives a reload.
Interview: sessionStorage generally belongs to a tab session, while localStorage persists across sessions subject to browser policy. Do not put secrets there.

## 3. Arrays, objects and filters
Project details are stored in an object. Filter buttons and search text change visibility. textContent is used to insert project data as text instead of interpreting it as HTML.
Practice: search for Python; select a category; try a search with no results.
Interview: event listener vs event handler? An event listener registers a callback, while a handler is the code that runs when the event occurs.

## 4. Dialog and accessibility
showModal() opens a native HTML dialog, which supports Escape-to-close and limits focus to the modal. Items are populated using createElement and textContent. Verify keyboard access and return focus.
Practice: add a verified repository link for one project.

## 5. Responsive mobile menu
The menu button changes a class and aria-expanded. CSS decides whether the menu is collapsed.
Practice: resize from phone to desktop; close with Escape.
Interview: CSS can control presentation; JavaScript can manage interaction state.

## 6. Scroll interactions
Scroll handlers compute progress from position and total document height. IntersectionObserver watches whether a section enters the viewport. CSS transitions animate an element's visual change.
Practice: test very tall pages and reduced-motion mode.
Interview: an asynchronous browser observer avoids constant manual intersection calculations.

## 7. Timer and motion
setInterval rotates role text. clearInterval stops it. The Pause button and reduced-motion preference let a user stop the animation.
Practice: add a new role or change the interval.
Interview: setInterval schedules callback execution; it is not a guarantee of exact timing.

## 8. Project boundary
This portfolio is entirely client-side. There is no backend, database, FastAPI or Node.js server. A real contact form would require a service or backend; a GitHub API integration would require real network requests and error handling.

## Test locally before publishing
- [ ] Desktop layout at 1440 and 1024 px; phone at 390 and 360 px
- [ ] Theme toggles; reload restores preference (where storage works)
- [ ] Search, filter and zero-result message
- [ ] Project dialog opens, Escape closes it and focus returns
- [ ] Mobile menu opens, closes and navigates
- [ ] Keyboard focus indicators and reduced-motion setting
- [ ] Verify every project claim, social link and any repository links you add
- [ ] Check GitHub Pages deployment

## 9. Accent customization
Color swatches set a data-accent value on the root element. CSS custom properties provide the color system and localStorage remembers the selected value. The picker supports keyboard interaction and Escape. Practice by adding a palette with good contrast.
