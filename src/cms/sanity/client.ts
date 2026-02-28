import "server-only";
import { createClient } from "@sanity/client";
import { isSanityConfigured, sanityEnv } from "@/cms/sanity/env";

export const sanityClient = isSanityConfigured()
  ? createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: !sanityEnv.readToken,
      token: sanityEnv.readToken,
      perspective: "published",
    })
  : null;
