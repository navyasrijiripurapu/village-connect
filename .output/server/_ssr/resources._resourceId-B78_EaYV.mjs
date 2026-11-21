import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { N as CalendarDays, R as ArrowLeft, b as MapPin, g as Phone, k as CircleCheckBig, w as IndianRupee } from "../_libs/lucide-react.mjs";
import { n as PageLayout } from "./PageLayout-DsXXs2B9.mjs";
import { n as Route } from "./router-uuo5khKb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resources._resourceId-B78_EaYV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResourceDetails() {
	const { resourceId } = Route.useParams();
	const { book } = Route.useSearch();
	const navigate = useNavigate();
	const [resource, setResource] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [date, setDate] = (0, import_react.useState)("");
	const [time, setTime] = (0, import_react.useState)("");
	const [done, setDone] = (0, import_react.useState)(false);
	const [bookingLoading, setBookingLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const loadResource = async () => {
			try {
				setLoading(true);
				setError("");
				const response = await fetch("http://localhost:5000/api/resources");
				const data = await response.json();
				if (!response.ok) throw new Error(data.message || "Failed to load resources");
				const found = (data.resources || []).find((item) => item._id === resourceId);
				if (!found) {
					setError("Resource not found");
					setResource(null);
					return;
				}
				const mappedResource = {
					id: found._id,
					resourceName: found.resourceName,
					category: found.category,
					description: found.description,
					ownerName: found.ownerName || "Resource Owner",
					village: found.village,
					price: Number(found.price) || 0,
					priceUnit: found.priceUnit,
					phone: found.phone,
					available: found.available,
					image: found.image || "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80"
				};
				setResource(mappedResource);
			} catch (err) {
				console.error("Resource details error:", err);
				setError("Cannot connect to the backend. Please make sure the backend is running.");
			} finally {
				setLoading(false);
			}
		};
		loadResource();
	}, [resourceId]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-extrabold text-primary",
			children: "Loading resource..."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted-foreground",
			children: "Please wait."
		})]
	}) });
	if (error || !resource) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-20 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-extrabold text-primary",
				children: "Resource not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: error || "This resource does not exist."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/resources",
				className: "mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90",
				children: "Back to Resources"
			})
		]
	}) });
	const submit = async (e) => {
		e.preventDefault();
		const token = localStorage.getItem("token");
		if (!token) {
			alert("Please login before booking a resource.");
			navigate({ to: "/login" });
			return;
		}
		if (!resource.available) {
			alert("This resource is currently unavailable.");
			return;
		}
		if (!date) {
			alert("Please select a booking date.");
			return;
		}
		if (!time) {
			alert("Please select a booking time.");
			return;
		}
		try {
			setBookingLoading(true);
			const response = await fetch("http://localhost:5000/api/bookings", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					resourceId: resource.id,
					bookingDate: date,
					bookingTime: time
				})
			});
			const data = await response.json();
			if (!response.ok) {
				alert(data.message || "Failed to create booking.");
				return;
			}
			setDone(true);
		} catch (error) {
			console.error("Booking error:", error);
			alert("Cannot connect to the backend. Please make sure the backend is running.");
		} finally {
			setBookingLoading(false);
		}
	};
	const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/resources",
			className: "mb-5 inline-flex items-center gap-2 font-bold text-primary hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Back to Resources"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-8 lg:grid-cols-[1.6fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: resource.image,
				alt: resource.resourceName,
				width: 1200,
				height: 700,
				className: "h-72 w-full rounded-xl border-4 border-primary object-cover sm:h-96"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-xl border-2 border-border border-t-8 border-t-primary bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground",
								children: resource.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 text-2xl font-extrabold text-foreground sm:text-3xl",
								children: resource.resourceName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted-foreground",
								children: "Resource Owner"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-foreground",
								children: resource.ownerName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-secondary" }), resource.village]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `inline-flex rounded-full px-4 py-2 text-sm font-bold ${resource.available ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"}`,
							children: resource.available ? "Available" : "Unavailable"
						}) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 border-t-2 border-border pt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Price"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "h-6 w-6 text-secondary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-3xl font-extrabold text-secondary",
									children: resource.price.toLocaleString("en-IN")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-semibold text-muted-foreground",
									children: ["/ ", resource.priceUnit]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-primary",
							children: "Description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 leading-7 text-muted-foreground",
							children: resource.description
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-primary",
							children: "Resource Information"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-accent p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Category"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-bold",
										children: resource.category
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-accent p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Village"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-bold",
										children: resource.village
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-accent p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Owner"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-bold",
										children: resource.ownerName
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-accent p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Availability"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-bold",
										children: resource.available ? "Available" : "Unavailable"
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-primary",
							children: "Resource Location"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center gap-3 rounded-xl border-2 border-border bg-accent p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-6 w-6 shrink-0 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: resource.village
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Resource is available in this village."
							})] })]
						})]
					})
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:sticky lg:top-24 lg:self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border-4 border-primary bg-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-extrabold text-primary",
							children: "Book This Resource"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Select the date and time when you need this resource."
						}),
						done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border-2 border-green-300 bg-green-50 p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "h-7 w-7 text-green-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-bold text-green-800",
											children: "Request Sent Successfully"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-green-700",
										children: "Your booking request has been sent to the resource owner."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 rounded-lg bg-white p-4 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Resource:" }),
												" ",
												resource.resourceName
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Date:" }),
													" ",
													date
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Time:" }),
													" ",
													time
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Status:" }),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-yellow-700",
														children: "Pending"
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => navigate({ to: "/bookings" }),
										className: "mt-4 w-full rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground hover:opacity-90",
										children: "Go to My Bookings"
									})
								]
							})
						}) : !resource.available ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-xl border-2 border-gray-300 bg-gray-50 p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-gray-800",
								children: "Resource Currently Unavailable"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-gray-600",
								children: "This resource cannot be booked right now."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: submit,
							className: "mt-5 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "booking-date",
									className: "mb-2 block text-sm font-semibold",
									children: "Booking Date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "booking-date",
									type: "date",
									value: date,
									onChange: (e) => setDate(e.target.value),
									min: today,
									required: true,
									className: "w-full rounded-lg border-2 border-input bg-background px-3 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "booking-time",
									className: "mb-2 block text-sm font-semibold",
									children: "Booking Time"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "booking-time",
									type: "time",
									value: time,
									onChange: (e) => setTime(e.target.value),
									required: true,
									className: "w-full rounded-lg border-2 border-input bg-background px-3 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									autoFocus: book,
									disabled: bookingLoading,
									className: "w-full rounded-lg bg-secondary px-4 py-4 text-lg font-bold text-secondary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",
									children: bookingLoading ? "Sending Request..." : "Book Now"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${resource.phone.replace(/\s/g, "")}`,
							className: "mt-5 flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-4 py-3 font-bold text-primary hover:bg-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), "Contact Owner"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 flex items-center gap-2 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4 text-secondary" }), resource.available ? "Available for booking" : "Currently unavailable"]
						})
					]
				})
			})]
		})]
	}) });
}
//#endregion
export { ResourceDetails as component };
