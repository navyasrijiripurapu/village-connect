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
	"/assets/admin-Bl4fEKq6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2548-DcaaVPELOEseqNDLGuuiFg5b5v8\"",
		"mtime": "2026-12-07T09:51:19.045Z",
		"size": 9544,
		"path": "../public/assets/admin-Bl4fEKq6.js"
	},
	"/assets/add-resource-ASpeX95C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc9-t26wgj1N6AjyHzwfcf5ZnjwOuQk\"",
		"mtime": "2026-12-07T09:51:19.045Z",
		"size": 7369,
		"path": "../public/assets/add-resource-ASpeX95C.js"
	},
	"/assets/bookings-l9QdKGN2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e53-t5he91Heo8EK5QSDYeDjSuudu0U\"",
		"mtime": "2026-12-07T09:51:19.046Z",
		"size": 7763,
		"path": "../public/assets/bookings-l9QdKGN2.js"
	},
	"/assets/borewell-YK5HdDrf.jpg": {
		"type": "image/jpeg",
		"etag": "\"12686-tNtmK70gufnhOXi4b1XBTNvtaAA\"",
		"mtime": "2026-12-07T09:51:19.055Z",
		"size": 75398,
		"path": "../public/assets/borewell-YK5HdDrf.jpg"
	},
	"/assets/calendar-check-BallV40g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12b-+yFC9k/umaEUsUbpgDaxst5lCFE\"",
		"mtime": "2026-12-07T09:51:19.046Z",
		"size": 299,
		"path": "../public/assets/calendar-check-BallV40g.js"
	},
	"/assets/clock-BLTrLFjH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f-JBFlMAL2jcRo9vWrwp64Fj4DYSk\"",
		"mtime": "2026-12-07T09:51:19.048Z",
		"size": 367,
		"path": "../public/assets/clock-BLTrLFjH.js"
	},
	"/assets/circle-check-big-gZYS6IaQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bc-vVbKfNC0NLdjFwQhofHc12sXS5M\"",
		"mtime": "2026-12-07T09:51:19.047Z",
		"size": 188,
		"path": "../public/assets/circle-check-big-gZYS6IaQ.js"
	},
	"/assets/data-CYiaWfxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"234c-aKibQwTyRH3I0xW7N85KCgi1/aQ\"",
		"mtime": "2026-12-07T09:51:19.048Z",
		"size": 9036,
		"path": "../public/assets/data-CYiaWfxd.js"
	},
	"/assets/electrician-DEoMwTIK.jpg": {
		"type": "image/jpeg",
		"etag": "\"d822-4cdutIa9wRPyO39Jt/P5IfeHAo4\"",
		"mtime": "2026-12-07T09:51:19.056Z",
		"size": 55330,
		"path": "../public/assets/electrician-DEoMwTIK.jpg"
	},
	"/assets/driver-BURTE-Pb.jpg": {
		"type": "image/jpeg",
		"etag": "\"13885-Xf5R9T0Mrw2rX8ADPindlyP2G/s\"",
		"mtime": "2026-12-07T09:51:19.056Z",
		"size": 80005,
		"path": "../public/assets/driver-BURTE-Pb.jpg"
	},
	"/assets/harvester-uKQYXCcM.jpg": {
		"type": "image/jpeg",
		"etag": "\"17aea-OBsDRHP/qeiKDf3NcL5kVomRqQc\"",
		"mtime": "2026-12-07T09:51:19.057Z",
		"size": 97002,
		"path": "../public/assets/harvester-uKQYXCcM.jpg"
	},
	"/assets/farmworker-OaDZPIxW.jpg": {
		"type": "image/jpeg",
		"etag": "\"12db3-ouWgoN5zkoxUrii+8k619C23zzc\"",
		"mtime": "2026-12-07T09:51:19.056Z",
		"size": 77235,
		"path": "../public/assets/farmworker-OaDZPIxW.jpg"
	},
	"/assets/indian-rupee-BzM9MMIt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11d-SjmhEAwWLSyuIlwjOT7iF2zcx4o\"",
		"mtime": "2026-12-07T09:51:19.048Z",
		"size": 285,
		"path": "../public/assets/indian-rupee-BzM9MMIt.js"
	},
	"/assets/log-out-CDcmSCtZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e0-F07N8JX4xceRaOFovdtV+cJkPYc\"",
		"mtime": "2026-12-07T09:51:19.048Z",
		"size": 224,
		"path": "../public/assets/log-out-CDcmSCtZ.js"
	},
	"/assets/login-BDbWDR3N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11d0-mP4a9n43z3iUcJ29QedK9q1bDtA\"",
		"mtime": "2026-12-07T09:51:19.049Z",
		"size": 4560,
		"path": "../public/assets/login-BDbWDR3N.js"
	},
	"/assets/mail-tOQVigU-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"168-O8ZixOp7G5BtiA6kUNjD+N642xw\"",
		"mtime": "2026-12-07T09:51:19.049Z",
		"size": 360,
		"path": "../public/assets/mail-tOQVigU-.js"
	},
	"/assets/map-pin-BUk0e71t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd-Fz4JCEKNk8ahtH0l6ZAsJU2MoWs\"",
		"mtime": "2026-12-07T09:51:19.049Z",
		"size": 253,
		"path": "../public/assets/map-pin-BUk0e71t.js"
	},
	"/assets/notifications-XEB5UlCl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1077-C9vevCiSE+aty80uq1OLRVjHe14\"",
		"mtime": "2026-12-07T09:51:19.050Z",
		"size": 4215,
		"path": "../public/assets/notifications-XEB5UlCl.js"
	},
	"/assets/owner-bookings-BU25oKxZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b50-+JnDWWb4GJOn3q4oNHSubXqD1X0\"",
		"mtime": "2026-12-07T09:51:19.051Z",
		"size": 6992,
		"path": "../public/assets/owner-bookings-BU25oKxZ.js"
	},
	"/assets/matchContext-XeF4r3zb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b04-2i99jhrViic9ndXMlInqiiXEgEA\"",
		"mtime": "2026-12-07T09:51:19.050Z",
		"size": 68356,
		"path": "../public/assets/matchContext-XeF4r3zb.js"
	},
	"/assets/PageLayout-BjB8x8jV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29fe-ThKjjTcvG7JNm44d/+08GN4VZ+o\"",
		"mtime": "2026-12-07T09:51:19.044Z",
		"size": 10750,
		"path": "../public/assets/PageLayout-BjB8x8jV.js"
	},
	"/assets/mechanic-BjIgf4rL.jpg": {
		"type": "image/jpeg",
		"etag": "\"11bc7-YVlAjsEn//plhikefM+P9o/vPTA\"",
		"mtime": "2026-12-07T09:51:19.058Z",
		"size": 72647,
		"path": "../public/assets/mechanic-BjIgf4rL.jpg"
	},
	"/assets/index-CxBhFERe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a430-0j+P7XbI1Lcax1L7yqUePLXlKVQ\"",
		"mtime": "2026-12-07T09:51:19.044Z",
		"size": 304176,
		"path": "../public/assets/index-CxBhFERe.js"
	},
	"/assets/circle-x-r6jphWHX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9-xBZNVXv0cbCSKhJRbFBRBgcWj0I\"",
		"mtime": "2026-12-07T09:51:19.047Z",
		"size": 201,
		"path": "../public/assets/circle-x-r6jphWHX.js"
	},
	"/assets/hero-village-3dKvao29.jpg": {
		"type": "image/jpeg",
		"etag": "\"3574f-ymRkNi/algXZFigHTait3lCst9w\"",
		"mtime": "2026-12-07T09:51:19.057Z",
		"size": 218959,
		"path": "../public/assets/hero-village-3dKvao29.jpg"
	},
	"/assets/refresh-cw-BQVCxnO-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13b-F+DFHLbRNxAYRayWI3iGrjdwFTI\"",
		"mtime": "2026-12-07T09:51:19.052Z",
		"size": 315,
		"path": "../public/assets/refresh-cw-BQVCxnO-.js"
	},
	"/assets/phone-aJ4zxqQl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-eDubnBNJjTK/VxMWNKMYnjPS5Jg\"",
		"mtime": "2026-12-07T09:51:19.051Z",
		"size": 316,
		"path": "../public/assets/phone-aJ4zxqQl.js"
	},
	"/assets/profile-BlMX0Wb4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fdf-KLW+aLDk/dtAd5VDP7yB8EcxdMk\"",
		"mtime": "2026-12-07T09:51:19.051Z",
		"size": 4063,
		"path": "../public/assets/profile-BlMX0Wb4.js"
	},
	"/assets/plumber-D_urlYdi.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d150-0ji81oqUFTDI7vkjB6sQYs71nH8\"",
		"mtime": "2026-12-07T09:51:19.058Z",
		"size": 119120,
		"path": "../public/assets/plumber-D_urlYdi.jpg"
	},
	"/assets/register-Bu3PXXTd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c0-8Kq5umoyquaFATiIoASRfol+7J0\"",
		"mtime": "2026-12-07T09:51:19.052Z",
		"size": 5312,
		"path": "../public/assets/register-Bu3PXXTd.js"
	},
	"/assets/resources._resourceId-2y4Lqdgc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ad0-GepmuY2duRAwCDQX/iaJ0mXTHbY\"",
		"mtime": "2026-12-07T09:51:19.053Z",
		"size": 10960,
		"path": "../public/assets/resources._resourceId-2y4Lqdgc.js"
	},
	"/assets/resources-BYlG-z_7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e-6svT4OBrtc8eQoy1PGygUZuk7XM\"",
		"mtime": "2026-12-07T09:51:19.052Z",
		"size": 142,
		"path": "../public/assets/resources-BYlG-z_7.js"
	},
	"/assets/resources.index-BlT-hItJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23ed-T+pphNPRIXImwS58+OXNZe2FFPQ\"",
		"mtime": "2026-12-07T09:51:19.053Z",
		"size": 9197,
		"path": "../public/assets/resources.index-BlT-hItJ.js"
	},
	"/assets/routes-Ctdg51C1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2afc-nQdHAQHVA4AHZYVIy8uJg2CYSWY\"",
		"mtime": "2026-12-07T09:51:19.053Z",
		"size": 11004,
		"path": "../public/assets/routes-Ctdg51C1.js"
	},
	"/assets/shield-check-D6Sbev_Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-i6Fdf8fTgr6H4shiGbijkC3ZUd8\"",
		"mtime": "2026-12-07T09:51:19.054Z",
		"size": 314,
		"path": "../public/assets/shield-check-D6Sbev_Y.js"
	},
	"/assets/tractor-13dUR5Fr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"215-jeqM4gZLnsvSpLZbiu0XEKLSQWg\"",
		"mtime": "2026-12-07T09:51:19.054Z",
		"size": 533,
		"path": "../public/assets/tractor-13dUR5Fr.js"
	},
	"/assets/search-ivXCFYo_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-kz8zJE2445V1bg24EtRgfEyoa74\"",
		"mtime": "2026-12-07T09:51:19.054Z",
		"size": 168,
		"path": "../public/assets/search-ivXCFYo_.js"
	},
	"/assets/styles-_RhVPcsm.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"173e3-InTmrgmMSQYGaMG8NBKgO4fXHM8\"",
		"mtime": "2026-12-07T09:51:19.060Z",
		"size": 95203,
		"path": "../public/assets/styles-_RhVPcsm.css"
	},
	"/assets/tanker-DCfexIWn.jpg": {
		"type": "image/jpeg",
		"etag": "\"d9ff-rbEg//UlNoRsQTYrGOgNqKRAfIc\"",
		"mtime": "2026-12-07T09:51:19.060Z",
		"size": 55807,
		"path": "../public/assets/tanker-DCfexIWn.jpg"
	},
	"/assets/users-DEBjZUs8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12c-jqJ5/WgfU1rtGlCVDgNyWA1mtH8\"",
		"mtime": "2026-12-07T09:51:19.055Z",
		"size": 300,
		"path": "../public/assets/users-DEBjZUs8.js"
	},
	"/assets/tractor-Bh81xtAg.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a809-uxPpe3CGjTbwjpX4K4O8FmVGFf0\"",
		"mtime": "2026-12-07T09:51:19.061Z",
		"size": 108553,
		"path": "../public/assets/tractor-Bh81xtAg.jpg"
	},
	"/assets/spray-B3MRV7dx.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d197-yiAsBeFnJbXLuzs0AkfYgTimG3o\"",
		"mtime": "2026-12-07T09:51:19.059Z",
		"size": 119191,
		"path": "../public/assets/spray-B3MRV7dx.jpg"
	},
	"/assets/rotavator-DP0VYoat.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f527-syUSkJ/XG5v7ILYutSnBVuwvSUE\"",
		"mtime": "2026-12-07T09:51:19.059Z",
		"size": 128295,
		"path": "../public/assets/rotavator-DP0VYoat.jpg"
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
