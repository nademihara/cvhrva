<script>
    import ImageButton from "#lib/ImageButton.svelte";
    import { galleries, spotlights } from "#lib/data.js";
    import { reveal } from "#lib/reveal.js";
</script>

<svelte:head>
    <title>Re:Task - Nameless page: Recall</title>
    <meta
        name="description"
        content="Kumpulan tugas RPL - Nameless page: Recall"
    />
</svelte:head>

<section class="hero" id="awal">
    <div class="hero-inner">
        <div class="hero-text reveal" use:reveal>
            <!-- Bagian buat judul atas -->
            <div class="hero-meta">XI RPL/TKJ 1 & XII TKJ 3 — Arsip</div>
            <h1>RPL x TKJ<br /><em>Recall</em></h1>
            <p>
                Singkat aja,gw siswa <em> SMKN 2 Kota Ternate</em> & <br />
                <em>SMK Pasundan Rancaekek</em>
            </p>
            <br />
            <p>
                Simpel,nama gw Andra,gw punya hobi eksplorasi mendalam ekosistem
                IT modern
            </p>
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
            <div class="hero-meta"></div>
            <ul>
                <li>
                    <p class="hero-caption">
                        Nama: <em class="emc">Harviandra</em>
                    </p>
                </li>
            </ul>
            <ul>
                <li>
                    <p class="hero-caption">
                        Kelas: <em class="emc">XII TKJ 3</em>
                    </p>
                </li>
            </ul>
            <ul>
                <li>
                    <p class="hero-caption">
                        TTL: <em class="emc">Ternate, 28 Februari 2009</em>
                    </p>
                </li>
            </ul>
            <ul>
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

<section class="section-break"></section>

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
            <!-- Galeri -->
            <h2>list <em>Project</em></h2>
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
