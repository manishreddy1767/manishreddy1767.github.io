/* =========================================================
   Nova — portfolio companion.
   Answers questions about Manish using data.js only
   (no API keys, no server; runs entirely in the browser).
   ========================================================= */
(() => {
  const P = PROFILE;
  const NAME = P.firstName;

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => " " + String(s).toLowerCase().replace(/[^a-z0-9+#.\s]/g, " ").replace(/\s+/g, " ").trim() + " ";
  // longer words match as prefixes ("project" hits "projects"); short ones (hi, yo, cv) only as whole words
  const has = (text, word) => text.includes(" " + word + (word.length <= 3 ? " " : ""));
  const a = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
  const go = (id, label) => `<a href="#${id}" data-nova-jump>${esc(label)} →</a>`;

  /* ---------- knowledge built from data.js ---------- */
  const PROJECT_ALIASES = {
    "Claim-Aware Adaptive RAG": ["claim", "rag", "hallucination", "retrieval", "grounded"],
    "CodeSentinel AI": ["codesentinel", "sentinel", "vulnerab", "security", "gnn", "graph neural"],
    "SkillPilot AI": ["skillpilot", "skill pilot", "career assistant", "ollama", "desktop"],
    "CareNest": ["carenest", "care nest", "parents", "elder", "family care"],
  };
  const projectAliases = (p) => [p.title.toLowerCase().replace(/[^a-z]/g, ""), ...(PROJECT_ALIASES[p.title] || [])];

  const skillIndex = [];
  P.skillGraph.forEach((g) => g.skills.forEach((s) => skillIndex.push({ skill: s, group: g.name })));

  const projectAnswer = (p) =>
    `<b>${esc(p.title)}</b> <span class="nova-tag">${esc(p.category)} · ${esc(p.year)}</span>
     <p><b>Problem:</b> ${esc(p.problem)}</p>
     <p><b>What he built:</b> ${esc(p.proof)}</p>
     <p class="nova-chips-inline">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</p>
     <p>${a(p.link, "View on GitHub ↗")}</p>`;

  const internshipAnswer = (x) =>
    `<b>${esc(x.role)}</b> at <b>${esc(x.org)}</b>${x.when ? ` <span class="nova-tag">${esc(x.when)}${x.mode ? " · " + esc(x.mode) : ""}</span>` : ""}
     ${ul(x.points.map(esc))}
     ${x.certificate ? `<p>${a(x.certificate, "Verified certificate ↗")}</p>` : ""}`;

  const A = {
    greet: () => `Hey! 👋 I'm <b>Nova</b>, ${NAME}'s portfolio companion. Ask me about his projects, skills, internships, achievements, or how to reach him.`,
    about: () => `<b>${esc(P.fullName)}</b> is an ${esc(P.roles[0])} and ${esc(P.roles[1])} based in ${esc(P.location)}.
      <p>${esc(P.bio)}</p><p>${go("about", "More about him")}</p>`,
    projects: () => `${NAME} has ${P.projects.length} featured projects:
      ${ul(P.projects.map((p) => `<b>${esc(p.title)}</b>: ${esc(p.category)}`))}
      Ask about any one of them, e.g. <i>"Tell me about CodeSentinel"</i>. ${go("work", "See all projects")}`,
    skills: () => `Here's ${NAME}'s stack:
      ${ul(P.skillGraph.map((g) => `<b>${esc(g.name)}:</b> ${g.skills.map(esc).join(", ")}`))}
      ${go("network", "Explore the skill network")}`,
    experience: () => `${NAME} has done ${P.experience.length} internships:
      ${ul(P.experience.map((x) => `<b>${esc(x.role)}</b> at ${esc(x.org)}${x.when ? " (" + esc(x.when) + ")" : ""}`))}
      Ask about <i>AISPRY</i> or <i>Thiranex</i> for details. ${go("career", "View experience")}`,
    education: () => `${ul(P.timeline.map((t) => `<b>${esc(t.title)}</b>, ${esc(t.org)} <span class="nova-tag">${esc(t.when)}</span><br>${esc(t.text)}`))}`,
    achievements: () => `Highlights:
      ${ul(P.achievements.map((x) => `${x.icon} <b>${esc(x.title)}</b>, ${esc(x.event)}${x.year ? " (" + esc(x.year) + ")" : ""}`))}
      ${go("certs", "See achievements")}`,
    certs: () => `Certifications:
      ${ul(P.certifications.map((c) => `<b>${esc(c.title)}</b> (${esc(c.issuer)}, ${esc(c.date)}). ${a(c.link, c.linkLabel + " ↗")}`))}`,
    profiles: () => `Coding profiles:
      ${ul(P.codingProfiles.map((c) => `${a(c.url, c.platform)} (@${esc(c.handle)})`))}`,
    contact: () => `You can reach ${NAME} here:
      ${ul([
        `Email: ${a("mailto:" + P.email, P.email)}`,
        `LinkedIn: ${a(P.linkedin, "linkedin.com/in/manish-reddy")}`,
        `GitHub: ${a(P.github, "github.com/manishreddy1767")}`,
      ])}
      Or use the form: ${go("contact", "Contact section")}`,
    resume: () => `Here's ${NAME}'s résumé: ${a(P.resume, "Download résumé (PDF) ↗")}`,
    hire: () => `${NAME} is currently <b>looking for AI/ML internships</b>, especially around LLMs, RAG, NLP and applied deep learning.
      <p>Best way to reach him: ${a("mailto:" + P.email, P.email)}, or ${a(P.resume, "grab the résumé ↗")}.</p>`,
    location: () => `${NAME} is based in <b>${esc(P.location)}</b>.`,
    thanks: () => `Anytime! 🙌 Anything else you'd like to know about ${NAME}?`,
    nova: () => `I'm <b>Nova</b>, a small assistant built into this site. I answer from ${NAME}'s portfolio data, so I'm quick and always on-topic. 🙂`,
    fallback: () => `Hmm, I'm not sure about that one. I know about ${NAME}'s <b>projects</b>, <b>skills</b>, <b>internships</b>, <b>education</b>, <b>achievements</b>, <b>certifications</b> and <b>contact</b> details. Try one of the buttons below!`,
  };

  // intents: [answer key, trigger words]; the best-scoring one wins
  const INTENTS = [
    ["greet", ["hi", "hello", "hey", "hii", "yo", "good morning", "good evening", "namaste"]],
    ["thanks", ["thank", "thx", "great", "awesome", "cool", "nice"]],
    ["nova", ["who are you", "your name", "are you a bot", "are you ai", "nova"]],
    ["hire", ["hire", "hiring", "available", "open to", "looking for", "job", "opportunit", "intern for", "recruit"]],
    ["resume", ["resume", "résumé", "cv", "download"]],
    ["contact", ["contact", "email", "mail", "reach", "linkedin", "phone", "connect", "message", "talk"]],
    ["profiles", ["leetcode", "codechef", "hackerrank", "geeksforgeeks", "gfg", "coding profile", "competitive", "dsa"]],
    ["certs", ["certif", "course", "coursera", "nptel", "deloitte", "cisco", "andrew ng"]],
    ["achievements", ["achiev", "award", "hackathon", "win", "won", "winner", "finalist", "solvex", "hackindia", "prize"]],
    ["education", ["educat", "college", "university", "degree", "btech", "b.tech", "cgpa", "gpa", "marks", "school", "study", "studies", "vardhaman"]],
    ["experience", ["experience", "intern", "work experience", "worked", "company", "job history"]],
    ["projects", ["project", "built", "build", "portfolio work", "made", "github repo"]],
    ["skills", ["skill", "stack", "tech", "technolog", "language", "tools", "framework", "know"]],
    ["location", ["where", "location", "based", "city", "live"]],
    ["about", ["about", "who is", "tell me about him", "yourself", "introduce", "summary", "manish"]],
  ];

  function reply(raw) {
    const t = norm(raw);

    // 1) a specific project?
    const proj = P.projects.find((p) => projectAliases(p).some((w) => has(t, w)));
    if (proj) return projectAnswer(proj);

    // 2) a specific internship?
    const job = P.experience.find((x) => has(t, x.org.toLowerCase()));
    if (job) return internshipAnswer(job);

    // 3) best matching intent
    let best = null, bestScore = 0;
    INTENTS.forEach(([key, words]) => {
      const score = words.reduce((n, w) => n + (has(t, w) ? (w.includes(" ") ? 2 : 1) : 0), 0);
      if (score > bestScore) { best = key; bestScore = score; }
    });

    // 4) "does he know X?" on a specific skill
    const skillHits = skillIndex.filter(({ skill }) => has(t, skill.toLowerCase()));
    if (skillHits.length && (!best || best === "skills")) {
      return skillHits.map(({ skill, group }) => `✅ Yes, <b>${esc(skill)}</b> is part of ${NAME}'s <b>${esc(group)}</b> toolkit.`).join("<br>") +
        `<p>${go("network", "See the full skill network")}</p>`;
    }

    return (A[best] || A.fallback)();
  }

  /* ---------- UI ---------- */
  const CHIPS = [["Projects", "What projects has he built?"], ["Skills", "What are his skills?"], ["Internships", "Tell me about his internships"],
                 ["Achievements", "What has he achieved?"], ["Contact", "How can I contact him?"], ["Résumé", "Can I see his resume?"]];

  const root = document.createElement("div");
  root.className = "nova";
  root.innerHTML = `
    <button class="nova-launch" type="button" aria-expanded="false" aria-controls="nova-panel" data-hover>
      <span class="nova-dot"></span>
      <span class="nova-launch-text"><span class="nova-name mono">NOVA <em>COMPANION</em></span><span class="nova-sub mono">Ask about ${esc(NAME)}</span></span>
    </button>
    <section class="nova-panel" id="nova-panel" role="dialog" aria-label="Chat with Nova" hidden>
      <header class="nova-head">
        <div class="nova-avatar mono">N</div>
        <div><b>Nova</b><span class="nova-status mono"><i></i>online · portfolio companion</span></div>
        <button class="nova-close" type="button" aria-label="Close chat" data-hover>✕</button>
      </header>
      <div class="nova-log" data-lenis-prevent aria-live="polite"></div>
      <div class="nova-chips">${CHIPS.map(([l, q]) => `<button type="button" data-q="${esc(q)}" data-hover>${esc(l)}</button>`).join("")}</div>
      <form class="nova-form" autocomplete="off">
        <input class="nova-input" type="text" placeholder="Ask about ${esc(NAME)}…" aria-label="Your question" maxlength="200" />
        <button class="nova-send" type="submit" aria-label="Send" data-hover>
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </form>
    </section>`;
  document.body.appendChild(root);

  const launch = root.querySelector(".nova-launch"), panel = root.querySelector(".nova-panel");
  const log = root.querySelector(".nova-log"), form = root.querySelector(".nova-form"), input = root.querySelector(".nova-input");
  let greeted = false, busy = false;

  const add = (html, who) => {
    const m = document.createElement("div");
    m.className = `nova-msg ${who}`;
    m.innerHTML = html;
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  };
  const botSay = (html) => {
    busy = true;
    const typing = add(`<span class="nova-typing"><i></i><i></i><i></i></span>`, "bot");
    setTimeout(() => { typing.remove(); add(html, "bot"); busy = false; }, 450 + Math.min(700, html.length * 1.2));
  };

  /* ---------- optional Gemini (via your Cloudflare Worker; the key never touches this site) ---------- */
  const ENDPOINT = (P.nova && P.nova.endpoint) || "";
  const history = [];                       // [{ role: "user" | "model", text }]
  // tiny, safe markdown → HTML for model replies (escape first, then format)
  const md = (s) => {
    const lines = esc(s).split(/\n/);
    let html = "", inList = false;
    lines.forEach((ln) => {
      const item = ln.match(/^\s*[-*•]\s+(.*)/);
      if (item) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${item[1]}</li>`; return; }
      if (inList) { html += "</ul>"; inList = false; }
      if (ln.trim()) html += `<p>${ln}</p>`;
    });
    if (inList) html += "</ul>";
    return html
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+|#[\w-]+|assets\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/^<p>/, "");
  };
  async function askGemini(q) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [...history, { role: "user", text: q }].slice(-10) }),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data.reply) throw new Error("empty reply");
    return data.reply;
  }

  const ask = async (q) => {
    q = q.trim();
    if (!q || busy) return;
    add(esc(q), "me");
    if (!ENDPOINT) { botSay(reply(q)); return; }

    busy = true;
    const typing = add(`<span class="nova-typing"><i></i><i></i><i></i></span>`, "bot");
    let html;
    try {
      const text = await askGemini(q);
      history.push({ role: "user", text: q }, { role: "model", text });
      html = md(text);
    } catch (err) {
      html = reply(q);                      // offline / quota / error → built-in answers
    }
    typing.remove(); add(html, "bot"); busy = false;
  };

  const open = (state) => {
    panel.hidden = !state;
    root.classList.toggle("open", state);
    launch.setAttribute("aria-expanded", String(state));
    if (state) {
      if (!greeted) { greeted = true; botSay(A.greet()); }
      setTimeout(() => input.focus(), 50);
    }
  };
  launch.addEventListener("click", () => open(panel.hidden));
  root.querySelector(".nova-close").addEventListener("click", () => open(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) open(false); });
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); input.value = ""; });
  root.querySelector(".nova-chips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.dataset.q); });
  // in-page links from answers close the panel on small screens
  log.addEventListener("click", (e) => { if (e.target.closest("[data-nova-jump]") && innerWidth < 640) open(false); });
})();
