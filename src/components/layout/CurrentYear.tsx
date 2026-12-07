"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Server renders nothing (no stale build-time year, no hydration mismatch); the browser shows the current year. */
export default function CurrentYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ""}</>;
}
