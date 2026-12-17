export const API_DOMAIN = "ovaso.onrender.com";
export const API_BASE = `https://${API_DOMAIN}`;

// Paywall switch. Off by default: /credibility is open to every signed-in
// user and all pricing / upgrade UI is hidden. Set VITE_PAYWALL_ENABLED=true
// to bring the paid plans back.
export const PAYWALL_ENABLED = import.meta.env.VITE_PAYWALL_ENABLED === "true";
