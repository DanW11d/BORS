const SANITY_PROJECT_ID =
  process.env.SANITY_PROJECT_ID ?? process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const SANITY_DATASET =
  process.env.SANITY_DATASET ?? process.env.NEXT_PUBLIC_SANITY_DATASET ?? "";
const SANITY_API_VERSION =
  process.env.SANITY_API_VERSION ??
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ??
  "2025-01-01";
const SANITY_READ_TOKEN = process.env.SANITY_API_READ_TOKEN;

export const sanityEnv = {
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  readToken: SANITY_READ_TOKEN,
};

export function isSanityConfigured(): boolean {
  return Boolean(sanityEnv.projectId && sanityEnv.dataset);
}
