# Fab Run Build Log

This log is the AI acknowledgment for COMP 051 and evidence for a Claude Builder Club application. One dated entry per piece: what got built, what Claude wrote, what Angel wrote or changed, what Angel can now explain, and what is still open. Keep the split honest.

## Entries

### Oct 17, 2026: Step 0, project setup

- **What got built:** the fab-run git repo, CLAUDE.md (working rules for Claude), SPEC.md (what the game is and the build order), .gitignore (keeps QUIZ.md private), and this log.
- **Claude's part:** wrote all four files from Angel's written brief, read the Fab Run notes in Angel's vault for context, and proposed the build plan (files, functions, yield model).
- **Angel's part:** wrote the brief: the game design, the yield model rules, the content rules, the build order and the working rules. Reviewing the plan before any code is written.
- **What Angel can explain now:** nothing in code yet; no code exists.
- **Still open:** Angel's OK on the plan, then step 1 (start screen, Deposition, basic results screen).

### Oct 17, 2026: Step 1, start screen, Deposition, basic results (logged Nov 21)

- **What got built:** the start screen with majors, the Deposition station with its job card, and a basic results screen. A comment edit on Nov 20 removed a mentor mention on purpose.
- **Claude's part:** wrote the code from Angel's brief and the approved plan. Tested it again on Nov 21.
- **Angel's part:** approved the plan on Oct 17.
- **What Angel can explain now:** not checked yet. The question on applyDeposition is waiting for an answer.
- **Still open:** the comprehension check, then the commit. The exact Step 1 files are staged.

### Nov 21, 2026: Two-station playtest version (not committed, not published)

- **What got built:** fixes (screens start at the top, readable button text, honest station count), the Metrology station, the full results screen (jobs by major, next steps), hidden-until-filled quiz links, and a private QUIZ.md.
- **Claude's part:** wrote all of this code, text and quiz, including the scroll fix that was first planned for Angel to write. Tested it in headless Chrome at four screen sizes: 168 runs covering every major and path.
- **ChatGPT's part:** critiqued the design before the build. Used: dark button text, readings lined up under the range, the quiz link high on the results screen, smaller drawings on short phones, anonymous tester numbers. Not used: hiding Deposition feedback (the spec requires instant feedback) and changing the scores (rework is meant to win back 5 chips).
- **Angel's part:** approved the cut from five stations to two and the Metrology scores, chose to work on main, and asked to focus on shipping.
- **What Angel can explain now:** not checked yet. Each piece gets a question before its commit.
- **Still open:** comprehension checks and commits, every VERIFY claim, real iPhone and Android tests, the two Google Form links, Angel's OK to publish, and the playtest.

### Nov 21, 2026: Five-station design (proposed, not built)

- **What got made:** a Figma design of eight screens and a scoring panel for five stations. No game code changed.
- **Claude's part:** read the project's notes, the Oct 9 deck and web sources, proposed moving Metrology before Etch, wrote and path-tested the scoring (162 paths), and drew the screens.
- **ChatGPT's part:** critiqued the design. Used: the Etch film-thickness fix, the stated straight-line hint, clearer ranges, the honest shipped count, the player's major on job cards. Not used: cutting the quiz and links (must-haves), a table of Test outcomes (gives the answer away), at-risk chips before measuring (spoils Metrology), moving the major pick after Start.
- **Angel's part:** asked for the expansion, the research and Figma, and picked the Figma team.
- **What Angel can explain now:** not checked yet.
- **Still open:** Angel's OK on the design and order, and a check of every industry claim.

### Nov 21, 2026, late: Five stations with drawings (not committed, not published)

- **What got built:** Lithography, Etch and Test, Metrology moved before Etch, the order-rejected result, animated line drawings for five machines and five workers, and quiz questions that match five stations.
- **What broke and how it got fixed:** Claude first restyled the whole game (fonts, colors, lowercase, layout) when Angel had only wanted drawings. Angel rejected it. Claude restored the original look and kept only the drawings.
- **Claude's part:** wrote all of this code, text, art and quiz. Tested 1,134 runs (every major and path) by script, 28 runs with real taps at four screen sizes, a keyboard run and reduced motion, all in headless Chrome.
- **ChatGPT's part:** critiqued the drawings. Used: a different shape for each machine, shapes as well as color at Test, the check mark, visible light and plasma.
- **Angel's part:** approved five stations, the new order and the scoring, pointed to the Instagram drawings as the reference, and rejected the restyle.
- **What Angel can explain now:** not checked yet. Each piece gets a question before its commit.
- **Still open:** comprehension checks and commits, every VERIFY claim, real iPhone and Android tests, the two Google Form links, Angel's OK to publish, and the playtest.

### Dec 1-2, 2026: Redesign, real logos and real photos (committed, not published)

- **What got built:** a new flow from a ChatGPT redesign plan: a briefing screen (customer order, your major's lens, 100% starting yield), a one-line "your lens" note for each major at every station, the career card moved after each choice, and a results screen that leads with careers for your major. Also a navy and cyan color theme, 17 real company logos (Wikimedia) showing who builds each kind of tool and which chipmakers use them, and real photos (Wikimedia, credited on screen) for the briefing, all five stations and the results. The cartoon worker drawings were removed; the small machine diagrams that move with each choice stayed.
- **Claude's part:** wrote all of this code and text, downloaded the logos and photos, and tested it in headless Edge on the laptop: 150 random runs with no failures, 28 fixed runs (7 majors x 4 paths) with the same yields as before (92, 30, 82, 57 percent), no yield shown before Metrology, no sideways overflow at 320 to 430 px, every photo loads.
- **ChatGPT's part:** wrote the redesign plan (screens, priorities, acceptance checklist). Used: briefing, lens lines, careers-first results. Not built yet: a fab map, a wafer diagram, different mini-tasks per station.
- **Angel's part:** said the old look and flow were not good enough, got the ChatGPT plan, picked color theme A, asked for real logos and realistic pictures, approved both downloads, chose to keep the diagrams, and told Claude to finish without comprehension checks because of the deadline.
- **What Angel can explain now:** not checked; Angel skipped the teach-back questions on Dec 2 to meet the deadline.
- **Still open:** every VERIFY claim, a real iPhone and Android test, publishing to GitHub Pages and the QR code, and the playtest.
