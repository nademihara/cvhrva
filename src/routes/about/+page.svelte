<script>
    import ImageButton from "#lib/ImageButton.svelte";
    import { aboutImages } from "#lib/data.js";
    import { reveal } from "#lib/reveal.js";
</script>

<svelte:head>
    <title>Tentang - Re:Task</title>
    <meta
        name="description"
        content="Another place that I love - Projek RPL XI TKJ1"
    />
</svelte:head>

<div class="about-content">
    <div class="about-hero reveal" use:reveal>
        <div class="meta">RPL XI TKJ1</div>
        <h1><em>Another</em> place<br />that I used to call <em>home</em></h1>
        <p>
            Yo,my name is <em>Harviandra</em>, gw <em>Anak SMK Jurusan TKJ</em>
            biasa yang kebetulan punya <em>hobi di dunia Teknologi</em>. Sampai
            saat ini,gw terus belajar,mempelajari segala hal yang gw perlukan
            untuk bisa bersaing dengan banyaknya lulusan di luar sana. Gw punya
            hobi mendalam dan suka mengulik banyak hal yang berbau Teknologi
            komputer,entah itu desain grafis, jaringan komputer,programming,dan
            sebagainya.
        </p>
        <h1 class="hero-caption">Stats <em></em></h1>
        <ul>
            <li><small>dikit lagi</small></li>
        </ul>
    </div>
    <hr class="about-rule" />
    <div class="about-images">
        {#each aboutImages as item (item.image)}
            <ImageButton
                className="about-img-item reveal"
                image={item.image}
                thumbnail={item.thumbnail}
                alt={item.alt}
                width={item.width}
                height={item.height}
            />
        {/each}
    </div>
</div>
