/* ==========================================================================
   TalentScout V2 Marketing Site — Interactive Experiences & Buzz Funnel
   1. Interactive Above-the-Fold Hero Dossier Preview (1st -> 2nd Watch)
   2. Viral 60-Second Scout's Eye Test (Calibration Grade + Shareable Card)
   3. 10-Year Reckoning Aging Dossier (Defaults to Age 27 Payoff, 15 -> 35)
   4. Scout's Week Trade-Off Strip (3 Postures)
   5. Founding Scout Cohort Waitlist, Creator Mode, UTM Capture & Passport
   ========================================================================== */

(function () {
  "use strict";

  let lastScoutScoreSummary = "";
  let lastScoutShareCard = "";

  function copyTextSafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function getShareUrl() {
    if (typeof window === "undefined") return "https://talentscout.game";
    if (/^https?:$/.test(window.location.protocol)) {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return "https://talentscout-website.vercel.app";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function getFocusable(container) {
    if (!container) return [];
    return [...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )].filter((el) => !el.hasAttribute("hidden") && el.getAttribute("aria-hidden") !== "true" && el.getClientRects().length > 0);
  }

  function setPageInert(isInert) {
    ["top", "main-content", "site-footer"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (isInert) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  }

  // =========================================================================
  // 1. INTERACTIVE ABOVE-THE-FOLD HERO DOSSIER PREVIEW
  // =========================================================================

  function initHeroDossier() {
    const toggleBtn = document.getElementById("hero-card-toggle");
    if (!toggleBtn) return;

    let sharpened = false;
    const stateLabel = document.getElementById("hero-card-state");
    const badge = document.getElementById("hero-card-badge");
    const barTouch = document.getElementById("hero-bar-touch");
    const numTouch = document.getElementById("hero-num-touch");
    const barComp = document.getElementById("hero-bar-comp");
    const numComp = document.getElementById("hero-num-comp");
    const barAcc = document.getElementById("hero-bar-acc");
    const numAcc = document.getElementById("hero-num-acc");
    const note = document.getElementById("hero-card-note");
    const stamp = document.getElementById("hero-card-stamp");

    function renderHeroCard() {
      toggleBtn.setAttribute("aria-pressed", String(sharpened));
      if (!sharpened) {
        stateLabel.textContent = "FILE · 1ST WATCH";
        toggleBtn.textContent = "Simulate 2nd Watch →";
        badge.textContent = "PROVISIONAL · 38% CONF";
        badge.className = "clarity-badge clarity-badge--fuzzy";

        barTouch.style.left = "36.8%";
        barTouch.style.width = "47.4%";
        barTouch.classList.remove("is-sharp");
        numTouch.textContent = "8–16 / 20";

        barComp.style.left = "31.6%";
        barComp.style.width = "52.6%";
        barComp.classList.remove("is-sharp");
        numComp.textContent = "7–16 / 20";

        barAcc.style.left = "26.3%";
        barAcc.style.width = "47.4%";
        barAcc.classList.remove("is-sharp");
        numAcc.textContent = "6–14 / 20";

        note.textContent = "“Wet grass, older midfielders — still scanned twice before every pass. Too blurry to pound the table yet. Needs a second watch.”";
        stamp.textContent = "MONITOR · LOW CERTAINTY";
        stamp.className = "stamp-seal stamp-seal--amber";
      } else {
        stateLabel.textContent = "FILE · 2ND WATCH";
        toggleBtn.textContent = "← 1st Watch";
        badge.textContent = "SHARP EVIDENCE · 82% CONF";
        badge.className = "clarity-badge clarity-badge--sharp";

        barTouch.style.left = "63.2%";
        barTouch.style.width = "15.8%";
        barTouch.classList.add("is-sharp");
        numTouch.textContent = "13–15 / 20";

        barComp.style.left = "68.4%";
        barComp.style.width = "15.8%";
        barComp.classList.add("is-sharp");
        numComp.textContent = "14–16 / 20";

        barAcc.style.left = "42.1%";
        barAcc.style.width = "15.8%";
        barAcc.classList.remove("is-sharp");
        numAcc.textContent = "9–11 / 20";

        note.textContent = "“Two watches in driving rain: elite brain & composure, modest top speed. Rival scout spotted on the rail — file Trial Invite before Friday.”";
        stamp.textContent = "INVITE TRIAL · STAKE REP";
        stamp.className = "stamp-seal stamp-seal--sage";
      }
    }

    toggleBtn.addEventListener("click", () => {
      sharpened = !sharpened;
      renderHeroCard();
    });
  }

  // =========================================================================
  // 2. VIRAL 60-SECOND SCOUT'S EYE TEST
  // =========================================================================

  const WATCH_PLAYERS = {
    bramwell: {
      id: "bramwell",
      dossierKey: "alder",
      name: "Callum Bramwell",
      number: "#8",
      pos: "CM",
      age: 15,
      role: "East Midlands Schools · Left-footed Deep Playmaker",
      futureOutcomeShort: "£28M Top-Flight Captain (Season 13)",
      futureReveal: "12 years later: Callum Bramwell outgrew his slight frame, broke out on loan at 22, and earned a £28M move to captain a First Division midfield.",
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
          strong: {
            score: 76,
            archetype: "CAUTIOUS EYE",
            stampClass: "stamp-seal--amber",
            response: "Measured read, slightly conservative. Your sharp notes proved his composure is real—waiting risks a rival academy scout snatching him first.",
          },
          weak: {
            score: 72,
            archetype: "DISCIPLINED PRO",
            stampClass: "stamp-seal--sage",
            response: "Smart restraint. You refused to bluff on thin evidence—schedule a second watch in a tougher fixture before sticking your name on him.",
          },
        },
        trial: {
          strong: {
            score: 94,
            archetype: "SHARP EYE",
            stampClass: "stamp-seal--sage",
            response: "Elite recruitment call. Your flagged notes back a conditional academy trial where his slight frame can be stress-tested against older tempo.",
          },
          weak: {
            score: 64,
            archetype: "HUNCH SCOUT",
            stampClass: "stamp-seal--amber",
            response: "Right player, thin notebook. The academy director asks why you booked a trial slot without sharpening a single range first.",
          },
        },
        tablePound: {
          strong: {
            score: 88,
            archetype: "BOLD TALENT SPOTTER",
            stampClass: "stamp-seal--sage",
            response: "Fearless call backed by crisp evidence. Staking your full credibility at 15 is gutsy—and when Bramwell explodes at 22, every club remembers your name.",
          },
          weak: {
            score: 48,
            archetype: "OVERCLAIMED GAMBLE",
            stampClass: "stamp-seal--clay",
            response: "Lucky instinct, reckless dossier. Pounding the table on blurry ranges makes directors nervous—even when the player eventually comes good.",
          },
        },
      },
    },
    delgado: {
      id: "delgado",
      dossierKey: "cedar",
      name: "Mateo Delgado",
      number: "#11",
      pos: "RW",
      age: 16,
      role: "South London Cage Circuit · Direct Inverted Winger",
      futureOutcomeShort: "Released After 3 Loans (Highlight Mirage)",
      futureReveal: "11 years later: Once senior defenders matched Mateo Delgado’s pace, his weak decision-making proved fatal. Released after three loans to settle in the Fourth Division.",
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
            mental: "Forces a low-percentage shot from a tight angle while chasing a highlight—decision-making under pressure is a major red flag.",
            physical: "Still bursting past tired legs in the 82nd minute—raw physical ceiling is obvious.",
            tactical: "Never checks inside to help protect a one-goal lead; coaching receptivity will decide his career.",
          },
          unfocused: "Lots of flair from #11 in the closing spell, but your notes still lack clarity on his decision-making and off-ball habits.",
        },
      },
      verdicts: {
        monitor: {
          strong: {
            score: 96,
            archetype: "MIRAGE SPOTTER",
            stampClass: "stamp-seal--sage",
            response: "Masterclass scout’s eye! You saw right past blinding pace to spot the decision-making trap—saving your club a wasted fee and protecting your standing.",
          },
          weak: {
            score: 80,
            archetype: "CAUTIOUS PRO",
            stampClass: "stamp-seal--sage",
            response: "Smart caution. Flashy cage wingers are the oldest trap in youth football; holding back until you check his mental/tactical habits paid off.",
          },
        },
        trial: {
          strong: {
            score: 71,
            archetype: "MEASURED GAMBLER",
            stampClass: "stamp-seal--amber",
            response: "Defensible conditional pitch—as long as your notes warned the academy staff about his tunnel vision and work-rate red flags.",
          },
          weak: {
            score: 52,
            archetype: "HIGHLIGHT CHASER",
            stampClass: "stamp-seal--clay",
            response: "Risky invite. Without checking his mental or tactical lens, you pitched pure pace to a recruitment room that hates passengers.",
          },
        },
        tablePound: {
          strong: {
            score: 44,
            archetype: "STUBBORN GAMBLER",
            stampClass: "stamp-seal--clay",
            response: "Costly overclaim. Even after seeing the warning signs, pounding the table on raw speed burned two seasons of trust with the academy director.",
          },
          weak: {
            score: 36,
            archetype: "TRAPPED BY PACE",
            stampClass: "stamp-seal--clay",
            response: "Classic touchline trap! You pounded the table off highlight-reel bursts without checking his decision-making—and it haunted your Career Ledger.",
          },
        },
      },
    },
    mensah: {
      id: "mensah",
      dossierKey: "basalt",
      name: "Kwame Mensah",
      number: "#5",
      pos: "CB",
      age: 16,
      role: "Northern District U18 · Ball-Playing Centre-Back",
      futureOutcomeShort: "£38M Continental Title Winner",
      futureReveal: "11 years later: Kwame Mensah anchored a promotion campaign by 22, sealed a £38M continental transfer at 27, and lifted three league titles.",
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
          strong: {
            score: 68,
            archetype: "TOO CONSERVATIVE",
            stampClass: "stamp-seal--amber",
            response: "You saw the quiet mastery and still hesitated—a rival scout sitting two rows behind you signed him on a free scholarship the next month.",
          },
          weak: {
            score: 62,
            archetype: "OVERLOOKED A GEM",
            stampClass: "stamp-seal--amber",
            response: "Quiet defenders never shout for your focus tokens—monitoring him was safe, though someone braver walked away with a £38M centre-back.",
          },
        },
        trial: {
          strong: {
            score: 91,
            archetype: "SHARP EYE",
            stampClass: "stamp-seal--sage",
            response: "Spot-on recruitment pitch. Catching a composed 16-year-old ball-playing CB before the crowd notices is textbook elite scouting.",
          },
          weak: {
            score: 67,
            archetype: "GOOD INSTINCT",
            stampClass: "stamp-seal--amber",
            response: "Right target, light dossier. You spotted a future £38M defender—one more focused read would have made the pitch bulletproof.",
          },
        },
        tablePound: {
          strong: {
            score: 97,
            archetype: "LEGENDARY CALL",
            stampClass: "stamp-seal--sage",
            response: "Career-defining statement call! Backing a quiet 16-year-old centre-back with crisp, flagged evidence is how scouts get hired by top-flight directors.",
          },
          weak: {
            score: 58,
            archetype: "BOLD HUNCH",
            stampClass: "stamp-seal--amber",
            response: "Your gut nailed a £38M star—though pounding the table without narrowing his ranges left the director questioning your method.",
          },
        },
      },
    },
  };

  const VERDICT_LABELS = {
    monitor: "MONITOR",
    trial: "INVITE TRIAL",
    tablePound: "TABLE-POUND",
  };

  const PASSAGES = [
    {
      num: 1,
      badge: "PASSAGE 1 / 3 · BUILD-UP",
      narration: "<strong>14’ — Build-up under press:</strong> Heavy rain slows the near flank. Click a prospect, choose a lens, and lock focus to sharpen their fuzzy range.",
      path: "M 160 256 Q 245 204 302 216 T 454 112",
    },
    {
      num: 2,
      badge: "PASSAGE 2 / 3 · TRANSITION",
      narration: "<strong>43’ — Broken midfield transition:</strong> Tempo spikes before half-time. Flag a decisive cue for your notebook before heading into the final spell.",
      path: "M 206 232 Q 305 186 360 192 T 505 88",
    },
    {
      num: 3,
      badge: "PASSAGE 3 / 3 · LATE PRESSURE",
      narration: "<strong>81’ — Heavy legs, one-goal margin:</strong> Fatigue exposes real habits. Put your name behind a call below to reveal your Scout Score &amp; 10-year outcome.",
      path: "M 142 196 Q 275 162 404 168 T 536 144",
    },
  ];

  const watchState = {
    selectedPlayer: "bramwell",
    selectedLens: "technical",
    passage: 1,
    tokensLeft: 2,
    lockedPassages: {},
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
      step1: document.getElementById("step-indicator-1"),
      step2: document.getElementById("step-indicator-2"),
      step3: document.getElementById("step-indicator-3"),
    };
  }

  function updateContextualWatchStrip(player, verdictKey, gradeObj) {
    const eyebrow = document.getElementById("watch-callout-eyebrow");
    const title = document.getElementById("watch-callout-title");
    const copy = document.getElementById("watch-callout-copy");
    if (!eyebrow || !title || !copy) return;

    eyebrow.textContent = `YOUR TEST RESULT: ${gradeObj.score}% · ${gradeObj.archetype}`;
    if (gradeObj.score >= 85) {
      title.textContent = `You read ${player.name} like a pro—without a single 5-star bar.`;
      copy.textContent = "Claim one of 500 Wave 1 closed playtest spots to test your eye across 22 countries—and reserve your surname in the living player pool.";
    } else {
      title.textContent = `Tougher without 5-star cheats, isn’t it? Run a real career in Wave 1.`;
      copy.textContent = "Join 500 Founding Scouts for free closed playtest access, put your surname into the 22-country living world, and sharpen your eye across ten seasons.";
    }
  }

  function renderWatch() {
    const dom = getWatchDom();
    if (!dom.phaseBadge) return;

    const pInfo = PASSAGES[watchState.passage - 1];
    const player = WATCH_PLAYERS[watchState.selectedPlayer];
    const sharpSet = watchState.sharpened[player.id];
    const isCurrentPassageLocked = Boolean(watchState.lockedPassages[watchState.passage]);
    const totalTokensSpent = 2 - watchState.tokensLeft;

    // Step indicator progression
    dom.step1?.classList.toggle("is-active", watchState.passage === 1 && totalTokensSpent === 0);
    dom.step2?.classList.toggle("is-active", watchState.passage < 3 && totalTokensSpent > 0 || (watchState.passage === 2));
    dom.step3?.classList.toggle("is-active", watchState.passage === 3);

    dom.phaseBadge.textContent = pInfo.badge;
    dom.passLine.setAttribute("d", pInfo.path);
    dom.narration.innerHTML = pInfo.narration;

    dom.tokenPips.innerHTML = [0, 1]
      .map((i) => `<span class="token-pip${i >= watchState.tokensLeft ? " is-spent" : ""}"></span>`)
      .join("");
    dom.tokenText.textContent = `${watchState.tokensLeft} left`;

    document.querySelectorAll(".pitch-marker").forEach((btn) => {
      const pid = btn.getAttribute("data-player");
      const pd = WATCH_PLAYERS[pid];
      const pos = pd.positions[watchState.passage - 1];
      btn.style.left = pos.left;
      btn.style.top = pos.top;
      btn.setAttribute("aria-pressed", String(pid === watchState.selectedPlayer));
      btn.classList.toggle("has-moment", watchState.sharpened[pid].size > 0 || pid === "bramwell");
    });

    document.querySelectorAll(".lens-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lens") === watchState.selectedLens));
    });

    dom.selectedHint.textContent = `Target: ${player.name} (${player.number}, ${player.age})`;
    dom.readPlayerName.textContent = `${player.name} · Age ${player.age}`;
    dom.readPlayerRole.textContent = player.role;

    const sharpCount = sharpSet.size;
    const confidence = Math.min(84, 28 + sharpCount * 24 + (watchState.passage - 1) * 5);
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
              style="min-height: 30px; padding: 0.2rem 0.6rem; font-size: 0.75rem;"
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

    dom.lockBtn.disabled = watchState.tokensLeft <= 0 || isCurrentPassageLocked;
    dom.lockBtn.textContent = isCurrentPassageLocked
      ? "Focus Locked for Passage ✓"
      : watchState.tokensLeft > 0
        ? `Lock Focus on ${player.number} (${watchState.selectedLens})`
        : "No Focus Tokens Left";

    if (watchState.passage < 3) {
      dom.nextBtn.hidden = false;
      dom.nextBtn.textContent = `Next Passage (${watchState.passage + 1} / 3) →`;
      dom.verdictBox.hidden = true;
      dom.footerStatus.textContent = isCurrentPassageLocked
        ? "Focus locked — range sharpened! Flag the cue or advance to the next passage."
        : "Lock Focus to narrow fuzzy bars, or advance to save tokens for late pressure.";
    } else {
      dom.nextBtn.hidden = true;
      dom.verdictBox.hidden = false;
      dom.verdictPlayerName.textContent = player.name;
      dom.footerStatus.textContent = "Full-time whistle. File your recommendation to unlock your Scout Score & 10-year outcome.";
      if (watchState.verdictChosen) {
        const hasStrongEvidence = sharpCount >= 1 && (flagCount >= 1 || sharpCount >= 2);
        const gradeObj = player.verdicts[watchState.verdictChosen][hasStrongEvidence ? "strong" : "weak"];
        const callLabel = VERDICT_LABELS[watchState.verdictChosen];

        lastScoutScoreSummary = `${player.name}: ${callLabel} | ${gradeObj.score}% ${gradeObj.archetype}`;
        lastScoutShareCard = [
          `TalentScout — 60-Sec Touchline Eye Test`,
          `Prospect: ${player.name} (${player.number} ${player.pos}, Age ${player.age})`,
          `My Call: ${callLabel} | Calibration: ${gradeObj.score}% ${gradeObj.archetype}`,
          `10-Yr Reality: ${player.futureOutcomeShort}`,
          `No 5-star ratings. Can you beat my eye? ${getShareUrl()}`,
        ].join("\n");

        updateContextualWatchStrip(player, watchState.verdictChosen, gradeObj);

        dom.verdictResult.hidden = false;
        dom.verdictResult.innerHTML = `
          <div class="scorecard-panel">
            <div class="scorecard-top">
              <div>
                <span class="mono-meta" style="color: var(--ink-muted); display: block;">SCOUT CALIBRATION SCORE</span>
                <span class="scorecard-grade">${gradeObj.score}% · ${gradeObj.archetype}</span>
              </div>
              <span class="stamp-seal ${gradeObj.stampClass}">${callLabel}</span>
            </div>
            <p class="prose" style="font-size: 0.87rem; color: var(--ink-secondary);">${gradeObj.response}</p>
            <div class="scorecard-future">
              <strong style="color: var(--amber); font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.08em; display: block; margin-bottom: 0.25rem;">10-YEAR RECKONING REVEAL</strong>
              ${player.futureReveal}
            </div>
            <div class="scorecard-actions">
              <button type="button" class="btn btn--primary btn--sm" data-copy-scorecard="true">
                Copy Scout Card to Share
              </button>
              <button type="button" class="btn btn--ghost btn--sm" data-inspect-dossier="${player.dossierKey}">
                Inspect Full 20-Yr Dossier &darr;
              </button>
              <span class="scorecard-copy-note" id="scorecard-copy-status" aria-live="polite"></span>
            </div>
          </div>
        `;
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

      if (target.getAttribute("data-copy-scorecard") === "true" && lastScoutShareCard) {
        copyTextSafe(lastScoutShareCard).then((ok) => {
          const note = document.getElementById("scorecard-copy-status");
          if (note) {
            note.textContent = ok ? "Copied for Discord / Reddit / X ✓" : "Copy blocked — screenshot your card!";
          }
        });
        return;
      }

      const inspectKey = target.getAttribute("data-inspect-dossier");
      if (inspectKey && DOSSIERS[inspectKey]) {
        activeDossierKey = inspectKey;
        activeAgeIndex = 3; // Age 27 reckoning
        renderDossier();
        document.getElementById("follow-career")?.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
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
  // 3. 10-YEAR RECKONING CAREER DOSSIER (DEFAULTS TO AGE 27 PAYOFF)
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
          pillText: "VINDICATED · £28M", pillClass: "ledger-pill--vindicated",
          heading: "Age 27 — £28M Move & Senior Honours",
          body: "Captains a top-flight midfield after a £28M transfer. Your yellowed Season 1 notebook entry surfaces in your Career Ledger—opening doors at elite recruitment rooms.",
        },
        {
          age: 35, season: "Season 21 · Veteran Legacy",
          club: "Westbridge United (Captain)", tier: "First Division · 410 Apps", rep: "Hall of Fame Entry",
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
          pillText: "OVERCLAIMED · STALLED", pillClass: "ledger-pill--overclaimed",
          heading: "Age 22 — Released After Three Loans",
          body: "Once defenders match his pace, the missing decision-making becomes fatal. Thames Valley’s academy director remembers your Table-Pound—your access cools for two seasons.",
        },
        {
          age: 27, season: "Season 14 · Journeyman",
          club: "Eastport Albion", tier: "Fourth Division", rep: "-8 Rep Logged",
          pillText: "OVERCLAIMED · FLOP", pillClass: "ledger-pill--overclaimed",
          heading: "Age 27 — Honest Lower-League Reality",
          body: "Still a lively lower-division winger on his day, never the top-flight starter you staked your name on. Your Career Ledger flags an overconfidence bias on pacey wingers.",
        },
        {
          age: 35, season: "Season 22 · Closing Chapter",
          club: "Non-League Player-Coach", tier: "Regional Semi-Pro", rep: "Permanent Ledger Note",
          pillText: "MISREAD CEILING", pillClass: "ledger-pill--overclaimed",
          heading: "Age 35 — The Miss That Made You Better",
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
          pillText: "SIGNED BY RIVAL", pillClass: "ledger-pill--missed",
          heading: "Age 18 — Someone Else Kept Watching",
          body: "A rival scout who sat two rows behind you takes Mensah to Tyne Valley on a free scholarship. By November he is already training with the senior squad.",
        },
        {
          age: 22, season: "Season 8 · Breakout Starter",
          club: "Tyne Valley FC", tier: "First Division (Promoted)", rep: "Missed Opportunity",
          pillText: "ONE THAT GOT AWAY", pillClass: "ledger-pill--missed",
          heading: "Age 22 — Promotion Anchor",
          body: "Starts thirty-six matches as Tyne Valley win promotion, topping the league in aerial duels and line-breaking passes from deep.",
        },
        {
          age: 27, season: "Season 13 · Continental Move",
          club: "FC Nordhafen", tier: "Continental Top Flight", rep: "£38M Missed Call",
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
  let activeAgeIndex = 3; // Default immediately to Age 27 Reckoning!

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
      const selected = tab.getAttribute("data-dossier") === activeDossierKey;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    const panel = document.getElementById("dossier-stage");
    const activeTab = document.querySelector(`.dossier-tab[data-dossier="${activeDossierKey}"]`);
    if (panel && activeTab) panel.setAttribute("aria-labelledby", activeTab.id);

    if (slider) {
      slider.setAttribute("aria-valuenow", String(activeAgeIndex));
      slider.setAttribute("aria-valuetext", `Age ${age}`);
    }

    document.querySelectorAll(".age-stop").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(Number(btn.getAttribute("data-age-idx")) === activeAgeIndex));
    });
  }

  function initDossierDemo() {
    const tabs = [...document.querySelectorAll(".dossier-tab")];
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeDossierKey = tab.getAttribute("data-dossier") || "alder";
        activeAgeIndex = 3; // Always land on the dramatic Age 27 Reckoning!
        renderDossier();
      });
    });

    document.querySelector(".dossier-selector")?.addEventListener("keydown", (event) => {
      const currentIndex = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
      if (currentIndex < 0) return;
      let nextIndex = currentIndex;
      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
          nextIndex = (currentIndex + 1) % tabs.length;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      activeDossierKey = nextTab.getAttribute("data-dossier") || "alder";
      activeAgeIndex = 3;
      renderDossier();
      nextTab.focus();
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
  // 4. INTERACTIVE SCOUT'S WEEK TRADE-OFF STRIP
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
      gain: "High discovery volume (4–6 new teenagers uncovered across unattached pitches) and warmer local coach access.",
      cost: "Zero desk days for filing formal reports—your sharpest leads sit unfiled while rival scouts circle.",
      pressure: "Fatigue 62% (Manageable) · Runway spend £145 · Rival heat rising on open cases.",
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
      gain: "Bulletproof dossier with narrowed attribute ranges, checked character flags, and strong academy director credibility.",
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
      gain: "Beats two rival scouts to a closing academy brief window and keeps runway cashflow moving with back-to-back filings.",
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
  // 5. NAVIGATION & SCROLL REVEAL
  // =========================================================================

  function initNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!menuBtn || !drawer) return;

    function setDrawerOpen(open) {
      drawer.classList.toggle("is-open", open);
      drawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      if (open) {
        const firstLink = drawer.querySelector("a");
        firstLink?.focus();
      }
    }

    menuBtn.addEventListener("click", () => {
      setDrawerOpen(drawer.hidden);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        event.preventDefault();
        setDrawerOpen(false);
        menuBtn.focus();
      }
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
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    items.forEach((el) => observer.observe(el));
  }

  // =========================================================================
  // 6. FOUNDING SCOUT WAITLIST, UTM ATTRIBUTION & POST-SIGNUP PASSPORT
  // =========================================================================

  const WAITLIST_STORAGE_KEY = "talentscout_founding_waitlist_v2";
  const DEFAULT_WAITLIST_ENDPOINT =
    typeof window !== "undefined" && /^https?:$/.test(window.location.protocol)
      ? "/api/waitlist"
      : "";

  function getUtmAttribution() {
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = {};
      const keys = [
        ["utm_source", "source"],
        ["utm_medium", "medium"],
        ["utm_campaign", "campaign"],
        ["utm_content", "content"],
      ];
      for (const [param, key] of keys) {
        const val = params.get(param);
        if (val) utm[key] = val.trim().slice(0, 96);
      }
      if (document.referrer) {
        try {
          const refHost = new URL(document.referrer).hostname;
          if (refHost && refHost !== window.location.hostname) {
            utm.referrer = refHost.slice(0, 96);
          }
        } catch {
          // ignore malformed referrer
        }
      }
      return utm;
    } catch {
      return {};
    }
  }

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
      // ignore storage errors in restricted iframes
    }
  }

  function getWaitlistEndpoint() {
    return (
      (typeof window.TALENTSCOUT_WAITLIST_ENDPOINT === "string" && window.TALENTSCOUT_WAITLIST_ENDPOINT) ||
      DEFAULT_WAITLIST_ENDPOINT
    );
  }

  function buildShareChallengeText() {
    if (lastScoutShareCard) return lastScoutShareCard;
    return `Think you have a scout’s eye without 5-star potential cheats? Try the 60-second touchline test for TalentScout (PC football scouting sim): ${getShareUrl()}#try-watch`;
  }

  function renderPassportInto(slot, saved) {
    if (!slot || !saved?.email) return;
    slot.hidden = false;

    const claimed = saved.worldSurname
      ? `<div class="mono-meta" style="color: var(--sage); padding: 0.45rem 0.65rem; background: var(--sage-soft); border-radius: 3px;">
           RESERVED FOR 22-COUNTRY POOL: <strong>${escapeHtml(saved.worldSurname.toUpperCase())}</strong> ✓
         </div>`
      : `<div style="display: flex; flex-direction: column; gap: 0.4rem;">
           <label class="mono-meta" style="color: var(--amber);">
             STEP 1 (OPTIONAL) · PUT YOUR SURNAME IN THE 22-COUNTRY LIVING WORLD
           </label>
           <div class="passport-surname-row">
             <input
               type="text"
               class="dispatch-input"
               data-surname-input
               maxlength="32"
               placeholder="e.g. Callaghan, Osei, Novak"
               aria-label="Submit a surname for the 22-country living world"
             />
             <button type="button" class="btn btn--amber btn--sm" data-claim-surname-btn>
               Reserve Surname
             </button>
           </div>
           <span class="mono-meta" data-surname-status style="color: var(--ink-muted);">
             Moderated &amp; fictionalized — spawns as future 15yo prospects, coaches, or rival scouts.
           </span>
         </div>`;

    const xText = encodeURIComponent(buildShareChallengeText());
    const xUrl = `https://twitter.com/intent/tweet?text=${xText}`;

    slot.innerHTML = `
      <div class="passport-box">
        <div class="passport-head">
          <h4 class="passport-title">Founding Scout Passport Active</h4>
          <span class="stamp-seal stamp-seal--sage">WAVE 1 COHORT</span>
        </div>
        <p class="passport-sub">
          Spot reserved for <strong style="color: var(--ink);">${escapeHtml(saved.email)}</strong>. We’ll send your Wave 1 Playtest key &amp; private Scout Room invite as cohorts open.
        </p>
        ${claimed}
        <div class="passport-share-row">
          <button type="button" class="btn btn--amber btn--sm" data-passport-copy>
            Copy Challenge for Mates / Discord
          </button>
          <a href="${xUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">
            Share on X &rarr;
          </a>
          <span class="mono-meta" data-passport-copy-status style="color: var(--sage); align-self: center;"></span>
        </div>
      </div>
    `;
  }

  function syncJoinedStateAcrossPage(saved) {
    if (!saved?.email) return;
    const headerBtn = document.getElementById("nav-waitlist-btn");
    if (headerBtn) {
      headerBtn.textContent = "Founding Scout ✓";
    }
    document.querySelectorAll("[data-waitlist-form]").forEach((form) => {
      const status = form.querySelector("[data-waitlist-status]");
      if (status && !status.textContent) {
        status.classList.remove("is-error");
        status.textContent = saved.worldSurname
          ? `Wave 1 spot active for ${saved.email} · Surname "${saved.worldSurname}" reserved ✓`
          : `Wave 1 spot active for ${saved.email} — reserve your world surname anytime.`;
      }
      const slot = form.querySelector("[data-passport-slot]");
      if (slot && !slot.hidden) {
        renderPassportInto(slot, saved);
      }
    });
  }

  function initWaitlistSystem() {
    const utm = getUtmAttribution();
    const forms = document.querySelectorAll("[data-waitlist-form]");
    const backdrop = document.getElementById("waitlist-modal-backdrop");
    const closeBtn = document.getElementById("waitlist-modal-close");
    const modalEmail = document.getElementById("modal-waitlist-email");
    const modalEyebrow = document.getElementById("waitlist-modal-eyebrow");
    const modalTitle = document.getElementById("waitlist-modal-title");
    const modalDesc = document.getElementById("waitlist-modal-desc");
    const modalSubmitBtn = document.getElementById("modal-submit-btn");
    const modalCreatorCheck = document.getElementById("modal-creator-check");
    const modalCreatorField = document.getElementById("modal-creator-field");
    const modalForm = document.getElementById("modal-waitlist-form");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    let lastTrigger = null;

    function applyModalMode(mode) {
      const isCreator = mode === "creator";
      if (modalCreatorCheck) modalCreatorCheck.checked = isCreator;
      if (modalCreatorField) modalCreatorField.hidden = !isCreator;
      if (isCreator) {
        if (modalEyebrow) modalEyebrow.textContent = "Creators, Streamers & Press · Preview Keys";
        if (modalTitle) modalTitle.textContent = "Request a Creator Preview Key";
        if (modalDesc) {
          modalDesc.textContent = "Cover football sims on YouTube, Twitch, podcasts, or press? Drop your email and channel below for early Youth Scout preview builds & press assets.";
        }
        if (modalSubmitBtn) modalSubmitBtn.textContent = "Request Preview Key";
      } else {
        if (modalEyebrow) modalEyebrow.textContent = "Founding Scout Cohort · Wave 1 (500 Spots)";
        if (modalTitle) modalTitle.textContent = "Claim Your Wave 1 Playtest Spot";
        if (modalDesc) {
          modalDesc.textContent = "Get free Wave 1 closed playtest access before Steam launch, put your surname in the 22-country living world, and lock in the Founding Early Access alert.";
        }
        if (modalSubmitBtn) modalSubmitBtn.textContent = "Claim Wave 1 Spot";
      }

      const saved = readSavedWaitlist();
      const modalSlot = modalForm?.querySelector("[data-passport-slot]");
      if (saved?.email && !isCreator && modalSlot) {
        renderPassportInto(modalSlot, saved);
      } else if (modalSlot && isCreator) {
        modalSlot.hidden = true;
      }
    }

    modalCreatorCheck?.addEventListener("change", () => {
      if (modalCreatorField) {
        modalCreatorField.hidden = !modalCreatorCheck.checked;
      }
    });

    function openModal(trigger, mode) {
      if (!backdrop) return;
      lastTrigger = trigger || document.activeElement;
      if (mobileDrawer) {
        mobileDrawer.classList.remove("is-open");
        mobileDrawer.hidden = true;
      }
      if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
      applyModalMode(mode);
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      setPageInert(true);
      const saved = readSavedWaitlist();
      if (saved?.email && modalEmail && !modalEmail.value) {
        modalEmail.value = saved.email;
      }
      (modalEmail || document.getElementById("waitlist-modal"))?.focus();
    }

    function closeModal() {
      if (!backdrop || backdrop.hidden) return;
      backdrop.hidden = true;
      document.body.style.overflow = "";
      setPageInert(false);
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    backdrop?.addEventListener("keydown", (event) => {
      if (event.key !== "Tab" || backdrop.hidden) return;
      const focusable = getFocusable(document.getElementById("waitlist-modal"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    document.querySelectorAll("[data-open-waitlist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-open-waitlist") || "header";
        openModal(btn, mode);
      });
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

    // Delegate Passport interactions (Surname claim & Share button) across all slots
    document.addEventListener("click", async (event) => {
      const copyBtn = event.target.closest("[data-passport-copy]");
      if (copyBtn) {
        const box = copyBtn.closest(".passport-box");
        const note = box?.querySelector("[data-passport-copy-status]");
        const ok = await copyTextSafe(buildShareChallengeText());
        if (note) note.textContent = ok ? "Copied ✓" : "Copy blocked";
        return;
      }

      const claimBtn = event.target.closest("[data-claim-surname-btn]");
      if (claimBtn) {
        const box = claimBtn.closest(".passport-box");
        const input = box?.querySelector("[data-surname-input]");
        const status = box?.querySelector("[data-surname-status]");
        const saved = readSavedWaitlist();
        if (!input || !status || !saved?.email) return;

        const surname = input.value.trim();
        if (surname.length < 2) {
          status.style.color = "var(--clay)";
          status.textContent = "Enter at least 2 letters (e.g. Callaghan, Osei, Novak).";
          input.focus();
          return;
        }

        claimBtn.disabled = true;
        claimBtn.textContent = "Saving…";

        try {
          const endpoint = getWaitlistEndpoint();
          let finalSurname = surname;
          if (endpoint) {
            const res = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({
                action: "claim_surname",
                email: saved.email,
                worldSurname: surname,
                source: "passport",
                interests: saved.interests || ["launch", "playtest"],
                utm,
              }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
              throw new Error(data.error || "Could not reserve that surname.");
            }
            if (data.worldSurname) finalSurname = data.worldSurname;
          }

          const updated = { ...saved, worldSurname: finalSurname };
          writeSavedWaitlist(updated);
          syncJoinedStateAcrossPage(updated);
          document.querySelectorAll("[data-passport-slot]").forEach((slot) => {
            if (!slot.hidden) renderPassportInto(slot, updated);
          });
        } catch (err) {
          status.style.color = "var(--clay)";
          status.textContent = err instanceof Error ? err.message : "Could not save surname right now.";
          claimBtn.disabled = false;
          claimBtn.textContent = "Reserve Surname";
        }
      }
    });

    const existing = readSavedWaitlist();
    if (existing?.email) {
      syncJoinedStateAcrossPage(existing);
      document.querySelectorAll('input[type="email"]').forEach((input) => {
        if (!input.value) input.value = existing.email;
      });
    }

    forms.forEach((form) => {
      const emailInput = form.querySelector('input[type="email"]');
      const status = form.querySelector("[data-waitlist-status]");
      const submitBtn = form.querySelector('button[type="submit"]');
      const passportSlot = form.querySelector("[data-passport-slot]");
      if (!emailInput || !status || !submitBtn) return;

      const source = form.getAttribute("data-waitlist-form") || "page";

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = emailInput.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

        if (!valid) {
          status.textContent = "Please enter a valid email address so we can send your Wave 1 playtest key.";
          status.classList.add("is-error");
          emailInput.setAttribute("aria-invalid", "true");
          emailInput.focus();
          return;
        }

        emailInput.removeAttribute("aria-invalid");

        const checkedPrefs = [...form.querySelectorAll('input[name="pref"]:checked')].map((c) => c.value);
        const interests = checkedPrefs.length > 0 ? checkedPrefs : ["launch", "playtest"];
        const honeypot = form.querySelector('input[name="company_url"]');
        const creatorInput = form.querySelector('input[name="creatorChannel"]');
        const creatorChannel = creatorInput ? creatorInput.value.trim() : "";

        const payload = {
          action: "signup",
          email,
          source,
          interests,
          creatorChannel,
          scoutScore: lastScoutScoreSummary,
          utm,
          company_url: honeypot ? honeypot.value : "",
          submittedAt: new Date().toISOString(),
        };

        const defaultBtnLabel = submitBtn.textContent.trim();
        const endpoint = getWaitlistEndpoint();

        submitBtn.disabled = true;
        submitBtn.textContent = "Claiming…";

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

          const prior = readSavedWaitlist();
          const savedRecord = {
            ...payload,
            worldSurname: prior?.email === email ? prior.worldSurname : "",
          };
          writeSavedWaitlist(savedRecord);

          status.classList.remove("is-error");
          status.textContent = interests.includes("creator")
            ? `Creator preview request logged for ${email} — we’ll follow up directly with press & build access.`
            : alreadySubscribed
              ? `${email} is already in Wave 1 — your Founding Scout Passport is unlocked below.`
              : `Wave 1 spot claimed for ${email} — reserve your surname in the 22-country world below.`;

          emailInput.value = "";
          submitBtn.textContent = "Spot Claimed ✓";
          renderPassportInto(passportSlot, savedRecord);
          syncJoinedStateAcrossPage(savedRecord);

          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnLabel;
          }, 2600);
        } catch (err) {
          status.classList.add("is-error");
          status.textContent =
            err instanceof Error && err.message
              ? err.message
              : "Could not reach the signup server right now — please try again shortly.";
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnLabel;
        }
      });
    });
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    initHeroDossier();
    initWatchDemo();
    initDossierDemo();
    initWeekDemo();
    initNavigation();
    initReveal();
    initWaitlistSystem();
  });
})();
