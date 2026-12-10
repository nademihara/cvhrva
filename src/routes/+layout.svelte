<script>
    import { page } from "$app/state";
    import { setContext, tick } from "svelte";

    let { children } = $props();
    let menuOpen = $state(false);
    let activeImage = $state(null);
    // state nutup yagn paling utama
    let closeButton = $state();
    let lastActiveElement = null;
    let isHome = $derived(page.url.pathname === "/");
    let isAbout = $derived(page.url.pathname.startsWith("/about"));
    let isProjects = $derived(page.url.pathname.startsWith("/projects"));
    let activeSection = $state("awal");
    let theme = $state("light");

    $effect(() => {
        theme = document.documentElement.dataset.theme || "light";
    });

    function toggleTheme() {
        const next = theme === "dark" ? "light" : "dark";
        theme = next;
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch {}
    }

    $effect(() => {
        if (!isHome) return;
        activeSection = page.url.hash === "#galeri" ? "galeri" : "awal";

        const awalEl = document.getElementById("awal");
        const galeriEl = document.getElementById("galeri");
        if (!awalEl || !galeriEl || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        activeSection = entry.target.id;
                    }
                }
            },
            { rootMargin: "-40% 0px -45% 0px", threshold: 0 },
        );

        observer.observe(awalEl);
        observer.observe(galeriEl);
        return () => observer.disconnect();
    });

    $effect(() => {
        document.body.style.overflow = menuOpen || activeImage ? "hidden" : "";
    });

    // fungsi membuka lightbox
    async function openLightbox(image, trigger) {
        lastActiveElement = trigger;
        activeImage = image;
        await tick();
        closeButton?.focus();
    }
    // fungsi nutup ligthbox
    async function closeLightbox() {
        const trigger = lastActiveElement;
        activeImage = null;
        lastActiveElement = null;
        await tick();
        trigger?.focus();
    }

    const socialLinks = [
        { label: "Instagram", href: "", icon: "/icons/instagram.svg" },
    ];

    setContext("openLightbox", openLightbox);
</script>

<svelte:head>
    <meta
        name="theme-color"
        content={theme === "dark" ? "#161411" : "#F5F2EA"}
    />
</svelte:head>

<svelte:window
    onkeydown={(event) => {
        if (event.key === "Escape" && menuOpen) menuOpen = false;
    }}
/>

<nav>
    <div class="nav-inner">
        <a
            href="https://www.instagram.com/nadecnode/"
            target="_blank"
            rel="noopener noreferrer"
            class="nav-logo"
            aria-label="Re:Task Beranda"
            onclick={() => (menuOpen = false)}
        >
            <span>@nadecnode</span>
        </a>
        <button
            type="button"
            class="nav-backdrop"
            class:open={menuOpen}
            aria-hidden={!menuOpen}
            tabindex={menuOpen ? 0 : -1}
            aria-label="Tutup Menu Navigasi"
            onclick={() => (menuOpen = false)}
        ></button>
        <div class="nav-links" class:open={menuOpen} id="nav-links">
            <!-- pilihan yang ada di navbar -->
            <a
                href="/#awal"
                class:active={isHome && activeSection !== "galeri"}
                onclick={() => {
                    activeSection = "awal";
                    menuOpen = false;
                }}>home</a
            >
            <a
                href="/#galeri"
                class:active={isHome && activeSection === "galeri"}
                onclick={() => {
                    activeSection = "galeri";
                    menuOpen = false;
                }}>galeri</a
            >
            <a
                href="/projects/"
                class:active={isProjects}
                onclick={() => (menuOpen = false)}>projects</a
            >
            <a
                href="/about/"
                class:active={isAbout}
                onclick={() => (menuOpen = false)}>about</a
            >
            <a
                href="https://www.youtube.com/watch?v=xvFZjo5PgG0"
                target="_blank"
                rel="noopener noreferrer"
                onclick={() => (menuOpen = false)}>Coba klik ini</a
            >
        </div>
        <div class="nav-actions">
            <button
                type="button"
                class="theme-toggle"
                aria-label={theme === "dark"
                    ? "Aktifkan mode terang"
                    : "Aktifkan mode gelap"}
                aria-pressed={theme === "dark"}
                onclick={toggleTheme}
            >
                {theme === "dark" ? "☀ light" : "☾ dark"}
            </button>
            <button
                class="nav-toggle"
                class:open={menuOpen}
                aria-label="Buka Menu Navigasi"
                aria-expanded={menuOpen}
                aria-controls="nav-links"
                type="button"
                onclick={() => (menuOpen = !menuOpen)}
            >
                <span></span>
                <span></span>
            </button>
        </div>
    </div>
</nav>

<main class={isAbout || isProjects ? "about-main" : ""}>
    {@render children()}
</main>

<footer>
    <!-- Project -- footer -->
    <div class="footer-inner">
        <div class="footer-brand">
            <span>Re: portofolio</span>
            <p>When yh</p>
        </div>
        <div class="footer-links" aria-label="Tautan media sosial">
            {#each socialLinks as link (link.label)}
                {#if link.href}
                    <a
                        class="footer-link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {#if link.icon}
                            <img
                                src={link.icon}
                                alt=""
                                width="18"
                                height="18"
                                decoding="async"
                            />
                        {/if}
                        <span>{link.label}</span>
                    </a>
                {:else}
                    <span class="footer-link is-soon">
                        {#if link.icon}
                            <img
                                src={link.icon}
                                alt=""
                                width="18"
                                height="18"
                                decoding="async"
                            />
                        {/if}
                        <span>{link.label}</span>
                        <small>soon</small>
                    </span>
                {/if}
            {/each}
        </div>
    </div>
    <div class="footer-bottom">
        <span>XI RPL+TKJ 1 / XII TKJ 3</span>
        <span>re: portofolio</span>
    </div>
</footer>

{#if activeImage}
    <div
        class="lightbox active"
        role="dialog"
        aria-modal="true"
        aria-label="Penampil Gambar"
        tabindex="-1"
        onclick={(event) =>
            event.target === event.currentTarget && closeLightbox()}
        onkeydown={(event) => event.key === "Escape" && closeLightbox()}
    >
        <button
            class="lightbox-close"
            aria-label="Tutup penampil gambar"
            type="button"
            bind:this={closeButton}
            onclick={closeLightbox}>ESC</button
        >
        <figure class="lightbox-figure">
            <img
                class="lightbox-img"
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                decoding="async"
            />
            <figcaption class="lightbox-caption">
                <div class="lightbox-caption-head">
                    <span class="lightbox-title"
                        >{activeImage.title ?? activeImage.alt}</span
                    >
                    {#if activeImage.idx}
                        <span class="lightbox-idx">{activeImage.idx}</span>
                    {/if}
                </div>
                {#if activeImage.caption}
                    <p class="lightbox-desc">{activeImage.caption}</p>
                {/if}
                {#if activeImage.url}
                    <a
                        class="lightbox-link"
                        href={activeImage.url}
                        target="_blank"
                        rel="noopener noreferrer">Buka project ↗</a
                    >
                {/if}
            </figcaption>
        </figure>
    </div>
{/if}
