(function () {
  const cfg = window.ERU_SITE_CONFIG;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMoney(n) {
    if (n === null || n === undefined || isNaN(n)) return "Confirm on WhatsApp";
    return (cfg ? cfg.STORE_CONFIG.currency : "₦") + Number(n).toLocaleString("en-NG");
  }

  // Year & Updated date
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (cfg) {
    document.querySelectorAll("[data-last-updated]").forEach(el => {
      el.textContent = cfg.STORE_CONFIG.policyLastUpdated;
    });
  }

  // Mobile nav toggle
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => mobileNav.classList.toggle("open"));
    mobileNav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => mobileNav.classList.remove("open"));
    });
  }

  // Print policy button
  document.querySelectorAll("[data-print-policy]").forEach(btn => {
    btn.addEventListener("click", () => window.print());
  });

  // Live Time Slots Renderer (on delivery-policy.html & policies.html)
  function renderLiveSlots() {
    if (!cfg) return;
    const now = cfg.getLagosNowParts();
    const clockText = cfg.formatClock12(now.hour, now.minute) + " " + (cfg.SCHEDULE_NOTES.timezoneLabel || "WAT");
    document.querySelectorAll("[data-akure-clock]").forEach(el => {
      el.textContent = clockText;
    });

    const grid = document.getElementById("policySlotsGrid");
    if (grid) {
      grid.innerHTML = cfg.DELIVERY_SLOTS.map(slot => {
        const st = cfg.getSlotStatusForToday(slot, now);
        const badgeCls = st.state === "open" ? "badge-open" : st.state === "soon" ? "badge-soon" : "badge-closed";
        const tileCls = st.state === "open" ? "is-open" : st.state === "soon" ? "is-soon" : "is-closed";
        return `
          <div class="slot-tile ${tileCls}">
            <div class="slot-tile-head">
              <span class="slot-tile-name">${esc(slot.label)}</span>
              <span class="badge ${badgeCls}">${esc(st.badge)}</span>
            </div>
            <div class="slot-tile-time">${esc(slot.window)}</div>
            <div class="slot-tile-meta"><strong>Cutoff:</strong> ${esc(slot.cutoffText)}</div>
            <div class="slot-tile-meta">${esc(slot.bestFor)}</div>
          </div>
        `;
      }).join("");
    }

    const tbody = document.getElementById("policySlotsTableBody");
    if (tbody) {
      tbody.innerHTML = cfg.DELIVERY_SLOTS.map(slot => {
        const st = cfg.getSlotStatusForToday(slot, now);
        const badgeCls = st.state === "open" ? "badge-open" : st.state === "soon" ? "badge-soon" : "badge-closed";
        return `
          <tr>
            <td><strong>${esc(slot.label)}</strong><br/><span style="font-size:0.8rem;">${esc(slot.availability)}</span></td>
            <td><strong>${esc(slot.window)}</strong></td>
            <td>${esc(slot.cutoffText)}</td>
            <td>${esc(slot.bestFor)}</td>
            <td><span class="badge ${badgeCls}">${esc(st.badge)}</span></td>
          </tr>
        `;
      }).join("");
    }

    const nextSlotEl = document.getElementById("nextSlotSummary");
    if (nextSlotEl) {
      const openToday = cfg.DELIVERY_SLOTS.find(s => cfg.getSlotStatusForToday(s, now).state !== "closed");
      if (openToday) {
        nextSlotEl.textContent = "Next open today: " + openToday.label + " (" + openToday.window + ")";
      } else {
        const first = cfg.DELIVERY_SLOTS[0];
        nextSlotEl.textContent = "Today's slots closed — next: Tomorrow, " + first.label + " (" + first.window + ")";
      }
    }
  }

  // Delivery Zones Table Renderer (on delivery-policy.html)
  function renderZonesTable() {
    if (!cfg) return;
    const tbody = document.getElementById("policyZonesTableBody");
    if (!tbody) return;
    tbody.innerHTML = cfg.DELIVERY_ZONES.map(z => {
      const isOutside = z.fee === null;
      const typeLabel = isOutside ? "Advance / Waybill" : "Same-Day Slots";
      const badgeCls = isOutside ? "badge-dairy" : "badge-open";
      return `
        <tr>
          <td><strong>${esc(z.name)}</strong></td>
          <td>${esc(z.eta)}</td>
          <td><strong>${esc(formatMoney(z.fee))}</strong></td>
          <td><span class="badge ${badgeCls}">${typeLabel}</span></td>
        </tr>
      `;
    }).join("");
  }

  renderLiveSlots();
  renderZonesTable();
  if (document.getElementById("policySlotsGrid") || document.getElementById("policySlotsTableBody") || document.getElementById("nextSlotSummary")) {
    setInterval(renderLiveSlots, 60000);
  }
})();
