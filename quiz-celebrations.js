const quizCelebrations = (() => {
  const layer = document.getElementById("celebrations");
  const status = document.getElementById("celebrationStatus");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ordinaryDuration = 2400;
  const milestoneDuration = 4400;
  const confettiColors = ["#ec4899", "#f59e0b", "#10b981", "#0ea5e9", "#6366f1", "#f97316"];
  let clearTimer;
  let milestoneVisible = false;

  // Each set traces a different shape. The two milestone tracks use different paths.
  const totalEffects = {
    5: ["✦", "#4f46e5", 0, 135, [[-65,-40],[-35,-65],[0,-77],[35,-65],[65,-40]]],
    10: ["●", "#2563eb", 0, 90, [[-92,-15],[-65,30],[-35,65],[35,65],[65,30],[92,-15]]],
    20: ["◆", "#7c3aed", -110, 65, [[-108,-30],[-74,22],[-41,-34],[0,22],[41,-34],[74,22],[108,-30]]],
    30: ["★", "#b45309", 130, 45, [[0,-92],[24,-28],[84,-28],[42,12],[57,70],[0,40],[-57,70],[-42,12],[-84,-28],[-24,-28]]],
    50: ["✧", "#047857", 160, 40, [[-104,12],[-80,-32],[-54,-61],[-26,-80],[26,-80],[54,-61],[80,-32],[104,12]]],
    75: ["⬟", "#0e7490", 200, 38, [[-58,-55],[0,-94],[58,-55],[94,0],[58,55],[0,94],[-58,55],[-94,0]]],
    100: ["✿", "#a21caf", 250, 34, [[0,-90],[40,-34],[86,-32],[54,22],[60,77],[0,54],[-60,77],[-54,22],[-86,-32],[-40,-34]]],
    125: ["✶", "#4338ca", 285, 28, [[0,-45],[50,-28],[69,18],[40,64],[-20,80],[-77,50],[-106,-4],[-80,-57],[-45,-91],[0,-102],[47,-94],[90,-52]]]
  };

  const streakEffects = {
    5: ["✹", "#b45309", -35, 95, [[-44,32],[-28,0],[-14,-35],[0,-68],[14,-35],[28,0],[44,32]]],
    10: ["▲", "#c2410c", -80, 75, [[-64,-47],[-41,-23],[-18,-7],[4,-32],[23,-14],[43,10],[68,42]]],
    20: ["✦", "#be185d", 95, 62, [[-100,18],[-64,-11],[-32,18],[0,-12],[32,18],[64,-11],[100,18]]],
    30: ["✷", "#b91c1c", -140, 55, [[-82,-42],[-82,42],[-38,-62],[-38,62],[38,-62],[38,62],[82,-42],[82,42]]],
    50: ["◆", "#9a3412", -170, 38, [[0,-98],[-38,-58],[-76,0],[-38,58],[0,98],[38,58],[76,0],[38,-58]]],
    75: ["✺", "#c2410c", -210, 34, [[-110,45],[-88,26],[-57,-6],[-24,-38],[0,-65],[22,-54],[45,-36],[64,-8],[90,25],[108,47]]],
    100: ["✸", "#9f1239", -240, 30, [[-112,55],[-94,-5],[-73,-58],[-54,32],[-32,-14],[-12,-83],[12,-83],[32,-14],[54,32],[73,-58],[94,-5],[112,55]]],
    125: ["✷", "#9a3412", -310, 24, [[-112,10],[-89,-66],[-60,68],[-33,-83],[-12,84],[12,-84],[33,83],[60,-68],[89,66],[112,-10]]]
  };

  const ordinaryEffects = [
    ["✦", "#047857", 60, 38, [[-38,-20],[0,-36],[38,-20]]],
    ["●", "#2563eb", -45, 42, [[-38,9],[-14,-27],[14,-27],[38,9]]],
    ["◆", "#7c3aed", 100, 32, [[-32,-23],[0,24],[32,-23]]],
    ["✧", "#b45309", -75, 32, [[-39,17],[-12,1],[12,-17],[39,-34]]]
  ];

  function clear() {
    window.clearTimeout(clearTimer);
    milestoneVisible = false;
    layer.replaceChildren();
    status.textContent = "";
  }

  function addConfetti(burst, points, color, spin, milestone) {
    const count = milestone ? 28 : 16;
    const spread = Math.min(1.75, layer.clientWidth / 300);
    const colorOffset = Math.floor(Math.random() * confettiColors.length);
    for (let i = 0; i < count; i++) {
      const [x, y] = points[i % points.length];
      const piece = document.createElement("span");
      piece.className = "quiz-celebration-confetti";
      piece.style.backgroundColor = i % 5 === 0
        ? color
        : confettiColors[(colorOffset + i) % confettiColors.length];
      if (i % 3 === 0) piece.classList.add("quiz-celebration-confetti-dot");
      burst.append(piece);

      const horizontal = Math.round((x * (1.1 + Math.random() * .5) + (Math.random() - .5) * 60) * spread);
      const rise = Math.round(Math.min(-20, y - 28 - Math.random() * 35));
      const fall = Math.round((milestone ? 120 : 65) + Math.random() * 65);
      const rotation = (i % 2 === 0 ? 1 : -1) * (225 + Math.abs(spin));
      const delay = milestone && i >= count / 2 ? 540 + i * 18 : i * 13;
      piece.animate([
        { opacity: 0, transform: "translate(0, 0) scale(.45)", easing: "cubic-bezier(.1,.7,.25,1)" },
        { opacity: 1, offset: .08 },
        { opacity: 1, transform: `translate(${horizontal}px, ${rise}px) rotate(${rotation / 2}deg)`, offset: .28 },
        { opacity: 1, offset: .75 },
        { opacity: 0, transform: `translate(${Math.round(horizontal * 1.16)}px, ${fall}px) rotate(${rotation}deg) scale(.75)` }
      ], {
        duration: (milestone ? 2450 : 1450) + Math.random() * 280,
        delay,
        fill: "both"
      });
    }
  }

  function addBurst(label, effect, milestone, track) {
    const [glyph, color, spin, stagger, points] = effect;
    const burst = document.createElement("div");
    burst.className = "quiz-celebration";
    burst.dataset.track = track;
    burst.style.setProperty("--celebration-color", color);

    const badge = document.createElement("span");
    badge.className = "quiz-celebration-badge";
    badge.textContent = label;
    burst.append(badge);
    layer.append(burst);
    if (reducedMotion.matches || typeof badge.animate !== "function") return;

    const duration = milestone ? milestoneDuration : ordinaryDuration;
    badge.animate([
      { opacity: 0, transform: "translateY(6px) scale(.94)" },
      { opacity: 1, transform: "translateY(0) scale(1)", offset: .09 },
      { opacity: 1, transform: "translateY(0) scale(1)", offset: .88 },
      { opacity: 0, transform: "translateY(-4px) scale(1)" }
    ], { duration, easing: "ease-out", fill: "both" });

    if (milestone) {
      const ring = document.createElement("span");
      ring.className = "quiz-celebration-ring";
      burst.append(ring);
      ring.animate([
        { opacity: .75, transform: "translate(-50%, -50%) scale(.3)" },
        { opacity: 0, transform: "translate(-50%, -50%) scale(5)" }
      ], { duration: 1000, easing: "ease-out", fill: "both" });
    }
    addConfetti(burst, points, color, spin, milestone);

    for (const [index, [x, y]] of points.entries()) {
      const particle = document.createElement("span");
      particle.className = "quiz-celebration-particle";
      particle.textContent = glyph;
      burst.append(particle);
      particle.animate([
        { opacity: 0, transform: "translate(-50%, -50%) scale(.3)" },
        { opacity: .95, offset: .22 },
        { opacity: 0, transform: `translate(-50%, -50%) translate(${x * 1.35}px, ${y * 1.25}px) rotate(${spin}deg) scale(.7)` }
      ], {
        duration: milestone ? 1600 : 1050,
        delay: index * stagger,
        easing: "cubic-bezier(.18,.72,.37,1)",
        fill: "both"
      });
    }
  }

  function show(totalCorrect, streak) {
    const totalEffect = totalEffects[totalCorrect];
    const streakEffect = streakEffects[streak];
    if (milestoneVisible && !totalEffect && !streakEffect) return;

    clear();
    const announcements = [];
    if (totalEffect) {
      const label = `${totalCorrect} correct this quiz!`;
      announcements.push(label);
      addBurst(label, totalEffect, true, "total");
    }
    if (streakEffect) {
      const label = `${streak} in a row!`;
      announcements.push(label);
      addBurst(label, streakEffect, true, "streak");
    }

    milestoneVisible = announcements.length > 0;
    if (milestoneVisible) {
      status.textContent = announcements.join(" ");
    } else if (!reducedMotion.matches) {
      const randomEffect = ordinaryEffects[Math.floor(Math.random() * ordinaryEffects.length)];
      addBurst("Correct!", randomEffect, false, "correct");
    }
    clearTimer = window.setTimeout(clear, milestoneVisible ? milestoneDuration : ordinaryDuration);
  }

  function clearOrdinary() {
    if (!milestoneVisible) clear();
  }

  return { clear, clearOrdinary, show };
})();
