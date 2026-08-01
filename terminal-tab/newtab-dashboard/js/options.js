import { getSettings, setSettings } from "./storage.js";

let settings;

const els = {
  name: document.getElementById("name"),
  searchEngine: document.getElementById("search-engine"),
  linksList: document.getElementById("links-list"),
  addLink: document.getElementById("add-link"),
  weatherEnabled: document.getElementById("weather-enabled"),
  weatherLocation: document.getElementById("weather-location"),
  weatherUnit: document.getElementById("weather-unit"),
  githubEnabled: document.getElementById("github-enabled"),
  githubUsername: document.getElementById("github-username"),
  cursorDot: document.getElementById("cursor-dot"),
  status: document.getElementById("save-status"),
};

let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    await setSettings(settings);
    els.status.textContent = "saved";
    setTimeout(() => (els.status.textContent = ""), 1200);
  }, 250);
}

function renderLinkRows() {
  els.linksList.innerHTML = "";

  settings.links.forEach((link, i) => {
    const row = document.createElement("div");
    row.className = "link-row";

    const label = document.createElement("input");
    label.type = "text";
    label.value = link.label;
    label.placeholder = "label";
    label.addEventListener("input", () => {
      settings.links[i].label = label.value;
      save();
    });

    const url = document.createElement("input");
    url.type = "text";
    url.value = link.url;
    url.placeholder = "https://...";
    url.addEventListener("input", () => {
      settings.links[i].url = url.value;
      save();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "×";
    remove.title = "remove link";
    remove.addEventListener("click", () => {
      settings.links.splice(i, 1);
      renderLinkRows();
      save();
    });

    row.append(label, url, remove);
    els.linksList.appendChild(row);
  });
}

function populate() {
  els.name.value = settings.name;
  els.searchEngine.value = settings.searchEngine;
  els.weatherEnabled.checked = settings.weather.enabled;
  els.weatherLocation.value = settings.weather.location;
  els.weatherUnit.value = settings.weather.unit;
  els.githubEnabled.checked = settings.github.enabled;
  els.githubUsername.value = settings.github.username;
  els.cursorDot.checked = settings.cursorDot;
  renderLinkRows();
}

function bind() {
  els.name.addEventListener("input", () => {
    settings.name = els.name.value;
    save();
  });

  els.searchEngine.addEventListener("change", () => {
    settings.searchEngine = els.searchEngine.value;
    save();
  });

  els.addLink.addEventListener("click", () => {
    settings.links.push({ label: "", url: "" });
    renderLinkRows();
    save();
  });

  els.weatherEnabled.addEventListener("change", () => {
    settings.weather.enabled = els.weatherEnabled.checked;
    save();
  });

  els.weatherLocation.addEventListener("input", () => {
    // location text changed -> invalidate cached lat/lon so it re-geocodes
    settings.weather.location = els.weatherLocation.value;
    settings.weather.lat = null;
    settings.weather.lon = null;
    save();
  });

  els.weatherUnit.addEventListener("change", () => {
    settings.weather.unit = els.weatherUnit.value;
    save();
  });

  els.githubEnabled.addEventListener("change", () => {
    settings.github.enabled = els.githubEnabled.checked;
    save();
  });

  els.githubUsername.addEventListener("input", () => {
    settings.github.username = els.githubUsername.value.trim();
    save();
  });

  els.cursorDot.addEventListener("change", () => {
    settings.cursorDot = els.cursorDot.checked;
    save();
  });
}

async function init() {
  settings = await getSettings();
  populate();
  bind();
}

init();
