// Renders the configurable quick-links row.

export function renderLinks(container, links) {
  container.innerHTML = "";

  if (!links || !links.length) {
    const hint = document.createElement("span");
    hint.className = "link";
    hint.style.opacity = "0.6";
    hint.textContent = "add links in settings";
    container.appendChild(hint);
    return;
  }

  links.forEach((link) => {
    const a = document.createElement("a");
    a.className = "link";
    a.href = link.url;
    a.textContent = link.label;
    container.appendChild(a);
  });
}
