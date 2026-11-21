import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Lock, a as UserPlus, b as MapPin, g as Phone, i as User, x as Mail } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-DFIe9bzL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RegisterPage() {
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [village, setVillage] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleRegister = async (e) => {
		e.preventDefault();
		if (!name.trim() || !email.trim() || !phone.trim() || !village.trim() || !password || !confirmPassword) {
			alert("Please fill all the fields.");
			return;
		}
		if (password !== confirmPassword) {
			alert("Passwords do not match.");
			return;
		}
		if (phone.trim().length < 10) {
			alert("Please enter a valid phone number.");
			return;
		}
		if (password.length < 6) {
			alert("Password must contain at least 6 characters.");
			return;
		}
		try {
			setLoading(true);
			const response = await fetch("http://localhost:5000/api/users/register", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: name.trim(),
					email: email.trim().toLowerCase(),
					phone: phone.trim(),
					village: village.trim(),
					password
				})
			});
			const data = await response.json();
			if (!response.ok) {
				alert(data.message || "Registration failed. Please try again.");
				return;
			}
			localStorage.setItem("token", data.token);
			localStorage.setItem("loggedIn", "true");
			localStorage.setItem("userRole", "user");
			localStorage.setItem("villageConnectProfile", JSON.stringify(data.user));
			localStorage.setItem("villageConnectUser", JSON.stringify({
				name: data.user.name,
				email: data.user.email,
				phone: data.user.phone,
				village: data.user.village
			}));
			window.dispatchEvent(new Event("villageConnectAuthChanged"));
			alert("Registration successful!");
			navigate({ to: "/profile" });
		} catch (error) {
			console.error("Registration error:", error);
			alert("Cannot connect to the backend. Please make sure the backend is running.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Create Account",
			subtitle: "Register to find and share resources in your village."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleRegister,
			className: "mt-6 rounded-2xl bg-card p-6 shadow-md sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "mr-2 inline h-4 w-4" }), "Full Name"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Enter your full name",
						className: "w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mr-2 inline h-4 w-4" }), "Email"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "Enter your email",
						className: "w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mr-2 inline h-4 w-4" }), "Phone Number"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "tel",
						value: phone,
						onChange: (e) => setPhone(e.target.value),
						placeholder: "Enter your phone number",
						className: "w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mr-2 inline h-4 w-4" }), "Village"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: village,
						onChange: (e) => setVillage(e.target.value),
						placeholder: "Enter your village",
						className: "w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-2 inline h-4 w-4" }), "Password"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "Create a password",
						className: "w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-2 inline h-4 w-4" }), "Confirm Password"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						value: confirmPassword,
						onChange: (e) => setConfirmPassword(e.target.value),
						placeholder: "Confirm your password",
						className: "w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: loading,
					className: "flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-5 w-5" }), loading ? "Creating Account..." : "Create Account"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 text-center text-sm text-muted-foreground",
					children: [
						"Already have an account?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => navigate({ to: "/login" }),
							className: "font-semibold text-primary hover:underline",
							children: "Login"
						})
					]
				})
			]
		})]
	}) });
}
//#endregion
export { RegisterPage as component };
