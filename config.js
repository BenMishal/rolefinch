// The only file you need to edit before publishing the website.
// Every link on every page is filled in from here.
window.ROLEFINCH = {
  // Dodo Payments checkout link for the Rolefinch product (Products → your product → checkout link).
  // Leave empty until Dodo approves your account: Buy buttons then say "Licences on sale soon".
  buyUrl: "",
  // Free downloads (GitHub Releases on this repo; "latest/download" always points at the newest release)
  macUrl: "https://github.com/BenMishal/rolefinch/releases/latest/download/Rolefinch-mac.zip",
  windowsUrl: "https://github.com/BenMishal/rolefinch/releases/latest/download/Rolefinch-Setup.exe",
  // Where customers reach you, e.g. a dedicated free Gmail like rolefinch.help@gmail.com.
  // Leave empty to send people to GitHub Issues instead.
  supportEmail: "",
  supportFallbackUrl: "https://github.com/BenMishal/rolefinch/issues",
  price: "$15",
};

document.addEventListener("DOMContentLoaded", () => {
  const c = window.ROLEFINCH;
  const support = c.supportEmail ? `mailto:${c.supportEmail}` : c.supportFallbackUrl;
  const links = { mac: c.macUrl, windows: c.windowsUrl, support };
  document.querySelectorAll("[data-link]").forEach((a) => {
    if (a.dataset.link === "buy") {
      if (c.buyUrl) {
        a.href = c.buyUrl;
      } else {
        a.removeAttribute("href");
        a.setAttribute("aria-disabled", "true");
        a.textContent = "Licences on sale soon";
        a.style.opacity = "0.6";
        a.style.cursor = "default";
      }
      return;
    }
    if (links[a.dataset.link]) a.href = links[a.dataset.link];
  });
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = c.supportEmail || "GitHub Issues";
  });
  document.querySelectorAll("[data-price]").forEach((el) => { el.textContent = c.price; });
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
});
