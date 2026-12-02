const DEFAULT_CONFIG = {
  name: "Apex Care Clinic",
  theme: "teal",
  themeColor: "#F7FAFA",
  badge: "Healthcare & Consultation • Patna",
  headline: "Book Your Clinic Visit Without Waiting in Line",
  subhead: "Check open slots, confirm fees upfront, and message our front desk directly on WhatsApp.",
  ctaLabel: "Book Slot on WhatsApp",
  phone: "+91 90000 00000",
  wa: "919000000000",
  hours: "Mon – Sat: 9:30 AM – 8:00 PM",
  address: "Boring Road, Patna, Bihar",
  metrics: [
    { label: "Patient Rating", value: "4.9 / 5" },
    { label: "Avg. Reply", value: "< 10 min" },
    { label: "Same-Day Slots", value: "Open Today" }
  ],
  slotOptions: ["Morning (9:30–1)", "Evening (4–8)", "Urgent Today"],
  services: [
    { title: "General Consultation", desc: "Thorough in-clinic checkups, prescriptions, and clear guidance.", meta: "Same-day slot" },
    { title: "Preventive Screening", desc: "Routine diagnostics and fast report walkthroughs.", meta: "Morning fasting slots" },
    { title: "Follow-Up Care", desc: "Quick WhatsApp confirmation for review visits.", meta: "Priority desk" }
  ],
  steps: [
    { title: "Pick Preferred Slot", desc: "Choose morning, evening, or urgent timing in one tap." },
    { title: "Send on WhatsApp", desc: "Your inquiry opens prefilled in WhatsApp—no extra apps." },
    { title: "Walk In On Time", desc: "Receive slot confirmation and fee details within minutes." }
  ],
  reviews: [
    { quote: "Booked my father’s evening slot in 30 seconds on WhatsApp and walked right in without waiting.", author: "Ankit R.", role: "Verified Patient • Patna" },
    { quote: "Timings and consultation fees were crystal clear before we arrived. Very helpful front desk.", author: "Priya S.", role: "Verified Patient • Boring Road" }
  ]
};

const ICON_PATHS = [
  "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  "M22 12h-4l-3 9L9 3l-3 9H2",
  "M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
];

function createSvgIcon(pathD) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", pathD);
  svg.appendChild(path);
  return svg;
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val) el.textContent = val;
}

function buildWaLink(waNumber, text) {
  const digits = String(waNumber || "").replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : "#contact";
}

