import { c as attr, i as head, l as clsx, n as derived, s as setContext, t as attr_class, u as escape_html } from "../../chunks/server.js";
import { t as page } from "../../chunks/state.js";
import { t as tick } from "../../chunks/index-server.js";
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { children } = $$props;
		let menuOpen = false;
		let activeImage = null;
		let isHome = derived(() => page.url.pathname === "/");
		let isAbout = derived(() => page.url.pathname.startsWith("/about"));
		let isProjects = derived(() => page.url.pathname.startsWith("/projects"));
		async function openLightbox(image, trigger) {
			activeImage = image;
			document.body.style.overflow = "hidden";
			await /* @__PURE__ */ tick();
		}
		setContext("openLightbox", openLightbox);
		head("12qhfyh", $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="theme-color" content="#F5F2EA"/>`);
		});
		$$renderer.push(`<nav><div class="nav-inner"><a href="/#awal" class="nav-logo" aria-label="Re:Task Beranda"><img src="/img/logo.svg" alt="Logo" width="24" height="24" decoding="async"/> <span>Re:Task</span></a> <button${attr_class("nav-toggle", void 0, { "open": menuOpen })} aria-label="Buka Menu Navigasi"${attr("aria-expanded", menuOpen)} aria-controls="nav-links" type="button"><span></span> <span></span></button> <div${attr_class("nav-links", void 0, { "open": menuOpen })} id="nav-links"><a href="/#awal"${attr_class("", void 0, { "active": isHome() })}>home</a> <a href="/#galeri">galeri</a> <a href="/projects/"${attr_class("", void 0, { "active": isProjects() })}>projects</a> <a href="/about/"${attr_class("", void 0, { "active": isAbout() })}>about</a> <a href="https://www.youtube.com/watch?v=xvFZjo5PgG0" target="_blank" rel="noopener noreferrer">tugas</a></div></div></nav> <main${attr_class(clsx(isAbout() || isProjects() ? "about-main" : ""))}>`);
		children($$renderer);
		$$renderer.push(`<!----></main> <footer><div class="footer-inner"><div class="footer-brand"><span>Re:Task</span> <p>Kumpulan Projek yg gw bikin</p></div> <div class="footer-links"><a href="/#awal">home</a> <a href="/#galeri">galeri</a> <a href="/projects/">projects</a> <a href="/about/">about</a></div></div> <div class="footer-bottom"><span>XI RPL+TKJ 1 / XII TKJ 3</span> <span>re: build</span></div></footer> `);
		if (activeImage) {
			$$renderer.push(`<!--[0--><div class="lightbox active" role="dialog" aria-modal="true" aria-label="Penampil Gambar" tabindex="-1"><button class="lightbox-close" aria-label="Tutup penampil gambar" type="button">ESC</button> <figure class="lightbox-figure"><img class="lightbox-img"${attr("src", activeImage.src)}${attr("alt", activeImage.alt)} decoding="async"/> <figcaption class="lightbox-caption"><div class="lightbox-caption-head"><span class="lightbox-title">${escape_html(activeImage.title ?? activeImage.alt)}</span> `);
			if (activeImage.idx) $$renderer.push(`<!--[0--><span class="lightbox-idx">${escape_html(activeImage.idx)}</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> `);
			if (activeImage.caption) $$renderer.push(`<!--[0--><p class="lightbox-desc">${escape_html(activeImage.caption)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (activeImage.url) $$renderer.push(`<!--[0--><a class="lightbox-link"${attr("href", activeImage.url)} target="_blank" rel="noopener noreferrer">Buka project ↗</a>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></figcaption></figure></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map