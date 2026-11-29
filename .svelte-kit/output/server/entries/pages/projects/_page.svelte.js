import { c as attr, i as head, n as derived, r as ensure_array_like, t as attr_class, u as escape_html } from "../../../chunks/server.js";
import { i as projects, o as ImageButton, r as projectCategories } from "../../../chunks/data.js";
// src/routes/projects/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const categories = ["Semua", ...Object.keys(projectCategories)];
		let activeCategory = "Semua";
		let activeSub = "Semua";
		let activeMicro = "Semua";
		let subCategories = derived(() => []);
		let microCategories = derived(() => {
			return [];
		});
		let filteredProjects = derived(() => projects.filter((item) => true));
		head("rqn88j", $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="description" content="Daftar project yang dikerjakan - Re:Task"/>`);
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Projects - Re:Task</title>`);
			});
		});
		$$renderer.push(`<div class="about-content"><div class="about-hero reveal"><div class="meta">Arsip Karya</div> <h1>List <em>Project</em><br/>yang gw kerjain</h1> <p>Kumpulan project berdasarkan kategori, sub-project, dan mikro
            sub-project. Klik gambar untuk perbesar atau buka tautannya.</p></div> <hr class="about-rule"/> <div class="project-filters" aria-label="Filter kategori project"><div class="filter-row"><!--[-->`);
		const each_array = ensure_array_like(categories);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let category = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class("filter-btn", void 0, { "active": activeCategory === category })}>${escape_html(category)}</button>`);
		}
		$$renderer.push(`<!--]--></div> `);
		if (subCategories().length > 0) {
			$$renderer.push(`<!--[0--><div class="filter-row filter-sub"><!--[-->`);
			const each_array_1 = ensure_array_like(subCategories());
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let sub = each_array_1[$$index_1];
				$$renderer.push(`<button type="button"${attr_class("filter-btn", void 0, { "active": activeSub === sub })}>${escape_html(sub)}</button>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (microCategories().length > 0) {
			$$renderer.push(`<!--[0--><div class="filter-row filter-sub filter-micro"><!--[-->`);
			const each_array_2 = ensure_array_like(microCategories());
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let micro = each_array_2[$$index_2];
				$$renderer.push(`<button type="button"${attr_class("filter-btn", void 0, { "active": activeMicro === micro })}>${escape_html(micro)}</button>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="gallery-head reveal"><h2><em>${escape_html("Semua Project")}</em> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></h2> <p>${escape_html(filteredProjects().length)} item — klik gambar untuk perbesar</p></div> `);
		if (filteredProjects().length > 0) {
			$$renderer.push(`<!--[0--><div class="gallery-grid"><!--[-->`);
			const each_array_3 = ensure_array_like(filteredProjects());
			for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
				let item = each_array_3[$$index_3];
				$$renderer.push(`<article class="gallery-item project-item reveal">`);
				ImageButton($$renderer, {
					className: "project-thumb",
					image: item.image,
					alt: item.alt,
					title: item.title,
					idx: `${item.category} / ${item.sub}${item.micro ? ` / ${item.micro}` : ""}`,
					caption: item.caption,
					url: item.url
				});
				$$renderer.push(`<!----> <div class="project-meta"><span class="project-tag">${escape_html(item.category)} · ${escape_html(item.sub)}`);
				if (item.micro) $$renderer.push(`<!--[0-->· ${escape_html(item.micro)}`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></span> <h3 class="project-title">${escape_html(item.title)}</h3> <p class="project-caption">${escape_html(item.caption)}</p> <a class="project-link"${attr("href", item.url)} target="_blank" rel="noopener noreferrer">Buka project ↗</a></div></article>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push(`<!--[-1--><p class="project-empty">Belum ada project di kategori ini.</p>`);
		$$renderer.push(`<!--]--></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map