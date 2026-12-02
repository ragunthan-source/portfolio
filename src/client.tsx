import { createRoot, hydrateRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { StartClient } from "@tanstack/react-start/client";
import { getRouter } from "./router";
import "./styles.css";

const rootElement = document.getElementById("root");

if (rootElement) {
  const router = getRouter();
  createRoot(rootElement).render(<RouterProvider router={router} />);
} else {
  hydrateRoot(document, <StartClient />);
}
