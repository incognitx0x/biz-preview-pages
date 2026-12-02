const DEFAULT_CONFIG = {
  demoKey: "clinic",
  name: "Apex Care Clinic",
  theme: "clinic",
  themeColor: "#FBFBF9",
  locationLine: "Boring Road, Patna",
  headline: "Same-day appointments without waiting in line",
  subhead: "Check today’s consultation slots, ask about fees, and confirm your visit directly on WhatsApp in under a minute.",
  phone: "+91 90000 00000",
  wa: "919000000000",
  hours: "Mon – Sat, 09:30 AM – 08:00 PM",
  address: "Boring Road, Patna, Bihar",
  facts: [
    ["Availability", "Same-day slots"],
    ["Response time", "Under 10 mins on WhatsApp"],
    ["Pricing", "Clear upfront fees"]
  ],
  servicesHeading: "Services & transparent pricing",
  servicesIntro: "Clear scope before you visit or pay.",
  services: [
    {
      title: "General consultation",
      desc: "Detailed checkup, prescription, and follow-up instructions.",
      price: "From ₹400"
    },
    {
      title: "Preventive screening",
      desc: "Routine health panels with clear report explanations.",
      price: "From ₹799"
    },
    {
      title: "Priority follow-up",
      desc: "Quick WhatsApp slot confirmation and test-report review.",
      price: "Included 7 days"
    }
  ]
};

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && typeof val === "string" && val.length > 0) {
    el.textContent = val;
  }
}

function buildWaLink(waNumber, text) {
  const digits = String(waNumber || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(text);
  return digits ? `https://wa.me/${digits}?text=${encoded}` : "#contact";
}

function renderConfig(cfg, activeDemo) {
  if (cfg.theme && cfg.theme !== "clinic") {
    document.body.setAttribute("data-theme", cfg.theme);
  } else {
    document.body.removeAttribute("data-theme");
  }

  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme && cfg.themeColor) {
    metaTheme.setAttribute("content", cfg.themeColor);
  }

  document.querySelectorAll("[data-demo-link]").forEach((link) => {
    if (link.getAttribute("data-demo-link") === activeDemo) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  setText("page-title", `${cfg.name} — Online Booking`);
  setText("biz-name", cfg.name);
  setText("biz-location-line", cfg.locationLine || cfg.address);
  setText("biz-headline", cfg.headline);
  setText("biz-subhead", cfg.subhead);
  setText("biz-hours", cfg.hours);
  setText("biz-address", cfg.address);
  setText("biz-phone-text", cfg.phone);
  setText("services-heading", cfg.servicesHeading);
  setText("services-intro", cfg.servicesIntro);
  setText("footer-copy", `© 2026 ${cfg.name}`);

  (cfg.facts || []).slice(0, 3).forEach((pair, idx) => {
    setText(`fact-${idx + 1}-label`, pair[0]);
    setText(`fact-${idx + 1}-val`, pair[1]);
  });

  const waHref = buildWaLink(cfg.wa, `Hi ${cfg.name}, I would like to book / inquire.`);
  const telDigits = String(cfg.phone || "").replace(/[^\d+]/g, "");
  const telHref = telDigits ? `tel:${telDigits}` : "#visit";

  ["top-wa-btn", "hero-wa-btn", "mob-wa-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waHref;
  });
  ["top-call-btn", "mob-call-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = telHref;
  });

  const ledger = document.getElementById("services-ledger");
  ledger.replaceChildren();
  (cfg.services || []).forEach((srv) => {
    const li = document.createElement("li");
    li.className = "ledger-item";

    const h3 = document.createElement("h3");
    h3.className = "ledger-title";
    h3.textContent = srv.title || "";

    const p = document.createElement("p");
    p.className = "ledger-desc";
    p.textContent = srv.desc || "";

    const price = document.createElement("span");
    price.className = "ledger-meta";
    price.textContent = srv.price || "Ask on WhatsApp";

    li.append(h3, p, price);
    ledger.appendChild(li);
  });

  const feedback = document.getElementById("form-feedback");
  const form = document.getElementById("inquiry-form");
  form.onsubmit = (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("inq-name");
    const phoneInput = document.getElementById("inq-phone");
    const noteInput = document.getElementById("inq-note");
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const note = noteInput.value.trim();

    if (!name) {
      feedback.className = "form-feedback";
      feedback.textContent = "Enter your full name to continue.";
      nameInput.focus();
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      feedback.className = "form-feedback";
      feedback.textContent = "Enter a valid 10-digit mobile number.";
      phoneInput.focus();
      return;
    }

    feedback.className = "form-feedback ok";
    feedback.textContent = "Opening WhatsApp with your booking details…";
    const msg = `Hi ${cfg.name}, I’m ${name} (${phone}). Requirement: ${note || "General inquiry"}`;
    window.open(buildWaLink(cfg.wa, msg), "_blank", "noopener");
  };

  const copyBtn = document.getElementById("copy-phone-btn");
  const copyStatus = document.getElementById("copy-status");
  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(cfg.phone);
      copyStatus.textContent = "Number copied";
    } catch (_) {
      copyStatus.textContent = cfg.phone;
    }
  };
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  let cfg = { ...DEFAULT_CONFIG };
  const demo = params.get("demo") || "clinic";

  if (/^[a-z0-9_-]+$/i.test(demo)) {
    try {
      const resp = await fetch(`demos/${demo}.json`);
      if (resp.ok) {
        cfg = { ...cfg, ...(await resp.json()) };
      }
    } catch (_) {}
  }

  for (const key of ["name", "theme", "locationLine", "headline", "subhead", "phone", "wa", "hours", "address"]) {
    const v = params.get(key);
    if (v) cfg[key] = v.slice(0, 140);
  }
  if (params.get("city")) {
    const city = params.get("city").slice(0, 80);
    if (!params.get("address")) cfg.address = city;
    if (!params.get("locationLine")) cfg.locationLine = city;
  }

  renderConfig(cfg, demo);
}

init();
