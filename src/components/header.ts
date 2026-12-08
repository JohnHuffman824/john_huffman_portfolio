import { renderThemeToggle, toggleTheme } from "../theme";

export function renderHeader(): string {
  return `
    <header id="site-header" class="sticky top-0 z-50" style="background-color: color-mix(in srgb, var(--background) 80%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); transition: opacity 300ms, border-color 200ms;">
      <nav class="mx-auto flex items-center justify-between px-6 py-4" style="max-width: 1100px;">
        <a href="/" class="text-xl font-bold" style="color: var(--foreground);">Jack Huffman</a>
        <div class="flex items-center gap-6">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" class="text-sm font-medium transition-colors hover:opacity-80" style="color: var(--muted-foreground);">Resume</a>
          ${renderThemeToggle()}
        </div>
      </nav>
    </header>
  `;
}

export function initHeader(): void {
  const header = document.getElementById("site-header");
  if (!header) return;

  const hero = document.querySelector(".hero");

  const update = () => {
    if (hero) {
      // Home page: hide header over hero, show after scrolling past
      const pastHero = window.scrollY > hero.clientHeight - 80;
      header.style.opacity = pastHero ? "1" : "0";
      header.style.pointerEvents = pastHero ? "auto" : "none";
      header.style.borderBottom = pastHero
        ? "1px solid var(--border)"
        : "1px solid transparent";
    } else {
      // Other pages: always visible
      const scrolled = window.scrollY > 10;
      header.style.borderBottom = scrolled
        ? "1px solid var(--border)"
        : "1px solid transparent";
    }
  };

  update();
  window.addEventListener("scroll", update, { passive: true });

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", toggleTheme);
  }
}
