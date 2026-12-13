// Decide before rendering so the first video request uses the right language.
window.portfolioLanguage = (() => {
  const key = "justinli.language";
  const supported = (value) => value === "zh" || value === "en";

  function resolve() {
    const explicit = new URLSearchParams(location.search).get("lang")?.toLowerCase();
    if (supported(explicit)) return explicit;
    try {
      const saved = localStorage.getItem(key);
      if (supported(saved)) return saved;
    } catch {
      // Browsers can deny storage in private windows and embedded pages.
    }

    const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
    const preferred = locales.map((tag) => (tag || "").toLowerCase().split(/[-_]/)[0]).find(supported);
    if (preferred === "zh") return "zh";

    // English is often the OS default. Use named zones, never a raw UTC offset.
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (["Asia/Shanghai", "Asia/Urumqi", "Asia/Taipei", "Asia/Hong_Kong", "Asia/Macau"].includes(zone))
        return "zh";
    } catch {
      // Some privacy settings hide the system time zone.
    }
    return "en";
  }

  function remember(language) {
    if (!supported(language)) return;
    try {
      localStorage.setItem(key, language);
    } catch {
      // The language in the URL still works without storage.
    }
  }

  const initial = resolve();
  document.documentElement.lang = initial;
  return { initial, remember };
})();
