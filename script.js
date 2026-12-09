/* ==========================================================================
   MIKKEI — Craft Desk Portfolio interactions
   - Case-study <dialog> for featured cards, archive rows & honors
   - Filterable archive drawer
   - Click-to-copy email + toast
   - Dual-program CLI (PetSim RPG + Rust Money Tracker), ported from ../script.js
   ========================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = 'imgs/';

/* ---------- Projects (copy from ../script.js, paths rebased to ../imgs) ---------- */
const PROJECTS = [
  {
    id: 'bloodlink', featured: true, tab: '01 · LARAVEL', badge: 'Flagship Full-Stack',
    title: 'BloodLink', subtitle: 'Blood donation, request & inventory management system',
    category: 'web', year: '2026',
    images: [
      { src: 'bloodlink-home.jpg', cap: 'Public home & donor portal' },
      { src: 'bloodlink-admin.jpg', cap: 'Admin analytics dashboard' }
    ],
    summary: 'Co-developed a Laravel web platform aligned with UN SDG 3 connecting donors, requesters, and verified blood banks and hospitals with 4-role portals, Chart.js analytics, and audit logs.',
    highlights: [
      'Designed the relational MySQL schema and Laravel migrations for users, donor profiles, organizations, blood requests, drives, blood stock, and audit logs',
      'Implemented role-based access for donors, requesters, organizations, and admins with document verification',
      'Built Chart.js admin analytics dashboards, audit logs, and in-app database notifications'
    ],
    arch: ['Laravel + PHP', 'MySQL 7-Table Schema', '4-Role RBAC', 'Chart.js + Audit Logs'],
    tags: ['Laravel', 'PHP', 'MySQL', 'Chart.js'],
    repoUrl: 'https://github.com/mikkei-chester/bloodlink'
  },
  {
    id: 'sarry', featured: true, tab: '02 · REACT NATIVE', badge: 'Live in Family Store',
    title: 'Sarry', subtitle: 'Android sari-sari store inventory app with TensorFlow Lite',
    category: 'web', year: '2026',
    images: [
      { src: 'sarry-web.png', cap: 'Sarry app overview' },
      { src: 'sarry-scan.webp', cap: 'Scan-to-sell camera flow' }
    ],
    summary: "Built a standalone Android inventory app used daily on our family sari-sari store's shared phone — with TensorFlow Lite camera item recognition, a shopping list, and developing English, Tagalog, and Bisaya support.",
    highlights: [
      'Installed as a standalone Android app actively used in a real family retail store',
      'Camera-based item recognition via TensorFlow Lite so products can be identified and sold from a photo',
      'Includes shopping list and utang tracking; developing multi-language support (English, Tagalog, Bisaya)'
    ],
    arch: ['React Native (Expo)', 'TypeScript UI', 'TensorFlow Lite Camera', 'Offline Store DB'],
    tags: ['React Native', 'TypeScript', 'TFLite'],
    liveUrl: 'https://sari-sari-app.mikeechester06.workers.dev/',
    repoUrl: 'https://github.com/mikkei-chester/sari-sari-app'
  },
  {
    id: 'civicpatrol', featured: true, tab: '03 · UI RESTYLE', badge: 'UI Restyle',
    title: 'CivicPatrol', subtitle: 'Panabo City hazard reporting & repair tracker',
    category: 'web', year: '2026',
    images: [{ src: 'civicpatrol.png', cap: 'Restyled hazard reporting interface' }],
    restyle: { before: 'civicpatrol-before.jpg', after: 'civicpatrol.png', what: 'home page' },
    summary: "Restyled and improved the user interface of Panabo City's hazard reporting and repair tracker — inspired by the city's own street signage with Panabo green, signal yellow CTAs, and frictionless no-account reporting.",
    highlights: [
      'Complete UI restyle & visual hierarchy overhaul built around Panabo green, signal yellow, and bold Archivo typography',
      'Streamlined resident hazard reporting flow: pin on map, attach photo, and track repairs by reference code with no account',
      'Improved mobile readability, status clarity, and emergency CDRRMO callout visibility'
    ],
    arch: ['Laravel + Blade', 'Street-Signage UI System', 'Leaflet Hazard Map', 'No-Account Tracker'],
    tags: ['Laravel', 'UI Restyle', 'Leaflet', 'CSS'],
    repoUrl: 'https://github.com/mikkei-chester/CIVIC'
  },
  {
    id: 'flow', featured: true, tab: '04 · UI RESTYLE', badge: 'UI Restyle',
    title: 'Flow', subtitle: 'Peso-first personal expense & budget tracker',
    category: 'web', year: '2026',
    images: [{ src: 'flow.png', cap: 'Restyled budget dashboard' }],
    restyle: { before: 'flow-before.jpg', after: 'flow.png', what: 'dashboard (same demo data)' },
    summary: 'Restyled and improved the interface of Flow, a Philippine peso (₱) personal expense tracker — sharpening budget status clarity (within, near, over limit), Fixed vs. Non-Fixed category bars, and tabular financial readouts.',
    highlights: [
      'Restyled dashboard hierarchy surfacing remaining planned budget, potential savings, and urgent over-limit warnings first',
      'Clear Fixed vs. Non-Fixed category bars, spending breakdown chart, and tabular ₱ numeral alignment',
      'Built on Laravel, Blade, Bootstrap 5, and custom CSS with mobile-ready onboarding flows'
    ],
    arch: ['Laravel + SQLite', 'Restyled Dashboard UI', 'Budget Warning Engine', 'Tabular ₱ Readouts'],
    tags: ['Laravel', 'UI Restyle', 'Bootstrap 5', 'CSS'],
    repoPrivate: true
  },
  {
    id: 'petsim-rpg', tab: '05 · JAVA CLI', title: 'PetSim RPG',
    subtitle: 'OOP Java virtual pet simulator + 1st-year research paper (2025)',
    category: 'systems', year: '2025',
    thumb: 'petsim-paper.png',
    petsimLive: true,
    paperUrl: 'imgs/PetSim RPG-A Virtual Pet Simulation and Training System.pdf',
    summary: "Object-oriented Java command-line pet simulator with care stats, training, EXP growth stages, and a companion research paper I wrote in my 1st year of college (2025) — playable right inside this site's terminal.",
    highlights: [
      'Turn-based feeding, training, energy, and mood progression',
      'Includes the 2025 research paper PDF and interactive mini web terminal'
    ],
    arch: ['Java OOP Pet Class', 'Action Loop', 'EXP Level Engine', 'CLI Status'],
    tags: ['Java', 'OOP', 'CLI', '2025 Paper'],
    repoUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/blob/main/FIRST_SEM_PROJECTS/PETSIMRPG/PetSimRPG_FINAL.java'
  },
  {
    id: 'money-tracker', tab: '06 · RUST', title: 'Money Tracker',
    subtitle: 'Rust + SQLite command-line personal finance tracker',
    category: 'systems', year: 'CLI',
    moneyCli: true,
    summary: 'Contributed to a command-line finance tracker in Rust storing income and expenses in a local SQLite database, with category/month filtering, monthly summaries, and module-by-module docs.',
    highlights: [
      'Supports adding, listing, and deleting transactions filtered by category and month',
      'Generates monthly summaries with category breakdowns and net total',
      'Authored project README and module-by-module build guide'
    ],
    arch: ['Rust CLI', 'Category/Month Filter', 'Local SQLite DB', 'Monthly Summary'],
    tags: ['Rust', 'SQLite', 'CLI'],
    repoPrivate: true
  },
  {
    id: 'qbank', tab: '07 · JAVA', title: 'QBank',
    subtitle: 'Java desktop banking app backed by MySQL & JDBC',
    category: 'systems', year: '2025',
    images: [{ src: 'qbank.png', cap: 'QBank desktop client' }],
    summary: 'Built a desktop banking application with user authentication and basic transaction management backed by a MySQL database via JDBC.',
    highlights: ['User sign-in backed by MySQL through JDBC', 'Deposits, withdrawals, and balance tracking'],
    arch: ['Java GUI', 'Auth Flow', 'JDBC Connector', 'MySQL Database'],
    tags: ['Java', 'MySQL', 'JDBC'],
    repoUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/SECOND_SEM_PROJECTS/Java_Banking_Project'
  },
  {
    id: 'daybreak-corner', tab: '08 · WEB', title: 'DayBreak Corner',
    subtitle: 'Responsive local milk tea shop website',
    category: 'web', year: '2025',
    images: [{ src: 'daybrik.png', cap: 'DayBreak Corner home page', pos: 'left center' }],
    summary: 'Designed and built a responsive website for a local milk tea shop featuring menu highlights, brand story, and mobile navigation.',
    highlights: ['Responsive grid and mobile navigation built with Bootstrap and JavaScript', 'Clean cafe visual hierarchy in static HTML and CSS'],
    arch: ['HTML5', 'CSS3', 'Bootstrap Grid', 'JavaScript'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    repoUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/SECOND_SEM_PROJECTS/Website_Project'
  },
  {
    id: 'obstacle-car', tab: '09 · ARDUINO', title: 'Obstacle Avoidance Car',
    subtitle: 'Autonomous HC-SR04 ultrasonic + SG90 servo robot car',
    category: 'robotics', year: '2023',
    images: [
      { src: 'obstacle-circuit-clean.jpg', cap: 'Tinkercad circuit simulation' },
      { src: 'obstacle_avoidance_car.jpg', cap: 'Robot car build' }
    ],
    summary: 'Programmed an Arduino robot car for the STE final project that detects and avoids obstacles using an HC-SR04 ultrasonic sensor mounted on an SG90 servo.',
    highlights: ['Main programmer for the STE Final Arduino Project (2022–2023)', 'Servo-mounted ultrasonic sweep picks the clearer steering direction'],
    arch: ['HC-SR04 Sensor', 'SG90 Servo Sweep', 'Arduino Uno C++', 'Motor Driver'],
    tags: ['Arduino', 'C++', 'HC-SR04', 'SG90 Servo'],
    repoUrl: 'https://github.com/mikkei-chester/ARDUINO-PROJECTS_COMP/blob/main/JHS_ARDUINO_PROJ/OBSTACLE_AVOIDANCE_CAR.ino'
  }
];

/* ---------- Achievements (from ../script.js) ---------- */
const ACHIEVEMENTS = [
  {
    id: 'robolution', rank: '1ST', art: 'img/honors/trophy-px.png', px: true, year: '2024',
    logos: [{ src: 'img/honors/erovoutika-logo.png', alt: 'Erovoutika Robotics and Automation Solutions logo', cap: 'Organizer · Erovoutika', dark: true }],
    eventUrl: 'https://www.erovoutika.ph/', eventLabel: 'Erovoutika / Robolution ↗',
    title: 'Overall Champion, Regional Erovoutika Robolution',
    short: 'Overall Champion — Robolution', org: 'Regional Erovoutika Robolution',
    subtitle: '8-Hour Arduino Robotics Project Showcase · Regional Level',
    story: 'Won Overall Champion in a high-pressure 8-hour regional Arduino project showcase, designing, wiring, and programming autonomous builds against top robotics teams across the region.',
    specs: ['Event: Regional Erovoutika Robolution (2024)', 'Format: 8-hour live Arduino build & showcase competition', 'Stack: Arduino C++, ultrasonic & line-tracking sensors, motor-driver control'],
    pills: ['Overall Champion', 'Arduino C++', 'Regional 2024']
  },
  {
    id: 'romania-irc', rank: 'PH→RO', art: 'img/honors/robot-car-px.png', px: true, year: '2024',
    title: 'Qualifier — 12th Robotics Championship International, Oradea, Romania',
    short: 'Robotics Championship Int’l Qualifier', org: 'RoboSpark Team · Oradea, Romania',
    subtitle: 'Co-Developer & Programmer · RoboSpark Team (Sep–Dec 2023)',
    story: 'Built and programmed line-following Arduino robots with multi-sensor integration alongside the RoboSpark team, earning qualification to represent the Philippines at the 12th Robotics Championship International in Oradea, Romania (May 9–11, 2024).',
    specs: ['Event: 12th Robotics Championship International · Antonio Alexe Arena, Oradea, Romania · May 9–11, 2024', 'Role: Co-Developer and Programmer, RoboSpark Team', 'Focus: Line-following Arduino robots & sensor calibration', 'Outcome: Qualified to represent the Philippines internationally'],
    pills: ['International Qualifier', 'RoboSpark', 'Line Follower'],
    logos: [{ src: 'img/honors/rci-logo.webp', alt: 'Robotics Championship International logo', cap: 'Robotics Championship Int’l' }],
    eventUrl: 'https://robotics-championship.com/en/contest/ranking/clasament-rankings-2024-12th-edition', eventLabel: '12th edition · Robotics Championship ↗'
  },
  {
    id: 'codeclash', rank: '3RD', art: 'img/honors/terminal-px.png', px: true, year: '2024',
    logos: [
      { src: 'img/honors/codeclash-logo.webp', alt: 'Code Clash Programming Contest logo', cap: 'Code Clash' },
      { src: 'img/honors/mmcm-cup-logo.webp', alt: 'Mapúa MCM Cup logo', cap: 'Mapúa MCM Cup' }
    ],
    eventUrl: 'https://mcm.edu.ph/the-mcm-cup', eventLabel: 'Mapúa MCM Cup ↗',
    title: '3rd Place — CodeClash Group Programming Contest',
    short: 'CodeClash Programming Contest', org: 'Mapúa MCM Cup',
    subtitle: 'Mapúa Malayan Colleges Mindanao Cup · Algorithms',
    story: 'Placed 3rd in the Mapúa MCM Cup CodeClash group programming contest, solving timed algorithmic and logic problems under competition pressure.',
    specs: ['Event: Mapúa MCM Cup — CodeClash (2024)', 'Category: Group algorithmic programming', 'Focus: Rapid problem decomposition, debugging, and clean logic under time limits'],
    pills: ['3rd Place', 'Algorithms', 'Mapúa MCM Cup']
  },
  {
    id: 'dnsc-honors', rank: '1.34', art: 'img/schools/dnsc-building.jpg', artAlt: 'Davao del Norte State College main campus building, Panabo City',
    gallery: [{ src: 'img/schools/dnsc-gate.jpg', cap: 'DNSC main gate · Panabo City' }], year: '2025–Now',
    title: "President's Lister (1.34 GWA) & SASS President",
    short: "President's Lister & SASS President", org: 'Davao del Norte State College',
    subtitle: 'BS Information Technology · 2nd Year (A.Y. 2026–2027)',
    story: 'Maintaining a 1.34 GWA (where 1.00 is the highest possible grade) while serving as President of the Student Association for Science and Sustainability (SASS) at DNSC.',
    specs: ["Academic Standing: President's Lister — 1.34 GWA (1.00 = highest)", 'Leadership: President, Student Association for Science and Sustainability (SASS)', 'Shipped during BSIT: BloodLink, Sarry, CivicPatrol UI, Flow UI, PetSim Paper (2025)'],
    pills: ['1.34 GWA', 'SASS President', 'BSIT · DNSC']
  },
  {
    id: 'shs-ste', rank: 'HONORS', art: 'img/schools/pcnhs-building.jpg', artAlt: 'Panabo City National High School main building',
    gallery: [{ src: 'img/schools/pcnhs-field.jpg', cap: 'School field program · PCNHS' }], year: '2023–25',
    title: 'Graduated With Highest Honors (STEM) & High Honors (STE)',
    short: 'Highest Honors (STEM) & High Honors (STE)', org: 'Panabo City National High School',
    subtitle: 'Panabo City NHS · Robotics Teams (RoboSpark & ReggyRock)',
    story: 'Graduated Senior High School (STEM Strand, 2025) With Highest Honors and Junior High School (STE Strand, 2023) With High Honors while actively competing with RoboSpark and ReggyRock.',
    specs: ['SHS STEM (2023–2025): Graduated With Highest Honors · ReggyRock Team (Oct–Dec 2024)', 'JHS STE (2019–2023): Graduated With High Honors · Main Programmer, STE Final Arduino Project', 'Foundation: Embedded C++, hardware prototyping, and team competition delivery'],
    pills: ['Highest Honors', 'High Honors', 'ReggyRock']
  }
];

/* Paths under website/img/ (or absolute/../) are used as-is; bare names live in imgs/ */
const srcOf = (s) => (/^(img\/|\.\.\/|https?:)/.test(s) ? s : IMG + s);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Toast + copy email ---------- */
const toast = $('#toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1900);
}

async function copyText(val) {
  try {
    await navigator.clipboard.writeText(val);
    return true;
  } catch {
    // Fallback for file:// or denied permissions
    const ta = document.createElement('textarea');
    ta.value = val; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }
}

document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const ok = await copyText(btn.dataset.copy);
  const label = btn.querySelector('.copy-label');
  if (label && !label.dataset.orig) {
    label.dataset.orig = label.textContent;
    label.textContent = ok ? 'Copied! ✓' : btn.dataset.copy;
    setTimeout(() => { label.textContent = label.dataset.orig; delete label.dataset.orig; }, 1800);
  }
  showToast(ok ? 'Email copied ✓' : 'Copy: ' + btn.dataset.copy);
});

