"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "greengain_client_id";

/**
 * Returns a stable anonymous id for this browser, used to scope favorites and
 * saved recipes in the database without requiring a login. The id is created
 * on first use and persisted in localStorage. It is `null` until mounted, which
 * also avoids server/client hydration mismatches.
 */
export function useClientId(): string | null {
  const [clientId, setClientId] = useState<string | null>(null);

  useEffect(() => {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `gg_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(STORAGE_KEY, id);
    }
    // Intentionally resolved on mount: localStorage is unavailable during SSR,
    // so we start as `null` and set the id once on the client.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setClientId(id);
  }, []);

  return clientId;
}
