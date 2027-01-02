---
name: test-in-browser
description: Test a web change yourself in a real browser before handing it over, with real mouse, touch and keyboard events, frame-by-frame measurements and screenshots on phone and desktop sizes. Use after building or changing anything visible or clickable on a website, when the user reports a visual bug, a lag or a glitch, or asks whether something works on mobile, with the keyboard or without animations.
---

# Test in a browser

"The build passes" says nothing about what a visitor sees. Use the page like a visitor, measure what happens, and look at it.

## The tool

`browser.mjs` drives a headless Chrome, without any package (Node 22 or newer). Write small scripts in a temporary folder, not in the project:

```js
import { tab, sleep, sheet } from '<this folder>/browser.mjs'

await tab({ w: 390, h: 760, theme: 'dark', touch: true }, async (t) => {
  await t.go('http://localhost:3000/')
  await t.swipe('.photo', -90, 0)
  console.log('next photo:', await t.ev(`document.querySelector('.photo').ariaLabel`))
  await t.shot('after-swipe')
})
await sheet('all', ['after-swipe', 'desktop'])   // pictures side by side in one file
```

- `go(url, ms)`, `ev(javascript)`, `shot(name)`, `click(selector)`, `hover(selector)`, `drag(selector, dx, dy)`, `tap(selector)`, `swipe(selector, dx, dy)`, `key(name)`, `size(w, h)`, `slow()`, `send(method, params)` for everything else in the Chrome DevTools Protocol.
- Options: `w`, `h`, `theme`, `touch`, `reduced` (animations off), `js: false`, `storage` (values for localStorage).
- Pictures go to the folder of `OUT`, or the current one. Run scripts that do not depend on each other at the same time. Each one finds its own port.

## How to test

1. **Reproduce first.** For a bug, make the test fail before you fix it. Then show that the same test passes.
2. **Use the production build.** Development servers are slower and behave differently.
3. **Real events.** `element.click()` skips everything that can go wrong with a pointer: something lying on top, dragging, scrolling, hover.
4. **Measure, don't guess.** For a glitch, record every frame between the click and the end (`requestAnimationFrame` loop in `ev`), and count the wrong ones.
5. **Look at the pictures.** Numbers do not see that something is ugly or covered.

## What to cover

- 1280, 390 and 320 px wide, dark and light. `document.documentElement.scrollWidth` must equal the width.
- Mouse, touch, and keyboard: Tab, Enter, Escape, and where the focus goes afterwards.
- Fast double clicks, an action stopped halfway, the back button, a reload.
- Animations off (`reduced`), JavaScript off, a slow connection.
- **What lies around the change:** open the phone menu, the search and every bubble over it, and go to another page. New layers and new animations usually break their neighbours, not themselves.
- Everything that moved before still moves, unless the user wanted it gone.

## Lag in Safari

Chrome cannot show it. On a Mac, `swift safari-fps.swift <url> ['<javascript to run>']` measures the frame rate in Safari's engine and says whether Low Power Mode is on. In Low Power Mode Safari runs JavaScript animations at 30 frames per second. CSS animations and `element.animate()` with `transform` and `opacity` are not held back by JavaScript.

## Hand over

Say in plain words what you tested and what you did not. Headless Chrome is not Safari and not a real iPhone, so name what the user should try on their phone. Remove test data and stop the servers and browsers you started.
