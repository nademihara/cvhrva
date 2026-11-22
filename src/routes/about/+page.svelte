<script>
    import ImageButton from '#lib/ImageButton.svelte';
    import { aboutImages } from '#lib/data.js';
    import { reveal } from '#lib/reveal.js';
</script>

<svelte:head>
    <title>Tentang - Re:Task</title>
    <meta name="description" content="Another place that I love - Projek RPL XI TKJ1" />
</svelte:head>

<div class="about-content">
    <div class="about-hero reveal" use:reveal>
        <div class="meta">RPL XI TKJ1</div>
        <h1>Another place<br />that I <em>Love</em></h1>
        <p>"It means everything to me, even if it's just a small kind of dedication"</p>
    </div>
    <hr class="about-rule" />
    <div class="about-images">
        {#each aboutImages as item (item.image)}
            <ImageButton
                className="about-img-item reveal"
                image={item.image}
                alt={item.alt}
            />
        {/each}
    </div>
</div>
