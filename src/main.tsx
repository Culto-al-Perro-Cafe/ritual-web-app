import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { initPostHog } from "./lib/posthog";

initPostHog();

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (!document.getElementById("brew-loading")?.hidden) {
  // A custom brew must use the URL on its first render, not the static defaults.
  root.replaceChildren();
  createRoot(root).render(app);
} else if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
