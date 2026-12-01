import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ToastHost from "./components/ToastHost";
import AdminLogin from "./pages/AdminLogin";
import LandingPage from "./pages/LandingPage";
import SelectCategory from "./pages/SelectCategory";
import CompanyManager from "./pages/CompanyManager";
import NotFound from "./pages/NotFound";

const CompanyCatalogueManager = lazy(() => import("./pages/CompanyCatalogueManager"));
const PdfCatalogueGenerator = lazy(() => import("./pages/PdfCatalogueGenerator"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CatalogueWorkspace = lazy(() => import("./pages/CatalogueWorkspace"));
const BulkImportHub = lazy(() => import("./pages/BulkImportHub"));
const ExportPublishingCenter = lazy(() => import("./pages/ExportPublishingCenter"));
const BrandKitSettings = lazy(() => import("./pages/BrandKitSettings"));
const AiProductStudio = lazy(() => import("./pages/AiProductStudio"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const LiveCatalogueViewer = lazy(() => import("./pages/LiveCatalogueViewer"));

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        color: "var(--text-secondary)",
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "3px solid var(--border-subtle)",
          borderTopColor: "var(--primary)",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>Loading workspace...</span>
    </div>
  );
}

function RequireAuth({ children }) {
  const isLoggedIn = localStorage.getItem("admin_logged_in") === "true";
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function HomeRoute() {
  const isMobileOrApp =
    typeof window !== "undefined" &&
    (window.innerWidth <= 768 || Boolean(window.ReactNativeWebView));
  if (isMobileOrApp) {
    const isLoggedIn = localStorage.getItem("admin_logged_in") === "true";
    return <Navigate to={isLoggedIn ? "/companies" : "/login"} replace />;
  }
  return <LandingPage />;
}

export default function App() {
  const location = useLocation();
  const isLiveViewer = /^\/(c|live|catalogues)\//i.test(location.pathname);
  const isLoginPage = location.pathname === "/login";
  const isLandingPage = location.pathname === "/";
  const isSelectCategory = location.pathname === "/select-category";
  const hideChrome = isLiveViewer || isLoginPage || isLandingPage || isSelectCategory;

  return (
    <div className={`app-container ${isLiveViewer ? "live-viewer-active" : ""}`} style={isLiveViewer ? { minHeight: "100vh", height: "100vh", overflow: "hidden" } : undefined}>
      <ToastHost />
      {!hideChrome && <Navbar />}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
        {/* Public Digital Live Catalogue Viewer (Accessible to anyone via share link) */}
        <Route path="/c/:id" element={<LiveCatalogueViewer />} />
        <Route path="/live/:id" element={<LiveCatalogueViewer />} />
        <Route path="/catalogues/:id" element={<LiveCatalogueViewer />} />

        {/* Core Direct Workflow: Landing (desktop) / Login (mobile) -> Companies -> Add Products -> Generate PDF */}
        <Route path="/" element={<HomeRoute />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/select-category" element={<RequireAuth><SelectCategory /></RequireAuth>} />
        <Route path="/companies" element={<RequireAuth><CompanyManager /></RequireAuth>} />
        <Route path="/companies/:companyId/catalogue" element={<RequireAuth><CompanyCatalogueManager /></RequireAuth>} />
        <Route path="/ai-studio" element={<RequireAuth><AiProductStudio /></RequireAuth>} />
        <Route path="/studio" element={<RequireAuth><AiProductStudio /></RequireAuth>} />
        <Route path="/photo-studio" element={<RequireAuth><AiProductStudio /></RequireAuth>} />
        <Route path="/pdf-generator" element={<RequireAuth><PdfCatalogueGenerator /></RequireAuth>} />
        <Route path="/pdf-catalogues" element={<RequireAuth><PdfCatalogueGenerator /></RequireAuth>} />
        <Route path="/pdf" element={<RequireAuth><PdfCatalogueGenerator /></RequireAuth>} />

        {/* Studio Utilities */}
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/catalogue" element={<RequireAuth><CatalogueWorkspace /></RequireAuth>} />
        <Route path="/bulk-import" element={<RequireAuth><BulkImportHub /></RequireAuth>} />
        <Route path="/export-center" element={<RequireAuth><ExportPublishingCenter /></RequireAuth>} />
        <Route path="/brand-kit" element={<RequireAuth><BrandKitSettings /></RequireAuth>} />

        {/* Storefront views */}
        <Route path="/storefront" element={<Products />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!hideChrome && (
        <footer
          className="no-print hide-on-mobile"
          style={{
            borderTop: "1px solid var(--border-subtle)",
            padding: "1.25rem 2rem",
            textAlign: "center",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
            background: "var(--bg-glass)",
          }}
        >
          Catalogue Builder Studio • Multi-Company PDF Catalogue Generator • MongoDB Atlas Connected
        </footer>
      )}
    </div>
  );
}
