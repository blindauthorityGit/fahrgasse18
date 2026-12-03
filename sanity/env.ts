export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
export const sanityConfigured = Boolean(projectId && /^[a-z0-9-]+$/.test(projectId));
export const apiVersion = "2026-11-17";