function renderConfig(cfg) {
  document.body.setAttribute("data-theme", cfg.theme || "teal");
  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) {
    metaTheme.setAttribute("content", cfg.theme === "athletic" ? "#0B1120" : (cfg.themeColor || "#F7FAFA"));
  }

  setText("page-title", `${cfg.name} — Book Online`);
  setText("biz-name", cfg.name);
  setText("biz-badge", cfg.badge);
  setText("biz-headline", cfg.headline);
  setText("biz-subhead", cfg.subhead);
  setText("hero-cta-label", cfg.ctaLabel || "Book on WhatsApp");
  setText("biz-hours", cfg.hours);
  setText("biz-address", cfg.address);
  setText("biz-phone-text", cfg.phone);
  setText("footer-copy", `© 2026 ${cfg.name}`);

  (cfg.metrics || []).slice(0, 3).forEach((m, idx) => {
    setText(`metric-${idx + 1}-label`, m.label);
    setText(`metric-${idx + 1}-val`, m.value);
  });

  const waUrl = buildWaLink(cfg.wa, `Hi ${cfg.name}, I would like to inquire / book.`);
  for (const id of ["top-wa-btn", "hero-wa-btn", "services-wa-link", "sticky-wa-btn"]) {
    const el = document.getElementById(id);
    if (el) el.href = waUrl;
  }

  const telDigits = String(cfg.phone || "").replace(/[^\d+]/g, "");
  if (telDigits) {
    for (const id of ["top-call-btn", "sticky-call-btn"]) {
      const el = document.getElementById(id);
      if (el) el.href = `tel:${telDigits}`;
    }
  }

  // Slot / option pills
  let selectedSlot = (cfg.slotOptions && cfg.slotOptions[0]) || "General";
  const slotContainer = document.getElementById("slot-pills");
  slotContainer.replaceChildren();
  (cfg.slotOptions || []).forEach((label, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot-pill";
    btn.textContent = label;
    btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
    btn.onclick = () => {
      selectedSlot = label;
      slotContainer.querySelectorAll(".slot-pill").forEach((p) => p.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
    };
    slotContainer.appendChild(btn);
  });

  // Services
  const grid = document.getElementById("services-grid");
  grid.replaceChildren();
  (cfg.services || []).forEach((srv, idx) => {
    const card = document.createElement("article");
    card.className = idx === 0 ? "card service-card featured" : "card service-card";

    const iconWrap = document.createElement("div");
    iconWrap.className = "service-icon";
    iconWrap.appendChild(createSvgIcon(ICON_PATHS[idx % ICON_PATHS.length]));

    const h3 = document.createElement("h3");
    h3.className = "service-title";
    h3.textContent = srv.title || "";

    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = srv.desc || "";

    card.append(iconWrap, h3, p);
    if (srv.meta) {
      const meta = document.createElement("span");
      meta.className = "service-meta";
      meta.textContent = srv.meta;
      card.appendChild(meta);
    }
    grid.appendChild(card);
  });

  // Steps
  const stepsGrid = document.getElementById("steps-grid");
  stepsGrid.replaceChildren();
  (cfg.steps || []).forEach((st, idx) => {
    const li = document.createElement("li");
    li.className = "card step-card";
    const num = document.createElement("span");
    num.className = "step-num";
    num.textContent = `0${idx + 1}`;
    const h3 = document.createElement("h3");
    h3.textContent = st.title || "";
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = st.desc || "";
    li.append(num, h3, p);
    stepsGrid.appendChild(li);
  });

  // Reviews
  const reviewsGrid = document.getElementById("reviews-grid");
  reviewsGrid.replaceChildren();
  (cfg.reviews || []).forEach((rev) => {
    const card = document.createElement("article");
    card.className = "card";
    const q = document.createElement("p");
    q.className = "review-quote";
    q.textContent = `“${rev.quote || ""}”`;
    const author = document.createElement("div");
    author.className = "review-author";
    author.textContent = rev.author || "";
    const role = document.createElement("div");
    role.className = "review-role";
    role.textContent = rev.role || "";
    card.append(q, author, role);
    reviewsGrid.appendChild(card);
  });

  // Copy phone button
  const copyBtn = document.getElementById("copy-phone-btn");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(cfg.phone);
        copyStatus.textContent = "Copied to clipboard";
        setTimeout(() => { copyStatus.textContent = ""; }, 2000);
      } catch (_) {
        copyStatus.textContent = cfg.phone;
      }
    };
  }

  // Form validation & WhatsApp redirect
  const form = document.getElementById("inquiry-form");
  const feedback = document.getElementById("form-feedback");
  form.onsubmit = (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("inq-name");
    const phoneEl = document.getElementById("inq-phone");
    const noteEl = document.getElementById("inq-note");

    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const note = noteEl.value.trim();

    if (!name) {
      feedback.textContent = "Please enter your name so we know who is inquiring.";
      nameEl.focus();
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      feedback.textContent = "Please enter a valid 10-digit mobile number.";
      phoneEl.focus();
      return;
    }

    feedback.textContent = "Opening WhatsApp…";
    const msg = `Hi ${cfg.name}, I'm ${name} (${phone}). Preference: ${selectedSlot}. Details: ${note || "Please share availability."}`;
    window.open(buildWaLink(cfg.wa, msg), "_blank", "noopener");
  };
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  let cfg = { ...DEFAULT_CONFIG };
  const demo = params.get("demo");
  if (demo && /^[a-z0-9_-]+$/i.test(demo)) {
    try {
      const resp = await fetch(`demos/${demo}.json`);
      if (resp.ok) {
        cfg = { ...cfg, ...(await resp.json()) };
      }
    } catch (_) {}
  }

  for (const key of ["name", "theme", "badge", "headline", "subhead", "phone", "wa", "hours", "address"]) {
    const v = params.get(key);
    if (v) cfg[key] = v.slice(0, 140);
  }
  if (params.get("city") && !params.get("address")) {
    cfg.address = params.get("city").slice(0, 80);
    if (!params.get("badge")) {
      cfg.badge = `Trusted Local Service • ${cfg.address}`;
    }
  }
  renderConfig(cfg);
}

init();
