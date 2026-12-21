import { base } from "$app/paths";
import { Api, type Rpc } from "$lib/schema";
import { call, listen } from "$lib/schema/rpc";

const rpc: Rpc = { call, listen };

export const api = new Api(rpc);

// The generated URL builders return root-absolute paths (`/api/...`). Served
// under a prefix the browser has to request `${base}/api/...`, so wrap every
// builder rather than touching the generated file.
const urls = api.urls;
api.urls = new Proxy(urls, {
	get(target, prop) {
		const value = Reflect.get(target, prop, target);
		if (typeof value !== "function") return value;
		return (...args: unknown[]) => `${base}${value.apply(target, args)}`;
	},
});
