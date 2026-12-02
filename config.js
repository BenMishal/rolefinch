// The only file you need to edit before publishing the website.
// Every link on every page is filled in from here.
window.ROLEFINCH = {
  // Dodo Payments checkout link for the Rolefinch product (Products → your product → checkout link).
  // Leave empty until Dodo approves your account: Buy buttons then say "Licences on sale soon".
  buyUrl: "https://checkout.dodopayments.com/buy/pdt_0NtCfK1mBDzAxBjDDAqUH?quantity=1",
  // Free downloads (GitHub Releases on this repo; "latest/download" always points at the newest release)
  macUrl: "https://github.com/BenMishal/rolefinch/releases/latest/download/Rolefinch-mac.zip",
  windowsUrl: "https://github.com/BenMishal/rolefinch/releases/latest/download/Rolefinch-Setup.exe",
  // Where customers reach you, e.g. a dedicated free Gmail like rolefinch.help@gmail.com.
  // Leave empty to send people to GitHub Issues instead.
  supportEmail: "support@potentialu.co.uk",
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
        // Licences are not on sale yet: the button asks about them instead.
        a.href = support;
        a.firstChild.textContent = "Ask about licences";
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
