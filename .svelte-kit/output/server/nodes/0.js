import * as universal from '../entries/pages/_layout.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.js";
export const imports = ["_app/immutable/nodes/0.QwtFF2AW.js","_app/immutable/chunks/P_xjM8-W.js","_app/immutable/chunks/DHcyepwS.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CwXWPWu5.js"];
export const stylesheets = [];
export const fonts = [];
