import { Routes, Route } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import { lazyPage as page } from "./lib/lazyPage";

const HomePage = page(() => import("./pages/HomePage"));
const AboutPage = page(() => import("./pages/AboutPage"));
const ContactPage = page(() => import("./pages/ContactPage"));
const GestionaliPage = page(() => import("./pages/GestionaliPage"));
const SitiWebPage = page(() => import("./pages/SitiWebPage"));
const SupportPage = page(() => import("./pages/SupportPage"));
const Web3Page = page(() => import("./pages/Web3Page"));
const PortfolioPage = page(() => import("./pages/PortfolioPage"));
const NotFoundPage = page(() => import("./pages/NotFoundPage"));

/** Route table. The Suspense boundary for the lazy pages is in RootLayout. */
export function AppRouter() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contatti" element={<ContactPage />} />
        <Route path="/gestionali" element={<GestionaliPage />} />
        <Route path="/siti-web" element={<SitiWebPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/web3" element={<Web3Page />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
