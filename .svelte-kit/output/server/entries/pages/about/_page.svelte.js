import { i as head, r as ensure_array_like } from "../../../chunks/server.js";
import { o as ImageButton, t as aboutImages } from "../../../chunks/data.js";
// src/routes/about/+page.svelte
function _page($$renderer) {
	head("cwls5q", $$renderer, ($$renderer) => {
		$$renderer.push(`<meta name="description" content="Another place that I love - Projek RPL XI TKJ1"/>`);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Tentang - Re:Task</title>`);
		});
	});
	$$renderer.push(`<div class="about-content"><div class="about-hero reveal"><div class="meta">RPL XI TKJ1</div> <h1><em>Another</em> place<br/>that I used to call <em>home</em></h1> <p>"It means everything to me, even if it's just a small kind of
            dedication"</p></div> <hr class="about-rule"/> <div class="about-images"><!--[-->`);
	const each_array = ensure_array_like(aboutImages);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let item = each_array[$$index];
		ImageButton($$renderer, {
			className: "about-img-item reveal",
			image: item.image,
			alt: item.alt
		});
	}
	$$renderer.push(`<!--]--></div></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map