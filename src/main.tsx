import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "./index.css";
import { AppRouter } from "./router.tsx";
import { LanguageProvider } from "./contexts/LanguageContext.tsx";
import { ThemeProvider } from "./contexts/ThemeContext.tsx";
import { installChunkReload } from "./lib/chunkReload.ts";
import { RouteErrorBoundary } from "./layouts/RouteErrorBoundary.tsx";
import { SITE } from "./config/site.ts";

installChunkReload();

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root element");

/**
 * Shown when something outside the routed page fails (header, footer, a
 * provider). No component of the site is used here, since one of them is
 * what broke: the name and the email address are enough to get in touch.
 */
const lastResort = (
  <p role="alert" style={{ padding: "2rem" }}>
    {SITE.name}: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
  </p>
);

createRoot(root).render(
  <StrictMode>
    <RouteErrorBoundary renderFallback={() => lastResort}>
      <ThemeProvider>
        <LanguageProvider>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </LanguageProvider>
      </ThemeProvider>
    </RouteErrorBoundary>
  </StrictMode>,
);
