import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as MapPin, f as Search, g as Phone, l as SlidersHorizontal, w as IndianRupee } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
import { o as VILLAGES, t as CATEGORIES } from "./data-F_iaz9Po.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resources.index-BoeqUWYI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResourceCard({ resource }) {
	const resourceId = resource._id || resource.id || "";
	const ownerName = resource.ownerName || resource.owner || "Resource Owner";
	const image = resource.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm transition-shadow hover:shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: image,
					alt: resource.resourceName,
					loading: "lazy",
					width: 800,
					height: 500,
					className: "h-48 w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-3 top-3 rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground",
					children: resource.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `absolute right-3 top-3 rounded-md px-3 py-1 text-xs font-bold ${resource.available ? "bg-green-600 text-white" : "bg-gray-600 text-white"}`,
					children: resource.available ? "Available" : "Unavailable"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-3 border-t-4 border-primary p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
					children: "Resource"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1 text-xl font-bold text-foreground",
					children: resource.resourceName
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Owner"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-foreground",
					children: ownerName
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 shrink-0 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: resource.village })]
				}),
				resource.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-2 text-sm text-muted-foreground",
					children: resource.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "h-5 w-5 text-secondary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl font-extrabold text-secondary",
							children: resource.price.toLocaleString("en-IN")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-semibold text-muted-foreground",
							children: ["/ ", resource.priceUnit]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto grid grid-cols-2 gap-2 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/resources/$resourceId",
						params: { resourceId },
						className: "rounded-lg border-2 border-primary px-3 py-2.5 text-center text-sm font-bold text-primary hover:bg-accent",
						children: "View Details"
					}), resource.available ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/resources/$resourceId",
						params: { resourceId },
						search: { book: true },
						className: "rounded-lg bg-secondary px-3 py-2.5 text-center text-sm font-bold text-secondary-foreground hover:opacity-90",
						children: "Book Now"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-lg bg-muted px-3 py-2.5 text-center text-sm font-bold text-muted-foreground",
						children: "Unavailable"
					})]
				}),
				resource.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: `tel:${resource.phone.replace(/\s/g, "")}`,
					className: "flex items-center justify-center gap-2 rounded-lg border-2 border-secondary px-3 py-2.5 text-sm font-bold text-secondary hover:bg-secondary/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), "Contact Owner"]
				})
			]
		})]
	});
}
var selectClass = "w-full rounded-lg border-2 border-input bg-card px-3 py-3 text-base font-medium text-foreground focus:border-primary focus:outline-none";
function ResourcesPage() {
	const [resources, setResources] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const [village, setVillage] = (0, import_react.useState)("All");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [availability, setAvailability] = (0, import_react.useState)("All");
	const [maxPrice, setMaxPrice] = (0, import_react.useState)(2e3);
	const [minRating, setMinRating] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const fetchResources = async () => {
			try {
				setLoading(true);
				setError("");
				const response = await fetch("http://localhost:5000/api/resources");
				const data = await response.json();
				if (!response.ok) throw new Error(data.message || "Failed to load resources");
				const formattedResources = (data.resources || []).map((resource) => ({
					id: resource._id,
					name: resource.resourceName,
					category: resource.category,
					image: resource.image || "",
					owner: resource.ownerName,
					phone: resource.phone,
					village: resource.village,
					location: resource.village,
					distanceKm: 0,
					price: resource.price,
					priceUnit: `per ${resource.priceUnit.toLowerCase()}`,
					available: resource.available,
					availableFrom: resource.available ? "Available now" : "Currently unavailable",
					rating: 0,
					reviews: [],
					description: resource.description,
					emergencyTags: [resource.category]
				}));
				setResources(formattedResources);
			} catch (error) {
				console.error("Failed to fetch resources:", error);
				setError("Unable to load resources. Please make sure the backend is running.");
			} finally {
				setLoading(false);
			}
		};
		fetchResources();
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		return resources.filter((resource) => {
			const q = query.trim().toLowerCase();
			const matchQuery = !q || resource.name.toLowerCase().includes(q) || resource.category.toLowerCase().includes(q) || resource.village.toLowerCase().includes(q) || resource.owner.toLowerCase().includes(q) || resource.description.toLowerCase().includes(q);
			const matchVillage = village === "All" || resource.village === village;
			const matchCategory = category === "All" || resource.category === category;
			const matchAvailability = availability === "All" || (availability === "Available" ? resource.available : !resource.available);
			const matchPrice = resource.price <= maxPrice;
			const matchRating = minRating === 0 || resource.rating >= minRating;
			return matchQuery && matchVillage && matchCategory && matchAvailability && matchPrice && matchRating;
		});
	}, [
		resources,
		query,
		village,
		category,
		availability,
		maxPrice,
		minRating
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Find Resources Near You",
		subtitle: "Search equipment, vehicles and skilled workers shared by villagers around you."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border-4 border-primary bg-card p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "relative block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search tractors, harvesters, workers, tankers...",
							className: "w-full rounded-lg border-2 border-input bg-background py-4 pr-4 pl-12 text-base font-medium focus:border-primary focus:outline-none"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-2 text-sm font-bold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-4 w-4" }), "Filters"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-sm font-semibold",
								children: "Village / Location"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: village,
								onChange: (e) => setVillage(e.target.value),
								className: selectClass,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "All",
									children: "All Villages"
								}), VILLAGES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: v,
									children: v
								}, v))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-sm font-semibold",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: category,
								onChange: (e) => setCategory(e.target.value),
								className: selectClass,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "All",
									children: "All Categories"
								}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-sm font-semibold",
								children: "Availability"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: availability,
								onChange: (e) => setAvailability(e.target.value),
								className: selectClass,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "All",
										children: "All"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Available",
										children: "Available Now"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Booked",
										children: "Currently Unavailable"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mb-1 block text-sm font-semibold",
								children: ["Max Price: ₹", maxPrice]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 100,
								max: 2e3,
								step: 50,
								value: maxPrice,
								onChange: (e) => setMaxPrice(Number(e.target.value)),
								className: "mt-4 w-full accent-[var(--primary)]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-sm font-semibold",
								children: "Minimum Rating"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: minRating,
								onChange: (e) => setMinRating(Number(e.target.value)),
								className: selectClass,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 0,
										children: "Any Rating"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 4,
										children: "4★ and above"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 4.5,
										children: "4.5★ and above"
									})
								]
							})] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap items-center justify-between gap-2 border-b-4 border-primary pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg font-bold text-primary",
					children: loading ? "Loading resources..." : `${filtered.length} resources available`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1 text-sm font-semibold text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-secondary" }),
						"Showing results for",
						" ",
						village === "All" ? "all villages" : village
					]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 rounded-xl border-2 border-red-400 bg-red-50 p-4 text-center text-red-700",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: error
				})
			}),
			loading && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "py-16 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg font-semibold text-muted-foreground",
					children: "Loading resources from Village Connect..."
				})
			}),
			!loading && !error && filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-16 text-center text-lg font-semibold text-muted-foreground",
				children: "No resources match your search. Try changing the filters."
			}),
			!loading && !error && filtered.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
				children: filtered.map((resource) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceCard, { resource }, resource.id))
			})
		]
	})] });
}
//#endregion
export { ResourcesPage as component };
