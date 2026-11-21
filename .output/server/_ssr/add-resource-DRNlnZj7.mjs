import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as FileText, b as MapPin, g as Phone, k as CircleCheckBig, s as Tractor, w as IndianRupee } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
import { o as VILLAGES } from "./data-F_iaz9Po.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/add-resource-DRNlnZj7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AddResourcePage() {
	const navigate = useNavigate();
	const [resourceName, setResourceName] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [village, setVillage] = (0, import_react.useState)("");
	const [manualVillage, setManualVillage] = (0, import_react.useState)("");
	const [price, setPrice] = (0, import_react.useState)("");
	const [priceUnit, setPriceUnit] = (0, import_react.useState)("Day");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [available, setAvailable] = (0, import_react.useState)(true);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleSubmit = async (e) => {
		e.preventDefault();
		const token = localStorage.getItem("token");
		if (!token) {
			alert("Please login first before adding a resource.");
			navigate({ to: "/login" });
			return;
		}
		const finalVillage = village === "__OTHER__" ? manualVillage.trim() : village.trim();
		if (!resourceName.trim() || !category || !description.trim() || !finalVillage || !price || !phone.trim()) {
			alert("Please fill all the required fields.");
			return;
		}
		if (Number(price) < 0) {
			alert("Price cannot be negative.");
			return;
		}
		if (phone.trim().length < 10) {
			alert("Please enter a valid phone number.");
			return;
		}
		try {
			setLoading(true);
			const response = await fetch("http://localhost:5000/api/resources", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					resourceName: resourceName.trim(),
					category,
					description: description.trim(),
					village: finalVillage,
					price: Number(price),
					priceUnit,
					phone: phone.trim(),
					available,
					image: ""
				})
			});
			const data = await response.json();
			if (!response.ok) {
				alert(data.message || "Failed to add resource.");
				return;
			}
			alert("Resource added successfully!");
			setResourceName("");
			setCategory("");
			setDescription("");
			setVillage("");
			setManualVillage("");
			setPrice("");
			setPriceUnit("Day");
			setPhone("");
			setAvailable(true);
			navigate({ to: "/resources" });
		} catch (error) {
			console.error("Add resource error:", error);
			alert("Cannot connect to the backend. Please make sure the backend is running.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Add Resource",
			subtitle: "Share your agricultural resource with people in your village or nearby villages."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "mt-6 rounded-2xl bg-white p-6 shadow-md sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tractor, { className: "mr-2 inline h-4 w-4" }), "Resource Name"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: resourceName,
						onChange: (e) => setResourceName(e.target.value),
						placeholder: "Example: Mahindra Tractor",
						className: "w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mb-2 block font-medium",
						children: "Resource Category"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: category,
						onChange: (e) => setCategory(e.target.value),
						className: "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Select resource category"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Tractor",
								children: "Tractor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Rotavator",
								children: "Rotavator"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Water Tanker",
								children: "Water Tanker"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Spray Machine",
								children: "Spray Machine"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Borewell Drilling Machine",
								children: "Borewell Drilling Machine"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Skilled Labor",
								children: "Skilled Labor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Harvester",
								children: "Harvester"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-2 inline h-4 w-4" }), "Description"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: description,
						onChange: (e) => setDescription(e.target.value),
						placeholder: "Describe your resource...",
						rows: 4,
						className: "w-full resize-none rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mb-2 block font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mr-2 inline h-4 w-4" }), "Village"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: village,
							onChange: (e) => {
								setVillage(e.target.value);
								if (e.target.value !== "__OTHER__") setManualVillage("");
							},
							className: "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select your village"
								}),
								VILLAGES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: v,
									children: v
								}, v)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "__OTHER__",
									children: "Other - Enter village manually"
								})
							]
						}),
						village === "__OTHER__" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: manualVillage,
								onChange: (e) => setManualVillage(e.target.value),
								placeholder: "Enter your village name",
								className: "w-full rounded-lg border border-green-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-gray-500",
								children: "Enter your village name if it is not available in the list."
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "mr-2 inline h-4 w-4" }), "Price"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: "0",
						value: price,
						onChange: (e) => setPrice(e.target.value),
						placeholder: "Enter price",
						className: "w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mb-2 block font-medium",
						children: "Price Unit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: priceUnit,
						onChange: (e) => setPriceUnit(e.target.value),
						className: "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Hour",
								children: "Per Hour"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Day",
								children: "Per Day"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Work",
								children: "Per Work"
							})
						]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mr-2 inline h-4 w-4" }), "Contact Number"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "tel",
						value: phone,
						onChange: (e) => setPhone(e.target.value),
						placeholder: "Enter contact number",
						className: "w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-7 rounded-lg border bg-gray-50 p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex cursor-pointer items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: available,
							onChange: (e) => setAvailable(e.target.checked),
							className: "h-5 w-5 accent-green-700"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Resource is available"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-gray-500",
							children: "People can request this resource when it is available."
						})] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: loading,
					className: "flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50",
					children: loading ? "Adding Resource..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "h-5 w-5" }), "Add Resource"] })
				})
			]
		})]
	}) });
}
//#endregion
export { AddResourcePage as component };
