globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { t as FastResponse } from "./_libs/srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/add-resource-8gHT4GyK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc9-6XJXUStu72073YHmIBA+XZze6dA\"",
		"mtime": "2026-11-21T16:04:57.533Z",
		"size": 7369,
		"path": "../public/assets/add-resource-8gHT4GyK.js"
	},
	"/assets/admin-ghlPAokG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"252d-qkLFaUonE1p9JEABLSDZv3tjUOw\"",
		"mtime": "2026-11-21T16:04:57.534Z",
		"size": 9517,
		"path": "../public/assets/admin-ghlPAokG.js"
	},
	"/assets/bookings-Btv6hWwY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e53-X4MEQG+SAIqFxssJFphrBtALNTo\"",
		"mtime": "2026-11-21T16:04:57.535Z",
		"size": 7763,
		"path": "../public/assets/bookings-Btv6hWwY.js"
	},
	"/assets/circle-check-big-B-gLkKOi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bc-t1Nk5cnqykmrIm7ovwbVEssdeb8\"",
		"mtime": "2026-11-21T16:04:57.537Z",
		"size": 188,
		"path": "../public/assets/circle-check-big-B-gLkKOi.js"
	},
	"/assets/calendar-check-Bpzibyda.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12b-ylVSD5hLmrj9rfiV+j+NbLVzBns\"",
		"mtime": "2026-11-21T16:04:57.536Z",
		"size": 299,
		"path": "../public/assets/calendar-check-Bpzibyda.js"
	},
	"/assets/circle-x-BjbfHIKt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9-lWGSZrnS0mu408QAL/spF6vSL0I\"",
		"mtime": "2026-11-21T16:04:57.539Z",
		"size": 201,
		"path": "../public/assets/circle-x-BjbfHIKt.js"
	},
	"/assets/clock-BJUdoDUl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f-SaAYwJx4lg4MtvR+fPAEZvqIX2M\"",
		"mtime": "2026-11-21T16:04:57.541Z",
		"size": 367,
		"path": "../public/assets/clock-BJUdoDUl.js"
	},
	"/assets/borewell-YK5HdDrf.jpg": {
		"type": "image/jpeg",
		"etag": "\"12686-tNtmK70gufnhOXi4b1XBTNvtaAA\"",
		"mtime": "2026-11-21T16:04:57.578Z",
		"size": 75398,
		"path": "../public/assets/borewell-YK5HdDrf.jpg"
	},
	"/assets/data-CYiaWfxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"234c-aKibQwTyRH3I0xW7N85KCgi1/aQ\"",
		"mtime": "2026-11-21T16:04:57.543Z",
		"size": 9036,
		"path": "../public/assets/data-CYiaWfxd.js"
	},
	"/assets/electrician-DEoMwTIK.jpg": {
		"type": "image/jpeg",
		"etag": "\"d822-4cdutIa9wRPyO39Jt/P5IfeHAo4\"",
		"mtime": "2026-11-21T16:04:57.582Z",
		"size": 55330,
		"path": "../public/assets/electrician-DEoMwTIK.jpg"
	},
	"/assets/driver-BURTE-Pb.jpg": {
		"type": "image/jpeg",
		"etag": "\"13885-Xf5R9T0Mrw2rX8ADPindlyP2G/s\"",
		"mtime": "2026-11-21T16:04:57.580Z",
		"size": 80005,
		"path": "../public/assets/driver-BURTE-Pb.jpg"
	},
	"/assets/farmworker-OaDZPIxW.jpg": {
		"type": "image/jpeg",
		"etag": "\"12db3-ouWgoN5zkoxUrii+8k619C23zzc\"",
		"mtime": "2026-11-21T16:04:57.583Z",
		"size": 77235,
		"path": "../public/assets/farmworker-OaDZPIxW.jpg"
	},
	"/assets/indian-rupee-CS0St50A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11d-MmfzCRReVERddEVmQsEPL+6pb3k\"",
		"mtime": "2026-11-21T16:04:57.545Z",
		"size": 285,
		"path": "../public/assets/indian-rupee-CS0St50A.js"
	},
	"/assets/log-out-BSkVWYT_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e0-RU5qeBCDE/J7u3t22pE9eM4W3eM\"",
		"mtime": "2026-11-21T16:04:57.546Z",
		"size": 224,
		"path": "../public/assets/log-out-BSkVWYT_.js"
	},
	"/assets/mail-BVdgkXCP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"168-50MeXJLgIRFbAXJA3hY8tegMDYE\"",
		"mtime": "2026-11-21T16:04:57.551Z",
		"size": 360,
		"path": "../public/assets/mail-BVdgkXCP.js"
	},
	"/assets/map-pin-BjbUrDcW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd-SUvzj/yC8mcOVBjqewZo+KzMU3U\"",
		"mtime": "2026-11-21T16:04:57.552Z",
		"size": 253,
		"path": "../public/assets/map-pin-BjbUrDcW.js"
	},
	"/assets/login-9KhiQ7wC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11b5-5t173pYqS6Ydhc1o9zbXZJ/n7ys\"",
		"mtime": "2026-11-21T16:04:57.549Z",
		"size": 4533,
		"path": "../public/assets/login-9KhiQ7wC.js"
	},
	"/assets/matchContext-XeF4r3zb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b04-2i99jhrViic9ndXMlInqiiXEgEA\"",
		"mtime": "2026-11-21T16:04:57.554Z",
		"size": 68356,
		"path": "../public/assets/matchContext-XeF4r3zb.js"
	},
	"/assets/harvester-uKQYXCcM.jpg": {
		"type": "image/jpeg",
		"etag": "\"17aea-OBsDRHP/qeiKDf3NcL5kVomRqQc\"",
		"mtime": "2026-11-21T16:04:57.585Z",
		"size": 97002,
		"path": "../public/assets/harvester-uKQYXCcM.jpg"
	},
	"/assets/mechanic-BjIgf4rL.jpg": {
		"type": "image/jpeg",
		"etag": "\"11bc7-YVlAjsEn//plhikefM+P9o/vPTA\"",
		"mtime": "2026-11-21T16:04:57.589Z",
		"size": 72647,
		"path": "../public/assets/mechanic-BjIgf4rL.jpg"
	},
	"/assets/notifications-czV_ZQ5Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1077-eobcSutX9zBlJppMHPQ0/fJHZKg\"",
		"mtime": "2026-11-21T16:04:57.556Z",
		"size": 4215,
		"path": "../public/assets/notifications-czV_ZQ5Q.js"
	},
	"/assets/index-BUL038x4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a430-8G23DULS0q61S4zRovV61FCCozQ\"",
		"mtime": "2026-11-21T16:04:57.532Z",
		"size": 304176,
		"path": "../public/assets/index-BUL038x4.js"
	},
	"/assets/hero-village-3dKvao29.jpg": {
		"type": "image/jpeg",
		"etag": "\"3574f-ymRkNi/algXZFigHTait3lCst9w\"",
		"mtime": "2026-11-21T16:04:57.587Z",
		"size": 218959,
		"path": "../public/assets/hero-village-3dKvao29.jpg"
	},
	"/assets/PageLayout-CN5hGgvD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29fe-SUfT63kxkvQnwSjerQlCPzPB3lk\"",
		"mtime": "2026-11-21T16:04:57.532Z",
		"size": 10750,
		"path": "../public/assets/PageLayout-CN5hGgvD.js"
	},
	"/assets/owner-bookings-DHERL93x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b50-fN1uWkxgCSbuM6vSh72VrR+KlPs\"",
		"mtime": "2026-11-21T16:04:57.558Z",
		"size": 6992,
		"path": "../public/assets/owner-bookings-DHERL93x.js"
	},
	"/assets/phone-BsZdzPxW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-hOuye14qwuzf2cQ45Q74Hhp9KGY\"",
		"mtime": "2026-11-21T16:04:57.559Z",
		"size": 316,
		"path": "../public/assets/phone-BsZdzPxW.js"
	},
	"/assets/refresh-cw-C6U5FSRx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13b-EywpPOlpsd1t5YLRpSohDKIOsSU\"",
		"mtime": "2026-11-21T16:04:57.563Z",
		"size": 315,
		"path": "../public/assets/refresh-cw-C6U5FSRx.js"
	},
	"/assets/profile-DZnrbLXM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fdf-uALzl03Qj5UJ7kRJHzBTxFLTHqI\"",
		"mtime": "2026-11-21T16:04:57.561Z",
		"size": 4063,
		"path": "../public/assets/profile-DZnrbLXM.js"
	},
	"/assets/plumber-D_urlYdi.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d150-0ji81oqUFTDI7vkjB6sQYs71nH8\"",
		"mtime": "2026-11-21T16:04:57.590Z",
		"size": 119120,
		"path": "../public/assets/plumber-D_urlYdi.jpg"
	},
	"/assets/register-BcP-xiGL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c0-BW8MLADTkYnLWcERjg+Fc4EM1JU\"",
		"mtime": "2026-11-21T16:04:57.564Z",
		"size": 5312,
		"path": "../public/assets/register-BcP-xiGL.js"
	},
	"/assets/resources.index-wA79vumB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23ed-cqyMnDrqLcIqTRIBBQ4wjUSvCCU\"",
		"mtime": "2026-11-21T16:04:57.571Z",
		"size": 9197,
		"path": "../public/assets/resources.index-wA79vumB.js"
	},
	"/assets/resources-C9-Ar5Ki.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e-lrYAZpoA+q29szBFdiQTUOB1tIs\"",
		"mtime": "2026-11-21T16:04:57.568Z",
		"size": 142,
		"path": "../public/assets/resources-C9-Ar5Ki.js"
	},
	"/assets/resources._resourceId-W5Snd74m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ad0-QXZIT8FkvhC4VUPRoyOZzdDBjiM\"",
		"mtime": "2026-11-21T16:04:57.569Z",
		"size": 10960,
		"path": "../public/assets/resources._resourceId-W5Snd74m.js"
	},
	"/assets/rotavator-DP0VYoat.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f527-syUSkJ/XG5v7ILYutSnBVuwvSUE\"",
		"mtime": "2026-11-21T16:04:57.591Z",
		"size": 128295,
		"path": "../public/assets/rotavator-DP0VYoat.jpg"
	},
	"/assets/routes-Cxn45QMk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2afc-BQH962fgseDjQLXQaf0Xfo0nO7o\"",
		"mtime": "2026-11-21T16:04:57.572Z",
		"size": 11004,
		"path": "../public/assets/routes-Cxn45QMk.js"
	},
	"/assets/search-Du1v2Kbn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-J0ZV0KBCuXj1U3F3YpUVrttKT5Q\"",
		"mtime": "2026-11-21T16:04:57.574Z",
		"size": 168,
		"path": "../public/assets/search-Du1v2Kbn.js"
	},
	"/assets/shield-check-A7RUm4_n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-6iSlX3qO9OdUI9EXQOeUqcOIQ/U\"",
		"mtime": "2026-11-21T16:04:57.575Z",
		"size": 314,
		"path": "../public/assets/shield-check-A7RUm4_n.js"
	},
	"/assets/spray-B3MRV7dx.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d197-yiAsBeFnJbXLuzs0AkfYgTimG3o\"",
		"mtime": "2026-11-21T16:04:57.593Z",
		"size": 119191,
		"path": "../public/assets/spray-B3MRV7dx.jpg"
	},
	"/assets/styles-_RhVPcsm.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"173e3-InTmrgmMSQYGaMG8NBKgO4fXHM8\"",
		"mtime": "2026-11-21T16:04:57.594Z",
		"size": 95203,
		"path": "../public/assets/styles-_RhVPcsm.css"
	},
	"/assets/tractor-Bh81xtAg.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a809-uxPpe3CGjTbwjpX4K4O8FmVGFf0\"",
		"mtime": "2026-11-21T16:04:57.597Z",
		"size": 108553,
		"path": "../public/assets/tractor-Bh81xtAg.jpg"
	},
	"/assets/tanker-DCfexIWn.jpg": {
		"type": "image/jpeg",
		"etag": "\"d9ff-rbEg//UlNoRsQTYrGOgNqKRAfIc\"",
		"mtime": "2026-11-21T16:04:57.595Z",
		"size": 55807,
		"path": "../public/assets/tanker-DCfexIWn.jpg"
	},
	"/assets/tractor-dxz-762C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"215-me32EmUUXw3o30RjOLxRJHDxzpw\"",
		"mtime": "2026-11-21T16:04:57.576Z",
		"size": 533,
		"path": "../public/assets/tractor-dxz-762C.js"
	},
	"/assets/users-Cc57Wu0c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12c-eMTgRk4aJ53FA9c+vmNVM3OGfH0\"",
		"mtime": "2026-11-21T16:04:57.577Z",
		"size": 300,
		"path": "../public/assets/users-Cc57Wu0c.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_VjQmOJ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_VjQmOJ
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
