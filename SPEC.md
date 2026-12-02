# SPEC.md - Fab Run

## What Fab Run is

A 10-minute web game about how a chip gets made, and who makes it. Players are first- and second-year Pacific students in any major who have never seen inside a fab. SCIS (Semiconductor Industry Society), the club Angel founded at Pacific, will run it at tabling, at meetings and before industry talks. Players open it on their phone from a QR code, with no download and no login.

Why it matters: about 67,000 U.S. chip jobs could go unfilled by 2030 (SIA and Oxford Economics, 2023), and Onto Innovation, KLA, Lam Research and Applied Materials are about 90 minutes from campus. Angel interned on the manufacturing floor at Onto, around metrology tools.

## Playtest version (Angel approved Nov 21, 2026: "OK, build five")

This section wins over the rest of the spec until the Dec 2 presentation. The original plan stays below as the record of what was promised. It replaces the two-station cut made earlier that night, which is saved as the Git ref refs/fallback/two-stations.

- Five stations in this order: Deposition, Lithography, Metrology, Etch, Test. Metrology moved before Etch because a bad film or print can usually be reworked before etch, and usually not after.
- A wrong Deposition, Lithography or Etch call is -15. Deposition and Lithography damage stays hidden until Metrology.
- Metrology: pass a good wafer 0, rework a good wafer -15, pass a bad wafer -20, rework a bad wafer +5.
- Test: -5 weak from particles, then the limit throws out 0, 3 or 10 good chips and ships 5, 1 or 0 weak ones. More than 1 weak chip shipped means the order is rejected, whatever the yield. Best accepted run: 92.
- These are game numbers, not industry numbers.
- The other must-haves stay: job cards, results with jobs by major and next steps, phone and laptop, before and after quiz.
- Look: keep the original one (system font, dark start and results, light stations, #FF671D accent, normal capitals, the original layout). Angel rejected a full restyle in the club's Instagram look on Nov 21: "I just wanted the drawings. That's it." Do not restyle the game.
- Drawings: line drawings like the @pacific_scis posts, one offset orange block each, at the stations and on the job cards only. They animate to act out the player's choice, and respect reduced motion.
- Of the extras, animations are in. The others are parked until after Dec 2.
- Dates: publish by Tue Nov 24 (needs Angel's OK), freeze and playtest Wed Nov 25 to Sun Nov 29, top fix Mon Nov 30, slides uploaded Tue Dec 1.
- The evaluation is reported against the original four targets, with the real number of testers.

## How a run works

1. Start screen: the title, the line "How does a chip get made, and who makes it?", buttons to pick your major (Electrical Eng, Mechanical Eng, Computer Science, Chemistry, Physics, Business, Undecided) and a Start button.
2. The player takes one wafer through five stations and makes one call at each:
   - Deposition: set the film thickness
   - Lithography: set the exposure
   - Etch: set the etch time
   - Metrology: pass the wafer or send it back
   - Test: find the bad chips
3. Every station shows the step name, one or two plain sentences on what happens, a simple drawing (HTML/CSS or inline SVG, no image files), the decision, instant feedback on what the choice did to the wafer, and a job card for the real job at that step: the title, what the person does in one sentence, and which majors get hired.
4. Results screen: final yield, a one-line verdict, the jobs that fit the player's major, how long the run took, next steps, and Play Again.

## Yield model (simple enough to explain on one slide)

- The wafer starts with a fixed number of chips, like 100. Yield = good chips / starting chips.
- Each station is its own function. The player's choice changes the yield number, and if/else decides what happens to the wafer. That is how Angel described it in the pitch, so build it that way.
- Deposition, Lithography and Etch: three options. One is right. The other two lose chips and mark that step as off. Don't label any option "just right". Give the player something to work from, like a target and a rate, so they have to think for a few seconds. The hardest part, as in the pitch, is making each decision feel real without turning it into a quiz.
- Metrology: show measurements next to the spec range. If an earlier step was off, a reading is out of spec. Sending a bad wafer back for rework recovers some chips. Passing it lets the problem escape and costs more chips at Test. Sending back a good wafer should cost something too, so neither choice is always safe. This is the station closest to Angel's internship, so make it the best one.
- Test (suggested mechanic): a small wafer map, a grid of dies, where the player picks how strict the test limits are. Strict catches every bad chip but throws out some good ones. Loose keeps more chips but ships some bad ones to customers, and the results screen says so. A better idea that is still one decision can be pitched in the plan.

## Content

- Every piece of player-facing text, every number and every link goes in content.js. Logic goes in game.js. Angel needs to fix wording without touching logic, and someone in the industry will review the text.
- Write simple, correct first drafts. Angel's mentor at Onto pointed them to SEMI University (SEMI's online courses) for industry basics. Claude can't log into it, so put a comment like // VERIFY: (what to check) next to every factual claim, and Angel will check them against SEMI University and with the mentor.
- Job cards use real roles, like thin films process engineer, lithography engineer, etch process engineer, metrology engineer or technician, test or product engineer, equipment technician and yield engineer. For Business and Undecided, add roles like supply chain, sales, marketing, finance and field service. The industry hires every discipline.
- Next steps on the results screen, with links in content.js (placeholders where there is no link yet):
  - Join SCIS: Instagram @pacific_scis, plus a Discord link placeholder
  - Join the SEMI Foundation's free University Program for students: https://www.semi.org/en/workforce-development/semi-foundation/university
  - Ask about co-op through Pacific's School of Engineering and Computer Science
  - Get a free student pass to next year's SEMICON West (placeholder)
- Quiz links for the playtest: an optional "take the 1-minute quiz first" link on the start screen and an after-quiz link on the results screen, both to Google Forms Angel will make (placeholders for now). Also QUIZ.md with 5 multiple-choice questions that match what the game teaches, plus the survey item "I'd consider a job in this industry" on a 1 to 5 scale, for pasting into Google Forms. QUIZ.md stays out of the public repo via .gitignore.
- Player-facing text uses plain keyboard characters only: no em dashes, curly quotes or arrow symbols.

## Build order

0. Set up git, CLAUDE.md, SPEC.md. Show the plan (files, functions, yield model in code) and wait for Angel's OK.
1. Start screen, Deposition and a basic results screen, playable start to finish. Then help Angel publish it as a public GitHub repo named fab-run (GitHub username NotRabbitt, uses GitHub Desktop) and turn on GitHub Pages for iPhone testing. Checkpoint: Fri Oct 23.
2. Lithography, Etch, Metrology and Test, one at a time. Checkpoint: Fri Nov 13.
3. The full results screen, the quiz links and QUIZ.md.
4. Final checks: phone width (375px) and laptop width, no console errors, a full run under 10 minutes, every factual claim tagged or checked. Then make a QR code image of the live link for SCIS flyers and final slides.
5. Stop and ask which extras Angel wants: animations at each station, two more stations (ion implant and CMP), a leaderboard for SCIS events, or a bonus metrology level based on the Onto internship. A leaderboard needs somewhere to store scores, and GitHub Pages can't do that, so give options before building one.

Key dates: playtest Nov 16 to 20 with 10 SCIS members and classmates; fixes by Tue Nov 24; final presentation (5 minutes with a live demo) Wed Dec 2, slides on Canvas by 8:00 AM.