/* ---------- Live Panabo clock ---------- */
function updateClock() {
  const el = $('#footClock');
  if (!el) return;
  try {
    const t = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' }).format(new Date());
    el.textContent = `Panabo · ${t} PHT`;
  } catch {}
}
updateClock();
setInterval(updateClock, 30000);

/* ---------- Case-study modal ---------- */
const projectModal = $('#projectModal');
const pmContent = $('#pmContent');
let modalTrigger = null;

function shotHtml(img, alt) {
  return `<figure class="pm-shot"><img src="${srcOf(img.src)}" alt="${esc(alt)}" style="object-position:${img.pos || 'center top'}" /><figcaption>${esc(img.cap)}</figcaption></figure>`;
}

function projectBody(p) {
  let media = '';
  if (p.petsimLive) {
    media = `<pre class="pm-pre" aria-label="PetSim RPG sample terminal output">--------------- PET INFORMATION ---------------
Pet Owner     : Mike
Pet Name      : Maruzensky
Pet Type      : Horse
Pet Level     : 3
Pet Exp       : 81 / 150
Growth Status : Child
Pet Energy    : [|||||     ] 50%
Current Mood  : Happy

Research Paper: 2025 (1st year) · Play the CLI below.</pre>
      <figure class="pm-shot"><img src="${IMG}petsim-paper.png" alt="PetSim RPG research paper cover" /><figcaption>2025 research paper · 1st year</figcaption></figure>`;
  } else if (p.moneyCli) {
    media = `<pre class="pm-pre" aria-label="Money Tracker sample terminal output">$ money-tracker list --month 2026-12
#1  +₱500  [allowance]
#2  -₱120  [food]
#3  -₱85   [transport]

$ money-tracker summary
Income: +₱500 · Expenses: -₱205 · Net: ₱295
Stored in local SQLite ledger ✓</pre>`;
  } else if (p.restyle) {
    const r = p.restyle;
    media = `<figure class="pm-shot pm-compare" style="--pos:50%">
        <div class="cmp-stage">
          <img class="cmp-after" src="${srcOf(r.after)}" alt="${esc(p.title)} after the restyle" />
          <img class="cmp-before" src="${srcOf(r.before)}" alt="${esc(p.title)} before the restyle (original UI)" />
          <span class="cmp-tag cmp-tag-before" aria-hidden="true">BEFORE</span>
          <span class="cmp-tag cmp-tag-after" aria-hidden="true">AFTER</span>
          <span class="cmp-line" aria-hidden="true"><i></i></span>
          <input class="cmp-range" type="range" min="0" max="100" value="50" aria-label="Compare the original and restyled ${esc(r.what)}: drag left for after, right for before" />
        </div>
        <figcaption>Drag the handle · original ${esc(r.what)} vs. my restyle</figcaption>
      </figure>
      <div class="cmp-toggle" role="group" aria-label="Jump to">
        <button type="button" data-cmp="100">Original</button><button type="button" data-cmp="50">Split</button><button type="button" data-cmp="0">Restyled</button>
      </div>`;
  } else if (p.images?.length) {
    const [first, ...rest] = p.images;
    media = shotHtml(first, `${p.title} — ${first.cap}`) +
      (rest.length ? `<div class="pm-shots-row">${rest.map((im) => shotHtml(im, `${p.title} — ${im.cap}`)).join('')}</div>` : '');
  }

  const actions = [];
  if (p.petsimLive) actions.push(`<button type="button" class="pm-btn is-primary" data-open-cli="petsim">&gt;_ Play PetSim CLI</button>`);
  if (p.moneyCli) actions.push(`<button type="button" class="pm-btn is-primary" data-open-cli="money">&gt;_ Try Money Tracker CLI</button>`);
  if (p.liveUrl) actions.push(`<a class="pm-btn is-primary" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Visit live site ↗</a>`);
  if (p.paperUrl) actions.push(`<a class="pm-btn" href="${encodeURI(p.paperUrl)}" target="_blank" rel="noopener">2025 Research Paper PDF ↗</a>`);
  if (p.repoUrl) actions.push(`<a class="pm-btn" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>`);
  else if (p.repoPrivate) actions.push(`<span class="pm-note">Private repo — live demo on request</span>`);
  actions.push(`<a class="pm-btn" href="mailto:mikeechester06@gmail.com?subject=${encodeURIComponent('About ' + p.title)}">Ask about it ✉</a>`);

  return `
    <div class="pm-grid">
      <div class="pm-media">${media}</div>
      <div class="pm-body">
        <div class="pm-kicker"><span>${esc(p.tab)} · ${esc(p.year)}</span>${p.badge ? `<span class="pm-badge">${esc(p.badge)}</span>` : ''}</div>
        <h3 class="px-title pm-title" id="pmTitle">${esc(p.title)}</h3>
        <p class="pm-sub">${esc(p.subtitle)}</p>
        <p class="pm-summary">${esc(p.summary)}</p>
        <ul class="pm-list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        <div class="pm-arch" aria-label="Architecture">${p.arch.map((a, i) => `<span>${esc(a)}</span>${i < p.arch.length - 1 ? '<i aria-hidden="true">→</i>' : ''}`).join('')}</div>
        <div class="pm-tags" aria-label="Stack">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="pm-actions">${actions.join('')}</div>
      </div>
    </div>`;
}

