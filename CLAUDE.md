# CLAUDE.md

Project: Pirate Pete's Python Programming Quest
Audience: Beginning Python Programmers, esp GCSE
Stack: React + Vite + JavaScript
Host: Hostinger (



## Design brief

Mood: Pirate-like
Avoid: generic purple gradients, glassmorphism everywhere, centred hero with three cards, emoji as icons, drop shadows on everything.

## Skills to use for UI work

* frontend-design: before building or restyling any screen
* design:design-system: when adding tokens or components
* design:accessibility-review: before calling any screen finished

## CSS rules

* One stylesheet: `src/index.css`. No inline styles unless a value is truly dynamic (e.g. a computed width).
* No CSS-in-JS, no utility framework unless I ask.
* All colours, spacing, radii, shadows and font sizes are CSS variables in `:root`. No hardcoded hex values elsewhere.
* Class names: lowercase, hyphenated, BEM-ish (`card`, `card-title`, `card--active`).
* Mobile first. Breakpoints: 600px, 900px, 1200px.
* Use flexbox or grid, but flexbox is most preferred. No fixed pixel heights on text containers.
* Respect `prefers-reduced-motion` and `prefers-color-scheme`.

## Design tokens (edit to taste)

```css
:root {
  /* Colour */
  --colour-bg: #f7f7f5;
  --colour-surface: #ffffff;
  --colour-text: #1d1f23;
  --colour-text-muted: #5b6068;
  --colour-primary: #1f5fbf;
  --colour-primary-hover: #174a96;
  --colour-accent: #e07a1f;
  --colour-success: #2e7d32;
  --colour-warning: #b26a00;
  --colour-danger: #b3261e;
  --colour-border: #d9dbe0;

  /* Type */
  --font-body: "Trebuchet MS", system-ui, sans-serif;
  --font-code: "Courier New", monospace;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.75rem;
  --text-2xl: 2.5rem;
  --line-height: 1.55;

  /* Space (4px scale) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;

  /* Shape and depth */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.08);
  --shadow-md: 0 4px 12px rgb(0 0 0 / 0.1);

  /* Motion */
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --duration-fast: 120ms;
  --duration-base: 200ms;
}
```

## Branding

* Copy C:\Users\simonrundell\OneDrive - Exeter College\Development\cmFloatAd.jsx to /src and import to App.jsx to be visible on every page. If the component is already there, I have added it manually, so leave as is.
* Copy C:\Users\simonrundell\OneDrive - Exeter College\Development\CC_BY_NC_SA.png into the public folder and use wherever a reference to the Creative Commons License is displayed or mentioned (especially in the footer of the app)
* During initial scaffolding I usually add a favicon.png to the public folder. This should be the App icon and should be used in the App Title and the browser bar: <link rel="icon" type="image/png" href="/favicon.png" />


## Accessibility minimums

* Text contrast 4.5:1, large text and UI borders 3:1.
* Visible focus ring on every interactive element. Never `outline: none` without a replacement.
* Touch targets at least 44x44px.
* Every input has a label. Every image has alt text or is marked decorative.
* Fully keyboard operable. Test with Tab before finishing.
* Never rely on colour alone to show state.

## Layout and component habits

* Max content width 70ch for reading text, 1200px for app shells.
* Consistent vertical rhythm: use spacing tokens only.
* Buttons: one primary per view. Secondary is outlined. Destructive uses danger colour plus confirmation.
* Empty, loading and error states are designed for every list and form.
* Forms: labels above inputs, inline validation messages, clear submit state.
* Password: small eye at right hand side to reveal password

## Code conventions

* JavaScript, not TypeScript.
* JSDoc on every component, hook and function. PHPDoc in /api.
* Structure follows `npm create vite@latest`. React in root,
* Run `npx -y react-doctor@latest install` when a new project is created.
* Local development uses Laragon (Apache on localhost:80) for PHP and MySQL. Vite handles only the React frontend on its own dev port. No Vite proxy is required. If Port 5173 is currently in use, it signifies that the Laragon instance is already running. Please use this to test the system rather than trying, killing the process and starting your own to test.



## Workflow

1. Before styling, state the design direction in two or three sentences and wait for a nod if the screen is new.
2. Build with tokens first, components second, pages last.
3. Smoke test only. I will run the other tests myself.
4. After UI changes, run the accessibility-review skill and list fixes. Do not apply large redesigns unasked.
5. Show a screenshot or describe the result at 375px and 1280px widths.


When committing to GitHub ensure that Claude does not credit itself as a co-author of the app.


## Licence

Released under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0). You may share and adapt the work with credit, for non-commercial use only, and adaptations must carry the same licence. Full terms: https://creativecommons.org/licenses/by-nc-sa/4.0/ Please also include the CC graphic appropriate to the licence
