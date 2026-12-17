import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  ShieldCheck,
  Award,
  Share2,
  Check,
  Package,
  Printer,
  CheckCircle2,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { fetchCompanyById, fetchCatalogueProducts, updateCompanyProfile } from "../services/api";

function detectCategoryFamily(company) {
  const txt = `${company?.odopProduct || ""} ${company?.industry || ""} ${company?.name || ""}`.toLowerCase();
  if (txt.includes("garlic") || txt.includes("lahsun") || txt.includes("agro")) return "garlic";
  if (txt.includes("sandstone") || txt.includes("sand stone") || txt.includes("dholpur") || txt.includes("jodhpur")) return "sandstone";
  if (txt.includes("kota stone") || txt.includes("kotastone") || txt.includes("limestone") || txt.includes("granite")) return "kotastone";
  if (txt.includes("kota doria") || txt.includes("saree") || txt.includes("handloom") || txt.includes("kaithun") || txt.includes("fabric")) return "kotadoria";
  return "general";
}

function buildOnePagerContent(company, fam, products) {
  const name = company?.name || "Company";
  const district = company?.district || "";
  const state = company?.state || "";
  const location = [district, state && !district.toLowerCase().includes(state.toLowerCase()) ? state : ""]
    .filter(Boolean)
    .join(", ");
  const industry = company?.industry || company?.odopProduct || "Manufacturing & Wholesale";
  const enterpriseType = company?.enterpriseType || "Certified Enterprise";
  const tagline = company?.tagline || "";
  const wholesale = company?.wholesaleTerms || "";

  const categoryProfiles = {
    kotadoria: {
      badge: "Handloom & Saree Manufacturer",
      mission: tagline || "Traditional Kota Doria khat bunai aur saaf finishing ko seedha karigar se retail aur wholesale buyers tak pahunchana.",
      overview: `${name}${location ? ` (${location})` : ""} ek bharosemand ${enterpriseType} hai jo ${industry} ke kshetra mein kaam karti hai. Kapde ki bunai se lekar zari border aur final packing tak har kaam karigaron ki nigrani mein pura hota hai, jisse har design apna rehta hai aur grahakon ko seedha manufacturer rate par variety milti hai.`,
      bullets: [
        "Authentic Kota Doria square khat weave aur breathable cotton-silk blend",
        "Har hafte naye festive, bridal aur daily-wear saree designs",
        "Direct weaver & manufacturer pricing — retail aur bulk wholesale dono ke liye",
        wholesale || "Pan-India surakshit aur samay par dispatch",
      ],
    },
    kotastone: {
      badge: "Architectural Limestone & Quarry Supplier",
      mission: tagline || "Ek-samaan motai aur saaf machine cutting ke saath asli mazboot Kota Stone seedha quarry se supply karna.",
      overview: `${name}${location ? ` (${location})` : ""} ek pramanit ${enterpriseType} hai jo ${industry} ke antargat calibrated natural limestone slabs aur tiles supply karti hai. Hamari pehchaan garmiyon mein thanda rehne wala, kam phisalne wala aur bhari commercial usage ke liye tikau asli patthar hai.`,
      bullets: [
        "Mirror polish, honed, aur rough anti-skid surface finishes",
        "Machine-calibrated uniform thickness aur saaf edge cutting",
        "Ghar, hotel, hospital, school aur factory flooring ke liye upyukt",
        wholesale || "Direct quarry & factory wholesale dispatch across India",
      ],
    },
    sandstone: {
      badge: "Natural Sandstone & Facade Supplier",
      mission: tagline || "Har mausam mein tikau qudrati sandstone slabs aur carved stone work seedha quarry se pahunchana.",
      overview: `${name}${location ? ` (${location})` : ""} ek bharosemand ${enterpriseType} hai jo ${industry} mein natural sandstone paving, wall cladding aur architectural stonework taiyaar karti hai. Hamara patthar dhoop, baarish aur thand mein saalon tak apni chamak aur mazbooti banaye rakhta hai.`,
      bullets: [
        "Sandblasted, shotblasted, honed aur tumbled natural finishes",
        "Garden pathways, pool surrounds, elevation aur heritage projects ke liye ideal",
        "Uniform sizing aur export-grade crate packing",
        wholesale || "Custom sizing aur pan-India / export dispatch",
      ],
    },
    garlic: {
      badge: "Agro Produce & Grade-A Garlic Supplier",
      mission: tagline || "Dhoop mein sukhaaya hua taza Grade-A lahsun bina milawat seedha kisan aur mandi se supply karna.",
      overview: `${name}${location ? ` (${location})` : ""} ek pramanit ${enterpriseType} hai jo ${industry} ke antargat saaf chhilke wala, tez sugandh aur lambe samay tak tikne wala Grade-A lahsun thok mandi vyapar aur food processing ke liye supply karti hai.`,
      bullets: [
        "100% sun-cured, graded (Jumbo, A+, Medium) aur saaf chhantayi kiya maal",
        "High natural allicin aur lambe samay tak storage life",
        "5kg, 10kg, 20kg aur 50kg leno jaali bags aur export cartons mein packing",
        wholesale || "Seedha mandi rate par bulk supply aur samay par dispatch",
      ],
    },
    general: {
      badge: industry,
      mission: tagline || "Behtareen quality ke products aur bharosemand wholesale service seedha manufacturer se pradaan karna.",
      overview: `${name}${location ? ` (${location})` : ""} ek vishwasniya ${enterpriseType} hai jo ${industry} ke kshetra mein quality products aur direct B2B/wholesale supply pradaan karti hai. Har product ko sakht quality check aur saaf finishing ke saath taiyaar kiya jaata hai.`,
      bullets: [
        "Verified quality benchmarks aur consistent finishing",
        "Direct manufacturer aur wholesale trade pricing",
        "Regular stock availability aur naye collections",
        wholesale || "Pure Bharat mein samay par surakshit dispatch",
      ],
    },
  };

  const base = categoryProfiles[fam] || categoryProfiles.general;
  const productNames = (products || []).slice(0, 4).map((p) => p.name).filter(Boolean);

  return {
    ...base,
    location,
    productSummary: productNames.length > 0
      ? `Hamare pramukh products mein ${productNames.join(", ")} shamil hain.`
      : `${name} apni ${industry} range mein chuni hui quality aur bharosemand supply pradaan karti hai.`,
  };
}

