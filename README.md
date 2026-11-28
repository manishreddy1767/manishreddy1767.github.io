# Manish Reddy — Portfolio

**Live site → [manishreddy1767.github.io](https://manishreddy1767.github.io)**

Personal portfolio of **Bhooma Manish Reddy**, AI/ML engineer and Computer Science undergraduate at Vardhaman College of Engineering, Hyderabad. It brings together my projects, internships, hackathons, certifications and coding profiles on one fast, animated, single-page site.

## What's inside

| Section | What it shows |
|---|---|
| **Welcome** | Intro screen with a `boot.sh` terminal, loader and an **Enter Portfolio** button |
| **Home** | Animated network background, live-typed code editor (`greeting.py`, `coffee.py`, `verify_claims.py`) and key stats |
| **Engineering Toolkit** | Core skills with progress bars that count up as you scroll |
| **Selected Work** | Claim-Aware Adaptive RAG · CodeSentinel AI · SkillPilot AI · CareNest, each with its problem, outcome and stack |
| **Skill Network** | Interactive graph: click a domain to expand its skills, drag nodes to explore |
| **Experience & Education** | AISPRY (Data Science Intern) and Thiranex (Full Stack Intern), plus my education timeline |
| **Achievements & Credentials** | Hackathons (SOLVEX winner, HackIndia national finalist), coding profiles and certifications |
| **About & Contact** | A short bio and a contact form that opens your email app |

### Features

- Light and dark themes. Light is the default, and the site remembers your choice.
- Smooth scrolling and word-by-word text reveals, with no layout jumps.
- **Nova**, a chat companion that answers questions about me (optionally powered by Gemini through a secure Worker).
- A custom cursor and interactive canvases. The animations pause when they're off-screen to save battery.
- Responsive from phones to wide monitors, and it respects the *reduced motion* setting.
- No build step and no framework: plain HTML, CSS and JavaScript.

## Nova: the chat companion

The **"NOVA · Ask about Manish"** button in the bottom-right corner opens a chat that answers questions about my projects, skills, internships, achievements and contact details.

- **Without any setup**, it answers from `data.js` right in the browser. It's instant and free, and it can't say anything that isn't in the portfolio.
- **Optionally, it can use Google Gemini** for more natural answers. The Gemini API key **never** goes into this repo. It lives as a secret inside a free Cloudflare Worker (`worker/nova-worker.js`), which only accepts requests from this site and only answers questions about me.

### Connecting Gemini (free)

1. Get a free API key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Sign up at [dash.cloudflare.com](https://dash.cloudflare.com), then go to **Workers & Pages → Create → Worker**. Name it `nova` and click **Deploy**.
3. Click **Edit code**, replace everything with the contents of `worker/nova-worker.js`, and click **Deploy**.
4. Go to **Settings → Variables and Secrets** and add:
   - `GEMINI_API_KEY`, type **Secret**, set to your Gemini key
   - `ALLOWED_ORIGIN`, type **Text**, set to `https://manishreddy1767.github.io`
5. Copy the Worker URL (e.g. `https://nova.<you>.workers.dev`) into `data.js`:
   ```js
   nova: { endpoint: "https://nova.<you>.workers.dev" },
   ```
6. Commit and push. If Gemini is ever unavailable or over quota, Nova automatically falls back to the built-in answers.

## Tech

`HTML` · `CSS` (custom properties for theming) · `JavaScript` (Canvas 2D, IntersectionObserver) · [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling · Google Fonts (Space Grotesk, JetBrains Mono, Instrument Serif) · hosted on **GitHub Pages**

## Project structure

```
index.html        page layout and sections
style.css         themes, layout and animations
script.js         interactions: welcome screen, canvases, skill graph, reveals, theme toggle
chatbot.js        Nova chat companion (built-in answers + optional Gemini via the Worker)
worker/           Cloudflare Worker that keeps the Gemini API key secret
data.js           ALL content: profile, projects, skills, experience, achievements, links
assets/
  experience/     internship illustrations (SVG)
  certificates/   certificate files linked from the site
  Manish_Reddy_Resume.pdf
```

## Updating content

Everything you read on the site lives in **`data.js`**, so you can add a project, certificate or achievement without touching the layout. For example:

```js
projects: [
  {
    category: "LLMs · RAG",
    year: "2026",
    title: "My New Project",
    problem: "What problem it solves.",
    proof: "What was built and the result.",
    stack: ["Python", "PyTorch"],
    link: "https://github.com/manishreddy1767/my-new-project",
  },
  // ...
]
```

After editing, bump the `?v=` number on the `style.css`, `data.js` and `script.js` links in `index.html`, so visitors' browsers load the new files instead of cached ones.

## Run locally

```bash
git clone https://github.com/manishreddy1767/manishreddy1767.github.io.git
cd manishreddy1767.github.io
python -m http.server 5500
```

Then open <http://localhost:5500>. Add `?skip` to the URL to jump past the welcome screen.

## Deploy

The site is served by GitHub Pages from the `main` branch. Every push goes live within about a minute.

## Connect

- **GitHub:** [manishreddy1767](https://github.com/manishreddy1767)
- **LinkedIn:** [manish-reddy-70ab3b34a](https://www.linkedin.com/in/manish-reddy-70ab3b34a/)
- **LeetCode:** [manishreddy1767](https://leetcode.com/u/manishreddy1767/)
- **Email:** manishreddy1767@gmail.com

---

Designed and built by Manish Reddy.
