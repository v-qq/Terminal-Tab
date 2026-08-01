import { getSettings } from "./storage.js";
import { startClock } from "./widgets/clock.js";
import { renderLinks } from "./widgets/links.js";
import { renderWeather } from "./widgets/weather.js";
import { renderGithub } from "./widgets/github.js";

const GREETINGS = {
  night: "still up",
  morning: "good morning",
  afternoon: "good afternoon",
  evening: "good evening",
};

function timeOfDay(hour) {
  if (hour < 5) return "night";
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  if (hour < 22) return "evening";
  return "night";
}

function initGreeting(settings) {
  const el = document.getElementById("greeting-text");
  const greeting = GREETINGS[timeOfDay(new Date().getHours())];
  const name = settings.name ? `, ${settings.name}` : "";
  el.textContent = `${greeting}${name}`;
}

function initSearch(settings) {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    const looksLikeUrl = /^https?:\/\//i.test(query) || /^[\w-]+\.[a-z]{2,}(\/|$)/i.test(query);
    const destination = looksLikeUrl
      ? query.startsWith("http")
        ? query
        : `https://${query}`
      : settings.searchEngine.replace("%s", encodeURIComponent(query));

    window.location.href = destination;
  });
}

function initCursorDot(enabled) {
  if (!enabled) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const dot = document.createElement("div");
  dot.id = "cursor-dot";
  document.body.appendChild(dot);

  window.addEventListener("mousemove", (e) => {
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function playBootSequence() {
  const bootEl = document.getElementById("boot");
  const dashboardEl = document.getElementById("dashboard");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    bootEl.remove();
    dashboardEl.classList.add("is-visible");
    return;
  }

  for (const line of bootEl.querySelectorAll(".boot-line")) {
    line.classList.add("is-visible");
    await wait(90);
  }
  await wait(220);
  bootEl.classList.add("is-hidden");
  dashboardEl.classList.add("is-visible");
  setTimeout(() => bootEl.remove(), 400);
}

async function init() {
  const settings = await getSettings();

  initGreeting(settings);
  initSearch(settings);
  initCursorDot(settings.cursorDot);
  startClock(document.getElementById("clock"), document.getElementById("date"));
  renderLinks(document.getElementById("links"), settings.links);
  renderWeather(document.getElementById("weather"));
  renderGithub(document.getElementById("github"));

  await playBootSequence();
  document.getElementById("search-input").focus();
}

init();
