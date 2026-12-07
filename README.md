# Blue Hour - Random Quote Generator

**GDG on Campus CIC - Front-End Track - Session 6 (DOM, Events & JavaScript Forms)**

A small interactive website with a sign in / sign up form and a random quote generator. The user signs up (or signs in), sees a success message, enters the quote page, and can keep generating new quotes.

## Features

- Sign in and sign up forms with clear labels and required fields
- Form validation done with JavaScript (the forms use `novalidate`)
- Email format check (`name@example.com`)
- Wrong inputs get a red border and a message that explains what to fix
- The message updates while the user types the fix
- Success message after a valid form, with a button to enter the quote generator
- 10 quotes stored in an array, one chosen at random with its author
- "Give me another quote" button (never shows the same quote twice in a row)
- Show / Hide password button
- Sign out button that returns to the forms
- Responsive layout (the two panels stack on phones)

## Validation rules

| Field | Rule |
| --- | --- |
| Name (sign up) | Required, at least 2 characters, letters only (no numbers or symbols) |
| Email | Required, must match the pattern `something@something.xx` |
| Password | Required, at least 8 characters |

## Project structure

```
session-06-quote-generator/
├── index.html
├── css/
│   └── main.css
├── js/
│   └── index.js
├── assets/
│   └── background.jpg
├── bonus.js
└── README.md
```

## How to run

1. Download or clone the project.
2. Open `index.html` in any browser. No installs needed.

## How it works (short version)

1. `index.html` has two screens: the auth screen (forms) and the quote screen. One of them is always hidden with the `hidden` attribute.
2. When a form is submitted, `index.js` stops the page reload with `event.preventDefault()` and checks every field.
3. If a field is wrong, an error message is shown and the input gets the `invalid` class (red border).
4. If everything is valid, a success box appears with a button that opens the quote screen.
5. A random quote is picked with `Math.floor(Math.random() * quotes.length)`.

## Accessibility

- Every input has a `<label>`, and error messages are linked with `aria-describedby`
- Visible `:focus-visible` outlines and `:hover` styles on buttons and inputs
- Skip link to the main content
- Headings in order (h1, then h2)
- Success and new-quote messages are announced with `role="status"`
- Animations are turned off for people who prefer reduced motion

## Notes

This is a practice project. Nothing is saved or sent anywhere, so use sample details.

## Author

Your name here - GDG on Campus CIC Front-End track
