// Central place for default settings + thin wrappers around
// chrome.storage.sync so the rest of the extension never touches
// the storage API directly.

export const DEFAULTS = {
  name: "",
  links: [
    { label: "github", url: "https://github.com" },
    { label: "mail", url: "https://mail.google.com" },
    { label: "docs", url: "https://docs.google.com" },
  ],
  searchEngine: "https://www.google.com/search?q=%s",
  weather: { enabled: true, location: "", lat: null, lon: null, unit: "celsius" },
  github: { enabled: false, username: "" },
  cursorDot: true,
};

export function getSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(DEFAULTS, (items) => resolve(items));
  });
}

export function setSettings(partial) {
  return new Promise((resolve) => {
    chrome.storage.sync.set(partial, () => resolve());
  });
}
