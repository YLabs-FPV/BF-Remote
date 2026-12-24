<script lang="ts">
    import githubIcon from "./assets/github.svg?raw";
    import { t } from "./i18n/index.svelte";
    import HelpCard from "./lib/HelpCard.svelte";
    import LanguageSelector from "./lib/LanguageSelector.svelte";
    import { session } from "./lib/session.svelte";
    import ShareActive from "./lib/ShareActive.svelte";
    import ShareCard from "./lib/ShareCard.svelte";
    import ThemeToggle from "./lib/ThemeToggle.svelte";
</script>

<div class="absolute top-4 right-4 z-20 flex items-center gap-2">
    <LanguageSelector />
    <ThemeToggle />
</div>

<main class="mx-auto max-w-5xl px-4 py-10 sm:py-16">
    <header class="mb-8 text-center">
        <div
            class="hero-icon-wrap mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
        >
            <img src="/icon.svg" alt="Logo" class="h-7 w-7" />
        </div>
        <h1 class="text-3xl font-bold">Remote</h1>
        <p class="text-sm text-[rgb(var(--color-text-muted))]">
            {t("header.by")}
            <a
                class="text-[rgb(var(--color-primary))] hover:text-[rgb(var(--color-primary-hover))] transition-colors"
                href="https://yarosfpv.com"
                target="_blank"
                rel="noopener noreferrer"
            >
                YarosFPV
            </a>
        </p>
        <p
            class="mx-auto max-w-md mt-4 leading-relaxed text-[rgb(var(--color-text-muted))]"
        >
            {t("header.tagline")}
        </p>
    </header>

    {#if session.status === "connecting"}
        <div
            class="card mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl p-10 text-center"
        >
            <div
                class="h-8 w-8 animate-spin rounded-full border-2 border-[rgb(var(--color-border))] border-t-[rgb(var(--color-primary))]"
            ></div>
            <p class="text-[rgb(var(--color-text-muted))]">
                {t("connecting.message")}
            </p>
            <button
                class="text-sm text-[rgb(var(--color-text-muted))] underline hover:text-[rgb(var(--color-text))]"
                onclick={() => session.stop()}
            >
                {t("connecting.cancel")}
            </button>
        </div>
    {:else if session.status === "sharing"}
        <div class="mx-auto max-w-md">
            <ShareActive />
        </div>
    {:else}
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ShareCard />
            <HelpCard />
        </div>
    {/if}

    <footer
        class="mt-8 text-center text-sm leading-relaxed text-[rgb(var(--color-text-muted))]"
    >
        <p>
            {t("footer.disclaimer")}
        </p>
        <p class="mt-1 text-base">
            <a
                class="inline-flex items-center gap-1 text-[rgb(var(--color-primary))] hover:underline"
                href="https://github.com/YLabs-FPV/BF-Remote"
                target="_blank"
                rel="noopener noreferrer"
            >
                {@html githubIcon}
                {t("footer.source")}
            </a>
        </p>
    </footer>
</main>