function honorBody(a) {
  return `
    <div class="pm-grid">
      <div class="pm-media">
        <figure class="pm-shot${a.px ? ' is-px' : ''}"><img src="${srcOf(a.art)}" alt="${esc(a.artAlt || a.title)}" /><figcaption>${esc(a.org)} · ${esc(a.year)}</figcaption></figure>
        ${a.gallery?.length ? `<div class="pm-shots-row">${a.gallery.map((g) => shotHtml(g, g.cap)).join('')}</div>` : ''}
        ${a.logos?.length ? `<div class="pm-logos" aria-label="Official event marks">${a.logos.map((l) => `<figure class="pm-logo${l.dark ? ' is-dark' : ''}"><img src="${srcOf(l.src)}" alt="${esc(l.alt)}" loading="lazy" /><figcaption>${esc(l.cap)}</figcaption></figure>`).join('')}</div>` : ''}
      </div>
      <div class="pm-body">
        <div class="pm-kicker"><span>HONOR · ${esc(a.year)}</span><span class="pm-badge">${esc(a.rank)}</span></div>
        <h3 class="px-title pm-title" id="pmTitle">${esc(a.short)}</h3>
        <p class="pm-sub">${esc(a.subtitle)}</p>
        <p class="pm-summary">${esc(a.story)}</p>
        <ul class="pm-list">${a.specs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        <div class="pm-tags">${a.pills.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        ${a.eventUrl ? `<div class="pm-actions"><a class="pm-btn" href="${a.eventUrl}" target="_blank" rel="noopener noreferrer">${esc(a.eventLabel)}</a></div>` : ''}
      </div>
    </div>`;
}

