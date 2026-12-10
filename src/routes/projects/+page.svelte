<script>
    import ImageButton from "#lib/ImageButton.svelte";
    import { projectCategories, projects } from "#lib/data.js";
    import { reveal } from "#lib/reveal.js";

    const categories = ["Semua", ...Object.keys(projectCategories)];
    let activeCategory = $state("Semua");
    let activeSub = $state("Semua");
    let activeMicro = $state("Semua");

    let subCategories = $derived(
        activeCategory === "Semua"
            ? []
            : [
                  "Semua",
                  ...Object.keys(projectCategories[activeCategory] ?? {}),
              ],
    );

    let microCategories = $derived.by(() => {
        if (activeCategory === "Semua" || activeSub === "Semua") return [];
        const defined = projectCategories[activeCategory]?.[activeSub] ?? [];
        const fromItems = projects
            .filter(
                (p) =>
                    p.category === activeCategory &&
                    p.sub === activeSub &&
                    p.micro,
            )
            .map((p) => p.micro);
        return ["Semua", ...new Set([...defined, ...fromItems])];
    });

    let filteredProjects = $derived(
        projects.filter(
            (item) =>
                (activeCategory === "Semua" ||
                    item.category === activeCategory) &&
                (activeSub === "Semua" || item.sub === activeSub) &&
                (activeMicro === "Semua" || item.micro === activeMicro),
        ),
    );

    function selectCategory(category) {
        activeCategory = category;
        activeSub = "Semua";
        activeMicro = "Semua";
    }

    function selectSub(sub) {
        activeSub = sub;
        activeMicro = "Semua";
    }
</script>

<svelte:head>
    <title>about</title>
    <meta
        name="description"
        content="Daftar project yang dikerjakan - Re: portofolio"
    />
</svelte:head>

<div class="about-content">
    <div class="about-hero reveal" use:reveal>
        <div class="meta">Arsip Karya</div>
        <h1>List <em>Project</em><br /></h1>
        <p>
            Project yang gw kerjain,haha
        </p>
    </div>
    <hr class="about-rule" />

    <div class="project-filters" aria-label="Filter kategori project">
        <div class="filter-row">
            {#each categories as category (category)}
                <button
                    type="button"
                    class="filter-btn"
                    class:active={activeCategory === category}
                    onclick={() => selectCategory(category)}
                >
                    {category}
                </button>
            {/each}
        </div>
        {#if subCategories.length > 0}
            <div class="filter-row filter-sub">
                {#each subCategories as sub (sub)}
                    <button
                        type="button"
                        class="filter-btn"
                        class:active={activeSub === sub}
                        onclick={() => selectSub(sub)}
                    >
                        {sub}
                    </button>
                {/each}
            </div>
        {/if}
        {#if microCategories.length > 0}
            <div class="filter-row filter-sub filter-micro">
                {#each microCategories as micro (micro)}
                    <button
                        type="button"
                        class="filter-btn"
                        class:active={activeMicro === micro}
                        onclick={() => (activeMicro = micro)}
                    >
                        {micro}
                    </button>
                {/each}
            </div>
        {/if}
    </div>

    <div class="gallery-head reveal" use:reveal>
        <h2>
            <em
                >{activeCategory === "Semua"
                    ? "Semua Project"
                    : activeCategory}</em
            >
            {#if activeSub !== "Semua"}
                — {activeSub}
            {/if}
            {#if activeMicro !== "Semua"}
                / {activeMicro}
            {/if}
        </h2>
        <p>{filteredProjects.length} item — klik gambar buwat liat inpo</p>
    </div>

    {#if filteredProjects.length > 0}
        <div class="gallery-grid">
            {#each filteredProjects as item (`${item.category}-${item.sub}-${item.micro}-${item.title}`)}
                <article class="gallery-item project-item reveal" use:reveal>
                    <ImageButton
                        className="project-thumb"
                        image={item.image}
                        thumbnail={item.thumbnail}
                        alt={item.alt}
                        title={item.title}
                        idx={`${item.category} / ${item.sub}${item.micro ? ` / ${item.micro}` : ""}`}
                        caption={item.caption}
                        url={item.url}
                        width={item.width}
                        height={item.height}
                    />
                    <div class="project-meta">
                        <span class="project-tag">
                            {item.category} · {item.sub}{#if item.micro}
                                · {item.micro}{/if}
                        </span>
                        <h3 class="project-title">{item.title}</h3>
                        <p class="project-caption">{item.caption}</p>
                        <a
                            class="project-link"
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Buka project ↗
                        </a>
                    </div>
                </article>
            {/each}
        </div>
    {:else}
        <p class="project-empty">Belum ada project di kategori ini.</p>
    {/if}
</div>
