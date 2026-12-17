"use client";

import { useSyncExternalStore } from "react";
import {
  getServerSettings,
  getSettings,
  subscribeSettings,
} from "@/lib/settings";

/** The saved app settings; change them with updateSettings from lib/settings. */
export function useSettings() {
  return useSyncExternalStore(subscribeSettings, getSettings, getServerSettings);
}
