/* =========================================================
   Portfolio interactions. Content lives in data.js
   ========================================================= */
(() => {
  const P = PROFILE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  let ACCENT, ACCENT2, MUTED, TEXT, TEXT2, CARD;
  function readColors() {
    ACCENT = css("--accent"); ACCENT2 = css("--accent-2"); MUTED = css("--muted");
    TEXT = css("--text") || "#e6edf3"; TEXT2 = css("--text-2") || TEXT; CARD = css("--card") || "#0f141c";
  }
  readColors();

  /* ---------- light / dark theme ---------- */
  const root = document.documentElement;
  function setTheme(t, animate) {
    if (animate) {
      root.classList.add("theme-anim");
      clearTimeout(setTheme.tm);
      setTheme.tm = setTimeout(() => root.classList.remove("theme-anim"), 600);
    }
    root.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "light" ? "#f3ede5" : "#08080e";
    readColors();
  }
  setTheme(root.getAttribute("data-theme") || "dark");
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme-toggle")) return;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next, true);
    try { localStorage.setItem("theme", next); } catch (err) {}
  });

  /* ---------- smooth scrolling ---------- */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.stop(); // locked until the visitor enters
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  }
  // anchor links glide (with an offset for the fixed nav)
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const el = id.length > 1 && document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  function hexA(hex, a) {
    const n = parseInt(hex.replace("#", ""), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function fitCanvas(c) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = c.getBoundingClientRect();
    c.width = r.width * dpr; c.height = r.height * dpr;
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: r.width, h: r.height };
  }

  /* ---------- word splitter (keeps <em> accents) ---------- */
  function splitWords(el) {
    let i = 0;
    const src = el.cloneNode(true);
    el.innerHTML = "";
    (function walk(from, to, inEm) {
      from.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          node.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { to.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.style.setProperty("--i", i++);
            if (inEm) { const em = document.createElement("em"); em.textContent = part; inner.appendChild(em); }
            else inner.textContent = part;
            w.appendChild(inner); to.appendChild(w);
          });
        } else if (node.nodeType === 1) {
          if (node.tagName === "EM") walk(node, to, true);
          else { const c = node.cloneNode(false); to.appendChild(c); walk(node, c, inEm); }
        }
      });
    })(src, el, false);
  }

  /* =================== RENDER CONTENT =================== */
  const fullName = `${P.firstName} ${P.lastName}`;
  document.title = `${fullName} — Portfolio`;
  $$(".logo-name").forEach((el) => (el.textContent = fullName));
  $("#hero-roles").textContent = P.roles.join(" · ");
  $("#hero-title").innerHTML =
    `<span class="name">${P.firstName} <span class="ln">${P.lastName}</span></span>` +
    `<span class="tag">${P.headline[0]} <em>${P.headline[1]}</em> ${P.headline[2]}</span>`;
  $("#hero-title").classList.add("split-words");
  $("#hero-bio").textContent = P.bio;
  $("#hero-github").href = P.github;
  $("#hero-resume").href = P.resume;
  $("#stats").innerHTML = P.stats.map(s =>
    `<div class="stat"><b><span data-count="${s.value}" data-dec="${s.decimals || 0}">0</span><i>${s.suffix}</i></b><span>${s.label}</span></div>`).join("");

  $("#toolkit-grid").innerHTML = P.toolkit.map((t, i) => `
    <div class="tool reveal" data-level="${t.level}" style="transition-delay:${(i % 2) * 80}ms">
      <div class="tool-top">
        <div><span class="tool-idx">${String(i + 1).padStart(2, "0")}</span><span class="tool-name">${t.name}</span><div class="tool-tag">${t.tag}</div></div>
        <span class="tool-pct">0%</span>
      </div>
      <div class="tool-bar"><i></i></div>
      <div class="tool-segs">${"<b></b>".repeat(20)}</div>
    </div>`).join("");

  $("#projects").innerHTML = P.projects.map((p, i) => `
    <article class="project reveal" style="transition-delay:${(i % 2) * 100}ms">
      <div class="project-top"><span class="project-num">${String(i + 1).padStart(2, "0")}</span><span class="project-cat">${p.category}</span></div>
      <div class="project-meta mono"><span>${p.year || ""}</span>${p.status ? `<span class="project-status">● ${p.status}</span>` : ""}</div>
      <h3>${p.title}</h3>
      <dl class="pp"><dt>Problem</dt><dd>${p.problem}</dd><dt>Proof</dt><dd>${p.proof}</dd></dl>
      <div class="chips">${p.stack.map(s => `<span class="chip">${s}</span>`).join("")}</div>
      <a class="arrow" href="${p.link}" target="_blank" rel="noopener" aria-label="Open ${p.title}" data-hover>→</a>
    </article>`).join("");

  $("#experience").innerHTML = (P.experience || []).map((x, i) => `
    <article class="exp reveal ${i % 2 ? "flip" : ""} ${(x.status || "").toLowerCase() === "current" ? "current" : ""}">
      <figure class="exp-shot"><img src="${x.image}" alt="${x.imageAlt}" loading="lazy" /></figure>
      <div class="exp-body">
        <div class="tl-meta">${x.when ? `<span>${[x.when, x.mode].filter(Boolean).join(" · ")}</span>` : ""}<span class="tl-status">${x.status ? x.status + " · " : ""}Internship</span></div>
        <h3>${x.role}</h3>
        <div class="org">${x.org}</div>
        <ul class="exp-points">${x.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        <div class="chips">${x.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
        ${x.certificate ? `<a href="${x.certificate}" target="_blank" rel="noopener" class="exp-cert mono" data-hover>✓ Verified certificate${x.certificateId ? ` · ${x.certificateId}` : ""} ↗</a>` : ""}
      </div>
    </article>`).join("");

  $("#timeline").innerHTML = P.timeline.map(t => `
    <li class="tl reveal ${t.status.toLowerCase() === "current" ? "current" : ""}">
      <div class="tl-meta"><span>${t.when}</span><span class="tl-status">${t.status}</span></div>
      <h3>${t.title}</h3><div class="org">${t.org}</div><p>${t.text}</p>
    </li>`).join("");

  const ach = P.achievements || [];
  $("#achievements").innerHTML = ach.map((a) => `
    <article class="achievement reveal">
      <div class="ach-icon">${a.icon}</div>
      <div>
        <div class="cert-top mono"><span>${a.event}</span><span>${a.year}</span></div>
        <h3>${a.title}</h3>
        <p>${a.detail}</p>
        ${a.link ? `<a href="${a.link}" target="_blank" rel="noopener" class="cert-link mono" data-hover>View certificate ↗</a>` : ""}
      </div>
    </article>`).join("");

  $("#profiles").innerHTML = (P.codingProfiles || []).map((c, i) => `
    <a class="profile reveal" href="${c.url}" target="_blank" rel="noopener" data-hover
       style="--pc:${c.color};transition-delay:${i * 70}ms">
      <span class="profile-mark mono">${c.platform.slice(0, 2)}</span>
      <span class="profile-text"><b>${c.platform}</b><span class="mono">@${c.handle}</span></span>
      <span class="profile-arrow">↗</span>
    </a>`).join("");

  $("#certs-grid").innerHTML = P.certifications.map((c, i) => `
    <article class="cert reveal" style="transition-delay:${(i % 3) * 80}ms">
      <div class="cert-top mono"><span>${c.issuer}</span><span>${c.date}</span></div>
      <h3>${c.title}</h3>
      <p>${c.detail}</p>
      <a href="${c.link}" target="_blank" rel="noopener" class="cert-link mono" data-hover>${c.linkLabel} ↗</a>
    </article>`).join("");

  $("#about-body").innerHTML = P.about.map(p => `<p class="reveal">${p}</p>`).join("");

  $("#contact-links").innerHTML = [
    ["Email", P.email, `mailto:${P.email}`],
    ["GitHub", "github ↗", P.github],
    ["LinkedIn", "linkedin ↗", P.linkedin],
    ["Based in", P.location, null],
  ].map(([k, v, href]) => href
    ? `<a href="${href}" target="_blank" rel="noopener" data-hover>${v}<span>${k}</span></a>`
    : `<a>${v}<span>${k}</span></a>`).join("");

  $("#year").textContent = new Date().getFullYear();
  $("#footer-name").textContent = P.fullName || fullName;

  $$(".split-words").forEach(splitWords);

  // side index
  $("#side-index").innerHTML = $$("main section").map(s =>
    `<a href="#${s.id}" data-hover>${s.dataset.index}<span>${s.dataset.label}</span></a>`).join("");

  /* =================== CUSTOM CURSOR =================== */
  const dot = $("#cursor-dot"), ring = $("#cursor-ring");
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { ...mouse };
  const DOT_R = 3, RING_R = 19;           // half of the CSS sizes
  let scale = 1, pressed = false, last = performance.now();
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mouse.x = e.clientX; mouse.y = e.clientY;
    root.classList.add("cursor-on");
  }, { passive: true });
  document.addEventListener("mouseleave", () => root.classList.remove("cursor-on"));
  addEventListener("pointerdown", () => (pressed = true), { passive: true });
  addEventListener("pointerup", () => (pressed = false), { passive: true });
  document.addEventListener("mouseover", (e) => {
    ring.classList.toggle("hover", !!e.target.closest("a, button, [data-hover], input, textarea, .tab"));
  });
  // frame-rate independent easing: same feel at 60Hz, 120Hz or on a slow frame
  const ease = (rate, dt) => 1 - Math.pow(1 - rate, dt / 16.667);
  (function loopCursor(now) {
    const dt = Math.min(64, now - last); last = now;
    const k = ease(0.35, dt);
    ringPos.x += (mouse.x - ringPos.x) * k;
    ringPos.y += (mouse.y - ringPos.y) * k;
    const target = pressed ? 0.65 : ring.classList.contains("hover") ? 1.7 : 1;
    scale += (target - scale) * ease(0.22, dt);
    dot.style.transform = `translate3d(${mouse.x - DOT_R}px, ${mouse.y - DOT_R}px, 0)`;
    ring.style.transform = `translate3d(${ringPos.x - RING_R}px, ${ringPos.y - RING_R}px, 0) scale(${scale.toFixed(3)})`;
    requestAnimationFrame(loopCursor);
  })(last);

  /* =================== WELCOME SCREEN =================== */
  const welcome = $("#welcome");
  const enterBtn = $("#enter-btn");
  let entered = false;

  // floating particle field behind welcome
  (function welcomeField() {
    const c = $("#welcome-canvas");
    let { ctx, w, h } = fitCanvas(c);
    const pts = Array.from({ length: 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }));
    addEventListener("resize", () => ({ ctx, w, h } = fitCanvas(c)));
    (function draw() {
      if (entered && welcome.classList.contains("gone")) return;
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 130) { ctx.strokeStyle = hexA(ACCENT, (1 - d / 130) * .18); ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
        ctx.fillStyle = hexA(ACCENT, .5); ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 1.4, 0, 7); ctx.fill();
      }
      requestAnimationFrame(draw);
    })();
  })();

  // name letters
  $("#welcome-year").textContent = new Date().getFullYear();
  $("#welcome-tag").innerHTML = `${P.headline[0]} <em>${P.headline[1]}</em> ${P.headline[2]}`;
  $("#welcome-loc").textContent = P.location;
  const clock = $("#welcome-clock");
  const tick = () => {
    try { clock.textContent = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }) + " IST"; } catch (e) {}
  };
  tick(); const clockTimer = setInterval(tick, 15000);

  const wn = $("#welcome-name");
  wn.innerHTML = [...P.firstName].map(ch => `<span>${ch}</span>`).join("") + "&nbsp;" +
    [...P.lastName].map(ch => `<span class="last">${ch}</span>`).join("");
  $$("span", wn).forEach((s, i) => setTimeout(() => s.classList.add("in"), 350 + i * 70));

  // boot log + loader
  const bootLines = [
    `$ python portfolio.py --user visitor`,
    `<span class="ok">✓</span> loaded toolkit · ${P.toolkit.length} capabilities`,
    `<span class="ok">✓</span> indexed projects · ${P.projects.length} case studies`,
    `<span class="ok">✓</span> wired skill network · ${P.skillGraph.reduce((n, c) => n + c.skills.length, 0)} nodes`,
    `<span class="ok">ready.</span> press enter to explore →`,
  ];
  const boot = $("#boot");
  bootLines.forEach((l, i) => setTimeout(() => { boot.innerHTML += l + "<br>"; }, 500 + i * 420));

  // typewriter role
  const roleText = P.roles.join("  ·  ");
  const roleEl = $("#welcome-role");
  [...roleText].forEach((ch, i) => setTimeout(() => { if (roleEl.isConnected) roleEl.textContent += ch; }, 1100 + i * 32));

  const bar = $("#loader-bar"), pct = $("#loader-pct");
  const LOAD_MS = reduceMotion ? 200 : 2400;
  const t0 = performance.now();
  (function load(now) {
    const k = Math.max(0, Math.min(1, (now - t0) / LOAD_MS));
    const eased = 1 - Math.pow(1 - k, 3);
    bar.style.width = eased * 100 + "%";
    pct.textContent = Math.round(eased * 100) + "%";
    if (k < 1) requestAnimationFrame(load);
    else { enterBtn.classList.add("show"); pct.textContent = "100%"; }
  })(t0);

  function enter() {
    if (entered || !enterBtn.classList.contains("show")) return;
    entered = true;
    welcome.classList.add("leaving");
    setTimeout(() => {
      welcome.classList.add("gone");
      document.body.classList.remove("locked");
      window.scrollTo(0, 0);
      if (lenis) { lenis.scrollTo(0, { immediate: true }); lenis.start(); }
      startSite();
    }, 520);
    setTimeout(() => { welcome.remove(); clearInterval(clockTimer); }, 1500);
  }
  enterBtn.addEventListener("click", enter);
  addEventListener("keydown", (e) => { if (e.key === "Enter") enter(); });
  // ?skip in the URL jumps straight past the welcome screen (handy for testing)
  if (/[?&]skip\b/.test(location.search)) { enterBtn.classList.add("show"); enter(); }

  /* =================== HERO NEURAL NETWORK =================== */
  function neuralNet() {
    const c = $("#neural");
    let { ctx, w, h } = fitCanvas(c);
    let nodes = [], pulses = [];
    const hero = $("#home");
    const local = { x: -9999, y: -9999 };
    hero.addEventListener("mousemove", (e) => { const r = c.getBoundingClientRect(); local.x = e.clientX - r.left; local.y = e.clientY - r.top; });
    hero.addEventListener("mouseleave", () => { local.x = local.y = -9999; });

    let visible = true;
    new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(hero);
    function seed() {
      const count = Math.round(Math.min(w < 700 ? 45 : 100, (w * h) / 12000));
      nodes = Array.from({ length: count }, () => {
        // bias toward top-right
        const x = w * (1 - Math.pow(Math.random(), 1.7) * 0.72);
        const y = h * Math.pow(Math.random(), 1.5) * 0.9;
        return { x, y, ox: x, oy: y, vx: 0, vy: 0, r: Math.random() * 1.8 + 1, ph: Math.random() * 6.28 };
      });
    }
    seed();
    let rz;
    addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { ({ ctx, w, h } = fitCanvas(c)); seed(); }, 150); });

    const LINK = 140;
    let t = 0;
    (function draw() {
      requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      // physics: drift around origin + cursor attraction
      nodes.forEach((n) => {
        const tx = n.ox + Math.cos(t + n.ph) * 10, ty = n.oy + Math.sin(t * 1.3 + n.ph) * 10;
        n.vx += (tx - n.x) * 0.01; n.vy += (ty - n.y) * 0.01;
        const dx = local.x - n.x, dy = local.y - n.y, d = Math.hypot(dx, dy);
        if (d < 200 && d > 1) { n.vx += (dx / d) * 0.25; n.vy += (dy / d) * 0.25; }
        n.vx *= 0.88; n.vy *= 0.88; n.x += n.vx; n.y += n.vy;
      });
      const fade = (x) => Math.min(1, Math.max(0.08, (x / w - 0.25) * 1.8));
      // edges
      const edges = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            edges.push([a, b]);
            ctx.strokeStyle = hexA(ACCENT2, (1 - d / LINK) * 0.35 * fade((a.x + b.x) / 2));
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        // links to cursor
        const dm = Math.hypot(a.x - local.x, a.y - local.y);
        if (dm < 190) {
          ctx.strokeStyle = hexA(ACCENT, (1 - dm / 190) * 0.6);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(local.x, local.y); ctx.stroke();
        }
      }
      // pulses traveling along edges
      if (!reduceMotion && edges.length && Math.random() < 0.12 && pulses.length < 26) {
        const [a, b] = edges[(Math.random() * edges.length) | 0];
        pulses.push({ a, b, k: 0, s: 0.012 + Math.random() * 0.02 });
      }
      pulses = pulses.filter((p) => {
        p.k += p.s;
        const x = p.a.x + (p.b.x - p.a.x) * p.k, y = p.a.y + (p.b.y - p.a.y) * p.k;
        ctx.fillStyle = hexA(ACCENT, 0.9 * fade(x));
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 7); ctx.fill();
        return p.k < 1;
      });
      // nodes
      nodes.forEach((n) => {
        const near = Math.hypot(n.x - local.x, n.y - local.y) < 190;
        const f = fade(n.x);
        if (near) { ctx.fillStyle = hexA(ACCENT, 0.15); ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 5, 0, 7); ctx.fill(); }
        ctx.fillStyle = near ? ACCENT : hexA(ACCENT2, 0.85 * f);
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill();
      });
    })();
  }

  /* =================== CODE CARD =================== */
  function codeCard() {
    const tabs = $("#code-tabs"), body = $("#code-body"), lineInfo = $("#code-lines");
    const files = Object.keys(P.snippets);
    let timer = null;
    tabs.innerHTML = files.map((f, i) => `<button class="tab ${i ? "" : "active"}" data-f="${f}">${f}</button>`).join("");
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      $$(".tab", tabs).forEach((t) => t.classList.toggle("active", t === b));
      type(b.dataset.f);
    });

    function type(file) {
      clearTimeout(timer);
      body.innerHTML = "";
      const lines = P.snippets[file];
      // pre-build structure, then reveal char by char
      const queue = [];
      lines.forEach((tokens, li) => {
        const line = document.createElement("span");
        line.className = "line"; line.dataset.n = li + 1;
        body.appendChild(line);
        if (!tokens.length) queue.push({ line, empty: true, li });
        tokens.forEach(([cls, text]) => {
          const s = document.createElement("span"); s.className = cls; line.appendChild(s);
          [...text].forEach((ch) => queue.push({ s, ch, line, li }));
        });
      });
      $$(".line", body).forEach((l) => (l.style.display = "none"));
      const caret = document.createElement("span"); caret.className = "caret";
      let i = 0;
      (function step() {
        if (i >= queue.length) { lineInfo.textContent = `Ln ${lines.length}`; return; }
        const q = queue[i++];
        q.line.style.display = "block";
        if (!q.empty) q.s.textContent += q.ch;
        q.line.appendChild(caret);
        lineInfo.textContent = `Ln ${q.li + 1}`;
        timer = setTimeout(step, reduceMotion ? 0 : q.ch === " " ? 8 : 16 + Math.random() * 24);
      })();
    }
    type(files[0]);
  }

  /* =================== SCROLL REVEALS =================== */
  function countUp(el, to, dur = 1600, suffix = "", dec = 0) {
    const t0 = performance.now();
    (function f(now) {
      const k = Math.max(0, Math.min(1, (now - t0) / dur)), v = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec);
      el.textContent = v + suffix;
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  function observers() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("in");
        // once the word-reveal has finished, stop clipping so tails (g, y, p) always show in full
        if (el.classList.contains("split-words")) {
          const words = el.querySelectorAll(".w").length;
          setTimeout(() => el.classList.add("done"), 1000 + words * 45);
        }
        if (el.classList.contains("tool")) {
          const lvl = +el.dataset.level;
          $(".tool-bar i", el).style.width = lvl + "%";
          countUp($(".tool-pct", el), lvl, 1600, "%");
          const segs = $$(".tool-segs b", el), on = Math.round(lvl / 5);
          segs.forEach((s, i) => i < on && setTimeout(() => s.classList.add("on"), 200 + i * 60));
        }
        io.unobserve(el);
      });
    }, { threshold: 0.18 });
    $$(".reveal, .split-words, .section-head").forEach((el) => io.observe(el));

    $$("[data-count]").forEach((el) => countUp(el, +el.dataset.count, 1800, "", +el.dataset.dec));

    // active section tracking
    const links = [...$$(".side-index a"), ...$$(".nav nav a")];
    const secIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section").forEach((s) => secIO.observe(s));

    const sideIndex = $("#side-index");
    const onScroll = () => {
      $(".nav").classList.toggle("scrolled", scrollY > 20);
      sideIndex.classList.toggle("show", scrollY > innerHeight * 0.7);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // spotlight on project cards
    $$(".project").forEach((card) => card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }));
  }

  /* =================== SKILL NETWORK GRAPH =================== */
  function skillGraph() {
    const c = $("#skill-graph");
    let { ctx, w, h } = fitCanvas(c);
    let nodes = [], edges = [];
    let drag = null, hover = null, downAt = null;

    function build() {
      nodes = []; edges = [];
      const core = { id: "core", label: fullName, type: "core", x: w / 2, y: h / 2, vx: 0, vy: 0, r: 34 };
      nodes.push(core);
      P.skillGraph.forEach((cat, i) => {
        const a = (i / P.skillGraph.length) * Math.PI * 2 - Math.PI / 2;
        const n = { id: "c" + i, label: cat.name, type: "cat", data: cat, expanded: false, x: w / 2 + Math.cos(a) * 140, y: h / 2 + Math.sin(a) * 140, vx: 0, vy: 0, r: 22 };
        nodes.push(n); edges.push([core, n, 150]);
      });
    }
    function toggle(cat) {
      if (cat.expanded) {
        const kids = nodes.filter((n) => n.parent === cat);
        nodes = nodes.filter((n) => n.parent !== cat);
        edges = edges.filter((e) => !kids.includes(e[1]));
      } else {
        cat.data.skills.forEach((s) => {
          const n = { id: cat.id + s, label: s, type: "skill", parent: cat, x: cat.x + (Math.random() - .5) * 20, y: cat.y + (Math.random() - .5) * 20, vx: 0, vy: 0, r: 9, born: performance.now() };
          nodes.push(n); edges.push([cat, n, 80]);
        });
      }
      cat.expanded = !cat.expanded;
    }
    build();
    toggle(nodes[1]); // start with one domain open as a hint

    addEventListener("resize", () => { ({ ctx, w, h } = fitCanvas(c)); });
    $("#graph-reset").addEventListener("click", () => { build(); });

    const pos = (e) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const hit = (p) => [...nodes].reverse().find((n) => Math.hypot(n.x - p.x, n.y - p.y) < n.r + 6);
    c.addEventListener("pointerdown", (e) => {
      const p = pos(e); const n = hit(p);
      downAt = p;
      if (n) { drag = n; c.setPointerCapture(e.pointerId); }
    });
    c.addEventListener("pointermove", (e) => {
      const p = pos(e);
      hover = hit(p);
      ring.classList.toggle("hover", !!hover);
      if (drag) { drag.x = p.x; drag.y = p.y; drag.vx = drag.vy = 0; }
    });
    c.addEventListener("pointerup", (e) => {
      const p = pos(e);
      if (drag && downAt && Math.hypot(p.x - downAt.x, p.y - downAt.y) < 6) {
        if (drag.type === "cat") toggle(drag);
        else if (drag.type === "core") {
          const cats = nodes.filter((n) => n.type === "cat");
          const anyClosed = cats.some((n) => !n.expanded);
          cats.forEach((n) => { if (n.expanded !== anyClosed) toggle(n); });
        }
      }
      drag = null; downAt = null;
    });
    c.addEventListener("pointerleave", () => { hover = null; });

    let visible = false;
    new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(c);

    (function tick(now) {
      requestAnimationFrame(tick);
      if (!visible) return;
      // forces
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy || 1;
          const d = Math.sqrt(d2), f = Math.min(4, 1800 / d2);
          dx /= d; dy /= d;
          a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
        }
      }
      edges.forEach(([a, b, len]) => {
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - len) * 0.012;
        a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      });
      nodes.forEach((n) => {
        n.vx += (w / 2 - n.x) * (n.type === "core" ? 0.02 : 0.0012);
        n.vy += (h / 2 - n.y) * (n.type === "core" ? 0.02 : 0.0012);
        if (n === drag) return;
        n.vx *= 0.82; n.vy *= 0.82; n.x += n.vx; n.y += n.vy;
        n.x = Math.max(n.r + 4, Math.min(w - n.r - 4, n.x));
        n.y = Math.max(n.r + 4, Math.min(h - n.r - 4, n.y));
      });

      // draw
      ctx.clearRect(0, 0, w, h);
      edges.forEach(([a, b]) => {
        const hl = hover && (hover === a || hover === b);
        ctx.strokeStyle = hl ? hexA(ACCENT, .8) : b.type === "skill" ? hexA(MUTED, .25) : hexA(ACCENT2, .45);
        ctx.lineWidth = hl ? 1.6 : 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      nodes.forEach((n) => {
        const grow = n.born ? Math.min(1, (now - n.born) / 400) : 1;
        const r = n.r * grow * (hover === n ? 1.15 : 1);
        const col = n.type === "core" ? ACCENT : n.type === "cat" ? ACCENT2 : MUTED;
        if (n.type !== "skill") {
          ctx.fillStyle = hexA(col, .12); ctx.beginPath(); ctx.arc(n.x, n.y, r + 10 + Math.sin(now / 500) * 2, 0, 7); ctx.fill();
        }
        ctx.fillStyle = n.type === "skill" ? CARD : hexA(col, .18);
        ctx.strokeStyle = col; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill(); ctx.stroke();
        if (n.type === "cat") {
          ctx.fillStyle = col; ctx.font = "600 13px JetBrains Mono"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(n.expanded ? "−" : "+", n.x, n.y + 1);
        }
        ctx.globalAlpha = grow;
        ctx.fillStyle = n.type === "skill" ? TEXT2 : TEXT;
        ctx.font = n.type === "core" ? "600 13px Space Grotesk" : n.type === "cat" ? "500 13px Space Grotesk" : "12px JetBrains Mono";
        ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText(n.label, n.x, n.y + r + 8);
        ctx.globalAlpha = 1;
      });
    })(performance.now());
  }

  /* =================== CONTACT =================== */
  // Messages are delivered to P.email by FormSubmit (formsubmit.co): free, no server, no account.
  // The very first message triggers a one-time "activate" email that must be confirmed.
  const form = $("#contact-form"), status = $("#form-status"), sendBtn = $("button[type=submit]", form);
  const setStatus = (msg, kind) => { status.innerHTML = msg; status.className = `form-status mono ${kind || ""}`; };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (f.get("_honey")) return;                      // bot filled the trap
    const name = String(f.get("name")).trim(), email = String(f.get("email")).trim(), message = String(f.get("message")).trim();
    if (!name || !email || !message) { setStatus("Please fill in all three fields.", "err"); return; }

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending…";
    setStatus("");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);   // never hang on "Sending…"
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${P.email}`, {
        method: "POST",
        signal: ctrl.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name, email, message,
          _subject: `Portfolio message from ${name}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (/activat/i.test(data.message || "")) {
        setStatus("The form is being set up and isn't receiving messages yet. Please email me directly for now:<br>" +
          `<a href="mailto:${P.email}">${P.email}</a>`, "err");
        return;
      }
      if (!res.ok || String(data.success) === "false") throw new Error(data.message || res.status);
      form.reset();
      setStatus("✓ Message sent! I'll get back to you soon.", "ok");
    } catch (err) {
      const mail = `mailto:${P.email}?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(message + "\n\n— " + name + " (" + email + ")")}`;
      setStatus(`Couldn't send right now. <a href="${mail}">Email me directly</a> at ${P.email}.`, "err");
    } finally {
      clearTimeout(timer);
      sendBtn.disabled = false;
      sendBtn.textContent = "Send message →";
    }
  });

  /* =================== START =================== */
  let started = false;
  function startSite() {
    if (started) return; started = true;
    neuralNet();
    codeCard();
    observers();
    skillGraph();
  }
})();
