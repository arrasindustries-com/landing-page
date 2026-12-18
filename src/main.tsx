import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-sans-3";
import "./index.css";
import { AppRouter } from "./router.tsx";
import { LanguageProvider } from "./contexts/LanguageContext.tsx";
import { ThemeProvider } from "./contexts/ThemeContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  </StrictMode>,
);

// The prerendered fallback <h1> exists only for crawlers that do not run
// JavaScript. Once React renders the page's own <h1>, drop it so assistive
// technology does not announce two top-level headings.
document.getElementById("seo-fallback-h1")?.remove();
