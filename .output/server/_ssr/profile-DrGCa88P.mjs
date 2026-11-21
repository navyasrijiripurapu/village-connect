import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as LogOut, b as MapPin, g as Phone, i as User, p as Save } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-DrGCa88P.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var defaultProfile = {
	name: "",
	phone: "",
	village: "",
	bio: ""
};
function ProfilePage() {
	const navigate = useNavigate();
	const [profile, setProfile] = (0, import_react.useState)(defaultProfile);
	const [saved, setSaved] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const savedProfile = localStorage.getItem("villageConnectProfile");
		if (savedProfile) try {
			setProfile(JSON.parse(savedProfile));
		} catch {
			setProfile(defaultProfile);
		}
	}, []);
	const handleChange = (e) => {
		setProfile({
			...profile,
			[e.target.name]: e.target.value
		});
		setSaved(false);
	};
	const handleSave = () => {
		localStorage.setItem("villageConnectProfile", JSON.stringify(profile));
		setSaved(true);
		window.dispatchEvent(new Event("villageConnectAuthChanged"));
	};
	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("adminToken");
		localStorage.removeItem("loggedIn");
		localStorage.removeItem("userRole");
		localStorage.removeItem("villageConnectProfile");
		window.dispatchEvent(new Event("villageConnectAuthChanged"));
		navigate({ to: "/login" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl mx-auto px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "My Profile",
			description: "Manage your Village Connect profile"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white rounded-2xl shadow-md p-6 mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-20 h-20 rounded-full bg-green-100 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-10 h-10 text-green-700" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-bold",
						children: profile.name || "Village User"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-gray-500",
						children: "Village Connect User"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block font-medium mb-2",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						name: "name",
						value: profile.name,
						onChange: handleChange,
						placeholder: "Enter your name",
						className: "w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block font-medium mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "inline w-4 h-4 mr-2" }), "Phone Number"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "tel",
						name: "phone",
						value: profile.phone,
						onChange: handleChange,
						placeholder: "Enter your phone number",
						className: "w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block font-medium mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "inline w-4 h-4 mr-2" }), "Village"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						name: "village",
						value: profile.village,
						onChange: handleChange,
						placeholder: "Enter your village",
						className: "w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block font-medium mb-2",
						children: "About Me"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						name: "bio",
						value: profile.bio,
						onChange: handleChange,
						placeholder: "Tell us about yourself",
						rows: 4,
						className: "w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between items-center mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleLogout,
						className: "flex items-center gap-2 px-5 py-3 rounded-lg border border-red-500 text-red-600 hover:bg-red-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), "Logout"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleSave,
						className: "flex items-center gap-2 px-6 py-3 rounded-lg bg-green-700 text-white hover:bg-green-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), "Save Profile"]
					})]
				}),
				saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-green-700 text-center mt-4 font-medium",
					children: "Profile saved successfully!"
				})
			]
		})]
	}) });
}
//#endregion
export { ProfilePage as component };
