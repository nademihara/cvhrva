import { i as head, r as ensure_array_like, u as escape_html } from "../../chunks/server.js";
import { a as spotlights, n as galleries, o as ImageButton } from "../../chunks/data.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head("1uha8ag", $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="description" content="Kumpulan tugas RPL - Nameless page: Recall"/>`);
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Re:Task - Nameless page: Recall</title>`);
			});
		});
		$$renderer.push(`<section class="hero" id="awal"><div class="hero-inner"><div class="hero-text reveal"><div class="hero-meta">XI RPL/TKJ 1 &amp; XII TKJ 3 — Arsip</div> <h1>RPL x TKJ<br/><em>Recall</em></h1> <p>Singkat aja,gw siswa <em>SMKN 2 Kota Ternate</em> &amp; <br/> <em>SMK Pasundan Rancaekek</em></p> <br/> <p>Simpel,nama gw Andra,gw punya hobi eksplorasi mendalam ekosistem
                IT modern</p></div> <div class="hero-visual reveal"><img src="/img/hewwo_anim_final.webp" alt="fig. 01 — Hewwo" loading="eager" fetchpriority="high" decoding="async"/> <p class="hero-caption">fig. 01 — Hewwo</p> <div class="hero-meta"></div> <ul><li><p class="hero-caption">Nama: <em class="emc">Harviandra</em></p></li></ul> <ul><li><p class="hero-caption">Kelas: <em class="emc">XII TKJ 3</em></p></li></ul> <ul><li><p class="hero-caption">TTL: <em class="emc">Ternate, 28 Februari 2009</em></p></li></ul> <ul><li><p class="hero-caption">Jurusan: <em class="emc">TKJ (Teknik Komputer dan Jaringan)</em></p></li></ul></div></div></section> <section class="section-break"></section> <section class="spotlight" id="pilihan"><div class="spotlight-inner"><div class="spotlight-head reveal"><h2>Bidang yang paling dikuasai</h2> <span>01 — ${escape_html(String(spotlights.length).padStart(2, "0"))}</span></div> <div class="spotlight-row"><!--[-->`);
		const each_array = ensure_array_like(spotlights);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			ImageButton($$renderer, {
				className: "spotlight-item reveal",
				image: item.image,
				alt: item.alt,
				title: item.title,
				idx: item.idx
			});
		}
		$$renderer.push(`<!--]--></div></div></section> <section class="gallery" id="galeri"><div class="gallery-inner"><div class="gallery-head reveal"><h2>list <em>Project</em></h2> <p>${escape_html(galleries.length)} item — klik untuk perbesar</p></div> <div class="gallery-grid"><!--[-->`);
		const each_array_1 = ensure_array_like(galleries);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			ImageButton($$renderer, {
				className: "gallery-item reveal",
				image: item.image,
				alt: item.alt
			});
		}
		$$renderer.push(`<!--]--></div></div></section>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map