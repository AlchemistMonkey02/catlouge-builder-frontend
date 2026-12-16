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
} from "lucide-react";
import { fetchCompanyById, fetchCatalogueProducts } from "../services/api";

function detectCategoryFamily(company) {
  const txt = `${company?.odopProduct || ""} ${company?.industry || ""} ${company?.name || ""}`.toLowerCase();
  if (txt.includes("garlic") || txt.includes("lahsun") || txt.includes("agro")) return "garlic";
  if (txt.includes("sandstone") || txt.includes("sand stone") || txt.includes("dholpur") || txt.includes("jodhpur")) return "sandstone";
  if (txt.includes("kota stone") || txt.includes("kotastone") || txt.includes("limestone") || txt.includes("granite")) return "kotastone";
  if (txt.includes("kota doria") || txt.includes("saree") || txt.includes("handloom") || txt.includes("kaithun") || txt.includes("fabric")) return "kotadoria";
  return "general";
}

function buildCategoryParagraphs(company, fam) {
  const name = company?.name || "Hamari Company";
  const district = company?.district || "Rajasthan";
  const state = company?.state || "India";
  const location = district.toLowerCase().includes(state.toLowerCase()) ? district : `${district}, ${state}`;
  const tagline = company?.tagline || "";
  const industry = company?.industry || company?.odopProduct || "Manufacturing & Wholesale";
  const enterpriseType = company?.enterpriseType || "ODOP Certified Enterprise";
  const giTag = company?.giTagNumber ? ` (${company.giTagNumber})` : "";
  const udyam = company?.udyamNumber ? ` Udyam Reg: ${company.udyamNumber}.` : "";
  const gst = company?.legal?.gstNumber ? ` GSTIN: ${company.legal.gstNumber}.` : "";
  const wholesale = company?.wholesaleTerms || "";

  const templates = {
    kotadoria: {
      badge: "GI-Tagged Handloom & Sarees",
      intro: `${name} (${location}) ek bharosemand ${enterpriseType}${giTag} hai, jo ${industry} ke kshetra mein kaam karti hai. ${tagline ? `"${tagline}" ki pehchaan ke saath, ` : ""}hamari pehchaan paramparik Kota Doria khat bunai, halka aur hawa-daar kapda, aur saaf finishing hai.`,
      craft: `Kapde ki bunai se lekar zari border aur final packing tak har kadam karigaron ki nigrani mein pura hota hai. Isi wajah se har design hamara apna hota hai aur grahakon ko seedha manufacturer aur weaver rate par behtareen variety milti hai.`,
      supply: `Retailers, boutiques aur wholesale vyapariyon ke liye har hafte naye designs aur festive collections taiyaar kiye jaate hain.${wholesale ? ` Vyapar shartein: ${wholesale}` : " Pure Bharat mein surakshit aur samay par dispatch kiya jaata hai."}${gst}${udyam}`,
    },
    kotastone: {
      badge: "Architectural Limestone & Quarry Supply",
      intro: `${name} (${location}) ek pramanit ${enterpriseType}${giTag} hai, jo ${industry} aur calibrated natural limestone ki supply karti hai. ${tagline ? `"${tagline}" ke vishwas ke saath, ` : ""}hamari speciality mazboot, garmiyon mein thanda rehne wala aur ek-samaan motai wala asli Kota Stone hai.`,
      craft: `Hamari khaanon aur machine-cutting units mein har slab aur tile ko high-precision calibration aur saaf edge cutting ke saath taiyaar kiya jaata hai. Ghar, hotel, hospital, school aur factory flooring ke liye mirror polish, honed aur rough anti-skid sabhi finishes upalabdh hain.`,
      supply: `Seedha quarry aur factory se thok (wholesale) supply hone ke kaaran aapko pakki quality ke saath sahi rate milta hai.${wholesale ? ` Dispatch aur packing: ${wholesale}` : " Pure Bharat mein truck load aur box packing mein seedha delivery ki suvidha hai."}${gst}${udyam}`,
    },
    sandstone: {
      badge: "Natural Sandstone & Architectural Facades",
      intro: `${name} (${location}) ek bharosemand ${enterpriseType}${giTag} hai, jo ${industry} mein natural sandstone slabs, paving aur carved stone products taiyaar karti hai. ${tagline ? `"${tagline}" ki shaan ke saath, ` : ""}hamara patthar har mausam—dhoop, baarish aur thand—mein saalon tak tikau rehta hai.`,
      craft: `Khaan se chune hue pattharon ko modern gangsaw aur hand-finishing techniques se sandblasted, shotblasted, honed aur tumbled finishes mein taiyaar kiya jaata hai. Garden pathways, pool side, building elevation aur heritage projects ke liye yeh shandaar chayan hai.`,
      supply: `Domestic builders, architects aur export buyers ke liye uniform sizing aur mazboot crate packing mein supply ki jaati hai.${wholesale ? ` Vyapar niyam: ${wholesale}` : " Samay par dispatch aur custom size cutting ki suvidha upalabdh hai."}${gst}${udyam}`,
    },
    garlic: {
      badge: "Sun-Cured Grade-A Garlic & Agro Exports",
      intro: `${name} (${location}) ek pramanit ${enterpriseType}${giTag} hai, jo ${industry} ke antargat taza, dhoop mein sukhaaya hua Grade-A lahsun seedha kisan aur mandi network se supply karti hai. ${tagline ? `"${tagline}" ke vaade ke saath, ` : ""}hamari pehchaan saaf chhilka, tez sugandh aur lambe samay tak tikne wala maal hai.`,
      craft: `Fasal ki katai ke baad lahsun ko sahi dhoop mein sukha kar size aur grade (Jumbo, A+, Medium) ke hisaab se chhanta jaata hai. Mandi thok vyapar, food processing aur export consignments ke liye bina milawat ka shuddh maal taiyaar kiya jaata hai.`,
      supply: `5kg, 10kg, 20kg aur 50kg leno jaali bags aur export cartons mein surakshit packing ke saath dispatch hota hai.${wholesale ? ` Supply shartein: ${wholesale}` : " Pure Bharat aur export markets ke liye seedha mandi rate par supply upalabdh hai."}${gst}${udyam}`,
    },
    general: {
      badge: industry,
      intro: `${name} (${location}) ek vishwasniya ${enterpriseType}${giTag} hai, jo ${industry} ke kshetra mein behtareen quality ke products aur seedha manufacturer/wholesale supply pradaan karti hai. ${tagline ? `"${tagline}" hamari pehchaan hai.` : ""}`,
      craft: `Har product ko sakht quality check aur saaf finishing ke saath taiyaar kiya jaata hai taaki retail aur thok vyapariyon ko hamesha bharosemand maal mile. Naye designs aur regular stock availability hamari khaasiyat hai.`,
      supply: `Direct factory pricing aur bharosemand service ke saath hum pure Bharat mein supply karte hain.${wholesale ? ` Vyapar shartein: ${wholesale}` : " Order aur rate ki jaankari ke liye neeche diye gaye WhatsApp ya call par sampark karein."}${gst}${udyam}`,
    },
  };

  return templates[fam] || templates.general;
}

