export const MARKETPLACE_CLERK_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "pk_live_Y2xlcmsubWFya2V0cGxhY2UuZGFyZG9jLmNvJA==";

export const MARKETPLACE_CLERK_PROVIDER_PROPS = {
  __internal_clerkJSUrl: "https://cdn.jsdelivr.net/npm/@clerk/clerk-js@6/dist/clerk.browser.js",
  __internal_clerkUIUrl: "https://cdn.jsdelivr.net/npm/@clerk/ui@1/dist/ui.browser.js",
  afterSignOutUrl: "/sign-in",
  publishableKey: MARKETPLACE_CLERK_PUBLISHABLE_KEY,
} as const;
