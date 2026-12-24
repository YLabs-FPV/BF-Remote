<script lang="ts">
  import {
    getLanguage,
    languages,
    setLanguage,
    t,
    type Language,
  } from "../i18n/index.svelte";

  let open = $state(false);
  let root: HTMLDivElement;

  function select(lang: Language) {
    setLanguage(lang);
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
    class="flex items-center rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-secondary))] px-3 py-2 text-sm transition-colors hover:bg-[rgb(var(--color-bg))]"
    aria-label={t("languageSelector.label")}
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span class="font-medium uppercase">{getLanguage()}</span>
    <svg
      class="ml-2 h-4 w-4 transition-transform {open ? 'rotate-180' : ''}"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M19 9l-7 7-7-7"
      />
    </svg>
  </button>

  {#if open}
    <div
      class="absolute right-0 z-20 mt-1 w-44 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] shadow-lg"
    >
      {#each Object.entries(languages) as [code, name] (code)}
        <button
          class="w-full px-4 py-2 text-left text-sm transition-colors first:rounded-t-lg last:rounded-b-lg {getLanguage() ===
          code
            ? 'bg-[rgb(var(--color-primary))] text-white'
            : 'hover:bg-[rgb(var(--color-secondary))]'}"
          aria-current={getLanguage() === code}
          lang={code}
          onclick={() => select(code as Language)}
        >
          <span class="mr-2 font-medium uppercase">{code}</span>
          {name}
        </button>
      {/each}
    </div>
  {/if}
</div>
