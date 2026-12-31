document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.JAM_CONFIG || {};

  // Populate text fields
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (cfg[key]) el.textContent = cfg[key];
  });

  // Show/hide optional contact rows based on config values
  document.querySelectorAll("[data-config-section]").forEach((el) => {
    const key = el.getAttribute("data-config-section");
    if (!cfg[key]) el.style.display = "none";
  });

  // Populate email links
  if (cfg.email) {
    document.querySelectorAll("[data-email-href]").forEach((el) => {
      el.setAttribute("href", `mailto:${cfg.email}?subject=Project%20Inquiry%20-%20JaM%20IT%20Studio`);
    });
  }

  // Populate Discord server invite links
  if (cfg.discordInvite) {
    document.querySelectorAll("[data-discord-invite-href]").forEach((el) => {
      el.setAttribute("href", cfg.discordInvite);
    });
  }

  // Populate phone links
  if (cfg.phoneHref) {
    document.querySelectorAll("[data-phone-href]").forEach((el) => {
      el.setAttribute("href", `tel:${cfg.phoneHref}`);
    });
  }

  // Copy buttons
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-copy-key]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.getAttribute("data-copy-key");
      const val = cfg[key];
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(`Copy manually: ${val}`);
      }
    });
  });

  // Quick Quote mailto builder (works with $0 backend)
  const form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("q-name").value.trim();
      const service = document.getElementById("q-service").value;
      const details = document.getElementById("q-details").value.trim();
      const email = cfg.email || "JaMITStudio.tech@gmail.com";
      const subject = encodeURIComponent(`[${service}] Inquiry from ${name || "Client"}`);
      const body = encodeURIComponent(
        `Hi JaM IT Studio,\n\nName: ${name}\nService: ${service}\n\nProject Details:\n${details}\n`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      showToast("Opening your email app with the pre-filled inquiry...");
    });
  }

  // Pre-select service when clicking a WaaS tier CTA
  const serviceSelect = document.getElementById("q-service");
  document.querySelectorAll("[data-select-service]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!serviceSelect) return;
      const targetVal = link.getAttribute("data-select-service");
      if (targetVal) serviceSelect.value = targetVal;
    });
  });

  // Populate Stripe Payment Links from config
  if (cfg.stripeLinks) {
    document.querySelectorAll("[data-stripe-key]").forEach((el) => {
      const key = el.getAttribute("data-stripe-key");
      if (cfg.stripeLinks[key]) el.setAttribute("href", cfg.stripeLinks[key]);
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
