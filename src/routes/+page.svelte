<script>
    import ImageButton from "#lib/ImageButton.svelte";
    import { spotlights } from "#lib/data.js";
    import { reveal } from "#lib/reveal.js";
</script>

<svelte:head>
    <title>cvhrv</title>
    <meta name="description" content="recall memories" />
    <link
        rel="preload"
        href="/img/hewwo-hero.webp"
        as="image"
        type="image/webp"
        fetchpriority="high"
    />
</svelte:head>

<section class="hero" id="awal">
    <div class="hero-inner">
        <div class="hero-text">
            <!-- Bagian buat judul atas -->
            <div class="hero-meta">XI RPL/TKJ 1 & XII TKJ 3 — Arsip</div>
            <h1>Hello, it's me!<br /><em>Harviandra!</em></h1>
            <p class="hero-welcome">Hello, Hi, <em>Welcome!!</em></p>
        </div>
        <div class="hero-visual">
            <img
                src="/img/hewwo-hero.webp"
                alt="fig. 01 — Hewwo"
                width="640"
                height="360"
                loading="eager"
                fetchpriority="high"
                decoding="async"
            />
            <p class="hero-caption">fig. 01 — Hewwo</p>
            <ul>
                <li>
                    <p class="hero-caption">
                        Nama: <em class="emc">Harviandra</em>
                    </p>
                </li>
                <li>
                    <p class="hero-caption">
                        Kelas: <em class="emc">XII TKJ 3</em>
                    </p>
                </li>
                <li>
                    <p class="hero-caption">
                        TTL: <em class="emc">Ternate, 28 Februari 2009</em>
                    </p>
                </li>
                <li>
                    <p class="hero-caption">
                        Jurusan: <em class="emc"
                            >TKJ (Teknik Komputer dan Jaringan)</em
                        >
                    </p>
                </li>
            </ul>
        </div>
    </div>
</section>

<!-- Bagian pembuka -->
<section class="intro" id="pembuka">
    <div class="intro-inner reveal" use:reveal>
        <div class="intro-meta">00 — Pengenalan?</div>
        <div class="intro-copy">
            <p>
                Kenalin, gw <em>Andra</em> — siswa
                <em>SMKN 2 Kota Ternate</em> &amp;
                <em>SMK Pasundan Rancaekek</em>.
            </p>
            <p>
                Gw punya ketertarikan buat ngulik dan eksplorasi ekosistem IT,
                mulai dari jaringan, Linux, sampai bikin berbagai project.
            </p>
        </div>
    </div>
</section>

<!-- Bagian ke 2 -->
<section class="spotlight" id="pilihan">
    <div class="spotlight-inner">
        <div class="spotlight-head reveal" use:reveal>
            <h2>Bidang yang paling dikuasai</h2>
            <span>01 — {String(spotlights.length).padStart(2, "0")}</span>
        </div>
        <div class="spotlight-row">
            {#each spotlights as item (item.image)}
                <ImageButton
                    className="spotlight-item reveal"
                    image={item.image}
                    thumbnail={item.thumbnail}
                    alt={item.alt}
                    title={item.title}
                    idx={item.idx}
                    width={item.width}
                    height={item.height}
                />
            {/each}
        </div>
    </div>
</section>

<section class="gallery" id="galeri">
    <div class="gallery-inner">
        <div class="gallery-head reveal" use:reveal>
            <h2>list <em>Kenangan / Experience</em></h2>
            <p>Liat <em>liat</em></p>
        </div>
        <div class="gallery-feature reveal" use:reveal>
            <ImageButton
                className="gallery-item gallery-item-feature"
                image="/img/OJM/fav.webp"
                thumbnail="/img/OJM/fav-thumb.webp"
                alt="Finalis -- Olimpiade Jaringan Mikrotik Tahun 2026"
                width={640}
                height={427}
            />
            <div class="gallery-feature-copy">
                <span class="gallery-feature-idx">highlight / 01</span>
                <h3>Honorable mention, OJM 2026</h3>
                <p>
                    Salah satu experience yang bener bener seru! Walaupun ga
                    dapet juara, tapi experience,ilmu,networking ama senior itu
                    udah worth banget buat gw!
                    <br />
                </p>
            </div>
        </div>
    </div>
</section>
