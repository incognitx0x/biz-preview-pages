const DEFAULT_CONFIG = {
  name: "Apex Care Clinic",
  theme: "teal",
  badge: "Trusted Local Care • Patna",
  headline: "Same-Day Appointments Without Waiting in Line",
  subhead: "Book your visit, check consultation timings, or message our front desk directly on WhatsApp.",
  phone: "+91 90000 00000",
  wa: "919000000000",
  hours: "Mon – Sat: 9:30 AM – 8:00 PM",
  address: "Boring Road, Patna, Bihar",
  trust: ["4.8★ Rated Local Care", "Same-Day Slots", "Transparent Fees"],
  services: [
    { title: "General Consultation", desc: "Thorough checkups, prescriptions, and follow-up guidance." },
    { title: "Preventive Screening", desc: "Routine diagnostics and clear health reports." },
    { title: "Priority Follow-Up", desc: "Quick WhatsApp slot confirmation and reminders." }
  ]
};

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val) el.textContent = val;
}

function buildWaLink(waNumber, text) {
  const digits = String(waNumber || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(text);
  return digits ? `https://wa.me/${digits}?text=${encoded}` : "#contact";
}

function renderConfig(cfg) {
  if (cfg.theme && cfg.theme !== "teal") {
    document.body.setAttribute("data-theme", cfg.theme);
  }
  setText("page-title", `${cfg.name} — Book Online`);
  setText("biz-name", cfg.name);
  setText("biz-badge", cfg.badge);
  setText("biz-headline", cfg.headline);
  setText("biz-subhead", cfg.subhead);
  setText("biz-hours", cfg.hours);
  setText("biz-address", cfg.address);
  setText("biz-phone-text", `Phone: ${cfg.phone}`);
  setText("footer-copy", `© 2026 ${cfg.name}`);

  (cfg.trust || []).slice(0, 3).forEach((item, idx) => {
    setText(`trust-${idx + 1}`, item);
  });

  const waUrl = buildWaLink(cfg.wa, `Hi ${cfg.name}, I would like to book / inquire.`);
  document.getElementById("top-wa-btn").href = waUrl;
  document.getElementById("hero-wa-btn").href = waUrl;
  const telDigits = String(cfg.phone || "").replace(/[^\d+]/g, "");
  if (telDigits) {
    document.getElementById("top-call-btn").href = `tel:${telDigits}`;
  }

  const grid = document.getElementById("services-grid");
  grid.replaceChildren();
  (cfg.services || []).forEach((srv) => {
    const card = document.createElement("div");
    card.className = "card";
    const h3 = document.createElement("h3");
    h3.className = "service-title";
    h3.textContent = srv.title || "";
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = srv.desc || "";
    card.append(h3, p);
    grid.appendChild(card);
  });

  const form = document.getElementById("inquiry-form");
  form.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();
    const note = document.getElementById("inq-note").value.trim();
    const msg = `Hi ${cfg.name}, I'm ${name} (${phone}). Requirement: ${note || "General inquiry"}`;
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
