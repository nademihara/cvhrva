<script>
    import ImageButton from '#lib/ImageButton.svelte';
    import { galleries, spotlights } from '#lib/data.js';
    import { reveal } from '#lib/reveal.js';
</script>

<svelte:head>
    <title>Re:Task - Nameless page: Recall</title>
    <meta name="description" content="Kumpulan tugas RPL - Nameless page: Recall" />
</svelte:head>

<section class="hero" id="awal">
    <div class="hero-inner">
        <div class="hero-text reveal" use:reveal>
            <div class="hero-meta">RPL XI TKJ1 — Arsip Tugas</div>
            <h1>Nameless page:<br /><em>Recall</em></h1>
            <p>call n build</p>
        </div>
        <div class="hero-visual reveal" use:reveal>
            <img
                src="/img/hewwo_anim_final.webp"
                alt="fig. 01 — Hewwo"
                loading="eager"
                fetchpriority="high"
                decoding="async"
            />
            <p class="hero-caption">fig. 01 — Hewwo</p>
        </div>
    </div>
</section>

<section class="spotlight" id="pilihan">
    <div class="spotlight-inner">
        <div class="spotlight-head reveal" use:reveal>
            <h2>Yang paling sering dipanggil</h2>
            <span>01 — {String(spotlights.length).padStart(2, '0')}</span>
        </div>
        <div class="spotlight-row">
            {#each spotlights as item (item.image)}
                <ImageButton
                    className="spotlight-item reveal"
                    image={item.image}
                    alt={item.alt}
                    title={item.title}
                    idx={item.idx}
                />
            {/each}
        </div>
    </div>
</section>

<section class="gallery" id="galeri">
    <div class="gallery-inner">
        <div class="gallery-head reveal" use:reveal>
            <h2>Index</h2>
            <p>{galleries.length} item — klik untuk perbesar</p>
        </div>
        <div class="gallery-grid">
            {#each galleries as item (item.image)}
                <ImageButton
                    className="gallery-item reveal"
                    image={item.image}
                    alt={item.alt}
                />
            {/each}
        </div>
    </div>
</section>
