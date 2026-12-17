"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/**
 * False in the server-rendered HTML and during hydration, true once the
 * client has taken over. Use it to hold back UI that depends on browser-only
 * state (URL, localStorage) so the static HTML doesn't flash a default.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
}
