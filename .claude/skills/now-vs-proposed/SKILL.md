---
name: now-vs-proposed
description: Show design options as a clickable "now vs proposed" prototype on localhost, with side-by-side boxes, on/off switches on the real pages and slow motion. Use when the user has to choose or judge anything visual in a web project, such as layout, style, text width, animations or variants of a component, or asks for prototypes, options, a before/after or a comparison.
---

# Now vs proposed

Decisions about looks are made by seeing and touching, not by reading a list. Build one page where every idea stands next to what exists today, plus switches to try the ideas on the real pages.

## Build

1. **Separate local branch** (`proto/<topic>`), never pushed or merged. Keep the real branch clean.
2. **One idea is one CSS class** (`p-<idea>`), in one prototype stylesheet. On a box the class shows the idea there; on `<html>` it shows it on the whole site. Markup that only an idea needs gets `data-p-only` and stays hidden until its class is on.
3. **Comparison page** (`/proto`). For each idea:
   - a plain question or name as the title, and one sentence that says what to do or look at ("Move the mouse over the links")
   - two boxes side by side, "Now" and "Proposed". Stack them if the width is what changes
   - the real components with real content, never placeholders
   - three or four boxes with a label each when it is about "how much" (speed, size)
4. **Switch box** on every real page: a checkbox per idea, all off, slow motion, replay of one-time animations, a link to the comparison page. `Panel.example.tsx` is a working one for Next.js. It stays folded on phones and remembers the choice. `?p=a,b` in the address turns ideas on.
5. **Separate matters of taste** from improvements, so the user knows where there is no right answer.

## Ideas that are hard to see

A link that says "open now / open proposed" does not explain an idea. If an effect only shows while scrolling, loading or on a certain screen, rebuild that moment in the two boxes and let it play by itself, with a pause button. Name the thing in everyday words ("the blue line beside the table of contents"), and say what the visitor gains.

## Check before showing

- Test each idea with a real mouse in a browser (the skill `test-in-browser` has a tool for it): the "Now" box must stay as it is, the "Proposed" box must change.
- Look at screenshots: dark, light and 390 px wide. The switch box must not cover what is compared.
- The page must also work from the user's phone. Next.js needs `allowedDevOrigins` for that.
- Animations respect `prefers-reduced-motion` and do not depend on a feature that only one browser has. If Safari or Firefox shows less, tell the user.

## Hand over

Open the page in the user's browser. Give the links for the computer and the phone, say which ideas you would take and why in one line each, then ask for a choice. Put only the chosen ideas into the real branch, and build a second round for the ones that were unclear or not right yet.
