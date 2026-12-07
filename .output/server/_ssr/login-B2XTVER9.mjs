import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Lock, i as User, u as ShieldCheck, x as Mail } from "../_libs/lucide-react.mjs";
import { n as PageLayout, t as PageHeader } from "./PageLayout-DsXXs2B9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-B2XTVER9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const API_URL = "https://village-connect-4.onrender.com".replace(/\/$/, "");
	const [loginType, setLoginType] = (0, import_react.useState)("user");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleLogin = async () => {
		if (!email.trim() || !password.trim()) {
			alert("Please enter email and password");
			return;
		}
		try {
			setLoading(true);
			if (loginType === "admin") {
				const response = await fetch(`${API_URL}/api/admin/login`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						email: email.trim(),
						password
					})
				});
				const data = await response.json();
				if (!response.ok) {
					alert(data.message || "Invalid admin email or password");
					return;
				}
				localStorage.removeItem("token");
				localStorage.removeItem("villageConnectProfile");
				localStorage.setItem("adminToken", data.token);
				localStorage.setItem("loggedIn", "true");
				localStorage.setItem("userRole", "admin");
				if (data.admin) localStorage.setItem("villageConnectProfile", JSON.stringify(data.admin));
				window.dispatchEvent(new Event("villageConnectAuthChanged"));
				alert("Admin login successful!");
				navigate({ to: "/admin" });
				return;
			}
			const response = await fetch(`${API_URL}/api/users/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: email.trim(),
					password
				})
			});
			const data = await response.json();
			if (!response.ok) {
				alert(data.message || "Invalid email or password");
				return;
			}
			localStorage.removeItem("adminToken");
			localStorage.setItem("token", data.token);
			localStorage.setItem("loggedIn", "true");
			localStorage.setItem("userRole", "user");
			localStorage.setItem("villageConnectProfile", JSON.stringify(data.user));
			window.dispatchEvent(new Event("villageConnectAuthChanged"));
			alert("Login successful!");
			navigate({ to: "/profile" });
		} catch (error) {
			console.error("Login error:", error);
			alert("Cannot connect to the backend. Please make sure the backend is running.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Village Connect Login",
			subtitle: "Login to access your account"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-2xl bg-white p-6 shadow-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setLoginType("user");
							setEmail("");
							setPassword("");
						},
						className: loginType === "user" ? "rounded-lg border bg-green-700 p-4 text-white" : "rounded-lg border bg-white p-4 text-gray-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "mx-auto mb-1 h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: "User"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setLoginType("admin");
							setEmail("");
							setPassword("");
						},
						className: loginType === "admin" ? "rounded-lg border bg-green-700 p-4 text-white" : "rounded-lg border bg-white p-4 text-gray-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mx-auto mb-1 h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: "Admin"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "login-email",
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mr-2 inline h-4 w-4" }), loginType === "admin" ? "Admin Email" : "Email"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "login-email",
						type: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: loginType === "admin" ? "Enter admin email" : "Enter your email",
						autoComplete: "email",
						className: "w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "login-password",
						className: "mb-2 block font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-2 inline h-4 w-4" }), "Password"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "login-password",
						type: "password",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "Enter password",
						autoComplete: "current-password",
						onKeyDown: (e) => {
							if (e.key === "Enter") handleLogin();
						},
						className: "w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleLogin,
					disabled: loading,
					className: "w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50",
					children: loading ? "Logging in..." : `Login as ${loginType === "admin" ? "Admin" : "User"}`
				}),
				loginType === "user" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 text-center text-gray-500",
					children: [
						"New user?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "font-semibold text-green-700 hover:underline",
							onClick: () => navigate({ to: "/register" }),
							children: "Create an account"
						})
					]
				}),
				loginType === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-center text-sm text-gray-500",
					children: "Admin access is restricted to authorized administrators."
				})
			]
		})]
	}) });
}
//#endregion
export { LoginPage as component };
