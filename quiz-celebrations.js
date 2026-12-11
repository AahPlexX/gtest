const quizCelebrations = (() => {
  const layer = document.getElementById("celebrations");
  const status = document.getElementById("celebrationStatus");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let clearTimer;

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
    layer.replaceChildren();
    status.textContent = "";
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

    badge.animate([
      { opacity: 0, transform: "translateY(8px) scale(.92)" },
      { opacity: 1, transform: "translateY(0) scale(1)", offset: .18 },
      { opacity: 1, transform: "translateY(0) scale(1)", offset: .84 },
      { opacity: 0, transform: "translateY(-5px) scale(1)" }
    ], { duration: milestone ? 1700 : 850, easing: "ease-out", fill: "both" });

    for (const [index, [x, y]] of points.entries()) {
      const particle = document.createElement("span");
      particle.className = "quiz-celebration-particle";
      particle.textContent = glyph;
      burst.append(particle);
      particle.animate([
        { opacity: 0, transform: "translate(-50%, -50%) scale(.3)" },
        { opacity: .95, offset: .22 },
        { opacity: 0, transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${spin}deg) scale(.7)` }
      ], {
        duration: milestone ? 900 : 560,
        delay: index * stagger,
        easing: "cubic-bezier(.18,.72,.37,1)",
        fill: "both"
      });
    }
  }

  function show(totalCorrect, streak) {
    clear();
    const announcements = [];
    if (totalEffects[totalCorrect]) {
      const label = `${totalCorrect} correct this quiz!`;
      announcements.push(label);
      addBurst(label, totalEffects[totalCorrect], true, "total");
    }
    if (streakEffects[streak]) {
      const label = `${streak} in a row!`;
      announcements.push(label);
      addBurst(label, streakEffects[streak], true, "streak");
    }
    if (announcements.length) {
      status.textContent = announcements.join(" ");
    } else {
      const randomEffect = ordinaryEffects[Math.floor(Math.random() * ordinaryEffects.length)];
      if (!reducedMotion.matches) addBurst("Correct!", randomEffect, false, "correct");
    }
    clearTimer = window.setTimeout(clear, announcements.length ? 1750 : 900);
  }

  return { clear, show };
})();
