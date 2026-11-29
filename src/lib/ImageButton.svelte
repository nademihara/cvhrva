<script>
    import { getContext } from 'svelte';
    import { reveal } from '#lib/reveal.js';

    let { image, alt, className, title, idx, caption, url } = $props();
    const openLightbox = getContext('openLightbox');
</script>

<button
    class={className}
    type="button"
    aria-label={`Perbesar gambar ${title ?? alt}`}
    use:reveal
    onclick={(event) =>
        openLightbox({ src: image, alt, title, idx, caption, url }, event.currentTarget)}
>
    <img src={image} {alt} loading="lazy" decoding="async" />
    {#if title && idx && className?.includes('spotlight-item')}
        <div class="spotlight-caption">
            <span class="title">{title}</span>
            <span class="idx">{idx}</span>
        </div>
    {/if}
</button>