function openModal(html, trigger) {
  if (!projectModal || !pmContent) return;
  modalTrigger = trigger || document.activeElement;
  pmContent.innerHTML = html;
  pmContent.scrollTop = 0;
  if (!projectModal.open) projectModal.showModal();
  $('#pmClose')?.focus();
  wireCompare(pmContent);
}

/* Before/after slider: the range input drives --pos; the "before" image is clipped to the left of it */
function wireCompare(root) {
  const fig = root.querySelector('.pm-compare');
  if (!fig) return;
  const range = fig.querySelector('.cmp-range');
  const set = (v) => { range.value = v; fig.style.setProperty('--pos', v + '%'); };
  range.addEventListener('input', () => set(range.value));
  root.querySelectorAll('[data-cmp]').forEach((b) => b.addEventListener('click', () => {
    fig.classList.add('is-gliding'); set(b.dataset.cmp);
    setTimeout(() => fig.classList.remove('is-gliding'), 450);
  }));
}
const openProject = (id, trigger) => { const p = PROJECTS.find((x) => x.id === id); if (p) openModal(projectBody(p), trigger); };
const openHonor = (id, trigger) => { const a = ACHIEVEMENTS.find((x) => x.id === id); if (a) openModal(honorBody(a), trigger); };

$('#pmClose')?.addEventListener('click', () => projectModal.close());
projectModal?.addEventListener('close', () => { if (!cliModal?.open) modalTrigger?.focus?.(); });

