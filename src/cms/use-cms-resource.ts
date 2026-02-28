"use client";

import { useEffect, useState } from "react";

interface CmsResourceState<T> {
  data: T;
  source: "sanity" | "fallback";
  loading: boolean;
  error: boolean;
}

export function useCmsResource<T>({
  url,
  initialData,
  deps,
  extract,
}: {
  url: string;
  initialData: T;
  deps: ReadonlyArray<string | number | boolean>;
  extract: (payload: unknown) => { data: T; source: "sanity" | "fallback" };
}): CmsResourceState<T> {
  const [data, setData] = useState<T>(initialData);
  const [source, setSource] = useState<"sanity" | "fallback">("fallback");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      setLoading(true);
      setError(false);

      try {
        const response = await fetch(url, {
          method: "GET",
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const payload = (await response.json()) as unknown;
        const result = extract(payload);
        setData(result.data);
        setSource(result.source);
      } catch (fetchError) {
        if ((fetchError as Error).name !== "AbortError") {
          setError(true);
          setSource("fallback");
        }
      } finally {
        setLoading(false);
      }
    }

    run();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, source, loading, error };
}
