export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["css/style.css","favicon.ico","font/Montserrat-VariableFont_wght.ttf","font/Montserrat-VariableFont_wght.woff2","img/arch.webp","img/cisco.webp","img/cook.webp","img/hewwo_anim_final.webp","img/kaga.webp","img/linux.webp","img/logo.svg","img/mambo.webp","img/mikrotik.webp","img/niji.webp","img/oguri_anim_final.webp","img/pop_anim_final.webp","img/rin.webp","img/ryo.webp","img/tuff.webp","img/womp.webp","robots.txt"]),
	mime_types: {".css":"text/css",".ico":"image/x-icon",".ttf":"font/ttf",".woff2":"font/woff2",".webp":"image/webp",".svg":"image/svg+xml",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.BDP1xPd3.js",app:"_app/immutable/entry/app.C_8lnAVw.js",imports:["_app/immutable/entry/start.BDP1xPd3.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DclECHGd.js","_app/immutable/chunks/BA0sa5iw.js","_app/immutable/chunks/P_xjM8-W.js","_app/immutable/chunks/DHcyepwS.js","_app/immutable/entry/app.C_8lnAVw.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/about",
			pattern: /^\/about\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/projects",
			pattern: /^\/projects\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
