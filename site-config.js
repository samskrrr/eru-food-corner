/* =====================================================================
   ERU FOOD CORNER — SHARED SITE CONFIGURATION
   Edit WhatsApp details, store hours, delivery zones/fees, and time
   slots HERE once. Both index.html and the policy pages read this file.
   ===================================================================== */
window.ERU_SITE_CONFIG = {
  STORE_CONFIG: {
    brandName: "Eru Food Corner",
    tagline: "Let's Eat Healthy, Drink Healthy",
    whatsappNumber: "2347036600869", // Country code + number without '+'
    displayPhone: "07036600869",
    tiktokHandle: "@eat.with_eru",
    tiktokUrl: "https://www.tiktok.com/@eat.with_eru",
    cityLabel: "Akure & Ondo State",
    hoursLabel: "Open 8AM till 8PM Everyday",
    currency: "₦",
    policyLastUpdated: "December 22, 2026",
    // Optional: save your banner photo in images/ and set e.g. "images/banner.jpg"
    heroBannerImage: "images/banner.jpg"
  },

  // Set any delivery fee number (e.g. 1500), or leave null until you finalize rates
  DELIVERY_ZONES: [
    { id: "alagbaka", name: "Alagbaka", eta: "Akure", fee: 2500 },
    { id: "ijapo", name: "Ijapo Estate", eta: "Akure", fee: 2500 },
    { id: "futa-south", name: "FUTA South Gate", eta: "Akure", fee: 2000 },
    { id: "futa-north", name: "FUTA North Gate", eta: "Akure", fee: 2500 },
    { id: "obaile", name: "Oba-Ile", eta: "Akure", fee: 3000 },
    { id: "orita-obele", name: "Orita-Obele", eta: "Akure", fee: 2500 },
    { id: "leo", name: "Leo", eta: "Akure", fee: 2000 },
    { id: "cathedral", name: "Cathedral", eta: "Akure", fee: 1500 },
    { id: "ondo", name: "Ondo Town", eta: "Scheduled / Waybill", fee: null },
    { id: "owo", name: "Owo", eta: "Scheduled / Waybill", fee: null },
    { id: "other", name: "Other Ondo State Area", eta: "Confirm on WhatsApp", fee: null }
  ],

  // Daily delivery & pickup windows (West Africa Time, UTC+1 / Africa/Lagos)
  // Adjust cutoffHour/cutoffMin (24-hour clock) or labels as your kitchen grows.
  DELIVERY_SLOTS: [
    {
      id: "morning",
      label: "Morning Fresh",
      window: "9:00 AM – 11:00 AM",
      cutoffHour: 8,
      cutoffMin: 30,
      cutoffText: "8:30 AM same day",
      bestFor: "Granola bowls, yogurt, fresh juices & smoothies",
      availability: "Akure Delivery & Pickup",
      note: "Pre-order the evening before for guaranteed morning dispatch."
    },
    {
      id: "midday",
      label: "Midday Lunch",
      window: "11:30 AM – 1:30 PM",
      cutoffHour: 10,
      cutoffMin: 30,
      cutoffText: "10:30 AM same day",
      bestFor: "Rice bowls, soups, lunch combos & office orders",
      availability: "Akure Delivery & Pickup",
      note: "Our busiest window — order early to reserve your lunch slot."
    },
    {
      id: "afternoon",
      label: "Afternoon Run",
      window: "2:00 PM – 4:00 PM",
      cutoffHour: 13,
      cutoffMin: 0,
      cutoffText: "1:00 PM same day",
      bestFor: "Late lunches, chilled drink packs & light sides",
      availability: "Akure Delivery & Pickup",
      note: "Chilled drinks are packed cold right before rider pickup."
    },
    {
      id: "early-evening",
      label: "Early Evening",
      window: "4:30 PM – 6:30 PM",
      cutoffHour: 15,
      cutoffMin: 30,
      cutoffText: "3:30 PM same day",
      bestFor: "Dinner bowls, family soup bowls & next-day drinks",
      availability: "Akure Delivery & Pickup",
      note: "Ideal for home drop-offs after work or classes."
    },
    {
      id: "evening",
      label: "Evening Express",
      window: "6:30 PM – 7:45 PM",
      cutoffHour: 17,
      cutoffMin: 45,
      cutoffText: "5:45 PM same day",
      bestFor: "Final Akure dispatch before 8:00 PM close",
      availability: "Akure Metropolis Only",
      note: "Subject to rider availability; advance payment confirms slot."
    }
  ],

  SCHEDULE_NOTES: {
    timezone: "Africa/Lagos",
    timezoneLabel: "WAT",
    closingSoonMinutes: 30,
    waybillNotice: "Ondo Town, Owo & other Ondo State areas are sent via scheduled ride or park waybill. Please place orders at least 24 hours in advance, or message WhatsApp for same-day feasibility.",
    pickupNotice: "Pickup orders follow these same time windows (8:00 AM – 8:00 PM daily). Exact pickup instructions are shared on WhatsApp after order confirmation."
  },

  /* ---------- Shared Date & Slot Helpers (Safe across browsers) ---------- */
  getLagosNowParts: function () {
    const now = new Date();
    try {
      const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: this.SCHEDULE_NOTES.timezone || "Africa/Lagos",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      const parts = {};
      fmt.formatToParts(now).forEach(p => { parts[p.type] = p.value; });
      const hour = Number(parts.hour) === 24 ? 0 : Number(parts.hour);
      const minute = Number(parts.minute);
      return {
        ymd: parts.year + "-" + parts.month + "-" + parts.day,
        year: Number(parts.year),
        month: Number(parts.month),
        day: Number(parts.day),
        hour: hour,
        minute: minute,
        minutesOfDay: hour * 60 + minute
      };
    } catch (e) {
      // Fallback: West Africa Time is permanently UTC+1 (no DST)
      const lagos = new Date(now.getTime() + 60 * 60 * 1000);
      const y = lagos.getUTCFullYear();
      const m = String(lagos.getUTCMonth() + 1).padStart(2, "0");
      const d = String(lagos.getUTCDate()).padStart(2, "0");
      const h = lagos.getUTCHours();
      const min = lagos.getUTCMinutes();
      return {
        ymd: y + "-" + m + "-" + d,
        year: y,
        month: Number(m),
        day: Number(d),
        hour: h,
        minute: min,
        minutesOfDay: h * 60 + min
      };
    }
  },

  addDaysYMD: function (ymd, days) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return (
      dt.getUTCFullYear() + "-" +
      String(dt.getUTCMonth() + 1).padStart(2, "0") + "-" +
      String(dt.getUTCDate()).padStart(2, "0")
    );
  },

  formatClock12: function (hour, minute) {
    const ampm = hour >= 12 ? "PM" : "AM";
    const h12 = hour % 12 === 0 ? 12 : hour % 12;
    return h12 + ":" + String(minute).padStart(2, "0") + " " + ampm;
  },

  formatReadableYMD: function (ymd) {
    if (!ymd) return "";
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    try {
      return new Intl.DateTimeFormat("en-NG", {
        timeZone: "UTC",
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      }).format(dt);
    } catch (e) {
      return ymd;
    }
  },

  getSlotStatusForToday: function (slot, nowParts) {
    const now = nowParts || this.getLagosNowParts();
    const cutoffMin = slot.cutoffHour * 60 + slot.cutoffMin;
    const diff = cutoffMin - now.minutesOfDay;
    if (diff <= 0) {
      return { state: "closed", badge: "Closed today", detail: "Book for tomorrow" };
    }
    if (diff <= (this.SCHEDULE_NOTES.closingSoonMinutes || 30)) {
      return { state: "soon", badge: "Closing in " + diff + "m", detail: "Cutoff " + slot.cutoffText };
    }
    return { state: "open", badge: "Open today", detail: "Cutoff " + slot.cutoffText };
  }
};
