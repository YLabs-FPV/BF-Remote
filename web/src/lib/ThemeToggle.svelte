<script lang="ts">
  import moonIcon from "../assets/moon.svg?raw";
  import sunMoonIcon from "../assets/sun-moon.svg?raw";
  import sunIcon from "../assets/sun.svg?raw";
  import { t } from "../i18n/index.svelte";

  // Also read by the inline script in index.html, which applies it before paint.
  const STORAGE_KEY = "theme-preference";

  const icons = { auto: sunMoonIcon, light: sunIcon, dark: moonIcon };
  type Theme = keyof typeof icons;
  const themes = Object.keys(icons) as Theme[];

  const saved = localStorage.getItem(STORAGE_KEY);
  let current = $state<Theme>(
    saved === "light" || saved === "dark" ? saved : "auto",
  );
  let open = $state(false);
  let root: HTMLDivElement;

  function select(theme: Theme) {
    current = theme;
    localStorage.setItem(STORAGE_KEY, theme);
    document.documentElement.classList.toggle("light", theme === "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    open = false;
  }
</script>

<svelte:window
  onclick={(e) => {
    if (!root.contains(e.target as Node)) open = false;
  }}
  onkeydown={(e) => {
    if (e.key === "Escape") open = false;
  }}
/>

<div class="relative" bind:this={root}>
  <button
    class="flex items-center justify-center rounded-full p-2 transition-colors hover:bg-[rgb(var(--color-secondary-hover))]"
    aria-label={t("themeToggle.label")}
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span class="h-5 w-5">{@html icons[current]}</span>
  </button>

  {#if open}
    <div
      class="absolute right-0 z-20 mt-2 w-48 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-card-bg))] py-2 shadow-lg"
    >
      {#each themes as theme (theme)}
        <button
          class="flex w-full items-center px-4 py-2 text-left transition-colors hover:bg-[rgb(var(--color-secondary-hover))] {current ===
          theme
            ? 'bg-[rgb(var(--color-secondary-hover))] font-medium'
            : ''}"
          aria-current={current === theme}
          onclick={() => select(theme)}
        >
          <span class="mr-2 h-4 w-4">{@html icons[theme]}</span>
          {t(`themeToggle.${theme}`)}
        </button>
      {/each}
    </div>
  {/if}
</div>