/* Light-dismiss: click on backdrop closes any modal */
function lightDismiss(dialog) {
  dialog?.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dialog.close();
  });
}
lightDismiss(projectModal);

/* Featured cards */
$$('.card[data-pid]').forEach((card) => card.addEventListener('click', () => openProject(card.dataset.pid, card)));

/* ---------- Archive drawer ---------- */
const archiveList = $('#archiveList');
let archiveFilter = 'all';

function archiveItems() {
  const projects = PROJECTS.filter((p) => !p.featured).map((p) => ({ kind: 'project', cat: p.category, data: p }));
  const honors = ACHIEVEMENTS.map((a) => ({ kind: 'honor', cat: 'honors', data: a }));
  const all = [...projects, ...honors];
  return archiveFilter === 'all' ? all : all.filter((it) => it.cat === archiveFilter);
}

function renderArchive() {
  if (!archiveList) return;
  const items = archiveItems();
  archiveList.innerHTML = items.length ? '' : '<li class="archive-empty">Nothing in this drawer yet.</li>';
  items.forEach(({ kind, data }) => {
    const li = document.createElement('li');
    const isHonor = kind === 'honor';
    const thumbSrc = isHonor ? data.art : (data.thumb || data.images?.[0]?.src);
    const thumb = thumbSrc
      ? `<img src="${srcOf(thumbSrc)}" alt="" loading="lazy" />`
      : `<span aria-hidden="true">&gt;_</span>`;
    li.innerHTML = `
      <button type="button" class="arch-row">
        <span class="arch-thumb${data.px ? ' is-px' : ''}">${thumb}</span>
        <span class="arch-text">
          <span class="arch-name">${esc(isHonor ? data.short : data.title)}</span>
          <span class="arch-sub">${esc(isHonor ? data.org : data.subtitle)}</span>
        </span>
        <span class="arch-meta">
          <span class="arch-tag ${isHonor ? 'is-honor' : ''}">${esc(isHonor ? data.rank : data.tags[0])}</span>
          <span class="arch-year">${esc(data.year)}</span>
        </span>
      </button>`;
    const btn = li.firstElementChild;
    btn.addEventListener('click', () => (isHonor ? openHonor(data.id, btn) : openProject(data.id, btn)));
    archiveList.appendChild(li);
  });
}

