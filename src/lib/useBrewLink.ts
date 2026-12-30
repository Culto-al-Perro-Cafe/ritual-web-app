import { useSyncExternalStore, useEffect, useState } from "react";
import { parseBrewLink } from "./brew";

const serverSearch = () => "";
// Each navigation loads a new document. URL edits on this page must not reset the form.
export function useBrewLink() {
  const [initial] = useState(() =>
    typeof window === "undefined" ? null : parseBrewLink(location.search),
  );
  return initial;
}

export function ratioText(ratio: number) {
  return String(Number(ratio.toFixed(3)));
}

const change = "brewchange";
function watch(callback: () => void) {
  window.addEventListener(change, callback);
  window.addEventListener("hashchange", callback);
  return () => {
    window.removeEventListener(change, callback);
    window.removeEventListener("hashchange", callback);
  };
}
function currentBrew() {
  const link = parseBrewLink(location.search);
  const anchor = location.hash === "#steps" ? "#steps" : "";
  if (!link || !["aeropress", "v60", "frenchPress"].includes(link.method ?? ""))
    return anchor;
  return (
    "?" +
    new URLSearchParams({
      method: link.method!,
      coffee: link.coffee,
      water: link.water,
      ratio: String(link.ratio),
      field: link.input.field,
      ...(link.capacity ? { capacity: link.capacity } : {}),
    }) +
    anchor
  );
}
export function useBrewSuffix() {
  return useSyncExternalStore(watch, currentBrew, serverSearch);
}
export function useRememberBrew(query: string) {
  useEffect(() => {
    if (!query) return;
    const url = new URL(location.href);
    const params = new URLSearchParams(query);
    for (const key of [
      "method",
      "coffee",
      "water",
      "ratio",
      "field",
      "capacity",
    ]) {
      const value = params.get(key);
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href === location.href) return;
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event(change));
  }, [query]);
}
