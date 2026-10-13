// yapr theme palettes, ported from yapr/src/themes.ts (moss is the default).
// If you add a theme to the app, mirror it here so the site preview matches.
const THEMES = {
  moss:     { accent: "#9a9e3f", border: "#496b22", e1: "#ffd75f", e2: "#7fd787", e3: "#4f87d7", codebg: "#2a3a12" },
  amber:    { accent: "#d7a441", border: "#6b4a1f", e1: "#ffd75f", e2: "#ffaf5f", e3: "#ff87ab", codebg: "#3a2c0e" },
  ocean:    { accent: "#5fa7d7", border: "#1f4a6b", e1: "#87d7ff", e2: "#5fb8d7", e3: "#5f6bd7", codebg: "#0f2740" },
  mono:     { accent: "#d0d0d0", border: "#6b6b6b", e1: "#ffffff", e2: "#b0b0b0", e3: "#707070", codebg: "#2e2e2e" },
  plum:     { accent: "#a67fd7", border: "#4a3670", e1: "#ffd75f", e2: "#ff87ab", e3: "#a06fd0", codebg: "#251838" },
  ember:    { accent: "#d76a4f", border: "#6b3a22", e1: "#ffd75f", e2: "#ffab5f", e3: "#d76a6a", codebg: "#3d1f0c" },
  slate:    { accent: "#8fa3b8", border: "#3a4a5c", e1: "#cfe3ff", e2: "#8fb8d7", e3: "#5f6b8f", codebg: "#1b2634" },
  contrast: { accent: "#ffffff", border: "#9a9a9a", e1: "#ffff5f", e2: "#d7d7d7", e3: "#8a8a8a", codebg: "#242424" },
  monokai:  { accent: "#F92672", border: "#75715E", e1: "#E6DB74", e2: "#A6E22A", e3: "#FD971F", codebg: "#3a3b30" },
  dracula:  { accent: "#bd93f9", border: "#6272a4", e1: "#f1fa8c", e2: "#50fa7b", e3: "#ff79c6", codebg: "#383b4e" },
  nord:     { accent: "#88C0D0", border: "#4C566A", e1: "#EBCB8B", e2: "#A3BE8C", e3: "#B48EAD", codebg: "#3f4757" },
  gruvbox:  { accent: "#fe8019", border: "#665c54", e1: "#ebdbb2", e2: "#fabd2f", e3: "#b8bb26", codebg: "#3c3836" },
};

function applyTheme(name) {
  const t = THEMES[name] || THEMES.moss;
  const root = document.documentElement.style;
  root.setProperty("--accent", t.accent);
  root.setProperty("--border", t.border);
  root.setProperty("--e1", t.e1);
  root.setProperty("--e2", t.e2);
  root.setProperty("--e3", t.e3);
  root.setProperty("--codebg", t.codebg);
  document.querySelectorAll(".themes button").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.theme === name ? "true" : "false")
  );
  try { localStorage.setItem("yapr-site-theme", name); } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const mount = document.getElementById("theme-switcher");
  if (!mount) return;
  Object.keys(THEMES).forEach((name) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.theme = name;
    b.textContent = name;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => applyTheme(name));
    mount.appendChild(b);
  });
  let saved = "moss";
  try { saved = localStorage.getItem("yapr-site-theme") || "moss"; } catch (_) {}
  applyTheme(THEMES[saved] ? saved : "moss");
});
