<script>
    import { getContext } from 'svelte';
    import { reveal } from '#lib/reveal.js';

    let {
        image,
        alt,
        className,
        title,
        idx,
        caption,
        url,
        thumbnail,
        width,
        height,
    } = $props();
    const openLightbox = getContext('openLightbox');
</script>

<button
    class={className}
    type="button"
    aria-label={`Perbesar gambar ${title ?? alt}`}
    use:reveal
    onclick={(event) =>
        openLightbox(
            { src: image, alt, title, idx, caption, url, width, height },
            event.currentTarget,
        )}
>
    <img
        src={thumbnail ?? image}
        {alt}
        {width}
        {height}
        loading="lazy"
        decoding="async"
    />
    {#if title && idx && className?.includes('spotlight-item')}
        <div class="spotlight-caption">
            <span class="title">{title}</span>
            <span class="idx">{idx}</span>
        </div>
    {/if}
</button>
