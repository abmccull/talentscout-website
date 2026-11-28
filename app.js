/* ==========================================================================
   TalentScout Marketing Site — Interactive Experiences
   1. Live Touchline Watch Micro-Demo (Focus Tokens, Lenses, Passages, Verdict)
   2. Decade Career-Aging Dossier (Real Documentary Portraits Age 15 -> 35)
   3. Scout's Week Trade-Off Strip (3 Postures)
   4. Navigation, Scroll Reveal & Dispatch Signup
   ========================================================================== */

(function () {
  "use strict";

  // =========================================================================
  // 1. LIVE TOUCHLINE WATCH MICRO-DEMO
  // =========================================================================

  const WATCH_PLAYERS = {
    bramwell: {
      id: "bramwell",
      name: "Callum Bramwell",
      number: "#8",
      age: 15,
      role: "East Midlands Schools · Left-footed Deep Playmaker",
      positions: [
        { left: "47%", top: "54%" },
        { left: "56%", top: "48%" },
        { left: "63%", top: "42%" },
      ],
      baseRanges: [
        { attr: "First Touch", low: 8, high: 16, sharpLow: 13, sharpHigh: 15, lens: "technical" },
        { attr: "Composure", low: 7, high: 16, sharpLow: 14, sharpHigh: 16, lens: "mental" },
        { attr: "Anticipation", low: 8, high: 17, sharpLow: 15, sharpHigh: 17, lens: "tactical" },
        { attr: "Acceleration", low: 6, high: 14, sharpLow: 9, sharpHigh: 11, lens: "physical" },
      ],
      cues: {
        1: {
          focused: {
            technical: "Drops between the centre-backs, cushions a bouncing pass on his instep in driving rain, and switches play left-footed on the second touch.",
            mental: "Scans twice over his right shoulder before the ball leaves the keeper’s boot—completely unbothered by two older pressers closing him down.",
            physical: "Still slight through the shoulders and loses an early fifty-fifty duel, though his recovery stride keeps him in the lane.",
            tactical: "Waves his full-back high to open a central passing channel before receiving—organising teammates two years older than him.",
          },
          unfocused: "Midfield #8 moved tidily in build-up, though your angle from the far touchline missed his first touch.",
        },
        2: {
          focused: {
            technical: "Disguises a weighted reverse ball through a narrow seam in midfield, killing the spin on the wet turf.",
            mental: "After giving away a sloppy pass on 38’, immediately demands the ball back on the next throw-in—zero hiding.",
            physical: "Outpaced over twenty yards on the counter; clearly relies on early positioning rather than recovery speed.",
            tactical: "Reads the opposition’s pressing trigger early and steps three yards deeper to give his defence an automatic out-ball.",
          },
          unfocused: "Brief glimpse of #8 breaking the first line during transition—too far off your current lens to grade cleanly.",
        },
        3: {
          focused: {
            technical: "Clips a delicate half-volleyed pass into the runner’s stride with his weaker right foot under late pressure.",
            mental: "Slows a frantic final ten minutes all by himself—draws a foul on the edge of the box when teammates rush.",
            physical: "Legs noticeably heavy after 75 minutes on sodden grass; stamina ceiling will need a full academy programme.",
            tactical: "Directs the press from the centre circle to seal off the opposition’s transition route for the final five minutes.",
          },
          unfocused: "#8 stayed involved late on, but without dedicated focus you only logged a rough impression of his work rate.",
        },
      },
      verdicts: {
        monitor: {
          strong: "Measured call. With solid notes on his brain and composure, waiting risks losing him—a rival academy scout was standing ten yards down the rail.",
          weak: "Disciplined restraint. You kept your powder dry instead of bluffing on thin evidence—schedule a follow-up in a tougher U18 fixture.",
        },
        trial: {
          strong: "Well-calibrated recommendation. Your flagged cues back an academy trial where his slight frame can be stress-tested against older tempo.",
          weak: "Slightly ahead of your evidence. The academy director asks why you didn’t test his physical resilience before booking a trial slot.",
        },
        tablePound: {
          strong: "Bold, memorable call. You have enough crisp evidence to fight for him—though pounding the table at 15 puts your credibility on the line if he stalls physically.",
          weak: "Overclaimed. Pounding the table on blurry ranges raises eyebrows in the recruitment room—one shaky trial session will cost you trust.",
        },
      },
    },
    delgado: {
      id: "delgado",
      name: "Mateo Delgado",
      number: "#11",
      age: 16,
      role: "South London Cage Circuit · Direct Inverted Winger",
      positions: [
        { left: "71%", top: "27%" },
        { left: "79%", top: "22%" },
        { left: "84%", top: "36%" },
      ],
      baseRanges: [
        { attr: "Dribbling", low: 9, high: 18, sharpLow: 15, sharpHigh: 17, lens: "technical" },
        { attr: "Decisions", low: 5, high: 15, sharpLow: 7, sharpHigh: 10, lens: "mental" },
        { attr: "Off the Ball", low: 6, high: 14, sharpLow: 8, sharpHigh: 10, lens: "tactical" },
        { attr: "Acceleration", low: 10, high: 18, sharpLow: 15, sharpHigh: 17, lens: "physical" },
      ],
      cues: {
        1: {
          focused: {
            technical: "Beats two defenders in a telephone box with an effortless drop of the shoulder—electric close control on wet grass.",
            mental: "Head stays glued to the ball after beating his man; misses an unmarked teammate square in the box.",
            physical: "Explosive first five yards leaves the left-back trailing immediately.",
            tactical: "Stays planted wide on the chalk when possession turns over—leaves his full-back exposed two-versus-one.",
          },
          unfocused: "Flashy burst down the right flank from #11 drew noise from the parents’ touchline, though the end product was obscured.",
        },
        2: {
          focused: {
            technical: "Sells a stepover and cuts onto his left with venom—stings the keeper’s palms from twenty-two yards.",
            mental: "Visibly throws his hands up when not passed to, then strolls back from an offside position.",
            physical: "Repeats a forty-yard sprint with effortless stride length—clearly the sharpest athlete on the pitch.",
            tactical: "Drifts into crowded central lanes already occupied by his striker instead of stretching the back four.",
          },
          unfocused: "#11 produced another eye-catching carry, though you couldn’t tell whether the final pass was poor decision-making or a slip.",
        },
        3: {
          focused: {
            technical: "Clean nutmeg near the corner flag, followed by an overhit cross straight out for a goal kick.",
            mental: "Forces a low-percentage shot from a tight angle while chasing a highlight—decision-making under pressure is a real red flag.",
            physical: "Still bursting past tired legs in the 82nd minute—raw physical ceiling is obvious.",
            tactical: "Never checks inside to help protect a one-goal lead; coaching receptivity will decide his career.",
          },
          unfocused: "Lots of flair from #11 in the closing spell, but your notes still lack clarity on his decision-making and off-ball habits.",
        },
      },
      verdicts: {
        monitor: {
          strong: "Sharp, mature scout’s eye. You separated blinding pace from weak decision-making—worth tracking without burning credibility early.",
          weak: "Sensible caution. Highlight-reel wingers are the oldest trap in youth scouting; gather a mental/tactical read before committing.",
        },
        trial: {
          strong: "Fair conditional pitch—as long as your notes explicitly flag the decision-making and defensive work-rate risks for the academy coaches.",
          weak: "Risky trial invite. Without examining his mental or tactical lens, you may be pitching pure flair to a room that hates passengers.",
        },
        tablePound: {
          strong: "High-wire gamble. Even with clear eyes on his athletic ceiling, pounding the table despite his decision-making red flags could haunt your ledger.",
          weak: "Classic touchline trap! You pounded the table off highlight-reel pace without testing his decision-making—expect awkward questions next season.",
        },
      },
    },
    mensah: {
      id: "mensah",
      name: "Kwame Mensah",
      number: "#5",
      age: 16,
      role: "Northern District U18 · Ball-Playing Centre-Back",
      positions: [
        { left: "25%", top: "64%" },
        { left: "32%", top: "58%" },
        { left: "22%", top: "49%" },
      ],
      baseRanges: [
        { attr: "Passing", low: 7, high: 15, sharpLow: 12, sharpHigh: 14, lens: "technical" },
        { attr: "Concentration", low: 8, high: 16, sharpLow: 14, sharpHigh: 16, lens: "mental" },
        { attr: "Positioning", low: 8, high: 17, sharpLow: 14, sharpHigh: 16, lens: "tactical" },
        { attr: "Strength", low: 9, high: 17, sharpLow: 14, sharpHigh: 16, lens: "physical" },
      ],
      cues: {
        1: {
          focused: {
            technical: "Punches a crisp low pass straight through the press into midfield rather than lumping it down the line.",
            mental: "Constantly talking to his full-backs, pointing out runners before danger even forms.",
            physical: "Tall, balanced, and wins two clean aerial clearances without leaning into the striker.",
            tactical: "Holds the offside line calmly while his defensive partner drops three yards too deep.",
          },
          unfocused: "#5 cleared his lines without drama—easy to overlook a quiet defender when your eye is higher up the pitch.",
        },
        2: {
          focused: {
            technical: "Comfortable opening his body onto either foot when pressed inside his own six-yard box.",
            mental: "Recovers cleanly after a teammate’s slip—zero panic, shepherds the winger onto his weaker foot.",
            physical: "Matches a quick counter-attacking winger shoulder-to-shoulder and comes away cleanly with the ball.",
            tactical: "Steps into midfield at the exact moment the opposition ten receives with his back to goal.",
          },
          unfocused: "Solid defensive block from #5 during a messy transition, though too fleeting to narrow his attribute ranges.",
        },
        3: {
          focused: {
            technical: "Switches play forty yards diagonally with minimal backlift to launch a late break.",
            mental: "Commands the penalty area during three consecutive corners in the 88th minute—natural captain’s calm.",
            physical: "Dominates the back post aerially despite heavy legs all around him.",
            tactical: "Adjusts his body angle half a second before every cross—never once caught ball-watching.",
          },
          unfocused: "Quiet, error-free closing spell from #5—the exact kind of defender scouts miss when chasing scorers.",
        },
      },
      verdicts: {
        monitor: {
          strong: "Conservative call. Quiet centre-backs rarely stay cheap for long once academy scouts catch their composure.",
          weak: "Understandable—you barely focused him, so logging a monitor note avoids pretending you saw more than you did.",
        },
        trial: {
          strong: "Spot-on recruitment room pitch. Your concrete evidence on his positioning, aerial command, and calm passing makes an easy sell.",
          weak: "Promising hunch, light dossier. Academy directors will want one more focused look at his defensive reading under pressure.",
        },
        tablePound: {
          strong: "Statement scouting call. Backed by sharp evidence across passages, pounding the table on a composed 16-year-old ball-playing CB is how reputations are made.",
          weak: "Too bold for the notebook. You haven’t logged enough sharp focus on #5 to justify staking your full credibility yet.",
        },
      },
    },
  };

  const PASSAGES = [
    {
      num: 1,
      badge: "PASSAGE 1 / 3 · BUILD-UP",
      narration: "<strong>14’ — Build-up under press:</strong> Heavy rain slows the near flank. Click a prospect, pick a lens, and optionally lock focus before moving to Passage 2.",
      path: "M 160 256 Q 245 204 302 216 T 454 112",
    },
    {
      num: 2,
      badge: "PASSAGE 2 / 3 · TRANSITION",
      narration: "<strong>43’ — Broken midfield transition:</strong> Tempo spikes before half-time. Focused cues sharpen confidence ranges—flag decisive moments for your dossier.",
      path: "M 206 232 Q 305 186 360 192 T 505 88",
    },
    {
      num: 3,
      badge: "PASSAGE 3 / 3 · LATE PRESSURE",
      narration: "<strong>81’ — Heavy legs, one-goal margin:</strong> Fatigue exposes real habits. Flag your strongest cue, then file your call in the recruitment room.",
      path: "M 142 196 Q 275 162 404 168 T 536 144",
    },
  ];

  const watchState = {
    selectedPlayer: "bramwell",
    selectedLens: "technical",
    passage: 1,
    tokensLeft: 2,
    lockedPassages: {}, // passageNum -> { playerId, lens }
    sharpened: {
      bramwell: new Set(),
      delgado: new Set(),
      mensah: new Set(),
    },
    flaggedIds: new Set(),
    verdictChosen: null,
  };

  function getWatchDom() {
    return {
      phaseBadge: document.getElementById("watch-phase-badge"),
      tokenPips: document.getElementById("watch-token-pips"),
      tokenText: document.getElementById("watch-token-text"),
      passLine: document.getElementById("watch-pass-line"),
      narration: document.getElementById("watch-scene-narration"),
      selectedHint: document.getElementById("watch-selected-hint"),
      readPlayerName: document.getElementById("read-player-name"),
      readPlayerRole: document.getElementById("read-player-role"),
      readClarityBadge: document.getElementById("read-clarity-badge"),
      rangeBars: document.getElementById("watch-range-bars"),
      cueList: document.getElementById("watch-cue-list"),
      flaggedCount: document.getElementById("watch-flagged-count"),
      verdictBox: document.getElementById("watch-verdict-box"),
      verdictPlayerName: document.getElementById("verdict-player-name"),
      verdictResult: document.getElementById("watch-verdict-result"),
      footerStatus: document.getElementById("watch-footer-status"),
      lockBtn: document.getElementById("watch-lock-focus-btn"),
      nextBtn: document.getElementById("watch-next-phase-btn"),
      resetBtn: document.getElementById("watch-reset-btn"),
    };
  }

  function renderWatch() {
    const dom = getWatchDom();
    if (!dom.phaseBadge) return;

    const pInfo = PASSAGES[watchState.passage - 1];
    const player = WATCH_PLAYERS[watchState.selectedPlayer];
    const sharpSet = watchState.sharpened[player.id];
    const isCurrentPassageLocked = Boolean(watchState.lockedPassages[watchState.passage]);

    // Header & tokens
    dom.phaseBadge.textContent = pInfo.badge;
    dom.passLine.setAttribute("d", pInfo.path);
    dom.narration.innerHTML = pInfo.narration;

    dom.tokenPips.innerHTML = [0, 1]
      .map((i) => `<span class="token-pip${i >= watchState.tokensLeft ? " is-spent" : ""}"></span>`)
      .join("");
    dom.tokenText.textContent = `${watchState.tokensLeft} left`;

    // Update marker positions & selected state
    document.querySelectorAll(".pitch-marker").forEach((btn) => {
      const pid = btn.getAttribute("data-player");
      const pd = WATCH_PLAYERS[pid];
      const pos = pd.positions[watchState.passage - 1];
      btn.style.left = pos.left;
      btn.style.top = pos.top;
      btn.setAttribute("aria-pressed", String(pid === watchState.selectedPlayer));
      btn.classList.toggle("has-moment", watchState.sharpened[pid].size > 0 || pid === "bramwell");
    });

    // Update lens buttons
    document.querySelectorAll(".lens-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lens") === watchState.selectedLens));
    });

    dom.selectedHint.textContent = `Target: ${player.name} (${player.number}, ${player.age})`;
    dom.readPlayerName.textContent = `${player.name} · Age ${player.age}`;
    dom.readPlayerRole.textContent = player.role;

    const sharpCount = sharpSet.size;
    const confidence = Math.min(82, 28 + sharpCount * 24 + (watchState.passage - 1) * 5);
    if (sharpCount >= 2) {
      dom.readClarityBadge.textContent = `SHARP EVIDENCE · ${confidence}% CONF`;
      dom.readClarityBadge.className = "clarity-badge clarity-badge--sharp";
    } else if (sharpCount === 1) {
      dom.readClarityBadge.textContent = `NARROWING · ${confidence}% CONF`;
      dom.readClarityBadge.className = "clarity-badge clarity-badge--flagged";
    } else {
      dom.readClarityBadge.textContent = `PROVISIONAL · ${confidence}% CONF`;
      dom.readClarityBadge.className = "clarity-badge clarity-badge--fuzzy";
    }

    // Attribute range bars
    dom.rangeBars.innerHTML = player.baseRanges
      .map((row) => {
        const isSharp = sharpSet.has(row.lens);
        const low = isSharp ? row.sharpLow : row.low;
        const high = isSharp ? row.sharpHigh : row.high;
        const leftPct = ((low - 1) / 19) * 100;
        const widthPct = Math.max(8, ((high - low + 1) / 19) * 100);
        return `
          <div class="range-row">
            <span class="range-row__label">${row.attr}</span>
            <div class="range-track" aria-hidden="true">
              <div class="range-band${isSharp ? " is-sharp" : ""}" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div>
            </div>
            <span class="range-row__num">${low}–${high} / 20</span>
          </div>
        `;
      })
      .join("");

    // Render observed cues up to current passage
    const cueCards = [];
    for (let p = 1; p <= watchState.passage; p++) {
      const lock = watchState.lockedPassages[p];
      const cueId = `${player.id}-p${p}`;
      const isFocusedOnThisPlayer = lock && lock.playerId === player.id;
      const lensLabel = isFocusedOnThisPlayer
        ? `${lock.lens.toUpperCase()} FOCUS`
        : "PERIPHERAL GLIMPSE";
      const text = isFocusedOnThisPlayer
        ? player.cues[p].focused[lock.lens]
        : player.cues[p].unfocused;
      const flagged = watchState.flaggedIds.has(cueId);

      cueCards.push(`
        <div class="cue-item${flagged ? " is-flagged" : ""}">
          <div class="cue-item__top">
            <span class="mono-meta" style="color:${isFocusedOnThisPlayer ? "var(--sage)" : "var(--ink-faint)"}">
              P${p} · ${lensLabel}
            </span>
            <button
              type="button"
              class="btn btn--ghost btn--sm"
              style="min-height: 30px; padding: 0.2rem 0.6rem; font-size: 0.76rem;"
              data-flag-cue="${cueId}"
              aria-pressed="${String(flagged)}"
            >
              ${flagged ? "Flagged ✓" : "Flag Moment"}
            </button>
          </div>
          <p class="cue-item__text">${text}</p>
        </div>
      `);
    }
    dom.cueList.innerHTML = cueCards.join("");

    const flagCount = watchState.flaggedIds.size;
    dom.flaggedCount.textContent = `${flagCount} ${flagCount === 1 ? "moment" : "moments"} flagged`;

    // Footer button states
    dom.lockBtn.disabled = watchState.tokensLeft <= 0 || isCurrentPassageLocked;
    dom.lockBtn.textContent = isCurrentPassageLocked
      ? "Focus Locked for This Passage ✓"
      : watchState.tokensLeft > 0
        ? `Lock Focus on ${player.number} (${watchState.selectedLens})`
        : "No Focus Tokens Left";

    if (watchState.passage < 3) {
      dom.nextBtn.hidden = false;
      dom.nextBtn.textContent = `Next Passage (${watchState.passage + 1} / 3) →`;
      dom.verdictBox.hidden = true;
      dom.footerStatus.textContent = isCurrentPassageLocked
        ? "Focus locked — range tightened for this lens. Flag the cue or advance to the next passage."
        : "Choose a prospect & lens to spend a focus token, or move on to save tokens for late pressure.";
    } else {
      dom.nextBtn.hidden = true;
      dom.verdictBox.hidden = false;
      dom.verdictPlayerName.textContent = player.name;
      dom.footerStatus.textContent = "Full-time whistle. Choose a recommendation above to see how the room reads your dossier.";
      if (watchState.verdictChosen) {
        const hasStrongEvidence = sharpCount >= 1 && flagCount >= 1;
        const outcome = player.verdicts[watchState.verdictChosen][hasStrongEvidence ? "strong" : "weak"];
        dom.verdictResult.hidden = false;
        dom.verdictResult.innerHTML = `<strong style="color: var(--amber);">Recruitment Room Response:</strong> ${outcome}`;
      } else {
        dom.verdictResult.hidden = true;
      }
    }
  }

  function initWatchDemo() {
    const workbench = document.getElementById("watch-workbench");
    if (!workbench) return;

    workbench.addEventListener("click", (event) => {
      const target = event.target.closest("button");
      if (!target) return;

      const playerId = target.getAttribute("data-player");
      if (playerId && WATCH_PLAYERS[playerId]) {
        watchState.selectedPlayer = playerId;
        watchState.verdictChosen = null;
        renderWatch();
        return;
      }

      const lens = target.getAttribute("data-lens");
      if (lens) {
        watchState.selectedLens = lens;
        renderWatch();
        return;
      }

      const flagCueId = target.getAttribute("data-flag-cue");
      if (flagCueId) {
        if (watchState.flaggedIds.has(flagCueId)) {
          watchState.flaggedIds.delete(flagCueId);
        } else {
          watchState.flaggedIds.add(flagCueId);
        }
        renderWatch();
        return;
      }

      const verdict = target.getAttribute("data-verdict");
      if (verdict) {
        watchState.verdictChosen = verdict;
        renderWatch();
        return;
      }
    });

    document.getElementById("watch-lock-focus-btn")?.addEventListener("click", () => {
      if (watchState.tokensLeft <= 0 || watchState.lockedPassages[watchState.passage]) return;
      watchState.tokensLeft -= 1;
      watchState.lockedPassages[watchState.passage] = {
        playerId: watchState.selectedPlayer,
        lens: watchState.selectedLens,
      };
      watchState.sharpened[watchState.selectedPlayer].add(watchState.selectedLens);
      renderWatch();
    });

    document.getElementById("watch-next-phase-btn")?.addEventListener("click", () => {
      if (watchState.passage < 3) {
        watchState.passage += 1;
        renderWatch();
      }
    });

    document.getElementById("watch-reset-btn")?.addEventListener("click", () => {
      watchState.selectedPlayer = "bramwell";
      watchState.selectedLens = "technical";
      watchState.passage = 1;
      watchState.tokensLeft = 2;
      watchState.lockedPassages = {};
      watchState.sharpened.bramwell.clear();
      watchState.sharpened.delgado.clear();
      watchState.sharpened.mensah.clear();
      watchState.flaggedIds.clear();
      watchState.verdictChosen = null;
      renderWatch();
    });

    renderWatch();
  }

  // =========================================================================
  // 2. INTERACTIVE DECADE CAREER-AGING DOSSIER
  // =========================================================================

  const AGES = [15, 18, 22, 27, 35];

  const DOSSIERS = {
    alder: {
      name: "Callum Bramwell",
      subline: "Central Midfielder · English · First seen Week 4, Season 1",
      originalCall: "Invite for Trial",
      originalNote: "“Undersized for U18 physicality and loses early duels, yet scans twice before every touch. Back the brain—give him two winters in an academy gym before judging the ceiling.”",
      chapters: [
        {
          age: 15, season: "Season 1 · Grassroots",
          club: "Northgate Schools U18", tier: "County Schools", rep: "Pending",
          pillText: "CASE OPEN · TRIAL INVITED", pillClass: "ledger-pill--pending",
          heading: "Age 15 — Rainy Touchline Discovery",
          body: "Two rival scouts left at half-time after he was brushed off the ball twice. You stayed for the final fifteen minutes, logged his pre-receive scanning, and pitched a conditional academy trial.",
        },
        {
          age: 18, season: "Season 4 · Academy Scholarship",
          club: "Midlands Athletic U21", tier: "Second Division Academy", rep: "+4 Rep (Placed)",
          pillText: "PLACED · DEVELOPING", pillClass: "ledger-pill--pending",
          heading: "Age 18 — Quiet Scholarship Growth",
          body: "Signed on a modest youth fee. Still not starting senior fixtures, and an assistant coach doubts his recovery pace—your placement looks decent, not spectacular.",
        },
        {
          age: 22, season: "Season 8 · Loan Breakthrough",
          club: "Harbour Town FC (Loan)", tier: "Second Division", rep: "+9 Rep",
          pillText: "TRAJECTORY RISING", pillClass: "ledger-pill--vindicated",
          heading: "Age 22 — Late-Bloomer Breakthrough",
          body: "A loan move into senior football transforms his tempo. Leads the division in progressive passes under press; top-flight clubs begin asking who filed the first dossier.",
        },
        {
          age: 27, season: "Season 13 · Top-Flight Peak",
          club: "Westbridge United", tier: "First Division", rep: "+16 Rep · Vindicated",
          pillText: "VINDICATED CALL", pillClass: "ledger-pill--vindicated",
          heading: "Age 27 — £28M Move & Senior Honours",
          body: "Captains a top-flight midfield after a £28M transfer. Your old yellowed Season 1 notebook entry surfaces in your Career Ledger—opening doors at elite recruitment rooms.",
        },
        {
          age: 35, season: "Season 21 · Veteran Legacy",
          club: "Westbridge United (Club Captain)", tier: "First Division · 410 Apps", rep: "Hall of Fame Entry",
          pillText: "CAREER DEFINING HIT", pillClass: "ledger-pill--vindicated",
          heading: "Age 35 — The Report Everyone Quotes",
          body: "Over four hundred top-division appearances later, Bramwell remains the benchmark on your CV—proof that backing evidence over early physicality beats the market.",
        },
      ],
    },
    cedar: {
      name: "Mateo Delgado",
      subline: "Inverted Winger · English / Colombian · First seen Week 11, Season 2",
      originalCall: "Table-Pound",
      originalNote: "“Untouchable acceleration off the mark in South London cage football. Beats three men effortlessly—must sign immediately before bigger clubs notice.”",
      chapters: [
        {
          age: 15, season: "Season 2 · Cage Football",
          club: "Southbank Street XI", tier: "Unattached Youth", rep: "Pending",
          pillText: "TABLE-POUND FILED", pillClass: "ledger-pill--pending",
          heading: "Age 15 — Seduced by Raw Speed",
          body: "Electric in tight concrete games. Under rival pressure, you skipped a second eleven-a-side tactical watch and pounded the table on a single explosive viewing.",
        },
        {
          age: 18, season: "Season 5 · Early Hype",
          club: "Thames Valley FC U21", tier: "First Division Academy", rep: "+3 Rep (Signed)",
          pillText: "HIGH EXPECTATIONS", pillClass: "ledger-pill--pending",
          heading: "Age 18 — Highlight Clips, Frustrated Coaches",
          body: "Academy staff praise his dribbling in clips, yet note he repeatedly ignores defensive triggers and holds the ball too long in structured matches.",
        },
        {
          age: 22, season: "Season 9 · Stalled Loans",
          club: "Brampton Rovers (3rd Loan)", tier: "Third Division", rep: "-8 Rep · Overclaimed",
          pillText: "OVERCLAIMED CONVICTION", pillClass: "ledger-pill--overclaimed",
          heading: "Age 22 — Released After Three Loans",
          body: "Once defenders match his pace, the missing decision-making becomes fatal. Thames Valley’s academy director remembers your Table-Pound—your access cools for two seasons.",
        },
        {
          age: 27, season: "Season 14 · Journeyman",
          club: "Eastport Albion", tier: "Fourth Division", rep: "-8 Rep Logged",
          pillText: "CAUTIONARY LESSON", pillClass: "ledger-pill--overclaimed",
          heading: "Age 27 — Honest Lower-League Career",
          body: "Still a lively lower-division winger on his day, never the top-flight starter you staked your name on. Your calibration dashboard flags an overconfidence bias on pacey wingers.",
        },
        {
          age: 35, season: "Season 22 · Closing Chapter",
          club: "Non-League Player-Coach", tier: "Regional Semi-Pro", rep: "Permanent Ledger Note",
          pillText: "MISREAD CEILING", pillClass: "ledger-pill--overclaimed",
          heading: "Age 35 — The Call That Made You Better",
          body: "The miss stays on your permanent record forever—not as a game-over screen, but as the season you learned never to pound the table without testing decision-making under pressure.",
        },
      ],
    },
    basalt: {
      name: "Kwame Mensah",
      subline: "Ball-Playing Centre-Back · English / Ghanaian · First seen Week 19, Season 1",
      originalCall: "Passed On",
      originalNote: "“Calm and tidy in a quiet 0–0 district trial, nothing flashy enough to bump ahead of three attacking cases on this week’s strip. Pass for now.”",
      chapters: [
        {
          age: 15, season: "Season 1 · District Trial",
          club: "Yorkshire District U18", tier: "Regional Youth", rep: "No Fee",
          pillText: "PASSED ON", pillClass: "ledger-pill--missed",
          heading: "Age 15 — Overlooked for Flashier Names",
          body: "You spent your final focus token on a striker who scored twice and filed a quick Pass on the quiet number five who never made a single mistake.",
        },
        {
          age: 18, season: "Season 4 · Rival Placement",
          club: "Tyne Valley FC", tier: "Second Division", rep: "Rival Credit",
          pillText: "SIGNED BY RIVAL SCOUT", pillClass: "ledger-pill--missed",
          heading: "Age 18 — Someone Else Kept Watching",
          body: "A rival scout who sat two rows behind you takes Mensah to Tyne Valley on a free scholarship. By November he is already training with the senior squad.",
        },
        {
          age: 22, season: "Season 8 · Breakout Starter",
          club: "Tyne Valley FC", tier: "First Division (Promoted)", rep: "Missed Opportunity",
          pillText: "THE ONE THAT GOT AWAY", pillClass: "ledger-pill--missed",
          heading: "Age 22 — Promotion Anchor",
          body: "Starts thirty-six matches as Tyne Valley win promotion, topping the league in aerial duels and line-breaking passes from deep.",
        },
        {
          age: 27, season: "Season 13 · Continental Move",
          club: "FC Nordhafen", tier: "Continental Top Flight", rep: "£38M Transfer",
          pillText: "MISSED CALL · £38M", pillClass: "ledger-pill--missed",
          heading: "Age 27 — £38M Headline Transfer",
          body: "Your inbox surfaces your old Season 1 Pass note the morning his £38M move clears. Nobody fires you for a pass—only you know how close you were.",
        },
        {
          age: 35, season: "Season 21 · Decorated Veteran",
          club: "FC Nordhafen (3× Title Winner)", tier: "Continental Top Flight", rep: "Archived Regret",
          pillText: "PERMANENT REMINDER", pillClass: "ledger-pill--missed",
          heading: "Age 35 — Why You Stay the Full Ninety",
          body: "Three league medals and a decade at the top—living proof inside your Career Archive that quiet defenders rarely shout for your attention.",
        },
      ],
    },
  };

  let activeDossierKey = "alder";
  let activeAgeIndex = 0;

  function renderDossier() {
    const d = DOSSIERS[activeDossierKey];
    const ch = d.chapters[activeAgeIndex];
    const age = AGES[activeAgeIndex];

    const img = document.getElementById("dossier-portrait-img");
    if (!img) return;

    img.src = `assets/portraits/${activeDossierKey}-${age}.webp`;
    img.alt = `Documentary portrait of ${d.name} at age ${age}`;

    document.getElementById("dossier-age-stamp").textContent = `AGE ${ch.age} · ${ch.season.split(" · ")[0].toUpperCase()}`;
    document.getElementById("dossier-club").textContent = ch.club;
    document.getElementById("dossier-call").textContent = d.originalCall;
    document.getElementById("dossier-tier").textContent = ch.tier;
    document.getElementById("dossier-rep").textContent = ch.rep;
    document.getElementById("dossier-name").textContent = d.name;
    document.getElementById("dossier-subline").textContent = d.subline;

    const pill = document.getElementById("dossier-ledger-pill");
    pill.textContent = ch.pillText;
    pill.className = `ledger-pill ${ch.pillClass}`;

    document.getElementById("dossier-original-note").textContent = d.originalNote;
    document.getElementById("dossier-chapter-heading").textContent = ch.heading;
    document.getElementById("dossier-chapter-body").textContent = ch.body;
    document.getElementById("dossier-season-label").textContent = ch.season;

    const slider = document.getElementById("dossier-age-slider");
    if (slider) slider.value = String(activeAgeIndex);

    document.querySelectorAll(".dossier-tab").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.getAttribute("data-dossier") === activeDossierKey));
    });

    document.querySelectorAll(".age-stop").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(Number(btn.getAttribute("data-age-idx")) === activeAgeIndex));
    });
  }

  function initDossierDemo() {
    document.querySelectorAll(".dossier-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeDossierKey = tab.getAttribute("data-dossier") || "alder";
        activeAgeIndex = 0;
        renderDossier();
      });
    });

    document.querySelectorAll(".age-stop").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAgeIndex = Number(btn.getAttribute("data-age-idx"));
        renderDossier();
      });
    });

    document.getElementById("dossier-age-slider")?.addEventListener("input", (event) => {
      activeAgeIndex = Number(event.target.value);
      renderDossier();
    });

    renderDossier();
  }

  // =========================================================================
  // 3. INTERACTIVE SCOUT'S WEEK TRADE-OFF STRIP
  // =========================================================================

  const WEEK_POSTURES = {
    hunter: {
      days: [
        { day: "MON", act: "Street Cage Watch", cost: "1 day · +4 fatigue", kind: "field" },
        { day: "TUE", act: "County School Match", cost: "2 days · +8 fatigue", kind: "field" },
        { day: "WED", act: "County School Match", cost: "Travel & notes", kind: "field" },
        { day: "THU", act: "Youth Coach Coffee", cost: "1 day · Trust +6", kind: "network" },
        { day: "FRI", act: "Grassroots Cup", cost: "2 days · +10 fatigue", kind: "field" },
        { day: "SAT", act: "Grassroots Cup", cost: "Finals watch", kind: "field" },
        { day: "SUN", act: "Recovery & Logs", cost: "-10 fatigue", kind: "rest" },
      ],
      gain: "High discovery volume (4–6 new names uncovered across unattached pitches) and warmer local coach access.",
      cost: "Zero desk days for filing formal reports—your sharpest leads sit unfiled while rivals circle.",
      pressure: "Fatigue 62% (Manageable) · Runway spend £145 · Rival heat rising on existing open cases.",
    },
    verifier: {
      days: [
        { day: "MON", act: "Video Clip Review", cost: "1 day · +4 fatigue", kind: "desk" },
        { day: "TUE", act: "Academy Trial Follow-Up", cost: "2 days · +8 fatigue", kind: "field" },
        { day: "WED", act: "Academy Trial Follow-Up", cost: "Second look", kind: "field" },
        { day: "THU", act: "Parent & Coach Meeting", cost: "1 day · Character", kind: "network" },
        { day: "FRI", act: "Case Prep & Report", cost: "1 day · +5 fatigue", kind: "desk" },
        { day: "SAT", act: "Brief Delivery", cost: "1 day · Director room", kind: "desk" },
        { day: "SUN", act: "Full Rest", cost: "-14 fatigue", kind: "rest" },
      ],
      gain: "Bulletproof multi-context dossier with narrowed confidence bands, verified character notes, and strong director credibility.",
      cost: "Zero fresh discoveries this week—an expiring regional tournament 60 miles north goes completely unseen.",
      pressure: "Fatigue 38% (Sharp eye) · Runway spend £110 · High conversion chance on your flagship prospect.",
    },
    hustler: {
      days: [
        { day: "MON", act: "Regional Youth Cup", cost: "2 days · +12 fatigue", kind: "field" },
        { day: "TUE", act: "Regional Youth Cup", cost: "Knockout rounds", kind: "field" },
        { day: "WED", act: "Agent Phone Blitz", cost: "1 day · +5 fatigue", kind: "network" },
        { day: "THU", act: "Late-Night Report Draft", cost: "1 day · +7 fatigue", kind: "desk" },
        { day: "FRI", act: "Second Report Filing", cost: "1 day · +7 fatigue", kind: "desk" },
        { day: "SAT", act: "Floodlit Trial Watch", cost: "1 day · +8 fatigue", kind: "field" },
        { day: "SUN", act: "Train Travel South", cost: "No rest · +6 fatigue", kind: "field" },
      ],
      gain: "Beats two rival scouts to a closing academy brief window and keeps cashflow moving with back-to-back filings.",
      cost: "Severe fatigue (88%) clouds observation accuracy next week—raising the risk of misreading a tired prospect.",
      pressure: "Fatigue 88% (Warning!) · Runway spend £290 · High short-term leverage, brittle long-term judgment.",
    },
  };

  function renderWeekPosture(postureKey) {
    const data = WEEK_POSTURES[postureKey];
    const grid = document.getElementById("week-strip-grid");
    const metrics = document.getElementById("week-metrics-grid");
    if (!grid || !metrics || !data) return;

    grid.innerHTML = data.days
      .map(
        (d) => `
          <div class="day-slot day-slot--${d.kind}">
            <span class="day-slot__day">${d.day}</span>
            <div>
              <p class="day-slot__act">${d.act}</p>
              <span class="day-slot__cost">${d.cost}</span>
            </div>
          </div>
        `,
      )
      .join("");

    metrics.innerHTML = `
      <div>
        <span class="planner-metric__label" style="color: var(--sage);">What You Gain</span>
        <span class="planner-metric__value">${data.gain}</span>
      </div>
      <div>
        <span class="planner-metric__label" style="color: var(--amber);">What You Give Up</span>
        <span class="planner-metric__value">${data.cost}</span>
      </div>
      <div>
        <span class="planner-metric__label">Weekly Toll</span>
        <span class="planner-metric__value">${data.pressure}</span>
      </div>
    `;

    document.querySelectorAll(".posture-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-posture") === postureKey));
    });
  }

  function initWeekDemo() {
    document.querySelectorAll(".posture-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderWeekPosture(btn.getAttribute("data-posture") || "hunter");
      });
    });
    renderWeekPosture("hunter");
  }

  // =========================================================================
  // 4. MOBILE MENU, SCROLL REVEAL & DISPATCH FORM
  // =========================================================================

  function initNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!menuBtn || !drawer) return;

    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      drawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );

    items.forEach((el) => observer.observe(el));
  }

  // =========================================================================
  // 5. UNIFIED WAITLIST & MARKETING LIST CONTROLLER (5 SYNCHRONIZED FORMS)
  // =========================================================================
  // Plug in any mailing backend (Buttondown, ConvertKit, Formspree, Loops,
  // Mailchimp proxy, or Cloudflare Worker) by setting window.TALENTSCOUT_WAITLIST_ENDPOINT
  // before app.js loads, or replacing DEFAULT_WAITLIST_ENDPOINT below.
  const WAITLIST_STORAGE_KEY = "talentscout_waitlist_v1";
  const DEFAULT_WAITLIST_ENDPOINT =
    typeof window !== "undefined" && /^https?:$/.test(window.location.protocol)
      ? "/api/waitlist"
      : "";

  function readSavedWaitlist() {
    try {
      const raw = window.localStorage.getItem(WAITLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function writeSavedWaitlist(entry) {
    try {
      window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Sandboxed preview iframes may disallow localStorage — fail silently.
    }
  }

  function syncJoinedStateAcrossPage(email) {
    const headerBtn = document.getElementById("nav-waitlist-btn");
    if (headerBtn) {
      headerBtn.textContent = "On the Waitlist ✓";
    }
    document.querySelectorAll("[data-waitlist-form]").forEach((form) => {
      const status = form.querySelector("[data-waitlist-status]");
      if (status && !status.textContent) {
        status.classList.remove("is-error");
        status.textContent = `On the waitlist as ${email} — we’ll email you for Steam launch & playtests.`;
      }
    });
  }

  function initWaitlistSystem() {
    const forms = document.querySelectorAll("[data-waitlist-form]");
    const backdrop = document.getElementById("waitlist-modal-backdrop");
    const closeBtn = document.getElementById("waitlist-modal-close");
    const modalEmail = document.getElementById("modal-waitlist-email");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    let lastTrigger = null;

    function openModal(trigger) {
      if (!backdrop) return;
      lastTrigger = trigger || document.activeElement;
      if (mobileDrawer) {
        mobileDrawer.classList.remove("is-open");
        mobileDrawer.hidden = true;
      }
      if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      modalEmail?.focus();
    }

    function closeModal() {
      if (!backdrop || backdrop.hidden) return;
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll("[data-open-waitlist]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn));
    });

    closeBtn?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop && !backdrop.hidden) {
        event.preventDefault();
        closeModal();
      }
    });

    const existing = readSavedWaitlist();
    if (existing?.email) {
      syncJoinedStateAcrossPage(existing.email);
    }

    forms.forEach((form) => {
      const emailInput = form.querySelector('input[type="email"]');
      const status = form.querySelector("[data-waitlist-status]");
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!emailInput || !status || !submitBtn) return;

      const defaultBtnLabel = submitBtn.textContent.trim();
      const source = form.getAttribute("data-waitlist-form") || "page";

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = emailInput.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

        if (!valid) {
          status.textContent = "Please enter a valid email address so we can send launch & playtest updates.";
          status.classList.add("is-error");
          emailInput.focus();
          return;
        }

        const checkedPrefs = [...form.querySelectorAll('input[name="pref"]:checked')].map((c) => c.value);
        const interests = checkedPrefs.length > 0 ? checkedPrefs : ["launch", "playtest"];
        const honeypot = form.querySelector('input[name="company_url"]');
        const payload = {
          email,
          source,
          interests,
          company_url: honeypot ? honeypot.value : "",
          submittedAt: new Date().toISOString(),
        };

        const endpoint =
          (typeof window.TALENTSCOUT_WAITLIST_ENDPOINT === "string" && window.TALENTSCOUT_WAITLIST_ENDPOINT)
          || DEFAULT_WAITLIST_ENDPOINT;

        submitBtn.disabled = true;
        submitBtn.textContent = "Saving…";

        try {
          let alreadySubscribed = false;
          if (endpoint) {
            const res = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify(payload),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
              throw new Error(data.error || `Waitlist endpoint returned ${res.status}`);
            }
            alreadySubscribed = Boolean(data.alreadySubscribed);
          }

          writeSavedWaitlist(payload);
          status.classList.remove("is-error");
          status.textContent = alreadySubscribed
            ? `${email} is already in the notebook — you’re set for Steam launch & playtest alerts.`
            : `Logged in the notebook — ${email} is on the waitlist for Steam launch & Youth Scout playtests.`;
          emailInput.value = "";
          submitBtn.textContent = "Joined ✓";
          syncJoinedStateAcrossPage(email);

          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnLabel;
          }, 2600);
        } catch (err) {
          status.classList.add("is-error");
          status.textContent = err instanceof Error && err.message
            ? err.message
            : "Could not reach the signup server right now — please try again in a moment.";
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnLabel;
        }
      });
    });
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    initWatchDemo();
    initDossierDemo();
    initWeekDemo();
    initNavigation();
    initReveal();
    initWaitlistSystem();
  });
})();
