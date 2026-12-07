import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as CalendarCheck, S as LogOut, _ as Package, m as RefreshCw, r as Users, u as ShieldCheck } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DD9UQOzw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	const navigate = useNavigate();
	const API_URL = "https://village-connect-4.onrender.com".replace(/\/$/, "");
	const [dashboard, setDashboard] = (0, import_react.useState)({
		users: 0,
		resources: 0,
		bookings: 0
	});
	const [bookings, setBookings] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [bookingsLoading, setBookingsLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [bookingError, setBookingError] = (0, import_react.useState)("");
	const loadDashboard = async () => {
		setLoading(true);
		setError("");
		try {
			const adminToken = localStorage.getItem("adminToken");
			if (!adminToken) {
				navigate({ to: "/login" });
				return;
			}
			const response = await fetch(`${API_URL}/api/admin/dashboard`, {
				method: "GET",
				headers: { Authorization: `Bearer ${adminToken}` }
			});
			const data = await response.json();
			if (!response.ok) {
				if (response.status === 401 || response.status === 403) {
					localStorage.removeItem("adminToken");
					localStorage.removeItem("loggedIn");
					localStorage.removeItem("userRole");
					window.dispatchEvent(new Event("villageConnectAuthChanged"));
					navigate({ to: "/login" });
					return;
				}
				throw new Error(data.message || "Failed to load dashboard");
			}
			setDashboard({
				users: Number(data.users || 0),
				resources: Number(data.resources || 0),
				bookings: Number(data.bookings || 0)
			});
		} catch (err) {
			console.error("Dashboard error:", err);
			setError("Unable to load dashboard data. Please make sure the backend is running.");
		} finally {
			setLoading(false);
		}
	};
	const loadBookings = async () => {
		setBookingsLoading(true);
		setBookingError("");
		try {
			const adminToken = localStorage.getItem("adminToken");
			if (!adminToken) {
				navigate({ to: "/login" });
				return;
			}
			const response = await fetch(`${API_URL}/api/bookings/admin/all`, {
				method: "GET",
				headers: { Authorization: `Bearer ${adminToken}` }
			});
			const data = await response.json();
			if (!response.ok) {
				if (response.status === 401 || response.status === 403) {
					localStorage.removeItem("adminToken");
					localStorage.removeItem("loggedIn");
					localStorage.removeItem("userRole");
					window.dispatchEvent(new Event("villageConnectAuthChanged"));
					navigate({ to: "/login" });
					return;
				}
				throw new Error(data.message || "Failed to load bookings");
			}
			if (Array.isArray(data)) setBookings(data);
			else setBookings(Array.isArray(data.bookings) ? data.bookings : []);
		} catch (err) {
			console.error("Bookings error:", err);
			setBookingError("Unable to load booking details.");
		} finally {
			setBookingsLoading(false);
		}
	};
	const loadAllData = async () => {
		await Promise.all([loadDashboard(), loadBookings()]);
	};
	(0, import_react.useEffect)(() => {
		loadAllData();
	}, []);
	const handleLogout = () => {
		localStorage.removeItem("adminToken");
		localStorage.removeItem("token");
		localStorage.removeItem("loggedIn");
		localStorage.removeItem("userRole");
		localStorage.removeItem("villageConnectProfile");
		window.dispatchEvent(new Event("villageConnectAuthChanged"));
		navigate({ to: "/login" });
	};
	const getStatusClass = (status) => {
		switch (status) {
			case "Accepted": return "bg-green-100 text-green-700";
			case "Rejected": return "bg-red-100 text-red-700";
			case "Completed": return "bg-blue-100 text-blue-700";
			case "Cancelled": return "bg-gray-100 text-gray-700";
			default: return "bg-yellow-100 text-yellow-700";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-7xl mx-auto px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Admin Dashboard",
				description: "Manage and monitor Village Connect"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-3 mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: loadAllData,
					disabled: loading || bookingsLoading,
					className: "flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${loading || bookingsLoading ? "animate-spin" : ""}` }), "Refresh"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleLogout,
					className: "flex items-center gap-2 px-4 py-2 rounded-lg border border-red-500 text-red-600 hover:bg-red-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), "Logout"]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-2xl shadow-md p-6 border border-gray-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gray-500 text-sm font-medium",
								children: "Registered Users"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-4xl font-bold text-gray-900 mt-2",
								children: loading ? "..." : dashboard.users
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-7 h-7 text-green-700" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-gray-500 mt-4",
							children: "Total users registered in Village Connect"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-2xl shadow-md p-6 border border-gray-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gray-500 text-sm font-medium",
								children: "Resources"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-4xl font-bold text-gray-900 mt-2",
								children: loading ? "..." : dashboard.resources
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-7 h-7 text-blue-700" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-gray-500 mt-4",
							children: "Agricultural resources listed by users"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-2xl shadow-md p-6 border border-gray-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gray-500 text-sm font-medium",
								children: "Bookings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-4xl font-bold text-gray-900 mt-2",
								children: loading ? "..." : dashboard.bookings
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-7 h-7 text-purple-700" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-gray-500 mt-4",
							children: "Total resource booking requests"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-2xl shadow-md border border-gray-100 mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 border-b border-gray-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold text-gray-900",
								children: "Booking Details"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-gray-500 text-sm mt-1",
								children: "View all resource bookings made by farmers"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-7 h-7 text-purple-700" })]
						})
					}),
					bookingError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "m-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700",
						children: bookingError
					}),
					bookingsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-gray-500",
						children: "Loading booking details..."
					}) : bookings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-12 h-12 mx-auto text-gray-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-gray-500",
							children: "No bookings found."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-gray-50 border-b border-gray-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Farmer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Resource"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Owner"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Phone"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Village"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Time"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Price"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-5 py-4 font-semibold text-gray-700",
										children: "Status"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: bookings.map((booking) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-gray-100 hover:bg-gray-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 font-medium text-gray-900",
										children: booking.farmerName || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-gray-700",
										children: booking.resourceName || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-gray-700",
										children: booking.ownerName || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-gray-700",
										children: booking.phone || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-gray-700",
										children: booking.village || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-gray-700",
										children: booking.bookingDate || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-gray-700",
										children: booking.bookingTime || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-5 py-4 font-medium text-gray-900",
										children: ["₹", Number(booking.price || 0).toLocaleString("en-IN")]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(booking.status)}`,
											children: booking.status || "Pending"
										})
									})
								]
							}, booking._id)) })]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-white rounded-2xl shadow-md p-6 mt-8 border border-gray-100",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6 text-green-700" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold text-gray-900",
						children: "Admin Access"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-gray-500 text-sm",
						children: "You are logged in as a Village Connect administrator."
					})] })]
				})
			})
		]
	}) });
}
//#endregion
export { AdminPage as component };
