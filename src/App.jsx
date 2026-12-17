import React, { Component, Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ToastHost from "./components/ToastHost";
import GlobalToast, { showAppToast } from "./components/GlobalToast";
import GlobalFeedback from "./components/GlobalFeedback";
import SkeletonLoader from "./components/SkeletonLoader";

if (typeof window !== "undefined") {
  window.alert = (msg) => showAppToast(msg);
}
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
const CompanyProfilePage = lazy(() => import("./pages/CompanyProfilePage"));
const Profile = lazy(() => import("./pages/Profile"));

function RouteFallback() {
  return <SkeletonLoader cards={3} />;
}

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Something went wrong" };
  }

  componentDidCatch(error) {
    console.error("AppErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>
            Page Load Error
          </h2>
          <p style={{ fontSize: "0.9rem", color: "#64748b", maxWidth: "420px", marginBottom: "16px" }}>
            {this.state.message}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function RequireAuth({ children }) {
  const isLoggedIn = localStorage.getItem("admin_logged_in") === "true" && Boolean(localStorage.getItem("token"));
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function GuestOnlyLogin() {
  const isLoggedIn = localStorage.getItem("admin_logged_in") === "true" && Boolean(localStorage.getItem("token"));
  if (isLoggedIn) {
    return <Navigate to="/companies" replace />;
  }
  return <AdminLogin />;
}

function HomeRoute() {
  const isMobileOrApp =
    typeof window !== "undefined" &&
    (window.innerWidth <= 768 || Boolean(window.ReactNativeWebView));
  if (isMobileOrApp) {
    const isLoggedIn = localStorage.getItem("admin_logged_in") === "true" && Boolean(localStorage.getItem("token"));
    return <Navigate to={isLoggedIn ? "/companies" : "/login"} replace />;
  }
  return <LandingPage />;
}

export default function App() {
  const location = useLocation();
  useEffect(() => {
    if (typeof window !== "undefined" && window.ReactNativeWebView?.postMessage) {
      const raf = window.requestAnimationFrame(() => {
        try {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type: "APP_READY", path: location.pathname }));
        } catch (_) {}
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [location.pathname]);
  const isLiveViewer = /^\/(c|live|catalogues)\//i.test(location.pathname);
  const isCompanyProfile = /^\/company-profile\//i.test(location.pathname);
  const isLoginPage = location.pathname === "/login";
  const isLandingPage = location.pathname === "/";
  const isSelectCategory = location.pathname === "/select-category";
  const hideChrome = isLiveViewer || isCompanyProfile || isLoginPage || isLandingPage || isSelectCategory;

  return (
    <div className={`app-container ${isLiveViewer ? "live-viewer-active" : ""}`} style={isLiveViewer ? { minHeight: "100vh", height: "100vh", overflow: "hidden" } : undefined}>
      <ToastHost />
      {!hideChrome && <Navbar />}
      <AppErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
        {/* Public Digital Live Catalogue & Company Profile Viewers (Accessible to anyone via share link) */}
        <Route path="/c/:id" element={<LiveCatalogueViewer />} />
        <Route path="/live/:id" element={<LiveCatalogueViewer />} />
        <Route path="/catalogues/:id" element={<LiveCatalogueViewer />} />
        <Route path="/company-profile/:id" element={<CompanyProfilePage />} />

        {/* Core Direct Workflow: Landing (desktop) / Login (mobile) -> Companies -> Add Products -> Generate PDF */}
        <Route path="/" element={<HomeRoute />} />
        <Route path="/login" element={<GuestOnlyLogin />} />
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
        <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />

        {/* Storefront views */}
        <Route path="/storefront" element={<Products />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </AppErrorBoundary>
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
          Catalogue Builder Studio • Multi-Company PDF Catalogue Generator
        </footer>
      )}
      <GlobalToast />
      <GlobalFeedback />
    </div>
  );
}
