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

    // fungsi membuka lightbox
    async function openLightbox(image, trigger) {
        lastActiveElement = trigger;
        activeImage = image;
        document.body.style.overflow = "hidden";
        await tick();
        closeButton?.focus();
    }
    // fungsi nutup ligthbox
    async function closeLightbox() {
        const trigger = lastActiveElement;
        activeImage = null;
        lastActiveElement = null;
        document.body.style.overflow = "";
        await tick();
        trigger?.focus();
    }

    setContext("openLightbox", openLightbox);
</script>

<svelte:head>
    <meta name="theme-color" content="#F5F2EA" />
</svelte:head>

<nav>
    <div class="nav-inner">
        <a
            href="/#awal"
            class="nav-logo"
            aria-label="Re:Task Beranda"
            onclick={() => (menuOpen = false)}
        >
            <img
                src="/img/logo.svg"
                alt="Logo"
                width="24"
                height="24"
                decoding="async"
            />
            <span>Re:Task</span>
        </a>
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
        <div class="nav-links" class:open={menuOpen} id="nav-links">
            <!-- pilihan yang ada di navbar -->
            <a
                href="/#awal"
                class:active={isHome}
                onclick={() => (menuOpen = false)}>home</a
            >
            <a href="/#galeri" onclick={() => (menuOpen = false)}>galeri</a>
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
                onclick={() => (menuOpen = false)}>tugas</a
            >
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
            <span>Re:Task</span>
            <p>Kumpulan Projek yg gw bikin</p>
        </div>
        <div class="footer-links">
            <a href="/#awal">home</a>
            <a href="/#galeri">galeri</a>
            <a href="/projects/">projects</a>
            <a href="/about/">about</a>
        </div>
    </div>
    <div class="footer-bottom">
        <span>XI RPL+TKJ 1 / XII TKJ 3</span>
        <span>re: build</span>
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
