const quizCelebrations = (() => {
  const layer = document.getElementById("celebrations");
  const canvas = document.getElementById("celebrationCanvas");
  const badges = document.getElementById("celebrationBadges");
  const status = document.getElementById("celebrationStatus");
  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fullTurn = Math.PI * 2;
  let clearTimer;
  let frameId;
  let milestoneVisible = false;

  const palettes = {
    rainbow: ["#f43f5e", "#f97316", "#eab308", "#14b8a6", "#3b82f6", "#a855f7"],
    sunset: ["#e11d48", "#f97316", "#facc15", "#fb7185", "#a855f7"],
    ocean: ["#0891b2", "#0ea5e9", "#2563eb", "#34d399", "#a78bfa"],
    galaxy: ["#4338ca", "#7c3aed", "#c026d3", "#38bdf8", "#facc15"],
    gold: ["#b45309", "#f59e0b", "#facc15", "#fb7185", "#f97316"]
  };

  // Each cue sets the time, viewport position, and motion of a burst.
  const ordinaryScenes = [
    { name: "Rainbow pop", palette: "rainbow", cues: [[0, .13, .32, "stream"], [.15, .87, .64, "stream"], [.4, .83, .21, "star"]] },
    { name: "Sky rockets", palette: "ocean", cues: [[.05, .17, .25, "rocket"], [.32, .83, .42, "rocket"], [.52, .12, .72, "star"]] },
    { name: "Star shower", palette: "galaxy", cues: [[0, .13, .18, "shower"], [.12, .87, .13, "shower"], [.46, .76, .67, "star"]] },
    { name: "Double fountain", palette: "sunset", cues: [[.02, .14, .9, "fountain"], [.18, .86, .9, "fountain"], [.48, .83, .27, "star"]] }
  ];

  const totalScenes = {
    5: { name: "Birthday rockets", palette: "rainbow", cues: [[.1, .16, .24, "rocket"], [.48, .84, .36, "rocket"], [1.1, .22, .66, "star"], [1.54, .83, .74, "stream"]] },
    10: { name: "Ribbon rainbow", palette: "rainbow", cues: [[0, .1, .3, "stream"], [.2, .9, .43, "stream"], [.8, .19, .84, "fountain"], [1.28, .85, .2, "shower"]] },
    20: { name: "Undersea stars", palette: "ocean", cues: [[.08, .15, .64, "pinwheel"], [.27, .86, .7, "fountain"], [.9, .13, .19, "star"], [1.4, .88, .25, "shower"]] },
    30: { name: "Golden starburst", palette: "gold", cues: [[0, .18, .27, "star"], [.35, .85, .29, "star"], [.87, .15, .7, "rocket"], [1.45, .82, .72, "pinwheel"]] },
    50: { name: "Neon pinwheels", palette: "galaxy", cues: [[0, .15, .33, "pinwheel"], [.32, .84, .57, "pinwheel"], [1, .84, .2, "rocket"], [1.58, .16, .77, "pinwheel"]] },
    75: { name: "Comet crossing", palette: "ocean", cues: [[.05, .18, .24, "rocket"], [.21, .85, .27, "rocket"], [.92, .13, .68, "stream"], [1.35, .9, .68, "stream"], [1.8, .54, .14, "star"]] },
    100: { name: "Supernova", palette: "galaxy", cues: [[0, .14, .23, "rocket"], [.12, .87, .36, "rocket"], [.72, .13, .68, "pinwheel"], [1.08, .85, .69, "star"], [1.66, .54, .14, "rocket"]] },
    125: { name: "Superstar finale", palette: "rainbow", cues: [[0, .12, .85, "fountain"], [.1, .88, .85, "fountain"], [.52, .16, .32, "rocket"], [.65, .84, .34, "rocket"], [1.2, .45, .15, "star"], [1.72, .54, .24, "rocket"]] }
  };

  const streakScenes = {
    5: { name: "Sunrise streak", palette: "sunset", cues: [[0, .16, .86, "fountain"], [.3, .85, .86, "fountain"], [.82, .15, .24, "star"], [1.3, .85, .28, "stream"]] },
    10: { name: "Meteor shower", palette: "galaxy", cues: [[0, .15, .13, "shower"], [.15, .84, .18, "shower"], [.65, .88, .76, "rocket"], [1.17, .12, .57, "star"]] },
    20: { name: "Sunset spiral", palette: "sunset", cues: [[0, .14, .25, "pinwheel"], [.36, .84, .41, "pinwheel"], [.94, .15, .73, "stream"], [1.35, .86, .65, "shower"]] },
    30: { name: "Firework ladder", palette: "gold", cues: [[0, .16, .66, "rocket"], [.3, .84, .48, "rocket"], [.64, .17, .23, "rocket"], [.96, .83, .19, "rocket"], [1.68, .47, .25, "star"]] },
    50: { name: "Rainbow zigzag", palette: "rainbow", cues: [[0, .15, .75, "stream"], [.26, .86, .52, "stream"], [.53, .16, .3, "stream"], [.86, .84, .19, "stream"], [1.74, .85, .75, "star"]] },
    75: { name: "Aurora curtain", palette: "ocean", cues: [[0, .13, .08, "shower"], [.17, .85, .09, "shower"], [.58, .16, .35, "pinwheel"], [.86, .84, .52, "pinwheel"], [1.38, .5, .13, "shower"]] },
    100: { name: "Golden parade", palette: "gold", cues: [[0, .08, .91, "fountain"], [.17, .9, .82, "fountain"], [.55, .14, .46, "star"], [.9, .87, .32, "star"], [1.58, .53, .15, "star"]] },
    125: { name: "Galaxy finale", palette: "galaxy", cues: [[0, .13, .23, "rocket"], [.2, .86, .19, "rocket"], [.56, .12, .72, "pinwheel"], [.72, .88, .73, "pinwheel"], [1.24, .52, .12, "shower"], [1.72, .5, .27, "rocket"]] }
  };

  function clear() {
    window.clearTimeout(clearTimer);
    window.cancelAnimationFrame(frameId);
    canvas.hidden = true;
    canvas.width = 0;
    canvas.height = 0;
    milestoneVisible = false;
    badges.replaceChildren();
    status.textContent = "";
  }

  function addBadge(label, track, scene, duration) {
    const badge = document.createElement("span");
    badge.className = "quiz-celebration-badge";
    badge.dataset.track = track;
    badge.dataset.scene = scene.name;
    badge.style.setProperty("--celebration-color", palettes[scene.palette][0]);
    badge.textContent = label;
    badges.append(badge);
    if (!reducedMotion.matches && typeof badge.animate === "function") {
      badge.animate([
        { opacity: 0, transform: "translateY(-10px) scale(.94)" },
        { opacity: 1, transform: "translateY(0) scale(1)", offset: .08 },
        { opacity: 1, transform: "translateY(0) scale(1)", offset: .88 },
        { opacity: 0, transform: "translateY(-4px) scale(1)" }
      ], { duration, fill: "both", easing: "ease-out" });
    }
  }

  function createCue([time, x, y, style], colors, milestone) {
    const count = milestone ? 34 : 26;
    const rocketTime = style === "rocket" ? .52 : 0;
    const particles = Array.from({ length: count }, (_, i) => {
      const angle = i / count * fullTurn;
      const speed = .17 + Math.random() * .24;
      let vx = Math.cos(angle) * speed;
      let vy = Math.sin(angle) * speed;
      let gravity = .18;
      let delay = Math.random() * .14;
      let shape = ["paper", "star", "dot", "paper"][i % 4];

      if (style === "fountain") {
        vx = (x < .5 ? 1 : -1) * (Math.random() * .28 + .04);
        vy = -.45 - Math.random() * .42;
        gravity = .62;
        delay = Math.random() * .54;
        shape = i % 4 === 0 ? "star" : "paper";
      } else if (style === "shower") {
        vx = (Math.random() - .5) * .25;
        vy = .05 + Math.random() * .22;
        delay = Math.random() * .78;
        shape = i % 2 === 0 ? "star" : "dot";
      } else if (style === "stream") {
        vx = (x < .5 ? 1 : -1) * (.2 + Math.random() * .53);
        vy = (Math.random() - .5) * .54;
        delay = Math.random() * .4;
        shape = i % 3 === 0 ? "ribbon" : "paper";
      } else if (style === "star") {
        const spoke = Math.floor(i / count * 10);
        const radius = spoke % 2 === 0 ? .35 : .17;
        vx = Math.cos(spoke / 10 * fullTurn - Math.PI / 2) * radius;
        vy = Math.sin(spoke / 10 * fullTurn - Math.PI / 2) * radius;
        shape = i % 3 === 0 ? "star" : "dot";
        gravity = .09;
      } else if (style === "rocket") {
        shape = i % 4 === 0 ? "star" : "spark";
      }

      return {
        angle, vx, vy, gravity, delay, shape, color: colors[i % colors.length],
        radius: .17 + Math.random() * .33,
        size: 4 + Math.random() * (shape === "star" ? 8 : 6),
        spin: (Math.random() - .5) * 9,
        life: (milestone ? 1.95 : 1.3) + Math.random() * .45
      };
    });
    return { time, x, y, style, colors, rocketTime, particles };
  }

  function point(cue, particle, age, width, height, unit) {
    if (cue.style === "pinwheel") {
      const radius = particle.radius * unit * age;
      const angle = particle.angle + age * 3.1;
      return [cue.x * width + Math.cos(angle) * radius,
        cue.y * height + Math.sin(angle) * radius + age * age * unit * .04];
    }
    return [cue.x * width + (particle.vx * age + Math.sin(age * 5 + particle.angle) * age * .024) * unit,
      cue.y * height + (particle.vy * age + particle.gravity * age * age / 2) * unit];
  }

  function drawStar(radius) {
    context.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = i / 10 * fullTurn - Math.PI / 2;
      const length = i % 2 === 0 ? radius : radius * .43;
      context.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);
    }
    context.closePath();
    context.fill();
  }

  function drawRocket(cue, lift, width, height) {
    const base = .98;
    const start = cue.x < .5 ? .04 : .96;
    function rocketPoint(progress) {
      const ease = 1 - (1 - progress) ** 2;
      return [(start + (cue.x - start) * progress) * width,
        (base + (cue.y - base) * ease) * height];
    }
    const progress = lift / cue.rocketTime;
    const [x, y] = rocketPoint(progress);
    const [tailX, tailY] = rocketPoint(Math.max(0, progress - .25));
    const trail = context.createLinearGradient(tailX, tailY, x, y);
    trail.addColorStop(0, "transparent");
    trail.addColorStop(1, cue.colors[1]);
    context.globalAlpha = .9;
    context.strokeStyle = trail;
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(tailX, tailY);
    context.lineTo(x, y);
    context.stroke();
    context.save();
    context.translate(x, y);
    context.fillStyle = cue.colors[0];
    drawStar(9);
    context.restore();
  }

  function drawParticle(cue, particle, age, width, height, unit) {
    const [x, y] = point(cue, particle, age, width, height, unit);
    const progress = age / particle.life;
    const isOverQuiz = x > width * .23 && x < width * .77 && y > height * .29 && y < height * .82;
    context.globalAlpha = Math.min(1, (1 - progress) * 1.8) * (isOverQuiz ? .58 : .92);
    context.fillStyle = particle.color;
    context.strokeStyle = particle.color;
    const size = particle.size * Math.min(1.45, Math.max(.81, unit / 600));

    if (particle.shape === "spark" || particle.shape === "ribbon" || cue.style === "pinwheel") {
      const [tailX, tailY] = point(cue, particle, Math.max(0, age - .17), width, height, unit);
      const [midX, midY] = point(cue, particle, Math.max(0, age - .085), width, height, unit);
      context.lineWidth = particle.shape === "ribbon" ? 2.8 : 1.6;
      context.beginPath();
      context.moveTo(tailX, tailY);
      context.quadraticCurveTo(midX, midY, x, y);
      context.stroke();
    }

    context.save();
    context.translate(x, y);
    context.rotate(particle.angle + particle.spin * age);
    if (particle.shape === "star") {
      drawStar(size);
    } else if (particle.shape === "paper") {
      const flutter = .32 + Math.abs(Math.cos(age * 13 + particle.angle)) * .68;
      context.fillRect(-size * .35, -size * .7, size * .7 * flutter, size * 1.4);
    } else {
      context.beginPath();
      context.arc(0, 0, particle.shape === "spark" ? 2 : size * .35, 0, fullTurn);
      context.fill();
    }
    context.restore();
  }

  function playScenes(scenes, duration, milestone) {
    if (reducedMotion.matches || !context) return;
    const cues = scenes.flatMap((scene, index) =>
      scene.cues.map(([time, ...position]) =>
        createCue([time + index * .18, ...position], palettes[scene.palette], milestone)));
    const start = performance.now();
    canvas.hidden = false;

    function render(now) {
      if (reducedMotion.matches) {
        canvas.hidden = true;
        return;
      }
      const elapsed = (now - start) / 1000;
      const { clientWidth: width, clientHeight: height } = layer;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * density);
      const pixelHeight = Math.round(height * density);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(density, 0, 0, density, 0, 0);
      context.clearRect(0, 0, width, height);
      context.lineCap = "round";
      const unit = Math.min(width * 1.3, height, 920);
      for (const cue of cues) {
        const age = elapsed - cue.time;
        if (age < 0) continue;
        if (age < cue.rocketTime) {
          drawRocket(cue, age, width, height);
          continue;
        }
        for (const particle of cue.particles) {
          const flightTime = age - cue.rocketTime - particle.delay;
          if (flightTime >= 0 && flightTime < particle.life) {
            drawParticle(cue, particle, flightTime, width, height, unit);
          }
        }
      }
      if (elapsed * 1000 < duration) frameId = window.requestAnimationFrame(render);
    }

    frameId = window.requestAnimationFrame(render);
  }

  function show(totalCorrect, streak) {
    const totalScene = totalScenes[totalCorrect];
    const streakScene = streakScenes[streak];
    if (milestoneVisible && !totalScene && !streakScene) return;

    clear();
    const scenes = [];
    const announcements = [];
    milestoneVisible = Boolean(totalScene || streakScene);
    const duration = milestoneVisible ? 4800 : 2400;
    if (totalScene) {
      const label = `${totalCorrect} correct this quiz!`;
      announcements.push(label);
      scenes.push(totalScene);
      addBadge(label, "total", totalScene, duration);
    }
    if (streakScene) {
      const label = `${streak} in a row!`;
      announcements.push(label);
      scenes.push(streakScene);
      addBadge(label, "streak", streakScene, duration);
    }
    if (milestoneVisible) {
      status.textContent = announcements.join(" ");
    } else if (!reducedMotion.matches) {
      const scene = ordinaryScenes[Math.floor(Math.random() * ordinaryScenes.length)];
      scenes.push(scene);
      addBadge("Correct!", "correct", scene, duration);
    }
    playScenes(scenes, duration, milestoneVisible);
    clearTimer = window.setTimeout(clear, duration);
  }

  function clearOrdinary() {
    if (!milestoneVisible) clear();
  }

  return { clear, clearOrdinary, show };
})();