export default function CompanyProfilePage() {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [isEditingOverview, setIsEditingOverview] = useState(false);
  const [overviewDraft, setOverviewDraft] = useState("");
  const [savingOverview, setSavingOverview] = useState(false);
  const canEdit = typeof window !== "undefined" && Boolean(localStorage.getItem("token"));

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const [compRes, prodRes] = await Promise.all([
          fetchCompanyById(id),
          fetchCatalogueProducts({ companyId: id, limit: 8 }).catch(() => ({ data: { products: [] } })),
        ]);
        if (!active) return;
        setCompany(compRes?.data || null);
        const list = prodRes?.data?.products || [];
        setProducts(Array.isArray(list) ? list : []);
      } catch (err) {
        if (!active) return;
        setError(err?.response?.data?.message || "Company profile not found");
      } finally {
        if (active) setLoading(false);
      }
    };
    if (id) load();
    return () => {
      active = false;
    };
  }, [id]);

  const fam = useMemo(() => detectCategoryFamily(company), [company]);
  const copy = useMemo(() => (company ? buildOnePagerContent(company, fam, products) : null), [company, fam, products]);

  useEffect(() => {
    if (company?.name) {
      document.title = `${company.name} — Digital Company Profile`;
    }
  }, [company?.name]);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc", color: "#475569", fontFamily: "system-ui, sans-serif" }}>
        Loading digital company profile...
      </div>
    );
  }

  if (error || !company) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f8fafc", color: "#0f172a", padding: "24px", textAlign: "center" }}>
        <Building2 size={44} color="#94a3b8" />
        <h2 style={{ marginTop: "12px", fontSize: "1.25rem", fontWeight: 800 }}>Company Profile Not Found</h2>
        <p style={{ color: "#64748b", marginTop: "6px" }}>{error || "Yeh digital profile link uplabdh nahi hai."}</p>
      </div>
    );
  }

  const primary = "#1b4332";
  const secondary = "#0e2218";
  const accent = "#10b981";
  const gold = "#c5a059";
  const phone = company.contact?.phone || (company.whatsappNumber !== "+91 94600 77112" ? company.whatsappNumber : "") || "";
  const cleanDigits = phone.replace(/\D/g, "");
  const waDigits = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
  const waHref = (company.qrLinks?.whatsapp && !company.qrLinks.whatsapp.includes("919066804666"))
    ? company.qrLinks.whatsapp
    : (waDigits ? `https://wa.me/${waDigits}` : "");
  const mapHref = company.qrLinks?.location || (company.contact?.address ? `https://maps.google.com/?q=${encodeURIComponent(`${company.name} ${company.contact.address}`)}` : "");
  const instaHref = company.qrLinks?.instagram || "";
  const customHref = company.qrLinks?.custom || "";
  const customLabel = company.qrLinks?.customLabel || "View Link";
  const profileUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(profileUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  const handleSaveOverview = async () => {
    if (!company?._id) return;
    setSavingOverview(true);
    try {
      const nextText = overviewDraft.trim();
      await updateCompanyProfile(company._id, { description: nextText });
      setCompany((prev) => ({ ...prev, description: nextText }));
      setIsEditingOverview(false);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to update Company Overview");
    } finally {
      setSavingOverview(false);
    }
  };

  return (
    <div
      className="cp-page"
      style={{
        minHeight: "100vh",
        backgroundColor: "#eef5f0",
        backgroundImage:
          "radial-gradient(at 10% 8%, rgba(27, 67, 50, 0.14) 0px, transparent 50%), radial-gradient(at 92% 14%, rgba(197, 160, 89, 0.16) 0px, transparent 45%), radial-gradient(at 50% 92%, rgba(16, 185, 129, 0.10) 0px, transparent 55%), linear-gradient(180deg, #f2f7f3 0%, #e6efe8 100%)",
        fontFamily: "var(--font-sans, system-ui, -apple-system, sans-serif)",
        color: "#0f2419",
      }}
    >
      <style>{`
        .cp-page { padding: 12px 10px 24px; overflow-x: hidden; }
        .cp-wrap { max-width: 860px; margin: 0 auto; display: block; width: 100%; }
        .cp-hero { padding: 20px 16px; color: #ffffff; position: relative; }
        .cp-hero-title { margin: 0; font-size: 1.45rem; font-weight: 800; line-height: 1.18; color: #ffffff; font-family: var(--font-display, Georgia, serif); word-break: break-word; }
        .cp-card-body { padding: 16px; }
        .cp-products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }
        .cp-details-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
        .cp-break { word-break: break-word; overflow-wrap: anywhere; }
        @media (min-width: 640px) {
          .cp-page { padding: 24px 18px 32px; }
          .cp-hero { padding: 28px 26px; }
          .cp-hero-title { font-size: 1.9rem; }
          .cp-card-body { padding: 20px 26px; }
          .cp-products-grid { grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; }
          .cp-details-grid { grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
        }
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
          .no-print { display: none !important; }
          body, .cp-page { background: #ffffff !important; padding: 0 !important; }
          .cp-wrap { max-width: 100% !important; gap: 10px !important; }
          .cp-hero { background: #1b4332 !important; color: #ffffff !important; }
          .cp-products-grid > div { break-inside: avoid; page-break-inside: avoid; }
        }
      `}</style>
      <div className="cp-wrap" style={{ background: "#ffffff", borderRadius: "18px", overflow: "hidden", boxShadow: "0 14px 36px rgba(15,23,42,0.08)", border: "1px solid #d5e2d9" }}>
        {/* 1. THE BASICS: Brand Header, Logo, Name & Mission Statement */}
        <div>
          <div className="cp-hero" style={{ background: `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              {company.logoUrl ? (
                <img
                  src={company.logoUrl}
                  alt={company.name}
                  style={{ width: "68px", height: "68px", borderRadius: "14px", objectFit: "cover", border: "2px solid rgba(255,255,255,0.45)", background: "#fff", boxShadow: "0 6px 18px rgba(0,0,0,0.2)", flexShrink: 0 }}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              ) : (
                <div style={{ width: "68px", height: "68px", borderRadius: "14px", background: "rgba(255,255,255,0.16)", border: "2px solid rgba(255,255,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.65rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-display, Georgia, serif)", flexShrink: 0 }}>
                  {(company.name || "C")[0].toUpperCase()}
                </div>
              )}
              <div style={{ flex: 1, minWidth: "180px" }}>
                <span style={{ display: "inline-block", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", padding: "4px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.18)", color: "#ffffff", marginBottom: "6px" }}>
                  {copy.badge}
                </span>
                <h1 className="cp-hero-title">{company.name}</h1>
                {company.tagline && (
                  <p style={{ margin: "6px 0 0", fontSize: "0.92rem", color: "rgba(255,255,255,0.9)" }}>{company.tagline}</p>
                )}
              </div>
              <div className="no-print" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  style={{ padding: "8px 13px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.14)", color: "#fff", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  {copied ? <Check size={15} /> : <Share2 size={15} />}
                  {copied ? "Copied" : "Share"}
                </button>
                <button
                  type="button"
                  className="hide-on-mobile"
                  onClick={() => window.print()}
                  style={{ padding: "8px 13px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.14)", color: "#fff", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  <Printer size={15} /> Print / PDF
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "16px", fontSize: "0.82rem", opacity: 0.92 }}>
              {copy.location && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <MapPin size={14} /> {copy.location}
                </span>
              )}
              {company.enterpriseType && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <ShieldCheck size={14} /> {company.enterpriseType}
                </span>
              )}
              {company.giTagNumber && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <Award size={14} /> {company.giTagNumber}
                </span>
              )}
            </div>
          </div>

          {/* Quick Highlights Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1px", background: "var(--border-subtle, #e2e8f0)", borderBottom: "1px solid var(--border-subtle, #e2e8f0)" }}>
            <div style={{ background: "var(--bg-surface-elevated, #f8fafc)", padding: "12px 16px" }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Specialty</div>
              <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--text-primary, #0f172a)", marginTop: "2px" }}>{company.odopProduct || company.industry || "Verified"}</div>
            </div>
            <div style={{ background: "var(--bg-surface-elevated, #f8fafc)", padding: "12px 16px" }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Location</div>
              <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--text-primary, #0f172a)", marginTop: "2px" }}>{copy.location || "India"}</div>
            </div>
            <div style={{ background: "var(--bg-surface-elevated, #f8fafc)", padding: "12px 16px" }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Catalogued</div>
              <div style={{ fontSize: "0.86rem", fontWeight: 700, color: primary, marginTop: "2px" }}>{products.length > 0 ? `${products.length}+ Designs` : "Active Profile"}</div>
            </div>
            <div style={{ background: "var(--bg-surface-elevated, #f8fafc)", padding: "12px 16px" }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>Status</div>
              <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "#059669", marginTop: "2px" }}>{company.legal?.gstNumber ? "GST Verified" : "Verified Seller"}</div>
            </div>
          </div>

          {/* Mission & Overview */}
          <div className="cp-card-body" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ padding: "14px 18px", borderRadius: "12px", background: "var(--bg-surface-elevated, #f8fafc)", borderLeft: `4px solid ${accent}` }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 800, color: primary, textTransform: "uppercase", letterSpacing: "0.07em" }}>
                Mission Statement
              </div>
              <p style={{ margin: "4px 0 0", fontSize: "0.96rem", fontWeight: 600, lineHeight: 1.6, color: "var(--text-primary, #0f172a)" }}>
                {copy.mission}
              </p>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
                <h2 style={{ margin: 0, fontSize: "1.12rem", fontWeight: 800, color: primary, fontFamily: "var(--font-display, Georgia, serif)" }}>
                  Company Overview
                </h2>
                {canEdit && !isEditingOverview && (
                  <button
                    type="button"
                    className="no-print"
                    onClick={() => {
                      setOverviewDraft(copy.overview || "");
                      setIsEditingOverview(true);
                    }}
                    style={{ padding: "5px 11px", borderRadius: "8px", border: `1px solid ${primary}40`, background: `${primary}10`, color: primary, fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px" }}
                  >
                    <Edit2 size={13} /> Edit Overview
                  </button>
                )}
              </div>

              {isEditingOverview ? (
                <div className="no-print" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <textarea
                    rows={5}
                    value={overviewDraft}
                    onChange={(e) => setOverviewDraft(e.target.value)}
                    placeholder="Apni company ke baare mein likhein (history, craftsmanship, quality, values)..."
                    style={{ width: "100%", padding: "12px", borderRadius: "10px", border: `1.5px solid ${primary}55`, fontSize: "0.94rem", lineHeight: 1.65, fontFamily: "inherit", color: "#0f2419", background: "#ffffff", boxSizing: "border-box", resize: "vertical" }}
                  />
                  <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => setIsEditingOverview(false)}
                      disabled={savingOverview}
                      style={{ padding: "8px 14px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#ffffff", color: "#475569", fontSize: "0.84rem", fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px" }}
                    >
                      <X size={14} /> Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveOverview}
                      disabled={savingOverview}
                      style={{ padding: "8px 16px", borderRadius: "8px", border: "none", background: primary, color: "#ffffff", fontSize: "0.84rem", fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px", opacity: savingOverview ? 0.7 : 1 }}
                    >
                      <Save size={14} /> {savingOverview ? "Saving..." : "Save Overview"}
                    </button>
                  </div>
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.75, color: "var(--text-secondary, #334155)", whiteSpace: "pre-line" }}>
                  {copy.overview || (canEdit ? "Abhi koi Company Overview nahi likha gaya hai. Add karne ke liye 'Edit Overview' par click karein." : "")}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 2. PRODUCTS & SERVICES HIGHLIGHTS */}
        <div className="cp-card-body" style={{ borderTop: "1px solid #e2ebe4" }}>
          <h2 style={{ margin: "0 0 8px", fontSize: "1.12rem", fontWeight: 800, color: primary, fontFamily: "var(--font-display, Georgia, serif)", display: "flex", alignItems: "center", gap: "8px" }}>
            <Package size={18} /> Products &amp; Offerings
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "0.94rem", lineHeight: 1.65, color: "var(--text-secondary, #334155)" }}>
            {copy.productSummary}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "8px", marginBottom: products.length > 0 ? "16px" : 0 }}>
            {copy.bullets.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.88rem", color: "#1e293b", lineHeight: 1.45 }}>
                <CheckCircle2 size={16} color={accent} style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{b}</span>
              </div>
            ))}
          </div>

          {products.length > 0 && (
            <div className="cp-products-grid" style={{ paddingTop: "12px", borderTop: "1px solid #e2e8f0" }}>
              {products.map((p) => {
                const img = p.image || (Array.isArray(p.images) && (typeof p.images[0] === "string" ? p.images[0] : p.images[0]?.url)) || "";
                const displayPrice = p.mrp || p.price;
                return (
                  <div key={p._id} style={{ border: "1px solid var(--border-subtle, #e2e8f0)", borderRadius: "12px", overflow: "hidden", background: "var(--bg-surface-elevated, #f8fafc)", boxShadow: "0 2px 10px rgba(15,23,42,0.04)" }}>
                    {img && (
                      <img src={img} alt={p.name} style={{ width: "100%", height: "148px", objectFit: "cover", display: "block" }} />
                    )}
                    <div style={{ padding: "10px 12px" }}>
                      <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--text-primary, #0f172a)", lineHeight: 1.35 }}>{p.name}</div>
                      {displayPrice && (
                        <div style={{ display: "inline-block", fontSize: "0.78rem", fontWeight: 700, color: primary, background: `${primary}14`, padding: "3px 8px", borderRadius: "999px", marginTop: "6px" }}>
                          ₹{Number(displayPrice).toLocaleString("en-IN")}{p.unit ? ` / ${p.unit}` : ""}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. CREDENTIALS, REGISTRATIONS & TRADE DETAILS */}
        <div className="cp-card-body" style={{ borderTop: "1px solid #e2ebe4" }}>
          <h2 style={{ margin: "0 0 14px", fontSize: "1.12rem", fontWeight: 800, color: primary, fontFamily: "var(--font-display, Georgia, serif)", display: "flex", alignItems: "center", gap: "8px" }}>
            <Award size={18} /> Credentials, Registrations &amp; Trade Details
          </h2>
          <div className="cp-details-grid">
            <div>
              <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Company Name</div>
              <div style={{ fontSize: "0.9rem", fontWeight: 700, marginTop: "3px", color: "#0f172a" }}>{company.name}</div>
            </div>
            {(company.odopProduct || company.industry) && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Category / Specialty</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>
                  {[company.odopProduct, company.industry].filter(Boolean).join(" · ")}
                </div>
              </div>
            )}
            {company.enterpriseType && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Enterprise Type</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{company.enterpriseType}</div>
              </div>
            )}
            {products.length > 0 && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Catalogued Designs</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, marginTop: "3px", color: primary }}>{products.length}+ Active Products</div>
              </div>
            )}
            {company.legal?.gstNumber && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>GST Number</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{company.legal.gstNumber}</div>
              </div>
            )}
            {company.legal?.taxId && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>PAN / Tax ID</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{company.legal.taxId}</div>
              </div>
            )}
            {company.udyamNumber && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Udyam Registration</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{company.udyamNumber}</div>
              </div>
            )}
            {company.giTagNumber && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>GI Tag Registration</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{company.giTagNumber}</div>
              </div>
            )}
            {company.legal?.currency && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Currency</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{company.legal.currency}</div>
              </div>
            )}
          </div>
          {company.wholesaleTerms && (
            <div style={{ marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Wholesale &amp; Trade Terms</div>
              <div style={{ fontSize: "0.9rem", lineHeight: 1.6, marginTop: "4px", color: "#334155" }}>{company.wholesaleTerms}</div>
            </div>
          )}
        </div>

        {/* 4. CONTACT INFORMATION & CALL TO ACTION */}
        <div className="cp-card-body" style={{ borderTop: "1px solid #e2ebe4" }}>
          <h2 style={{ margin: "0 0 14px", fontSize: "1.12rem", fontWeight: 800, color: primary, fontFamily: "var(--font-display, Georgia, serif)" }}>
            Contact Information &amp; Direct Connect
          </h2>
          <div className="cp-details-grid cp-break" style={{ marginBottom: "16px" }}>
            {phone && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Phone / WhatsApp Helpline</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>{phone}</div>
              </div>
            )}
            {company.contact?.email && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Official Email</div>
                <a href={`mailto:${company.contact.email}`} style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", display: "inline-flex", alignItems: "center", gap: "6px", color: primary, textDecoration: "none" }}>
                  <Mail size={14} /> {company.contact.email}
                </a>
              </div>
            )}
            {company.contact?.website && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Website URL</div>
                <a href={company.contact.website.startsWith("http") ? company.contact.website : `https://${company.contact.website}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", display: "inline-flex", alignItems: "center", gap: "6px", color: primary, textDecoration: "none" }}>
                  <Globe size={14} /> {company.contact.website}
                </a>
              </div>
            )}
            {(company.contact?.address || copy.location) && (
              <div>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Physical / Factory Address</div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "3px", color: "#0f172a" }}>
                  {company.contact?.address || copy.location}
                </div>
              </div>
            )}
          </div>

          <div className="no-print" style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "12px", borderTop: "1px solid #e2e8f0" }}>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: "1 1 170px", textDecoration: "none", background: accent, color: "#ffffff", padding: "11px 16px", borderRadius: "10px", fontWeight: 700, fontSize: "0.9rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                <MessageCircle size={17} /> WhatsApp Par Order Karein
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                style={{ flex: "1 1 150px", textDecoration: "none", background: "#0f172a", color: "#ffffff", padding: "11px 16px", borderRadius: "10px", fontWeight: 700, fontSize: "0.9rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                <Phone size={16} /> {phone}
              </a>
            )}
            {mapHref && (
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: "1 1 150px", textDecoration: "none", background: "#f8fafc", color: "#0f172a", border: "1px solid #cbd5e1", padding: "11px 16px", borderRadius: "10px", fontWeight: 700, fontSize: "0.9rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                <MapPin size={16} /> Location Dekhein
              </a>
            )}
            {instaHref && (
              <a
                href={instaHref.startsWith("http") ? instaHref : `https://${instaHref}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: "1 1 140px", textDecoration: "none", background: "#fdf2f8", color: "#9d174d", border: "1px solid #fbcfe8", padding: "11px 16px", borderRadius: "10px", fontWeight: 700, fontSize: "0.9rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                Instagram
              </a>
            )}
            {customHref && (
              <a
                href={customHref.startsWith("http") ? customHref : `https://${customHref}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: "1 1 140px", textDecoration: "none", background: "#eef2ff", color: "#3730a3", border: "1px solid #c7d2fe", padding: "11px 16px", borderRadius: "10px", fontWeight: 700, fontSize: "0.9rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                {customLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
