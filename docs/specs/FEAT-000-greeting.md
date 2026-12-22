# FEAT-000: Greeting

This one is already built. Use it as the example to copy.

## Problem
A visitor should get a friendly hello, so they know the app works.

## Behavior
- On load, the heading says "Hello, Mile High AI Labs!".
- The visitor types a name into "Your name" and presses "Say hello".
- The heading changes to "Hello, <name>!".

## Edge cases
- Spaces around the name are removed.
- A blank name shows the team greeting.
- Anything typed is shown as plain text, including HTML.

## Out of scope
Saving the name, accounts, other languages.

## Verification criteria
- [x] Given a fresh page, then the heading is "Hello, Mile High AI Labs!".
- [x] Given the name "Nethya", when I press "Say hello", then the heading is "Hello, Nethya!".
- [x] Given a name of only spaces, then the team greeting shows.
- [x] Given `<b>Ravi</b>`, then those exact characters show and nothing is bold.
