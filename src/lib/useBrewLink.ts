import { useSyncExternalStore } from "react";
import { parseBrewLink } from "./brew";

const subscribe = () => () => {};
const browserSearch = () => window.location.search;
const serverSearch = () => "";

// Pages navigate with standard links. Read the query after static HTML hydration.
export function useBrewLink() {
  const search = useSyncExternalStore(subscribe, browserSearch, serverSearch);
  return parseBrewLink(search);
}

export function ratioText(ratio: number) {
  return String(Number(ratio.toFixed(3)));
}
