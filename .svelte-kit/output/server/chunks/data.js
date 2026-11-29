import { c as attr, l as clsx, o as getContext, t as attr_class, u as escape_html } from "./server.js";
import "./index-server.js";
// src/lib/ImageButton.svelte
function ImageButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { image, alt, className, title, idx, caption, url } = $$props;
		getContext("openLightbox");
		$$renderer.push(`<button${attr_class(clsx(className))} type="button"${attr("aria-label", `Perbesar gambar ${title ?? alt}`)}><img${attr("src", image)}${attr("alt", alt)} loading="lazy" decoding="async"/> `);
		if (title && idx && className?.includes("spotlight-item")) $$renderer.push(`<!--[0--><div class="spotlight-caption"><span class="title">${escape_html(title)}</span> <span class="idx">${escape_html(idx)}</span></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></button>`);
	});
}
// src/lib/data.js
var spotlights = [
	{
		title: "Linux",
		idx: "skill / 01",
		image: "/img/linux.webp",
		alt: "linux"
	},
	{
		title: "Mikrotik",
		idx: "skill / 02",
		image: "/img/mikrotik.webp",
		alt: "mikrotik"
	},
	{
		title: "Cisco IOS/IOU",
		idx: "skill / 03",
		image: "/img/cisco.webp",
		alt: "cisco"
	}
];
var galleries = [
	{
		image: "/img/oguri_anim_final.webp",
		alt: "oguri"
	},
	{
		image: "/img/pop_anim_final.webp",
		alt: "pop"
	},
	{
		image: "/img/hewwo_anim_final.webp",
		alt: "hewwo"
	},
	{
		image: "/img/arch.webp",
		alt: "arch"
	},
	{
		image: "/img/rin.webp",
		alt: "rin"
	},
	{
		image: "/img/womp.webp",
		alt: "womp"
	},
	{
		image: "/img/cook.webp",
		alt: "cook"
	},
	{
		image: "/img/mambo.webp",
		alt: "mambo"
	},
	{
		image: "/img/niji.webp",
		alt: "niji"
	},
	{
		image: "/img/ryo.webp",
		alt: "ryo"
	},
	{
		image: "/img/kaga.webp",
		alt: "kaga"
	},
	{
		image: "/img/tuff.webp",
		alt: "tuff"
	}
];
var aboutImages = galleries.slice(0, 8);
var projectCategories = {
	"IT Network": {
		Mikrotik: [
			"Routing",
			"Firewall",
			"VLAN"
		],
		Cisco: [
			"OSPF",
			"Switching",
			"ACL"
		],
		GNS3: ["Lab Topologi"],
		CPT: ["Simulasi Jaringan"],
		Lainnya: ["Linux Server"]
	},
	Desain: {
		"Adobe Illustrator": ["Vector", "Logo"],
		Canva: ["Poster", "Feed"],
		Affinity: ["Layout"]
	},
	Programming: {
		"Web App": ["Frontend", "Fullstack"],
		IoT: ["ESP32"],
		Automation: ["Script"],
		"Native App": ["Desktop"],
		"Low Level App": ["CLI / System"],
		"Mobile App": ["Android"],
		Lainnya: ["Eksperimen"]
	},
	Utility: { "Project Tambahan": ["Tools"] }
};
var projects = [
	{
		category: "IT Network",
		sub: "Mikrotik",
		micro: "Firewall",
		title: "Routing & Firewall Mikrotik",
		caption: "Konfigurasi firewall, VLAN, dan manajemen bandwidth dasar.",
		image: "/img/mikrotik.webp",
		alt: "Routing Mikrotik",
		url: "https://github.com"
	},
	{
		category: "IT Network",
		sub: "Cisco",
		micro: "OSPF",
		title: "Simulasi Cisco IOS",
		caption: "Topologi OSPF dan trunking switch di Cisco IOS/IOU.",
		image: "/img/cisco.webp",
		alt: "Simulasi Cisco IOS",
		url: "https://github.com"
	},
	{
		category: "IT Network",
		sub: "Lainnya",
		micro: "Linux Server",
		title: "Home Lab Linux",
		caption: "Setup server Debian/Arch buat self-host dan latihan CLI.",
		image: "/img/linux.webp",
		alt: "Home Lab Linux",
		url: "https://github.com"
	},
	{
		category: "Programming",
		sub: "Web App",
		micro: "Frontend",
		title: "Portfolio Re:Task",
		caption: "Web arsip tugas dan project dengan SvelteKit.",
		image: "/img/arch.webp",
		alt: "Portfolio Re:Task",
		url: "https://github.com"
	}
];
export { spotlights as a, projects as i, galleries as n, ImageButton as o, projectCategories as r, aboutImages as t };

//# sourceMappingURL=data.js.map