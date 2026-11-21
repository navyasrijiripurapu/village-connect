import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { _ as createRootRouteWithContext, b as useRouter, d as HeadContent, g as createFileRoute, h as lazyRouteComponent, m as Outlet, p as createRouter, u as Scripts, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { i as __exportAll } from "./server-DQ0fQwvP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-uuo5khKb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-t7o05TuC.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Village Connect | Resource Sharing Network" },
			{
				name: "description",
				content: "A platform for sharing agricultural resources and connecting farmers with available resources in their villages."
			},
			{
				name: "author",
				content: "Village Connect"
			},
			{
				property: "og:title",
				content: "Village Connect | Resource Sharing Network"
			},
			{
				property: "og:description",
				content: "Share agricultural resources and connect farmers with resources in their villages."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.ico",
			type: "image/x-icon"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$11 = () => import("./routes-nfn-YKyz.mjs");
var Route$11 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Village Connect | Resource Sharing Network" }, {
		name: "description",
		content: "Find and share agricultural resources with people in your village."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./add-resource-DRNlnZj7.mjs");
var Route$10 = createFileRoute("/add-resource")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./admin-CSZzg854.mjs");
var Route$9 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./bookings-DGZ22YmE.mjs");
var Route$8 = createFileRoute("/bookings")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./login-DPTk7bz8.mjs");
var Route$7 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./notifications--y2qJpfW.mjs");
var Route$6 = createFileRoute("/notifications")({
	head: () => ({ meta: [
		{ title: "Notifications | Village Resource Network" },
		{
			name: "description",
			content: "Booking confirmations, cancellations, availability updates, emergency alerts and new resource notices."
		},
		{
			property: "og:title",
			content: "Notifications"
		},
		{
			property: "og:description",
			content: "Stay updated on bookings, availability and village emergency alerts."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./owner-bookings-BI0ALo3W.mjs");
var Route$5 = createFileRoute("/owner-bookings")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./profile-DrGCa88P.mjs");
var Route$4 = createFileRoute("/profile")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./register-DFIe9bzL.mjs");
var Route$3 = createFileRoute("/register")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./resources-HgDoVkZO.mjs");
var Route$2 = createFileRoute("/resources")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./resources.index-BoeqUWYI.mjs");
var Route$1 = createFileRoute("/resources/")({
	head: () => ({ meta: [
		{ title: "Find Resources Near You | Village Resource Network" },
		{
			name: "description",
			content: "Search tractors, harvesters, water tankers, spray machines, borewell machines, rotavators and skilled workers available in your village."
		},
		{
			property: "og:title",
			content: "Find Resources Near You"
		},
		{
			property: "og:description",
			content: "Browse village equipment and skilled workers with availability and prices."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./resources._resourceId-B78_EaYV.mjs");
var Route = createFileRoute("/resources/$resourceId")({
	validateSearch: (search) => ({ book: search["book"] === true || search["book"] === "true" }),
	head: () => ({ meta: [{ title: "Resource Details | Village Resource Sharing Network" }, {
		name: "description",
		content: "View resource details and send a booking request to the resource owner."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$12
});
var AddResourceRoute = Route$10.update({
	id: "/add-resource",
	path: "/add-resource",
	getParentRoute: () => Route$12
});
var AdminRoute = Route$9.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$12
});
var BookingsRoute = Route$8.update({
	id: "/bookings",
	path: "/bookings",
	getParentRoute: () => Route$12
});
var LoginRoute = Route$7.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$12
});
var NotificationsRoute = Route$6.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => Route$12
});
var OwnerBookingsRoute = Route$5.update({
	id: "/owner-bookings",
	path: "/owner-bookings",
	getParentRoute: () => Route$12
});
var ProfileRoute = Route$4.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => Route$12
});
var RegisterRoute = Route$3.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$12
});
var ResourcesRoute = Route$2.update({
	id: "/resources",
	path: "/resources",
	getParentRoute: () => Route$12
});
var ResourcesIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => ResourcesRoute
});
var ResourcesRouteChildren = {
	ResourcesResourceIdRoute: Route.update({
		id: "/$resourceId",
		path: "/$resourceId",
		getParentRoute: () => ResourcesRoute
	}),
	ResourcesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AddResourceRoute,
	AdminRoute,
	BookingsRoute,
	LoginRoute,
	NotificationsRoute,
	OwnerBookingsRoute,
	ProfileRoute,
	RegisterRoute,
	ResourcesRoute: ResourcesRoute._addFileChildren(ResourcesRouteChildren)
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { Route as n, router_exports as t };
