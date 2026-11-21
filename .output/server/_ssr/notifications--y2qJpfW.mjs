import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { O as CircleX, P as CalendarCheck, m as RefreshCw, o as TriangleAlert, v as PackagePlus } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
import { a as RESOURCES, i as INITIAL_NOTIFICATIONS, n as INITIAL_BOOKINGS, r as INITIAL_EMERGENCIES } from "./data-F_iaz9Po.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications--y2qJpfW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var state = {
	resources: RESOURCES,
	bookings: INITIAL_BOOKINGS,
	notifications: INITIAL_NOTIFICATIONS,
	emergencies: INITIAL_EMERGENCIES,
	user: {
		name: "Suresh Kumar",
		phone: "+91 98765 00112",
		email: "suresh.kumar@village.in",
		village: "Rampur",
		role: "Farmer"
	},
	loggedIn: false
};
var listeners = /* @__PURE__ */ new Set();
function set(next) {
	state = {
		...state,
		...next
	};
	listeners.forEach((listener) => listener());
}
function subscribe(listener) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}
var getSnapshot = () => state;
function useStore() {
	return (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
}
function notify(notification) {
	set({ notifications: [{
		...notification,
		id: `n${Date.now()}`,
		time: "Just now",
		unread: true
	}, ...state.notifications] });
}
var actions = {
	addResource(resource) {
		set({ resources: [resource, ...state.resources] });
		notify({
			type: "New Resource",
			title: "New resource added",
			body: `${resource.name} was added in ${resource.village}.`
		});
	},
	addBooking(resource, date, time) {
		const booking = {
			id: `BK-${Math.floor(1e3 + Math.random() * 9e3)}`,
			resourceId: resource.id,
			resourceName: resource.name,
			provider: resource.owner,
			date,
			time,
			price: resource.price,
			status: "Pending"
		};
		set({ bookings: [booking, ...state.bookings] });
		notify({
			type: "Booking",
			title: "Booking request sent",
			body: `Your request for ${resource.name} on ${date} is pending confirmation.`
		});
		return booking;
	},
	setBookingStatus(id, status) {
		set({ bookings: state.bookings.map((booking) => booking.id === id ? {
			...booking,
			status
		} : booking) });
		if (status === "Cancelled") notify({
			type: "Cancellation",
			title: "Booking cancelled",
			body: `Booking ${id} was cancelled.`
		});
	},
	addEmergency(req) {
		const emergency = {
			...req,
			id: `EM-${Math.floor(100 + Math.random() * 900)}`,
			status: "Open",
			time: "Just now"
		};
		set({ emergencies: [emergency, ...state.emergencies] });
		notify({
			type: "Emergency",
			title: `Emergency request sent (${req.type})`,
			body: `Nearby providers in ${req.village} have been alerted.`
		});
		return emergency;
	},
	markAllRead() {
		set({ notifications: state.notifications.map((notification) => ({
			...notification,
			unread: false
		})) });
	},
	updateUser(user) {
		set({ user: {
			...state.user,
			...user
		} });
	},
	setLoggedIn(value) {
		set({ loggedIn: value });
	}
};
var ICONS = {
	Booking: CalendarCheck,
	Cancellation: CircleX,
	Availability: RefreshCw,
	Emergency: TriangleAlert,
	"New Resource": PackagePlus
};
function NotificationsPage() {
	const { notifications } = useStore();
	const unread = notifications.filter((n) => n.unread).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Notifications",
		subtitle: `${unread} unread update${unread === 1 ? "" : "s"} from your village network.`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex justify-end",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: actions.markAllRead,
				className: "rounded-lg border-2 border-primary px-4 py-2.5 text-sm font-bold text-primary hover:bg-accent",
				children: "Mark all as read"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-3",
			children: notifications.map((n) => {
				const Icon = ICONS[n.type];
				const danger = n.type === "Emergency";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `flex gap-4 rounded-xl border-2 bg-card p-5 ${n.unread ? "border-l-8 border-border border-l-primary" : "border-border"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${danger ? "bg-destructive/15" : "bg-accent"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${danger ? "text-destructive" : "text-primary"}` })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-bold text-foreground",
										children: n.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground",
										children: n.type
									}),
									n.unread && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground",
										children: "New"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: n.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: n.time
							})
						]
					})]
				}, n.id);
			})
		})]
	})] });
}
//#endregion
export { NotificationsPage as component };