$$('.archive-filters .chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    archiveFilter = chip.dataset.filter;
    $$('.archive-filters .chip').forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    renderArchive();
  });
});
renderArchive();

/* ---------- Dual-program CLI: PetSim RPG + Rust Money Tracker ---------- */
const cliModal = $('#cliModal'), cliOut = $('#cliOut'), cliInput = $('#cliInput'), cliQuick = $('#cliQuick');
let cliProg = 'petsim', cliTrigger = null;
const pet = { name: 'Spark', level: 1, exp: 0, energy: 80, hunger: 25 };
const txList = [
  { id: 1, amount: 500, cat: 'allowance', type: 'in' },
  { id: 2, amount: 120, cat: 'food', type: 'out' },
  { id: 3, amount: 85, cat: 'transport', type: 'out' }
];

function cliLog(msg) {
  if (!cliOut) return;
  cliOut.textContent += (cliOut.textContent ? '\n' : '') + msg;
  cliOut.scrollTop = cliOut.scrollHeight;
}
function renderQuickBtns() {
  if (!cliQuick) return;
  const cmds = cliProg === 'petsim' ? ['feed', 'train', 'play', 'sleep', 'status', 'help'] : ['list', 'add 150 food', 'summary', 'help'];
  cliQuick.innerHTML = cmds.map((c) => `<button type="button" data-cmd="${c}">${c}</button>`).join('');
  $$('button', cliQuick).forEach((b) => b.addEventListener('click', () => { runCli(b.dataset.cmd); cliInput?.focus(); }));
}
function switchProg(next) {
  cliProg = next;
  $$('.term-tab').forEach((t) => {
    const on = t.dataset.prog === cliProg;
    t.classList.toggle('is-on', on);
    t.setAttribute('aria-pressed', String(on));
  });
  cliOut.textContent = '';
  if (cliProg === 'petsim') {
    cliLog('PetSim RPG (Java CLI Mini Edition · 2025 Research Paper)');
    cliLog(`[${pet.name}] LV ${pet.level} · EXP ${pet.exp}/100 · ENERGY ${pet.energy}% · HUNGER ${pet.hunger}%`);
    cliLog('Type "help" for commands.');
  } else {
    cliLog('Money Tracker (Rust + SQLite CLI Preview)');
    cliLog('Commands: list, add <amount> <category>, summary, clear');
  }
  renderQuickBtns();
}
function runCli(raw) {
  const cmd = raw.trim(); if (!cmd) return;
  const low = cmd.toLowerCase();
  cliLog('> ' + cmd);
  if (low === 'clear') { cliOut.textContent = ''; return; }
  if (cliProg === 'petsim') {
    if (low === 'help') cliLog('Commands: status, feed, train, play, sleep, clear');
    else if (low === 'status') cliLog(`[${pet.name}] LV ${pet.level} · EXP ${pet.exp}/100 · ENERGY ${pet.energy}% · HUNGER ${pet.hunger}%`);
    else if (low === 'feed') { pet.hunger = Math.max(0, pet.hunger - 30); pet.energy = Math.min(100, pet.energy + 10); cliLog(`Fed ${pet.name}! Energy ${pet.energy}%, Hunger ${pet.hunger}%`); }
    else if (low === 'train') {
      if (pet.energy < 20) { cliLog(`${pet.name} is too tired. Try "sleep".`); return; }
      pet.energy -= 20; pet.hunger = Math.min(100, pet.hunger + 15); pet.exp += 35;
      if (pet.exp >= 100) { pet.exp -= 100; pet.level += 1; cliLog(`LEVEL UP! ${pet.name} reached LV ${pet.level}!`); }
      cliLog(`Trained! LV ${pet.level} · EXP ${pet.exp}/100 · Energy ${pet.energy}%`);
    }
    else if (low === 'play') { pet.energy = Math.max(0, pet.energy - 10); pet.exp += 15; cliLog(`Played fetch! EXP ${pet.exp}/100`); }
    else if (low === 'sleep') { pet.energy = 100; pet.hunger = Math.min(100, pet.hunger + 10); cliLog(`${pet.name} rested. Energy 100%`); }
    else cliLog('Unknown command. Type "help".');
  } else {
    if (low === 'help') cliLog('Commands: list, add <amount> <category>, summary, clear');
    else if (low === 'list') txList.forEach((t) => cliLog(`#${t.id}  ${t.type === 'in' ? '+' : '-'}₱${t.amount}  [${t.cat}]`));
    else if (low.startsWith('add ')) {
      const parts = cmd.split(/\s+/), amt = Number(parts[1]), cat = parts[2] || 'general';
      if (!amt || amt <= 0) { cliLog('Usage: add <amount> <category>'); return; }
      txList.push({ id: txList.length + 1, amount: amt, cat, type: 'out' });
      cliLog(`Saved -₱${amt} [${cat}] to local SQLite ledger.`);
    } else if (low === 'summary') {
      const inc = txList.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
      const exp = txList.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
      cliLog(`Income: +₱${inc} · Expenses: -₱${exp} · Net: ₱${inc - exp}`);
    } else cliLog('Unknown command. Type "help".');
  }
}

function openCli(prog = 'petsim', trigger = null) {
  if (!cliModal) return;
  cliTrigger = trigger || document.activeElement;
  if (projectModal?.open) projectModal.close();
  switchProg(prog);
  if (!cliModal.open) cliModal.showModal();
  cliInput?.focus();
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-open-cli]');
  if (t) openCli(t.dataset.openCli, modalTrigger && projectModal?.contains(t) ? modalTrigger : t);
});
$('#cliClose')?.addEventListener('click', () => cliModal.close());
lightDismiss(cliModal);
cliModal?.addEventListener('close', () => cliTrigger?.focus?.());
$$('.term-tab').forEach((t) => t.addEventListener('click', () => switchProg(t.dataset.prog)));
$('#cliForm')?.addEventListener('submit', (e) => { e.preventDefault(); runCli(cliInput.value); cliInput.value = ''; });
