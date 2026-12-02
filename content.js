// content.js holds every word, number and link in Fab Run.
// game.js holds the logic. Fix wording and tune numbers here without touching logic.
// Lines marked // VERIFY: need checking against SEMI University and an industry mentor.

let CONTENT = {

  // How many chips a fresh wafer starts with. Yield = good chips / this number.
  startChips: 100,

  // The start screen.
  start: {
    title: "Fab Run",
    tagline: "Your major. Your future.",
    intro: "Make a chip in a real-style factory, called a fab. Then see where someone with your major could work.",
    pickMajor: "Pick your major to start.",
    startButton: "Enter the fab"
  },

  // The briefing screen, shown after the player picks a major.
  briefing: {
    shift: "Shift 1",
    title: "Your first day at the fab",
    orderLabel: "Customer order",
    order: "Chips for car brakes. They have to be reliable, so weak chips cannot slip through.",
    lensLabel: "Your lens: {major}",
    yieldLabel: "Starting yield",
    startYield: "100%",
    note: "A simple game. Real chips go through hundreds of steps.",
    // VERIFY: people in cleanrooms wear full suits so skin and hair do not shed particles onto wafers
    photo: { src: "photos/cleanroom.jpg", alt: "A worker in a full cleanroom suit", credit: "Photo: Aileen Devlin, Jefferson Lab, public domain, Wikimedia Commons" },
    button: "Begin shift"
  },

  // One short line per major per station: how someone with that major sees the step.
  // "featured" is the job title shown first on the results screen. It must be a job that hires that major.
  // VERIFY: each lens line with an industry mentor
  lenses: {
    "Electrical Eng": {
      briefing: "Watch the electrical side: measurements, signals and whether chips work.",
      deposition: "Film thickness changes how current flows. Too thin or too thick and the chip misbehaves.",
      lithography: "Line width sets how fast a transistor switches. That is an electrical result.",
      metrology: "Can you trust this measurement before the wafer moves on?",
      etch: "A trench carved too shallow can leave wires shorted together.",
      test: "This is your station. Test engineers decide which chips are safe to ship.",
      featured: "Test engineer"
    },
    "Mechanical Eng": {
      briefing: "Watch the machines: motion, heat, vacuum and precision.",
      deposition: "This tool is a vacuum chamber with heaters and gas lines. Someone designs and fixes it.",
      lithography: "The wafer stage moves with nanometer precision. That is mechanical design.",
      metrology: "The probe has to land in the same spot every time. Precision is a mechanical problem.",
      etch: "Plasma, gas flow and pressure all live inside a chamber someone built.",
      test: "Robots and probe cards move thousands of chips an hour.",
      featured: "Field service engineer"
    },
    "Computer Science": {
      briefing: "Watch the data: every tool logs numbers, and software decides what happens next.",
      deposition: "The recipe you pick is a program the tool runs. Software tracks every wafer.",
      lithography: "Two test prints and a guess in between. That is how models are built from data.",
      metrology: "Could software spot this bad reading on its own, before a person looks?",
      etch: "Software can stop the etch on time by watching the plasma signal.",
      test: "Test programs are code. Someone writes the rules that pass or fail each chip.",
      featured: "Factory software engineer"
    },
    "Chemistry": {
      briefing: "Watch the materials: films, gases and the reactions that build the chip.",
      deposition: "This film grows from a chemical reaction. You control how long it runs.",
      lithography: "Resist is a chemical that changes when light hits it.",
      metrology: "A film that is off by 50 nanometers often means the reaction drifted.",
      etch: "Plasma etch is chemistry. The gas mix decides what gets carved away.",
      test: "Weak chips often trace back to tiny particles or contamination.",
      featured: "Thin films process engineer"
    },
    "Physics": {
      briefing: "Watch the light and the measurements: optics, plasma and precision.",
      deposition: "Film thickness is often measured with light bouncing off the wafer.",
      lithography: "This station is optics. Light prints lines smaller than its own wavelength.",
      metrology: "Every reading here comes from physics: light, electrons or sound.",
      etch: "Plasma is a charged gas. It does the carving here.",
      test: "Fast and slow chips differ by tiny changes in how electrons move.",
      featured: "Lithography engineer"
    },
    "Business": {
      briefing: "Watch the money: every lost chip is lost revenue for the fab.",
      deposition: "A bad film now costs more later, after more steps are paid for.",
      lithography: "Lithography tools are some of the most expensive machines in the fab.",
      metrology: "Rework costs time. Shipping a bad wafer costs more. Which is cheaper here?",
      etch: "No undo here. A mistake at this step is pure loss.",
      test: "Ship more chips and earn more, or ship safer chips and keep the customer?",
      featured: "Supply chain planner"
    },
    "Undecided": {
      briefing: "No lens yet. Notice which station you enjoy most.",
      deposition: "Chemists, physicists and engineers all work on this one tool.",
      lithography: "This station mixes optics, chemistry and software.",
      metrology: "Measuring well is a skill every role in the fab uses.",
      etch: "Chemistry decides what gets carved. Machines decide how evenly.",
      test: "Engineers write the tests. Business decides what the customer accepts.",
      featured: "Field service engineer"
    }
  },

  // The majors a player can pick.
  majors: ["Electrical Eng", "Mechanical Eng", "Computer Science", "Chemistry", "Physics", "Business", "Undecided"],

  // Small reusable lines. game.js fills in the {blanks}.
  ui: {
    chipsLine: "Good chips on your wafer: {count} of {start}",
    notMeasured: "Good chips on your wafer: not measured yet",
    continueButton: "Continue",
    jobCardHeading: "Career to explore",
    hires: "Who gets hired:",
    yourMajor: "That includes your major."
  },

  // One object per station, in the order the wafer visits them.
  // Metrology comes before Etch because that is the last easy moment to redo a mistake.
  // All numbers are game numbers, picked so the math is easy. They are not industry numbers.
  // "amount" only tells the drawing how far to move.
  stations: [
    {
      id: "deposition",
      name: "Station 1 of 5: Deposition",
      // VERIFY: the photo shows sputtering, one kind of deposition (a glowing plasma coats the sample)
      photo: { src: "photos/deposition.jpg", alt: "A sputtering chamber glowing as it coats a sample with metal", credit: "Photo: GcG, public domain, Wikimedia Commons" },
      hidesResult: true, // the damage shows up at Metrology
      // VERIFY: deposition = coating the wafer with a thin, even layer of material
      // VERIFY: later fab steps pattern the deposited film
      what: "A machine coats the wafer with a thin, even film of material. Later stations print and carve circuit patterns into this film.",
      caption: "Dashed line: the 500 nanometer target",
      // VERIFY: are a 500 nanometer target and about 100 nanometers per minute believable for a deposition tool?
      task: "Target film thickness: 500 nanometers. This tool adds about 100 nanometers per minute.",
      prompt: "How long do you run the tool?",
      options: [
        {
          label: "3 minutes",
          chipLoss: 15,
          amount: 0.375,
          readings: [290, 305, 330], // what Metrology will measure
          feedback: "3 minutes built about 300 nanometers. Metrology will check it before Etch."
        },
        {
          label: "5 minutes",
          chipLoss: 0,
          amount: 0.625,
          readings: [505, 498, 543],
          feedback: "5 minutes built about 500 nanometers. Metrology will check it before Etch."
        },
        {
          label: "8 minutes",
          chipLoss: 15,
          amount: 1,
          readings: [780, 805, 840],
          feedback: "8 minutes built about 800 nanometers. Metrology will check it before Etch."
        }
      ],
      job: {
        title: "Thin films process engineer",
        // VERIFY: job description with an industry mentor
        what: "Owns this tool's recipe. Tunes temperature, gas flow and time so every wafer gets the same even film.",
        // VERIFY: majors hired for thin films roles
        majors: ["Chemistry", "Physics", "Electrical Eng", "Mechanical Eng"]
      }
    },
    {
      id: "lithography",
      name: "Station 2 of 5: Lithography",
      // VERIFY: lithography rooms use yellow light so the light-sensitive coating is not exposed by accident
      photo: { src: "photos/lithography.jpg", alt: "An engineer in a cleanroom suit at a lithography tool under yellow light", credit: "Photo: Misn02, CC BY-SA 4.0, Wikimedia Commons" },
      hidesResult: true,
      // VERIFY: light prints the pattern in resist, and for this kind of resist more dose = narrower lines
      what: "Light prints the circuit pattern in a coating called resist. More light makes these lines narrower.",
      caption: "Dashed marks: the 50 nanometer target",
      task: "Target line width: 50 nanometers. In two test prints, dose 20 gave 60 and dose 40 gave 40. It changes evenly between them.",
      prompt: "Which dose do you use?",
      options: [
        {
          label: "Dose 30",
          chipLoss: 0,
          amount: 1,
          readings: [51, 47, 54],
          feedback: "Dose 30 printed lines about 50 nanometers wide. Metrology will check them next."
        },
        {
          label: "Dose 36",
          chipLoss: 15,
          amount: 0.88,
          readings: [43, 44, 46],
          feedback: "Dose 36 printed lines about 44 nanometers wide. Metrology will check them next."
        },
        {
          label: "Dose 40",
          chipLoss: 15,
          amount: 0.8,
          readings: [38, 40, 42],
          feedback: "Dose 40 printed lines about 40 nanometers wide. Metrology will check them next."
        }
      ],
      job: {
        title: "Lithography engineer",
        // VERIFY: job description and majors
        what: "Keeps every pattern sharp and lined up with the layer below it.",
        majors: ["Physics", "Electrical Eng", "Chemistry", "Computer Science"]
      }
    },
    {
      id: "metrology",
      name: "Station 3 of 5: Metrology",
      // VERIFY: this is a sensor wafer from a research lab, used here to show a patterned wafer up close
      photo: { src: "photos/metrology.jpg", alt: "A patterned wafer under a microscope lens", credit: "Photo: ESO/H.H.Heyer, CC BY 4.0, Wikimedia Commons" },
      // VERIFY: film and resist problems can usually be reworked before etch, and usually not after
      what: "Metrology means measuring. A bad film or print can be redone now. After etch, it is usually too late.",
      caption: "The tool measures three points on the wafer",
      task: "Every reading must be inside the allowed range.",
      // VERIFY: are these spec ranges believable for the two targets?
      checks: [
        { id: "deposition", label: "Film thickness, allowed 450 to 550 nanometers" },
        { id: "lithography", label: "Line width, allowed 45 to 55 nanometers" }
      ],
      readingLine: "Left {left}, center {center}, right {right}",
      prompt: "What do you do with this wafer?",

      // Each option has two outcomes: one for a good wafer and one for a bad wafer.
      // chipChange is added to the good chips. approved draws the check mark.
      options: [
        {
          label: "Pass it on",
          ifGood: {
            chipChange: 0,
            approved: true,
            feedback: "Good call. Every reading was in range, so the wafer moves on with no delay and no damage."
          },
          ifBad: {
            chipChange: -20,
            approved: false,
            // VERIFY: a missed problem causes more failures in later steps
            feedback: "A reading was out of range and you passed it. The problem spreads, and 20 more chips fail."
          }
        },
        {
          label: "Send it back for rework",
          ifGood: {
            chipChange: -15,
            approved: false,
            // VERIFY: rework is not free: extra handling and processing can damage good chips
            feedback: "Every reading was in range. This wafer did not need rework, and the extra handling damaged 15 good chips."
          },
          ifBad: {
            chipChange: 5,
            approved: true,
            // VERIFY: a bad film or print can be stripped and done again before etch
            feedback: "Good catch. A reading was out of range. Stripping it and doing it again saved 5 chips."
          }
        }
      ],
      job: {
        title: "Metrology technician",
        // VERIFY: job description with an industry mentor
        what: "Runs the measurement tools, compares readings to the spec and flags wafers that have a problem.",
        // VERIFY: majors hired for metrology roles
        majors: ["Electrical Eng", "Mechanical Eng", "Physics", "Chemistry"]
      }
    },
    {
      id: "etch",
      name: "Station 4 of 5: Etch",
      // VERIFY: these are wet etch benches; most etching in big fabs today is dry (plasma) etch
      photo: { src: "photos/etch.jpg", alt: "Wet etch benches in a research cleanroom", credit: "Photo: Guillaume Paumier, CC BY-SA 3.0, Wikimedia Commons" },
      // VERIFY: etch removes film where resist does not cover it, and cannot be undone
      what: "Plasma carves away film wherever resist does not cover it. There is no undo.",
      caption: "Orange: the film being carved",
      // VERIFY: a little extra etch time is used to clear the bottom corners
      task: "The recipe expects a 500 nanometer film. Etch removes 10 nanometers a second, and the corners need 10% extra time.",
      prompt: "How long do you etch?",
      options: [
        {
          label: "40 seconds",
          chipLoss: 15,
          amount: 0.8,
          feedback: "40 seconds stopped short. Film is left in every trench, and 15 chips fail."
        },
        {
          label: "50 seconds",
          chipLoss: 15,
          amount: 1,
          feedback: "50 seconds reached the bottom but left film in the corners. 15 chips fail."
        },
        {
          label: "55 seconds",
          chipLoss: 0,
          amount: 1,
          feedback: "55 seconds: 50 to get through and 5 more for the corners. Every trench is clean."
        }
      ],
      job: {
        title: "Etch process engineer",
        // VERIFY: job description and majors
        what: "Tunes gas, power and time so the carve is clean and stops on time.",
        majors: ["Chemistry", "Mechanical Eng", "Electrical Eng", "Physics"]
      }
    },
    {
      id: "test",
      name: "Station 5 of 5: Test",
      // VERIFY: a wafer prober touches each chip with tiny needles to test it electrically
      photo: { src: "photos/test-prober.jpg", alt: "A wafer prober opened up, with a wafer on its stage", credit: "Photo: Ixnayonthetimmay, CC BY-SA 3.0, Wikimedia Commons" },
      // VERIFY: test limits trade good chips thrown out against weak chips shipped
      what: "Dead chips fail any test. These 20 are close calls, lined up fastest to slowest. Chips left of your limit ship.",
      caption: "Dark circle: good chip. Orange square: weak chip.",
      task: "These chips go into car brakes. Ship as many good ones as you can, with no more than 1 weak one.",
      prompt: "Where do you set the limit?",
      particleLoss: 5, // every wafer gets a few chips weakened by tiny particles
      maxWeak: 1,
      options: [
        {
          label: "Limit A (loosest)",
          goodLost: 0,
          weakShipped: 5,
          amount: 0,
          feedback: "Limit A kept every good chip that was left. It also shipped 5 weak ones, and this order allows 1."
        },
        {
          label: "Limit B",
          goodLost: 3,
          weakShipped: 1,
          amount: -88,
          feedback: "Limit B threw out 3 good chips and let 1 weak one through. The order allows that."
        },
        {
          label: "Limit C (strictest)",
          goodLost: 10,
          weakShipped: 0,
          amount: -195,
          feedback: "Limit C caught every weak chip. It also threw out 10 good ones."
        }
      ],
      job: {
        title: "Test engineer",
        // VERIFY: job description and majors
        what: "Writes the tests and decides which chips are safe to ship.",
        majors: ["Electrical Eng", "Computer Science", "Physics"]
      }
    }
  ],

  // Quiz links. Paste each Google Form link between its quotes.
  // A link stays hidden while its url is empty, so nobody taps a dead link.
  quiz: {
    before: { text: "Take the 1-minute quiz first", url: "" },
    after: { text: "Now take the after-game quiz", url: "" }
  },

  // Jobs with no station of their own. The results screen adds them to the station jobs.
  extraJobs: [
    {
      title: "Field service engineer",
      // VERIFY: job description and majors
      what: "Installs, fixes and tunes chip tools inside customers' fabs.",
      majors: ["Electrical Eng", "Mechanical Eng", "Undecided"]
    },
    {
      title: "Factory software engineer",
      // VERIFY: job description and majors
      what: "Writes the software that moves wafers, runs tools and tracks every measurement.",
      majors: ["Computer Science"]
    },
    {
      title: "Supply chain planner",
      // VERIFY: job description and majors
      what: "Gets materials, parts and tools to the fab before production needs them.",
      majors: ["Business", "Undecided"]
    },
    {
      title: "Sales and marketing specialist",
      // VERIFY: job description and majors
      what: "Connects chipmakers and tool companies with the products they need.",
      majors: ["Business", "Undecided"]
    }
  ],

  // Real companies that do each step. "logo" is a file in the logos folder (from Wikimedia).
  // An empty logo shows the name as text instead.
  companies: {
    heading: "Who builds these machines",
    chipmakersHeading: "Companies that run chip fabs",
    note: "Logos belong to their companies. Shown only to say who does this work.",
    // VERIFY: these companies make deposition tools
    deposition: [
      { name: "Applied Materials", logo: "logos/applied-materials.svg" },
      { name: "Lam Research", logo: "logos/lam-research.svg" },
      { name: "Tokyo Electron", logo: "logos/tokyo-electron.svg" },
      { name: "ASM", logo: "logos/asm.svg" }
    ],
    // VERIFY: these companies make lithography tools
    lithography: [
      { name: "ASML", logo: "logos/asml.svg" },
      { name: "Nikon", logo: "logos/nikon.svg" },
      { name: "Canon", logo: "logos/canon.svg" }
    ],
    // VERIFY: these companies make metrology and inspection tools
    metrology: [
      { name: "KLA", logo: "logos/kla.svg" },
      { name: "Onto Innovation", logo: "logos/onto-innovation.svg" },
      { name: "Nova", logo: "logos/nova.svg" }
    ],
    // VERIFY: these companies make etch tools
    etch: [
      { name: "Lam Research", logo: "logos/lam-research.svg" },
      { name: "Tokyo Electron", logo: "logos/tokyo-electron.svg" },
      { name: "Applied Materials", logo: "logos/applied-materials.svg" }
    ],
    // VERIFY: these companies make chip test equipment
    test: [
      { name: "Teradyne", logo: "logos/teradyne.svg" },
      { name: "Advantest", logo: "logos/advantest.svg" },
      { name: "FormFactor", logo: "" }
    ],
    // VERIFY: these companies run their own chip fabs
    chipmakers: [
      { name: "TSMC", logo: "logos/tsmc.svg" },
      { name: "Intel", logo: "logos/intel.svg" },
      { name: "Samsung", logo: "logos/samsung.png" },
      { name: "Micron", logo: "logos/micron.svg" },
      { name: "GlobalFoundries", logo: "logos/globalfoundries.svg" }
    ]
  },

  // The results screen.
  results: {
    topHeading: "Your fab run is complete",
    // VERIFY: this is a real wafer of Pentium chips on display, each square is one chip
    photo: { src: "photos/finished-wafer.jpg", alt: "A finished wafer covered in rows of chips", credit: "Photo: Naotake Murayama, CC BY 2.0, Wikimedia Commons" },
    majorLine: "Careers for {major}",
    featuredLabel: "Career to explore",
    alsoLabel: "Also explore",
    triedLabel: "You tried a simple version at",
    heading: "Your wafer: run done",
    yieldLabel: "Final yield",
    timeLine: "Your run took {time}.",
    shippedLine: "Weak chips shipped: {count}. The order allows {max}.",
    rejectedHeading: "Your wafer: order came back",
    rejectedVerdict: "Too many weak chips for car brakes. A high yield does not count if the chips are not safe.",
    jobsHeading: "Careers to explore",
    stepsHeading: "Your next step",
    playAgain: "Explore another major",
    // The first verdict whose min the yield reaches is the one shown. Keep them highest first.
    // The best possible accepted run is 92.
    verdicts: [
      { min: 92, text: "A perfect run. Even the best wafer loses a few chips." },
      { min: 80, text: "A strong run. Most of your chips shipped." },
      { min: 60, text: "A rough run. The wafer shipped, but it cost the fab." },
      { min: 0, text: "The wafer shipped, but the fab lost money on it." }
    ],
    // A step with an empty url shows as plain text.
    nextSteps: [
      { text: "Join SCIS on Instagram: @pacific_scis", url: "https://www.instagram.com/pacific_scis/" },
      { text: "Join the SCIS Discord", url: "https://discord.gg/7s2KJFpPXW" },
      // VERIFY: the program is free for students and this link opens
      { text: "Join the free SEMI University Program for students", url: "https://www.semi.org/en/workforce-development/semi-foundation/university" },
      // VERIFY: the school offers co-op for these majors
      { text: "Ask Pacific's School of Engineering and Computer Science about co-op", url: "" },
      // VERIFY: free student passes are offered for next year's SEMICON West
      { text: "Look for a student pass to next year's SEMICON West", url: "" }
    ]
  }
};
