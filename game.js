// game.js holds the game logic. Every word and number lives in content.js.
// The drawings live in index.html, and style.css makes them move.

// Everything the game remembers during one run.
let game = {
  major: "",      // the major the player picked
  goodChips: 0,   // chips still alive on the wafer
  offSteps: [],   // names of steps that went wrong, like ["deposition"]
  shippedWeak: 0, // weak chips that got through Test
  readings: {},   // the numbers Metrology will show, saved by station id
  startTime: 0,   // when the run started, for the results screen
  station: 0      // which station the player is on, as an index into CONTENT.stations
};

// The timer for pauseTaps, saved so it can be restarted.
let tapTimer = 0;

// Hides every screen, shows the one with this id, and starts it at the top.
function showScreen(id) {
  let screens = document.querySelectorAll(".screen");
  for (let i = 0; i < screens.length; i++) {
    screens[i].classList.remove("active");
  }
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

// Replaces one {blank} in a text from content.js with a value, like {count} with 85.
function fillBlank(text, blankName, value) {
  return text.replace("{" + blankName + "}", value);
}

// Puts the words from content.js onto the start screen, builds the major buttons,
// and wires up every button the game uses. Runs once, when the page loads.
function setUpStartScreen() {
  document.getElementById("start-title").textContent = CONTENT.start.title;
  document.getElementById("start-tagline").textContent = CONTENT.start.tagline;
  document.getElementById("start-intro").textContent = CONTENT.start.intro;
  document.getElementById("start-pick").textContent = CONTENT.start.pickMajor;
  document.getElementById("start-button").textContent = CONTENT.start.startButton;

  // one button per major
  let holder = document.getElementById("major-buttons");
  for (let i = 0; i < CONTENT.majors.length; i++) {
    let button = document.createElement("button");
    button.textContent = CONTENT.majors[i];
    button.className = "major-btn";
    button.onclick = function () { pickMajor(CONTENT.majors[i], button); };
    holder.appendChild(button);
  }

  document.getElementById("start-button").onclick = startRun;
  document.getElementById("begin-button").textContent = CONTENT.briefing.button;
  document.getElementById("begin-button").onclick = beginShift;
  document.getElementById("continue-button").textContent = CONTENT.ui.continueButton;
  document.getElementById("continue-button").onclick = nextStation;
  document.getElementById("play-again-button").textContent = CONTENT.results.playAgain;
  document.getElementById("play-again-button").onclick = resetGame;
  setUpQuizLink("before-quiz", CONTENT.quiz.before);
  setUpQuizLink("after-quiz", CONTENT.quiz.after);
  showNextSteps();
}

// Shows a quiz link, but only if content.js has a web address for it.
function setUpQuizLink(id, quiz) {
  let link = document.getElementById(id);
  if (quiz.url !== "") {
    link.textContent = quiz.text;
    link.href = quiz.url;
    link.classList.remove("hidden");
  }
}

// Lists the next steps from content.js on the results screen. Runs once, at page load.
function showNextSteps() {
  document.getElementById("results-steps-heading").textContent = CONTENT.results.stepsHeading;
  let list = document.getElementById("results-steps");
  for (let i = 0; i < CONTENT.results.nextSteps.length; i++) {
    let step = CONTENT.results.nextSteps[i];
    let row = document.createElement("li");
    if (step.url === "") {
      row.textContent = step.text;
    } else {
      let link = document.createElement("a");
      link.textContent = step.text;
      link.href = step.url;
      link.target = "_blank";
      link.rel = "noopener";
      row.appendChild(link);
    }
    list.appendChild(row);
  }
}

// Remembers the major the player tapped, highlights its button, and unlocks Start.
function pickMajor(major, tappedButton) {
  game.major = major;
  let buttons = document.querySelectorAll(".major-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("selected");
  }
  tappedButton.classList.add("selected");
  document.getElementById("start-pick").classList.add("hidden");
  document.getElementById("start-button").disabled = false;
}

// Resets the wafer and shows the briefing: the customer order and the player's lens.
function startRun() {
  game.goodChips = CONTENT.startChips;
  game.offSteps = [];
  game.shippedWeak = 0;
  game.readings = {};
  game.station = 0;
  let brief = CONTENT.briefing;
  document.getElementById("brief-shift").textContent = brief.shift;
  document.getElementById("brief-title").textContent = brief.title;
  document.getElementById("brief-order-label").textContent = brief.orderLabel;
  document.getElementById("brief-order").textContent = brief.order;
  document.getElementById("brief-lens-label").textContent = fillBlank(brief.lensLabel, "major", game.major);
  document.getElementById("brief-lens").textContent = CONTENT.lenses[game.major].briefing;
  document.getElementById("brief-yield-label").textContent = brief.yieldLabel;
  document.getElementById("brief-yield").textContent = brief.startYield;
  document.getElementById("brief-note").textContent = brief.note;
  showPhoto("brief-photo", "brief-photo-credit", brief.photo);
  showScreen("screen-briefing");
}

// Starts the clock and sends the player to the first station.
function beginShift() {
  game.startTime = Date.now();
  renderStation(game.station);
  showScreen("screen-station");
}

// Fills the station screen with one station's words, drawing, options and job card.
function renderStation(stationIndex) {
  let station = CONTENT.stations[stationIndex];
  // the progress bar fills as stations are finished
  let doneShare = (stationIndex / CONTENT.stations.length) * 100;
  document.getElementById("progress-fill").style.width = doneShare + "%";
  document.getElementById("station-name").textContent = station.name;
  document.getElementById("station-what").textContent = station.what;
  showDrawing(station);
  document.getElementById("station-caption").textContent = station.caption;
  document.getElementById("station-task").textContent = station.task;
  document.getElementById("station-prompt").textContent = station.prompt;
  renderReadings(station);

  // how someone with the player's major sees this step
  let lensLine = fillBlank(CONTENT.briefing.lensLabel, "major", game.major);
  document.getElementById("station-lens").textContent = lensLine + ". " + CONTENT.lenses[game.major][station.id];

  // one button per option
  let holder = document.getElementById("option-buttons");
  holder.innerHTML = "";
  for (let i = 0; i < station.options.length; i++) {
    let button = document.createElement("button");
    button.textContent = station.options[i].label;
    button.className = "option-btn";
    button.onclick = function () { chooseOption(i); };
    holder.appendChild(button);
  }

  // the job card
  document.getElementById("job-heading").textContent = CONTENT.ui.jobCardHeading;
  document.getElementById("job-title").textContent = station.job.title;
  document.getElementById("job-what").textContent = station.job.what;
  document.getElementById("job-majors").textContent = CONTENT.ui.hires + " " + station.job.majors.join(", ");

  // point it out when the player's own major is on the hiring list
  let yours = document.getElementById("job-yours");
  if (station.job.majors.indexOf(game.major) >= 0) {
    yours.textContent = CONTENT.ui.yourMajor;
    yours.classList.remove("hidden");
  } else {
    yours.classList.add("hidden");
  }

  // the companies that build this station's machines
  document.getElementById("station-companies-heading").textContent = CONTENT.companies.heading;
  showCompanies("station-companies", CONTENT.companies[station.id]);

  pauseTaps();

  // show the decision, hide the last station's feedback
  document.getElementById("station-decision").classList.remove("hidden");
  document.getElementById("station-feedback").classList.add("hidden");
}

// Puts one logo per company into the box with this id.
// A company with no logo file shows its name as text.
function showCompanies(holderId, companies) {
  let holder = document.getElementById(holderId);
  holder.innerHTML = "";
  for (let i = 0; i < companies.length; i++) {
    let tile = document.createElement("div");
    tile.className = "logo-tile";
    if (companies[i].logo !== "") {
      let img = document.createElement("img");
      img.src = companies[i].logo;
      img.alt = companies[i].name;
      tile.appendChild(img);
    } else {
      tile.textContent = companies[i].name;
    }
    holder.appendChild(tile);
  }
}

// Puts a real photo, its description and its credit line into one figure.
function showPhoto(imageId, creditId, photo) {
  let image = document.getElementById(imageId);
  image.src = photo.src;
  image.alt = photo.alt;
  document.getElementById(creditId).textContent = photo.credit;
}

// Shows this station's photo and copies its diagram out of index.html, with no choice made yet.
function showDrawing(station) {
  showPhoto("station-photo", "station-photo-credit", station.photo);
  let scene = document.getElementById("station-drawing");
  scene.className = "scene scene-" + station.id;
  scene.removeAttribute("data-choice");
  scene.style.removeProperty("--amount");
  scene.innerHTML = document.getElementById("art-" + station.id).innerHTML;
}

// Tells the drawing which choice was made. style.css does the moving.
function animateChoice(optionIndex) {
  let scene = document.getElementById("station-drawing");
  let option = CONTENT.stations[game.station].options[optionIndex];
  if (option.amount !== undefined) {
    scene.style.setProperty("--amount", option.amount);
  }
  scene.setAttribute("data-choice", optionIndex);
  scene.classList.add("run");
}

// Ignores taps for a moment after a change, so a double tap cannot skip anything.
function pauseTaps() {
  let screen = document.getElementById("screen-station");
  screen.classList.add("settling");
  clearTimeout(tapTimer);
  tapTimer = setTimeout(function () { screen.classList.remove("settling"); }, 450);
}

// Shows one row per check at Metrology, and hides the list at other stations.
function renderReadings(station) {
  let list = document.getElementById("station-readings");
  list.innerHTML = "";
  if (station.id === "metrology") {
    for (let i = 0; i < station.checks.length; i++) {
      let check = station.checks[i];
      let numbers = game.readings[check.id];
      let row = document.createElement("li");
      let label = document.createElement("strong");
      let value = document.createElement("span");
      label.textContent = check.label;
      let line = fillBlank(station.readingLine, "left", numbers[0]);
      line = fillBlank(line, "center", numbers[1]);
      value.textContent = fillBlank(line, "right", numbers[2]);
      row.appendChild(label);
      row.appendChild(value);
      list.appendChild(row);
    }
    list.classList.remove("hidden");
  } else {
    list.classList.add("hidden");
  }
}

// Runs when the player taps an option button. Hands the choice to this station's own function.
function chooseOption(optionIndex) {
  let station = CONTENT.stations[game.station];
  animateChoice(optionIndex);
  if (station.id === "deposition") {
    applyDeposition(optionIndex);
  } else if (station.id === "lithography") {
    applyLithography(optionIndex);
  } else if (station.id === "metrology") {
    applyMetrology(optionIndex);
  } else if (station.id === "etch") {
    applyEtch(optionIndex);
  } else if (station.id === "test") {
    applyTest(optionIndex);
  }
}

// Station 1. Applies the player's deposition choice to the wafer.
function applyDeposition(optionIndex) {
  let option = CONTENT.stations[game.station].options[optionIndex];
  if (option.chipLoss === 0) {
    // the right call: the wafer moves on unharmed
  } else {
    // a wrong call: chips die now, and the step is marked off for later stations
    game.goodChips = game.goodChips - option.chipLoss;
    game.offSteps.push("deposition");
  }
  game.readings.deposition = option.readings;
  showFeedback(option.feedback);
}

// Station 2. Applies the player's exposure choice to the wafer.
function applyLithography(optionIndex) {
  let option = CONTENT.stations[game.station].options[optionIndex];
  if (option.chipLoss === 0) {
    // the right dose: the pattern is the right size
  } else {
    game.goodChips = game.goodChips - option.chipLoss;
    game.offSteps.push("lithography");
  }
  game.readings.lithography = option.readings;
  showFeedback(option.feedback);
}

// Station 3. The result depends on this choice and on whether an earlier step went wrong.
function applyMetrology(optionIndex) {
  let option = CONTENT.stations[game.station].options[optionIndex];
  let outcome;
  if (game.offSteps.length > 0) {
    // something is on the list of mistakes, so this wafer is bad
    outcome = option.ifBad;
  } else {
    // the list is empty, so this wafer is good
    outcome = option.ifGood;
  }
  game.goodChips = game.goodChips + outcome.chipChange;
  if (outcome.approved) {
    document.getElementById("station-drawing").classList.add("approved");
  }
  showFeedback(outcome.feedback);
}

// Station 4. Applies the player's etch time. A mistake here cannot be reworked.
function applyEtch(optionIndex) {
  let option = CONTENT.stations[game.station].options[optionIndex];
  if (option.chipLoss === 0) {
    // the right time: every trench is clean
  } else {
    game.goodChips = game.goodChips - option.chipLoss;
    game.offSteps.push("etch");
  }
  showFeedback(option.feedback);
}

// Station 5. A stricter limit loses good chips. A looser one ships weak chips.
function applyTest(optionIndex) {
  let station = CONTENT.stations[game.station];
  let option = station.options[optionIndex];
  game.goodChips = game.goodChips - station.particleLoss - option.goodLost;
  game.shippedWeak = option.weakShipped;
  showFeedback(option.feedback);
}

// Swaps the decision area for feedback: what the call did, the chip count, and Continue.
function showFeedback(text) {
  let chipsLine = fillBlank(CONTENT.ui.chipsLine, "count", game.goodChips);
  chipsLine = fillBlank(chipsLine, "start", CONTENT.startChips);
  if (CONTENT.stations[game.station].hidesResult) {
    chipsLine = CONTENT.ui.notMeasured; // the damage shows up at Metrology
  }
  document.getElementById("feedback-text").textContent = text;
  document.getElementById("feedback-chips").textContent = chipsLine;
  document.getElementById("station-decision").classList.add("hidden");
  document.getElementById("station-feedback").classList.remove("hidden");
  window.scrollTo(0, 0); // so the player sees the machine run
  pauseTaps();
}

// Moves to the next station, or to the results screen after the last one.
function nextStation() {
  game.station = game.station + 1;
  if (game.station < CONTENT.stations.length) {
    renderStation(game.station);
    showScreen("screen-station");
  } else {
    showResults();
  }
}

// Works out the yield and the run time, then fills and shows the results screen.
function showResults() {
  // yield = good chips / starting chips, as a whole-number percent
  let yieldPercent = Math.round((game.goodChips / CONTENT.startChips) * 100);
  document.getElementById("results-top").textContent = CONTENT.results.topHeading;
  showPhoto("results-photo", "results-photo-credit", CONTENT.results.photo);
  document.getElementById("results-major").textContent = fillBlank(CONTENT.results.majorLine, "major", game.major);
  document.getElementById("results-heading").textContent = CONTENT.results.heading;
  document.getElementById("results-yield-label").textContent = CONTENT.results.yieldLabel;
  document.getElementById("results-yield").textContent = yieldPercent + "%";

  // the first verdict whose minimum the yield reaches is the one shown
  let verdictText = "";
  for (let i = 0; i < CONTENT.results.verdicts.length; i++) {
    if (yieldPercent >= CONTENT.results.verdicts[i].min) {
      verdictText = CONTENT.results.verdicts[i].text;
      break;
    }
  }
  // too many weak chips: the customer sends the order back, whatever the yield
  let maxWeak = CONTENT.stations[CONTENT.stations.length - 1].maxWeak;
  if (game.shippedWeak > maxWeak) {
    document.getElementById("results-heading").textContent = CONTENT.results.rejectedHeading;
    verdictText = CONTENT.results.rejectedVerdict;
  }
  document.getElementById("results-verdict").textContent = verdictText;

  // say so when weak chips got out to customers
  let shipped = document.getElementById("results-shipped");
  if (game.shippedWeak > 0) {
    let shippedText = fillBlank(CONTENT.results.shippedLine, "count", game.shippedWeak);
    shipped.textContent = fillBlank(shippedText, "max", maxWeak);
    shipped.classList.remove("hidden");
  } else {
    shipped.classList.add("hidden");
  }
  showJobsForMajor();

  // the chipmakers that run fabs like this one
  document.getElementById("results-companies-heading").textContent = CONTENT.companies.chipmakersHeading;
  showCompanies("results-companies", CONTENT.companies.chipmakers);
  document.getElementById("logo-note").textContent = CONTENT.companies.note;

  // how long the run took, as minutes and seconds
  let totalSeconds = Math.round((Date.now() - game.startTime) / 1000);
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds - minutes * 60;
  let timeText = minutes + " min " + seconds + " sec";
  document.getElementById("results-time").textContent = fillBlank(CONTENT.results.timeLine, "time", timeText);

  showScreen("screen-results");
}

// Shows up to 3 careers for the player's major. The major's featured job goes first.
function showJobsForMajor() {
  let allJobs = [];
  for (let i = 0; i < CONTENT.stations.length; i++) {
    allJobs.push(CONTENT.stations[i].job);
  }
  for (let i = 0; i < CONTENT.extraJobs.length; i++) {
    allJobs.push(CONTENT.extraJobs[i]);
  }

  // the job numbers that hire this major, featured job first
  let featured = CONTENT.lenses[game.major].featured;
  let picks = [];
  for (let i = 0; i < allJobs.length; i++) {
    if (allJobs[i].majors.indexOf(game.major) >= 0 && allJobs[i].title === featured) {
      picks.push(i);
    }
  }
  for (let i = 0; i < allJobs.length; i++) {
    if (allJobs[i].majors.indexOf(game.major) >= 0 && allJobs[i].title !== featured && picks.length < 3) {
      picks.push(i);
    }
  }

  document.getElementById("results-jobs-heading").textContent = CONTENT.results.jobsHeading;
  let list = document.getElementById("results-jobs");
  list.innerHTML = "";
  for (let p = 0; p < picks.length; p++) {
    let i = picks[p];
    let row = document.createElement("li");
    let label = document.createElement("small");
    let title = document.createElement("strong");
    let what = document.createElement("span");
    if (p === 0) {
      row.className = "featured";
      label.textContent = CONTENT.results.featuredLabel;
    } else {
      label.textContent = CONTENT.results.alsoLabel;
    }
    title.textContent = allJobs[i].title;
    what.textContent = allJobs[i].what;
    row.appendChild(label);
    row.appendChild(title);
    row.appendChild(what);
    // the first jobs in allJobs are the station jobs, so job number i belongs to station i
    if (i < CONTENT.stations.length) {
      let tag = document.createElement("em");
      tag.className = "tag";
      tag.textContent = CONTENT.results.triedLabel + " " + CONTENT.stations[i].name;
      row.appendChild(tag);
    }
    list.appendChild(row);
  }
}

// Sends the player back to the start screen for another run.
function resetGame() {
  showScreen("screen-start");
}

// Fill the screens with words as soon as the page loads.
setUpStartScreen();
