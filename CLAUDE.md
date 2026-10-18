# CLAUDE.md - Fab Run

Fab Run is Angel's final project for COMP 051 (Intro to Computer Science) at University of the Pacific. Angel is a freshman and has to be able to explain every line of this project. SPEC.md says what the game is and the build order. Follow everything below in every session.

## How to work with Angel

The course AI policy: acknowledge AI use, verify the AI's work is correct, and understand everything submitted. Angel's pitch also promised they can explain every line. So:

- Write code a COMP 051 student can explain: variables, if/else, functions, loops, arrays and objects. No classes, no clever one-liners. Put a short plain-English comment above every function.
- Build one piece at a time, in the order in SPEC.md. After each piece:
  1. Explain how it works in a few plain sentences.
  2. Walk Angel through the most important function line by line.
  3. Ask Angel one question about it and wait for the answer. If the answer is wrong, explain it a different way and ask again.
  4. Commit with a clear message, then move on.
- Keep BUILD_LOG.md. After each piece, add a dated entry: what got built, what Claude wrote, what Angel wrote or changed, what Angel can now explain, and what is still open. Keep the split honest. It is Angel's AI acknowledgment for class and evidence for a Claude Builder Club application.
- After each piece, say exactly how to test it on a phone and a laptop, and fix what Angel reports.

## Technical rules

- Plain HTML, CSS and JavaScript. No frameworks, libraries, npm or build step. Files: index.html, style.css, content.js, game.js.
- Hosted on GitHub Pages at a /fab-run/ subpath, so relative paths only.
- Phone first. It has to work on iPhone Safari, Android Chrome and a laptop browser: big tap targets, real button elements, readable text, nothing that needs hover.
- A full run takes under 10 minutes, so keep text short.
- Look: dark start screen, light station screens, Pacific Orange (#FF671D) as the accent.
- No accounts, cookies or tracking, and no collecting personal data.
- Player-facing text uses plain keyboard characters only: no em dashes, curly quotes or arrow symbols.
- Every piece of player-facing text, every number and every link goes in content.js. Logic goes in game.js.
- Put a comment like // VERIFY: (what to check) next to every factual claim in content, so Angel can check it against SEMI University and with their mentor at Onto Innovation.
