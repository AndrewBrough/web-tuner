"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Fired after setUrlParam so every hook reading the URL re-renders. */
const URL_CHANGE = "web-tuner:urlchange";

function subscribe(listener: () => void) {
  window.addEventListener(URL_CHANGE, listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener(URL_CHANGE, listener);
    window.removeEventListener("popstate", listener);
  };
}

/**
 * Reads and writes one query param, e.g. ?tuning=drop-d. Writes replace
 * the history entry, so changing it doesn't fill the back button. On the
 * server (static export) the value is null.
 */
export function useUrlParam(name: string) {
  const value = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name),
    () => null,
  );

  const setValue = useCallback(
    (next: string | null) => {
      const url = new URL(window.location.href);
      if (next === null) url.searchParams.delete(name);
      else url.searchParams.set(name, next);
      window.history.replaceState(null, "", url);
      window.dispatchEvent(new Event(URL_CHANGE));
    },
    [name],
  );

  return [value, setValue] as const;
}
