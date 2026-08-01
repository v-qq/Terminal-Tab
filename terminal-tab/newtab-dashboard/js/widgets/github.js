// Shows a compact 14-day heat strip + current streak, pulled from the
// community-run github-contributions-api (github-contributions-api.jogruber.de).
// This is an unofficial, unauthenticated public API reading GitHub's public
// contribution graph — it's not affiliated with GitHub and can occasionally
// be slow or rate-limited, so this widget fails quietly if it is.

import { getSettings } from "../storage.js";

const HEAT_CHARS = ["░", "▒", "▒", "▓", "█"];

export async function renderGithub(el) {
  const settings = await getSettings();
  const { github } = settings;

  if (!github.enabled || !github.username) {
    el.hidden = true;
    return;
  }

  try {
    const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(github.username)}?y=last`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("request failed");
    const data = await res.json();

    const days = data.contributions.slice(-14);
    const heat = days.map((d) => HEAT_CHARS[d.level] ?? "░").join("");
    const streak = computeStreak(data.contributions);

    el.innerHTML = "";
    const heatEl = document.createElement("span");
    heatEl.className = "heat";
    heatEl.textContent = heat;
    heatEl.title = "last 14 days";

    const streakEl = document.createElement("span");
    streakEl.textContent = `${streak}d streak`;

    el.append(heatEl, streakEl);
  } catch (err) {
    el.textContent = "github unavailable";
  }
}

function computeStreak(contributions) {
  let streak = 0;
  for (let i = contributions.length - 1; i >= 0; i--) {
    if (contributions[i].count > 0) streak++;
    else break;
  }
  return streak;
}
