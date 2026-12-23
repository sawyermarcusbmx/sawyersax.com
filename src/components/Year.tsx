"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** The page is built once, so the visitor's browser corrects the year after New Year. */
export function Year({ built }: { built: number }) {
  return useSyncExternalStore(never, () => new Date().getFullYear(), () => built);
}