export default function CompanyProfilePage() {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const [compRes, prodRes] = await Promise.all([
          fetchCompanyById(id),
          fetchCatalogueProducts({ companyId: id, limit: 6 }).catch(() => ({ data: { products: [] } })),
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
  const copy = useMemo(() => (company ? buildCategoryParagraphs(company, fam) : null), [company, fam]);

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

  const primary = company.brandColors?.primary || "#1e3a5f";
  const accent = company.brandColors?.accent || "#10b981";
  const phone = company.whatsappNumber || company.contact?.phone || "";
  const cleanDigits = phone.replace(/\D/g, "");
  const waDigits = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
  const waHref = company.qrLinks?.whatsapp || (waDigits ? `https://wa.me/${waDigits}` : "");
  const mapHref = company.qrLinks?.location || (company.contact?.address ? `https://maps.google.com/?q=${encodeURIComponent(`${company.name} ${company.contact.address}`)}` : "");
  const profileUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(profileUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", padding: "20px 14px 48px", fontFamily: "system-ui, -apple-system, sans-serif", color: "#0f172a" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Hero Card */}
        <div style={{ background: "#ffffff", borderRadius: "16px", overflow: "hidden", boxShadow: "0 10px 30px rgba(15,23,42,0.08)", border: "1px solid #e2e8f0" }}>
          <div style={{ background: `linear-gradient(135deg, ${primary} 0%, #0f172a 100%)`, padding: "28px 22px", color: "#ffffff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              {company.logoUrl ? (
                <img
                  src={company.logoUrl}
                  alt={company.name}
                  style={{ width: "68px", height: "68px", borderRadius: "14px", objectFit: "cover", border: "2px solid rgba(255,255,255,0.35)", background: "#fff" }}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              ) : (
                <div style={{ width: "68px", height: "68px", borderRadius: "14px", background: "rgba(255,255,255,0.16)", border: "2px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", fontWeight: 800 }}>
                  {(company.name || "C")[0].toUpperCase()}
                </div>
              )}
              <div style={{ flex: 1, minWidth: "200px" }}>
                <span style={{ display: "inline-block", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", padding: "4px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.16)", marginBottom: "8px" }}>
                  {copy.badge}
                </span>
                <h1 style={{ margin: 0, fontSize: "1.65rem", fontWeight: 800, lineHeight: 1.2 }}>{company.name}</h1>
                {company.tagline && (
                  <p style={{ margin: "6px 0 0", fontSize: "0.95rem", opacity: 0.9 }}>{company.tagline}</p>
                )}
              </div>
              <button
                type="button"
                onClick={handleCopyLink}
                style={{ padding: "8px 14px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.14)", color: "#fff", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                {copied ? <Check size={15} /> : <Share2 size={15} />}
                {copied ? "Link Copied" : "Share Profile"}
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "16px", fontSize: "0.82rem", opacity: 0.92 }}>
              {company.district && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <MapPin size={14} /> {company.district}{company.state && !company.district.toLowerCase().includes(company.state.toLowerCase()) ? `, ${company.state}` : ""}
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

          {/* Paragraph Profile Body */}
          <div style={{ padding: "24px 22px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <h2 style={{ margin: "0 0 8px", fontSize: "1.08rem", fontWeight: 800, color: primary }}>
                Hamari Pehchaan &amp; Company Profile
              </h2>
              <p style={{ margin: "0 0 12px", fontSize: "0.96rem", lineHeight: 1.7, color: "#334155" }}>
                {copy.intro}
              </p>
              <p style={{ margin: "0 0 12px", fontSize: "0.96rem", lineHeight: 1.7, color: "#334155" }}>
                {copy.craft}
              </p>
              <p style={{ margin: 0, fontSize: "0.96rem", lineHeight: 1.7, color: "#334155" }}>
                {copy.supply}
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "8px", borderTop: "1px solid #e2e8f0" }}>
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
            </div>
          </div>
        </div>

        {/* Contact & Registration Details */}
        <div style={{ background: "#ffffff", borderRadius: "16px", padding: "20px 22px", boxShadow: "0 4px 16px rgba(15,23,42,0.05)", border: "1px solid #e2e8f0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
          {company.contact?.address && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Dukaan / Office Address</div>
              <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "4px", color: "#0f172a" }}>{company.contact.address}</div>
            </div>
          )}
          {company.contact?.email && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Email</div>
              <a href={`mailto:${company.contact.email}`} style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "4px", display: "inline-flex", alignItems: "center", gap: "6px", color: primary, textDecoration: "none" }}>
                <Mail size={14} /> {company.contact.email}
              </a>
            </div>
          )}
          {company.contact?.website && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Website</div>
              <a href={company.contact.website.startsWith("http") ? company.contact.website : `https://${company.contact.website}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "4px", display: "inline-flex", alignItems: "center", gap: "6px", color: primary, textDecoration: "none" }}>
                <Globe size={14} /> {company.contact.website}
              </a>
            </div>
          )}
          {company.legal?.gstNumber && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>GST &amp; Registration</div>
              <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "4px", color: "#0f172a" }}>
                GST: {company.legal.gstNumber}
                {company.udyamNumber ? ` · ${company.udyamNumber}` : ""}
              </div>
            </div>
          )}
        </div>

        {/* Product Showcase Preview */}
        {products.length > 0 && (
          <div style={{ background: "#ffffff", borderRadius: "16px", padding: "20px 22px", boxShadow: "0 4px 16px rgba(15,23,42,0.05)", border: "1px solid #e2e8f0" }}>
            <h3 style={{ margin: "0 0 14px", fontSize: "1.02rem", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px", color: primary }}>
              <Package size={18} /> Hamare Pramukh Products
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "12px" }}>
              {products.map((p) => {
                const img = p.image || (Array.isArray(p.images) && (typeof p.images[0] === "string" ? p.images[0] : p.images[0]?.url)) || "";
                const displayPrice = p.mrp || p.price;
                return (
                  <div key={p._id} style={{ border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden", background: "#f8fafc" }}>
                    {img && (
                      <img src={img} alt={p.name} style={{ width: "100%", height: "130px", objectFit: "cover", display: "block" }} />
                    )}
                    <div style={{ padding: "10px" }}>
                      <div style={{ fontSize: "0.84rem", fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}>{p.name}</div>
                      {displayPrice && (
                        <div style={{ fontSize: "0.8rem", fontWeight: 700, color: primary, marginTop: "4px" }}>
                          ₹{Number(displayPrice).toLocaleString("en-IN")}{p.unit ? ` / ${p.unit}` : ""}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
