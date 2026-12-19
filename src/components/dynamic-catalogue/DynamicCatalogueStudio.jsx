import React, { useState, useEffect, useRef, useMemo } from "react";
import { triggerFileDownload } from "../../utils/mobileDownloadBridge";
import {
  FileText,
  Download,
  Eye,
  Edit3,
  CheckCircle,
  Palette,
  Sparkles,
  RefreshCw,
  QrCode,
  Layers,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Building2,
  ExternalLink,
  ChevronRight,
  ArrowLeft,
  Save,
  FolderOpen,
  Trash2,
  ZoomIn,
  ZoomOut,
  HelpCircle,
  Info,
  X,
  Database,
  Type,
  Image as ImageIcon,
  Upload,
  Link,
  Plus,
  PlusCircle,
  Copy,
  Maximize2,
  Minimize2,
  PanelLeftOpen,
  PanelLeftClose,
  Boxes,
  Globe,
  Share2,
  Check,
  MessageCircle,
  Sliders
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  TEMPLATE_REGISTRY,
  byUid,
  buildCatalogue,
  exportDynamicPdf,
  qrDataUrl
} from "./engine";
import ImageUpscaleModal from "../ImageUpscaleModal";
import CompanyDataBankModal from "../CompanyDataBankModal";
import {
  setMode,
  isEditing,
  onRendered,
  isPhoto,
  isText,
  applyEdit,
  applyAll,
  keyFor,
  select,
  startText,
  setEditorCompanyId,
  clearAllEditorEdits
} from "./editor";
import { getCopy } from "./content";
import { recolorTheme } from "./colour";
import {
  fetchCatalogueRecords,
  createCatalogueRecord,
  updateCatalogueRecord,
  deleteCatalogueRecord,
  publishCatalogueRecordLive,
  fetchCompanyDataBank,
  updateCompanyDataBank
} from "../../services/api";
import { getDefaultDataBank, resolveCompanyCategory } from "../../utils/defaultDataBank";
import {
  KOTA_STONE_ASSETS,
  KOTA_DORIA_ASSETS,
  SAND_STONE_ASSETS,
  GARLIC_ASSETS,
  ALL_SPECIALTY_ASSETS
} from "./assetsCatalog";
import "./dynamic-catalogue.css";

const PRESET_SWATCHES = [
  { label: "Original", color: null },
  { label: "Royal Navy", color: "#1e3a8a" },
  { label: "Emerald Luxury", color: "#065f46" },
  { label: "Imperial Burgundy", color: "#831843" },
  { label: "Terracotta Rust", color: "#c2410c" },
  { label: "Warm Brass & Gold", color: "#b45309" },
  { label: "Deep Obsidian", color: "#1e293b" },
  { label: "Forest Olive", color: "#365314" }
];

export const SPECIALTY_DEMO_PRODUCTS = {
  garlic: [
    {
      _id: "demo_g1",
      name: "Grade-A Export Fresh Garlic Bulbs (50-65mm)",
      title: "Grade-A Export Fresh Garlic Bulbs (50-65mm)",
      category: "Garlic Specialty",
      sku: "GRL-01-EXP",
      price: 180,
      mrp: 240,
      image: "/assets/garlic/garlic-01.jpeg",
      angle1: "/assets/garlic/garlic-01.jpeg",
      angle2: "/assets/garlic/garlic-02.jpeg",
      angle3: "/assets/garlic/garlic-03.jpeg",
      images: [
        { url: "/assets/garlic/garlic-01.jpeg", alt: "Angle 1 (Hero - Large Farm Harvest Bulbs)", isPrimary: true },
        { url: "/assets/garlic/garlic-02.jpeg", alt: "Angle 2 (Bulb Caliber & Root Clean Finish)" },
        { url: "/assets/garlic/garlic-03.jpeg", alt: "Angle 3 (Clean White Sun-Cured Skin)" },
        { url: "/assets/garlic/garlic-04.jpeg", alt: "Angle 4 (Harvest Mesh Bag Packing Sizing)" }
      ],
      description: "Sun-cured large caliber garlic bulbs from Malwa soil with papery white skins and rich aromatic allicin.",
      specifications: { "Bulb Caliber": "50-65 mm", "Moisture": "64% Max", "Packing": "10/20kg Mesh Bags", "Certification": "Global GAP" }
    },
    {
      _id: "demo_g2",
      name: "Fresh Peeled Whole Garlic Cloves",
      title: "Fresh Peeled Whole Garlic Cloves",
      category: "Garlic Specialty",
      sku: "GRL-02-PEEL",
      price: 260,
      mrp: 320,
      image: "/assets/garlic/garlic-05.jpeg",
      angle1: "/assets/garlic/garlic-05.jpeg",
      angle2: "/assets/garlic/garlic-06.jpeg",
      angle3: "/assets/garlic/garlic-07.jpeg",
      images: [
        { url: "/assets/garlic/garlic-05.jpeg", alt: "Angle 1 (Fresh Cloves & Bulb Inspection)" },
        { url: "/assets/garlic/garlic-06.jpeg", alt: "Angle 2 (High Allicin Pungent Bulbs)" },
        { url: "/assets/garlic/garlic-07.jpeg", alt: "Angle 3 (Export Sorting Table)" }
      ],
      description: "Air-peeled nitrogen-flushed whole garlic cloves, 100% kitchen yield ready with zero peeling prep.",
      specifications: { "Purity": "100% Peeled Cloves", "Shelf Life": "45 Days Refrigerated", "Packaging": "1kg Vacuum Pouches" }
    },
    {
      _id: "demo_g3",
      name: "Bulk Harvest Agro-Grade Garlic Sacks",
      title: "Bulk Harvest Agro-Grade Garlic Sacks",
      category: "Garlic Specialty",
      sku: "GRL-03-FLK",
      price: 340,
      mrp: 420,
      image: "/assets/garlic/garlic-08.jpeg",
      angle1: "/assets/garlic/garlic-08.jpeg",
      angle2: "/assets/garlic/garlic-09.jpeg",
      angle3: "/assets/garlic/garlic-10.jpeg",
      images: [
        { url: "/assets/garlic/garlic-08.jpeg", alt: "Angle 1 (Bulk Harvest Crate Stacking)" },
        { url: "/assets/garlic/garlic-09.jpeg", alt: "Angle 2 (Clean Dry Storage Bulbs)" },
        { url: "/assets/garlic/garlic-10.jpeg", alt: "Angle 3 (Grading Caliber 50mm+)" }
      ],
      description: "Field-fresh sun-cured garlic in ventilated export mesh bags, calibrated for wholesale mandis and supermarket cold chains.",
      specifications: { "Moisture": "< 64.0%", "Bulb Caliber": "45-60 mm", "Packaging": "20kg Ventilated Mesh Sacks" }
    },
    {
      _id: "demo_g4",
      name: "Premium Handpicked White Garlic Bulbs",
      title: "Premium Handpicked White Garlic Bulbs",
      category: "Garlic Specialty",
      sku: "GRL-04-BLK",
      price: 950,
      mrp: 1250,
      image: "/assets/garlic/garlic-11.jpeg",
      angle1: "/assets/garlic/garlic-11.jpeg",
      angle2: "/assets/garlic/garlic-12.jpeg",
      angle3: "/assets/garlic/garlic-13.jpeg",
      images: [
        { url: "/assets/garlic/garlic-11.jpeg", alt: "Angle 1 (Field Fresh Garlic Bulbs)" },
        { url: "/assets/garlic/garlic-12.jpeg", alt: "Angle 2 (Naturally Dried Stems)" },
        { url: "/assets/garlic/garlic-13.jpeg", alt: "Angle 3 (Premium Clean Cloves Sizing)" }
      ],
      description: "Artisanal handpicked farm garlic featuring dense clove count, pristine tight skins, and superior medicinal allicin potency.",
      specifications: { "Sorting": "100% Handpicked", "Allicin Content": "High Potency Standard", "Storage": "Ambient Ventilated 90 Days" }
    }
  ],
  kotastone: [
    {
      _id: "demo_k1",
      name: "Kota Stone Natural Blue Calibrated Tiles",
      title: "Kota Stone Natural Blue Calibrated Tiles",
      category: "Kota Stone Specialty",
      sku: "KTA-01-BLU",
      price: 85,
      mrp: 120,
      image: "/assets/kota-stone/Blue-Kota-Stone-Tiles-1.jpg",
      angle1: "/assets/kota-stone/Blue-Kota-Stone-Tiles-3.jpg",
      angle2: "/assets/kota-stone/Blue-Kota-Stone-Tiles-4.jpg",
      angle3: "/assets/kota-stone/Blue-Kota-Stone-Tiles-5.jpg",
      images: [
        { url: "/assets/kota-stone/Blue-Kota-Stone-Tiles-1.jpg", alt: "Angle 1 (Hero - Blue Kota Slabs)", isPrimary: true },
        { url: "/assets/kota-stone/Blue-Kota-Stone-Tiles-3.jpg", alt: "Angle 2 (Close-up Texture & Grain)" },
        { url: "/assets/kota-stone/Blue-Kota-Stone-Tiles-4.jpg", alt: "Angle 3 (Cut Tile Stacks)" },
        { url: "/assets/kota-stone/Blue-Kota-Stone-Tiles-5.jpg", alt: "Angle 4 (Finished Surface Quality)" }
      ],
      description: "Fine-grained architectural blue-green limestone with natural non-slip surface, calibrated 18-20mm thickness, and high compressive load tolerance.",
      specifications: { "Thickness": "18-20 mm Calibrated", "Compressive Strength": "135-140 MPa", "Water Absorption": "< 0.38%", "Origin": "Kota Quarries, Rajasthan" }
    },
    {
      _id: "demo_k2",
      name: "Mirror High-Polish Kota Stone Flooring Slabs",
      title: "Mirror High-Polish Kota Stone Flooring Slabs",
      category: "Kota Stone Specialty",
      sku: "KTA-02-MIR",
      price: 110,
      mrp: 155,
      image: "/assets/kota-stone/KOTASTONEHIGH-POLISH8442.jpg",
      angle1: "/assets/kota-stone/blue-kota-stone-1.jpg",
      angle2: "/assets/kota-stone/blue-kota-stone-2.jpg",
      angle3: "/assets/kota-stone/blue-kota-stone-3.jpg",
      images: [
        { url: "/assets/kota-stone/KOTASTONEHIGH-POLISH8442.jpg", alt: "Angle 1 (High Polish Surface Reflection)" },
        { url: "/assets/kota-stone/blue-kota-stone-1.jpg", alt: "Angle 2 (Natural Deep Cyan Tone)" },
        { url: "/assets/kota-stone/blue-kota-stone-2.jpg", alt: "Angle 3 (Polished Edge & Bevel Detail)" },
        { url: "/assets/kota-stone/blue-kota-stone-3.jpg", alt: "Angle 4 (Architectural Slab View)" }
      ],
      description: "Glass-like high sheen surface reflection bringing out rich blue-green natural mineral saturation for premium interiors and luxury lobbies.",
      specifications: { "Finish": "12-Head Mirror Polish", "Sizes": "600x600, 600x900 mm", "Edge": "Precision Sawn & Beveled Chamfer" }
    },
    {
      _id: "demo_k3",
      name: "Designer Architectural Kota Stone Tiles",
      title: "Designer Architectural Kota Stone Tiles",
      category: "Kota Stone Specialty",
      sku: "KTA-03-DSG",
      price: 95,
      mrp: 140,
      image: "/assets/kota-stone/Designer-Kota-Stone-Tiles.jpg",
      angle1: "/assets/kota-stone/Designer-Kota-Stone-Tiles-2.jpg",
      angle2: "/assets/kota-stone/Designer-Kota-Stone-Tiles-3.jpg",
      angle3: "/assets/kota-stone/Designer-kota-stone-5.jpg",
      images: [
        { url: "/assets/kota-stone/Designer-Kota-Stone-Tiles.jpg", alt: "Angle 1 (Designer Geometric Layout)" },
        { url: "/assets/kota-stone/Designer-Kota-Stone-Tiles-2.jpg", alt: "Angle 2 (Multi-Tone Pattern)" },
        { url: "/assets/kota-stone/Designer-Kota-Stone-Tiles-3.jpg", alt: "Angle 3 (Surface Relief & Texture)" },
        { url: "/assets/kota-stone/Designer-kota-stone-5.jpg", alt: "Angle 4 (Interior Courtyard Floor)" }
      ],
      description: "Custom geometric paving tiles and ornamental floor accents engineered for luxury villas, hospitality resorts, and grand verandas.",
      specifications: { "Finish": "Honed Satin / Leather", "Applications": "Interior & Semi-Covered Patios", "Density": "2.68 g/cm³" }
    },
    {
      _id: "demo_k4",
      name: "Natural Yellow Kota Limestone Tiles",
      title: "Natural Yellow Kota Limestone Tiles",
      category: "Kota Stone Specialty",
      sku: "KTA-04-YEL",
      price: 90,
      mrp: 135,
      image: "/assets/kota-stone/Yellow-Kota-Stone-Tiles.jpg",
      angle1: "/assets/kota-stone/Yellow-Kota-Stone-Tiles-1.jpg",
      angle2: "/assets/kota-stone/Yellow-Kota-Stone-Tiles-2.jpg",
      angle3: "/assets/kota-stone/yellow-brown-kota-stone-3-1.jpg",
      images: [
        { url: "/assets/kota-stone/Yellow-Kota-Stone-Tiles.jpg", alt: "Angle 1 (Warm Ochre Yellow Tiles)" },
        { url: "/assets/kota-stone/Yellow-Kota-Stone-Tiles-1.jpg", alt: "Angle 2 (Layered Sand Veins)" },
        { url: "/assets/kota-stone/Yellow-Kota-Stone-Tiles-2.jpg", alt: "Angle 3 (Calibrated Stacks)" },
        { url: "/assets/kota-stone/yellow-brown-kota-stone-3-1.jpg", alt: "Angle 4 (Yellow-Brown Warmth)" }
      ],
      description: "Naturally layered warm earth-tone limestone tiles displaying golden undertones, naturally cool to the touch and thermal-resistant.",
      specifications: { "Tone": "Desert Gold & Warm Ochre", "Thickness": "18 - 20 mm", "Thermal Conductivity": "Naturally Cool" }
    },
    {
      _id: "demo_k5",
      name: "Calibrated Kota Stone Flooring Slabs",
      title: "Calibrated Kota Stone Flooring Slabs",
      category: "Kota Stone Specialty",
      sku: "KTA-05-FLR",
      price: 78,
      mrp: 110,
      image: "/assets/kota-stone/Kota-Stone-Flooring-Tiles.jpg",
      angle1: "/assets/kota-stone/Kota-Stone-Flooring-3-1.jpg",
      angle2: "/assets/kota-stone/Kota-Stone-Flooring-5.jpg",
      angle3: "/assets/kota-stone/kota-stone-flooring-2-1.jpg",
      images: [
        { url: "/assets/kota-stone/Kota-Stone-Flooring-Tiles.jpg", alt: "Angle 1 (Uniform Calibrated Slabs)" },
        { url: "/assets/kota-stone/Kota-Stone-Flooring-3-1.jpg", alt: "Angle 2 (Clean Edge Sawn Finish)" },
        { url: "/assets/kota-stone/Kota-Stone-Flooring-5.jpg", alt: "Angle 3 (Large Format Floor Layout)" },
        { url: "/assets/kota-stone/kota-stone-flooring-2-1.jpg", alt: "Angle 4 (Quarry Direct Slabs)" }
      ],
      description: "Precision-calibrated commercial stone slabs, box-packed with protective spacers for zero-breakage transport and rapid installation.",
      specifications: { "Calibration": "Machine Gauged 20mm ±1mm", "Slip Rating": "R11 Anti-Skid", "Standard": "IS 1130 Certified" }
    },
    {
      _id: "demo_k6",
      name: "Heavy-Duty Chequered Parking & Driveway Tiles",
      title: "Heavy-Duty Chequered Parking & Driveway Tiles",
      category: "Kota Stone Specialty",
      sku: "KTA-06-PRK",
      price: 68,
      mrp: 95,
      image: "/assets/kota-stone/Parking-Tiles-2.jpg",
      angle1: "/assets/kota-stone/Parking-Tiles-3.jpg",
      angle2: "/assets/kota-stone/kota-stone-flooring-4.jpg",
      angle3: "/assets/kota-stone/blue-kota-stone-8.jpg",
      images: [
        { url: "/assets/kota-stone/Parking-Tiles-2.jpg", alt: "Angle 1 (Heavy Vehicle Anti-Skid Pattern)" },
        { url: "/assets/kota-stone/Parking-Tiles-3.jpg", alt: "Angle 2 (Ramp & Driveway Paver)" },
        { url: "/assets/kota-stone/kota-stone-flooring-4.jpg", alt: "Angle 3 (Rugged Split Base)" },
        { url: "/assets/kota-stone/blue-kota-stone-8.jpg", alt: "Angle 4 (Quarry Dressed Stone)" }
      ],
      description: "High-traction chequered limestone pavers designed to support heavy vehicular traffic, steep basement ramps, and rainy pedestrian corridors.",
      specifications: { "Load Capacity": "40 Tonnes / Truck Safe", "Pattern": "Diamond & Chequered Grip", "Weather Resistance": "100% Frost & Water Safe" }
    }
  ],
  sandstone: [
    {
      _id: "demo_s1",
      name: "Royal Agra Red Sandstone Sandblasted Slabs",
      title: "Royal Agra Red Sandstone Sandblasted Slabs",
      category: "Sand Stone Specialty",
      sku: "SND-01-AGR",
      price: 135,
      mrp: 190,
      image: "/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg",
      angle1: "/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg",
      angle2: "/assets/sand-stone/slab1-600x500.jpg",
      angle3: "/assets/sand-stone/IMG-20151210-WA0004-600x600.jpg",
      images: [
        { url: "/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg", alt: "Angle 1 (Sandblasted Agra Red)", isPrimary: true },
        { url: "/assets/sand-stone/slab1-600x500.jpg", alt: "Angle 2 (Quarry Cut Sawn Slab)" },
        { url: "/assets/sand-stone/IMG-20151210-WA0004-600x600.jpg", alt: "Angle 3 (Natural Texture Detail)" }
      ],
      description: "Timeless imperial terracotta-red sandstone revered across UNESCO heritage sites, temples, and premier modern ventilated facades.",
      specifications: { "Thickness": "25-30 mm Sawn", "Density": "2.55 g/cm³", "Standard": "ASTM C616 Certified", "Origin": "Agra-Dholpur Belt" }
    },
    {
      _id: "demo_s2",
      name: "Autumn Brown Natural Calibrated Sandstone",
      title: "Autumn Brown Natural Calibrated Sandstone",
      category: "Sand Stone Specialty",
      sku: "SND-02-AUT",
      price: 155,
      mrp: 215,
      image: "/assets/sand-stone/Autumn-Brown-Sandstone-1024x1024.jpg",
      angle1: "/assets/sand-stone/Autumn-Brown-Sandstone-1024x1024.jpg",
      angle2: "/assets/sand-stone/istockphoto-1146322748-612x612.jpg",
      angle3: "/assets/sand-stone/istockphoto-1166440099-612x612.jpg",
      images: [
        { url: "/assets/sand-stone/Autumn-Brown-Sandstone-1024x1024.jpg", alt: "Angle 1 (Autumn Brown Warm Palette)" },
        { url: "/assets/sand-stone/istockphoto-1146322748-612x612.jpg", alt: "Angle 2 (Natural Stone Masonry)" },
        { url: "/assets/sand-stone/istockphoto-1166440099-612x612.jpg", alt: "Angle 3 (Warm Earth Swirls)" }
      ],
      description: "Warm autumnal tones with subtle brown, grey, and ochre blending seamlessly for luxury garden patios, terraces, and pool decks.",
      specifications: { "Finish": "Natural Cleft & Tumbled", "Compressive Strength": "120 MPa", "Porosity": "< 1.2%" }
    },
    {
      _id: "demo_s3",
      name: "Modak Natural Calibrated Sandstone Paving",
      title: "Modak Natural Calibrated Sandstone Paving",
      category: "Sand Stone Specialty",
      sku: "SND-03-MDK",
      price: 165,
      mrp: 230,
      image: "/assets/sand-stone/MODAK-Sandstone-Thumbnail-1-1024x1024.jpg",
      angle1: "/assets/sand-stone/MODAK-Sandstone-Thumbnail-1-1024x1024.jpg",
      angle2: "/assets/sand-stone/istockphoto-1428028931-612x612.jpg",
      angle3: "/assets/sand-stone/istockphoto-1487747252-612x612.jpg",
      images: [
        { url: "/assets/sand-stone/MODAK-Sandstone-Thumbnail-1-1024x1024.jpg", alt: "Angle 1 (Modak Rich Terracotta Rose)" },
        { url: "/assets/sand-stone/istockphoto-1428028931-612x612.jpg", alt: "Angle 2 (Artisanal Texture)" },
        { url: "/assets/sand-stone/istockphoto-1487747252-612x612.jpg", alt: "Angle 3 (Exterior Architectural Facade)" }
      ],
      description: "Exotic blend of pink, golden, and honey-veined patterns that glow with vibrant luster when exposed to direct sunlight.",
      specifications: { "Color Scheme": "Honey Gold & Salmon Pink", "Applications": "Patios, Cladding, Pathways", "Water Absorption": "0.85%" }
    },
    {
      _id: "demo_s4",
      name: "White Mint Sandstone Shotblasted & Tumbled",
      title: "White Mint Sandstone Shotblasted & Tumbled",
      category: "Sand Stone Specialty",
      sku: "SND-04-MNT",
      price: 185,
      mrp: 260,
      image: "/assets/sand-stone/White-Mint-Sandstone-Shotblasted-Tumbled-1024x768.jpg",
      angle1: "/assets/sand-stone/White-Mint-Sandstone-Shotblasted-Tumbled-1024x768.jpg",
      angle2: "/assets/sand-stone/istockphoto-1194350196-612x612.jpg",
      angle3: "/assets/sand-stone/istockphoto-2257211262-612x612.jpg",
      images: [
        { url: "/assets/sand-stone/White-Mint-Sandstone-Shotblasted-Tumbled-1024x768.jpg", alt: "Angle 1 (Mint Sandstone Shotblasted)" },
        { url: "/assets/sand-stone/istockphoto-1194350196-612x612.jpg", alt: "Angle 2 (Natural Rockface Texture)" },
        { url: "/assets/sand-stone/istockphoto-2257211262-612x612.jpg", alt: "Angle 3 (Pool Coping & Patio Surface)" }
      ],
      description: "Clean pale ivory and mint stone with shotblasted textured grip, non-slippery around water bodies and thermal insulated under bare feet.",
      specifications: { "Finish": "Shotblasted & Hand-Tumbled", "Frost Resistance": "Freeze-Thaw Proven", "Density": "2.40 g/cm³" }
    }
  ],
  kotadoria: [
    {
      _id: "demo_d1",
      name: "Royal Crimson & Gold Zari Silk-Cotton Saree",
      title: "Royal Crimson & Gold Zari Silk-Cotton Saree",
      category: "Kota Doria Specialty",
      sku: "KDR-01-ZAR",
      price: 4850,
      mrp: 6500,
      image: "/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg",
      angle1: "/assets/kota-doria/0X2A0415.jpg",
      angle2: "/assets/kota-doria/3E9A1251.jpg",
      angle3: "/assets/kota-doria/3E9A3098_b15c9d83-4fac-46af-b126-7bb8ad88357d.jpg",
      images: [
        { url: "/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg", alt: "Angle 1 (Bridal Presentation Saree)", isPrimary: true },
        { url: "/assets/kota-doria/0X2A0415.jpg", alt: "Angle 2 (Pallu & Zari Weave Close-up)" },
        { url: "/assets/kota-doria/3E9A1251.jpg", alt: "Angle 3 (Drape & Sheer Flow)" },
        { url: "/assets/kota-doria/3E9A3098_b15c9d83-4fac-46af-b126-7bb8ad88357d.jpg", alt: "Angle 4 (Full Silhouette Elegance)" }
      ],
      description: "Authentic handwoven gossamer silk-cotton saree featuring traditional square khat checks, opulent woven zari border, and handcrafted tassels.",
      specifications: { "Length": "6.5 Meters with Blouse Piece", "Khat Density": "300+ Checks / Meter", "GI Provenance": "GI Tag Certified (Rajasthan)", "Fabric": "Pure Silk Warp, Cotton Weft" }
    },
    {
      _id: "demo_d2",
      name: "Natural Dyed Bagru Hand Block Print Cotton Saree",
      title: "Natural Dyed Bagru Hand Block Print Cotton Saree",
      category: "Kota Doria Specialty",
      sku: "KDR-02-BGR",
      price: 2450,
      mrp: 3200,
      image: "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-602.jpg",
      angle1: "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-754-.jpg",
      angle2: "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-918.jpg",
      angle3: "/assets/kota-doria/black-bagh-hand-block-print-natural-dyed-kota-doria-cotton-3pc-572.jpg",
      images: [
        { url: "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-602.jpg", alt: "Angle 1 (Natural Dyed Bagru Motif)" },
        { url: "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-754-.jpg", alt: "Angle 2 (Artisanal Woodblock Print Detail)" },
        { url: "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-918.jpg", alt: "Angle 3 (Set Fold & Border View)" },
        { url: "/assets/kota-doria/black-bagh-hand-block-print-natural-dyed-kota-doria-cotton-3pc-572.jpg", alt: "Angle 4 (Black Bagh Natural Dye Variation)" }
      ],
      description: "Hand-printed using hand-carved teak woodblocks and plant-based vegetable dyes on lightweight airy Kota Doria cotton fabric.",
      specifications: { "Dyes": "100% Organic Indigo, Harda & Pomegranate", "Craft": "Authentic Bagru Hand-Block", "Maintenance": "Gentle Cold Hand Wash" }
    },
    {
      _id: "demo_d3",
      name: "Hand-Embroidered Lucknowi Chikankari Unstitched Suit",
      title: "Hand-Embroidered Lucknowi Chikankari Unstitched Suit",
      category: "Kota Doria Specialty",
      sku: "KDR-03-CHK",
      price: 2850,
      mrp: 3900,
      image: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-127.jpg",
      angle1: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-510.jpg",
      angle2: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-910.jpg",
      angle3: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-916.jpg",
      images: [
        { url: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-127.jpg", alt: "Angle 1 (Chikankari Neckline Embroidery)" },
        { url: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-510.jpg", alt: "Angle 2 (Intricate Bakhiya & Phanda Stitches)" },
        { url: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-910.jpg", alt: "Angle 3 (Kurta Panel & Motifs)" },
        { url: "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-916.jpg", alt: "Angle 4 (Full Unstitched Ensemble)" }
      ],
      description: "Delicate needlecraft featuring traditional Bakhiya, Tepchi, and Phanda stitches hand-rendered on translucent Kota Doria weave.",
      specifications: { "Embroidery": "Hand Chikan Needlework", "Set": "Kurta & Dupatta Set (2pc)", "Feel": "Featherlight Breathable Summer Wear" }
    },
    {
      _id: "demo_d4",
      name: "Pure Silk-Cotton Kaithun Bridal Saree Ensemble",
      title: "Pure Silk-Cotton Kaithun Bridal Saree Ensemble",
      category: "Kota Doria Specialty",
      sku: "KDR-04-BRL",
      price: 5200,
      mrp: 7200,
      image: "/assets/kota-doria/0Q8A3880_97438f9f-513a-428a-99a4-3952c7ce0619.jpg",
      angle1: "/assets/kota-doria/0Q8A6247_62dcd3b8-3f2b-4348-87c0-c6c1437df6b7.jpg",
      angle2: "/assets/kota-doria/0Q8A9127_9a53b013-6806-4ef4-84b9-114c58d9b338.jpg",
      angle3: "/assets/kota-doria/3E9A7095_81bf7953-0d4f-400b-a394-9ddb65bf9205.jpg",
      images: [
        { url: "/assets/kota-doria/0Q8A3880_97438f9f-513a-428a-99a4-3952c7ce0619.jpg", alt: "Angle 1 (Bridal Atelier Studio Portrait)" },
        { url: "/assets/kota-doria/0Q8A6247_62dcd3b8-3f2b-4348-87c0-c6c1437df6b7.jpg", alt: "Angle 2 (Side Silhouette & Drape)" },
        { url: "/assets/kota-doria/0Q8A9127_9a53b013-6806-4ef4-84b9-114c58d9b338.jpg", alt: "Angle 3 (Detail of Pallu & Border)" },
        { url: "/assets/kota-doria/3E9A7095_81bf7953-0d4f-400b-a394-9ddb65bf9205.jpg", alt: "Angle 4 (Full Festive Look)" }
      ],
      description: "Exquisite handwoven bridal saree featuring lustrous silk finish, reinforced selvedge, and intricate gold floral bootis.",
      specifications: { "Loom": "Kaithun Village Pitloom", "Yarn": "Mulberry Silk & Long Staple Cotton", "Weight": "Under 380 grams" }
    },
    {
      _id: "demo_d5",
      name: "Sanganeri Hand Block Print 3-Piece Dress Material",
      title: "Sanganeri Hand Block Print 3-Piece Dress Material",
      category: "Kota Doria Specialty",
      sku: "KDR-05-SNG",
      price: 1950,
      mrp: 2600,
      image: "/assets/kota-doria/green-kota-doria-cotton-hand-block-sanganeri-print-3pc-unstitched-858.jpg",
      angle1: "/assets/kota-doria/brown-kota-doria-cotton-hand-block-sanganeri-print-3pc-unstitched-834.jpg",
      angle2: "/assets/kota-doria/purple-kota-doria-cotton-hand-block-sanganeri-print-fabric-08-fabrics-876.jpg",
      angle3: "/assets/kota-doria/blue-hand-block-bagh-print-natural-dyed-kota-doria-cotton-3pc-597.jpg",
      images: [
        { url: "/assets/kota-doria/green-kota-doria-cotton-hand-block-sanganeri-print-3pc-unstitched-858.jpg", alt: "Angle 1 (Emerald Green Floral Print)" },
        { url: "/assets/kota-doria/brown-kota-doria-cotton-hand-block-sanganeri-print-3pc-unstitched-834.jpg", alt: "Angle 2 (Earthy Brown Variant)" },
        { url: "/assets/kota-doria/purple-kota-doria-cotton-hand-block-sanganeri-print-fabric-08-fabrics-876.jpg", alt: "Angle 3 (Royal Purple Floral Details)" },
        { url: "/assets/kota-doria/blue-hand-block-bagh-print-natural-dyed-kota-doria-cotton-3pc-597.jpg", alt: "Angle 4 (Blue Hand Block Print Set)" }
      ],
      description: "Graceful Rajasthani floral motifs hand-stamped onto breathable square-checked fabric, complete with matching dupatta.",
      specifications: { "Set Content": "Top 2.5m, Bottom 2.0m, Dupatta 2.5m", "Print": "Calico Heritage Sanganer", "Colorfastness": "Lab Tested Level 4" }
    },
    {
      _id: "demo_d6",
      name: "Handcrafted Lucknowi Chikankari Pure Cotton Dupatta",
      title: "Handcrafted Lucknowi Chikankari Pure Cotton Dupatta",
      category: "Kota Doria Specialty",
      sku: "KDR-06-DUP",
      price: 1450,
      mrp: 1950,
      image: "/assets/kota-doria/red-kota-doria-cotton-hand-embroidered-lucknowi-chikankari-dupatta-19-131.jpg",
      angle1: "/assets/kota-doria/black-kota-doria-cotton-tie-dye-bandhani-fabric-09-fabrics-496.jpg",
      angle2: "/assets/kota-doria/green-kota-doria-cotton-tie-dye-bandhani-fabric-11-fabrics-863.jpg",
      angle3: "/assets/kota-doria/yellow-plain-cotton-kota-doria-fabric-11-fabrics-859.jpg",
      images: [
        { url: "/assets/kota-doria/red-kota-doria-cotton-hand-embroidered-lucknowi-chikankari-dupatta-19-131.jpg", alt: "Angle 1 (Ruby Red Embroidered Dupatta)" },
        { url: "/assets/kota-doria/black-kota-doria-cotton-tie-dye-bandhani-fabric-09-fabrics-496.jpg", alt: "Angle 2 (Bandhani Tie-Dye Fabric)" },
        { url: "/assets/kota-doria/green-kota-doria-cotton-tie-dye-bandhani-fabric-11-fabrics-863.jpg", alt: "Angle 3 (Olive Green Bandhani)" },
        { url: "/assets/kota-doria/yellow-plain-cotton-kota-doria-fabric-11-fabrics-859.jpg", alt: "Angle 4 (Mustard Yellow Plain Fabric)" }
      ],
      description: "Festive ruby red sheer dupatta ornamented with white silk thread embroidery and handcrafted border finish.",
      specifications: { "Dimensions": "2.5m x 36 Inches", "Weight": "95 grams", "Border": "Hand-rolled Picot / Zari piping" }
    }
  ]
};

const DEFAULT_DEMO_PRODUCTS = SPECIALTY_DEMO_PRODUCTS.garlic;

const SPECIALTY_COMPANIES = {
  garlic: {
    name: "Malwa Agro Fresh & Garlic Exports",
    tagline: "Sun-Cured Grade-A White Garlic • Direct Malwa Farm Collective",
    industry: "Garlic Specialty & Agri Commodity",
    district: "Baran, Rajasthan",
    state: "Rajasthan",
    odopProduct: "Garlic",
    whatsappNumber: "+91 97521 09876",
    giTagNumber: "Baran Garlic ODOP Cluster",
    udyamNumber: "UDYAM-RJ-23-0044551",
    logoUrl: "/assets/garlic/garlic-01.jpeg",
    brandColors: { primary: "#2d6a4f", secondary: "#1b4332", accent: "#d97706" },
    contact: {
      email: "procurement@malwagarlic.in",
      phone: "+91 9752109876",
      website: "https://www.malwagarlic.in",
      address: "Krishi Upaj Mandi Yard, Mandsaur-Baran Agro Belt, Rajasthan – 325205"
    },
    qrLinks: {
      businessProfile: "https://www.malwagarlic.in/catalogue",
      whatsapp: "https://wa.me/919752109876",
      website: "https://www.malwagarlic.in"
    }
  },
  kotastone: {
    name: "Supreme Granite & Stones",
    tagline: "Natural • Durable • Timeless Architectural Stone",
    industry: "Granite & Kota Stone",
    district: "Jhalawar, Rajasthan",
    state: "Rajasthan",
    odopProduct: "Kota Stone",
    whatsappNumber: "+91 90668 04666",
    giTagNumber: "Kota Stone Mining & Processing Hub",
    udyamNumber: "UDYAM-RJ-29-0012345",
    logoUrl: "/assets/kota-stone/Blue-Kota-Stone-Tiles-1.jpg",
    brandColors: { primary: "#4E5C43", secondary: "#1C1917", accent: "#C5A059" },
    contact: {
      email: "sales@supremestones.in",
      phone: "+91 9066804666",
      website: "https://www.supremestones.in",
      address: "Industrial Quarry Zone, Suket / Ramganj Mandi, Jhalawar-Kota Belt, Rajasthan – 326529"
    },
    qrLinks: {
      businessProfile: "https://www.supremestones.in/catalogue",
      whatsapp: "https://wa.me/919066804666",
      website: "https://www.supremestones.in"
    }
  },
  sandstone: {
    name: "Royal Heritage Sandstones",
    tagline: "Palatial Jodhpur & Agra Red Sandstones",
    industry: "Sandstone Facades & Landscaping",
    district: "Bundi, Rajasthan",
    state: "Rajasthan",
    odopProduct: "Sandstone",
    whatsappNumber: "+91 98290 54321",
    giTagNumber: "Bundi Royal Sandstone Consortium",
    udyamNumber: "UDYAM-RJ-08-0054321",
    logoUrl: "/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg",
    brandColors: { primary: "#b45309", secondary: "#451a03", accent: "#f59e0b" },
    contact: {
      email: "export@royalsandstone.in",
      phone: "+91 9829054321",
      website: "https://www.royalsandstone.in",
      address: "Stone Heritage Industrial Estate, Bundi-Jodhpur Highway, Rajasthan – 323001"
    },
    qrLinks: {
      businessProfile: "https://www.royalsandstone.in/catalogue",
      whatsapp: "https://wa.me/919829054321",
      website: "https://www.royalsandstone.in"
    }
  },
  kotadoria: {
    name: "Parampara Threads",
    tagline: "Royal Gossamer Handlooms • GI Tagged Atelier",
    industry: "Kota Doria Handlooms & Sarees",
    district: "Kota, Rajasthan",
    state: "Rajasthan",
    odopProduct: "Kota Doria Handlooms",
    whatsappNumber: "+91 94141 23456",
    giTagNumber: "GI Tag Reg. No. 37",
    udyamNumber: "UDYAM-RJ-20-0012345",
    logoUrl: "/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg",
    brandColors: { primary: "#7c2d12", secondary: "#431407", accent: "#d97706" },
    contact: {
      email: "orders@paramparathreads.com",
      phone: "+91 9414123456",
      website: "https://www.paramparathreads.com",
      address: "Weavers Colony, Kaithun, Kota, Rajasthan – 325001"
    },
    qrLinks: {
      businessProfile: "https://www.paramparathreads.com/catalogue",
      whatsapp: "https://wa.me/919414123456",
      website: "https://www.paramparathreads.com"
    }
  }
};

const SPECIALTY_GALLERY_PHOTOS = {
  garlic: [
    "/assets/garlic/garlic-01.jpeg",
    "/assets/garlic/garlic-02.jpeg",
    "/assets/garlic/garlic-03.jpeg",
    "/assets/garlic/garlic-04.jpeg",
    "/assets/garlic/garlic-05.jpeg",
    "/assets/garlic/garlic-06.jpeg",
    "/assets/garlic/garlic-07.jpeg",
    "/assets/garlic/garlic-08.jpeg",
    "/assets/garlic/garlic-09.jpeg",
    "/assets/garlic/garlic-10.jpeg",
    "/assets/garlic/garlic-11.jpeg",
    "/assets/garlic/garlic-12.jpeg"
  ],
  kotastone: [
    "/assets/kota-stone/Blue-Kota-Stone-Tiles-1.jpg",
    "/assets/kota-stone/Blue-Kota-Stone-Tiles-3.jpg",
    "/assets/kota-stone/Blue-Kota-Stone-Tiles-4.jpg",
    "/assets/kota-stone/Blue-Kota-Stone-Tiles-5.jpg",
    "/assets/kota-stone/KOTASTONEHIGH-POLISH8442.jpg",
    "/assets/kota-stone/blue-kota-stone-1.jpg",
    "/assets/kota-stone/blue-kota-stone-2.jpg",
    "/assets/kota-stone/blue-kota-stone-3.jpg",
    "/assets/kota-stone/Designer-Kota-Stone-Tiles.jpg",
    "/assets/kota-stone/Yellow-Kota-Stone-Tiles.jpg",
    "/assets/kota-stone/Kota-Stone-Flooring-Tiles.jpg",
    "/assets/kota-stone/Parking-Tiles-2.jpg"
  ],
  sandstone: [
    "/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg",
    "/assets/sand-stone/Autumn-Brown-Sandstone-1024x1024.jpg",
    "/assets/sand-stone/MODAK-Sandstone-Thumbnail-1-1024x1024.jpg",
    "/assets/sand-stone/Teakwood-Yellow-Vein-Sandstone.jpg",
    "/assets/sand-stone/White-Mint-Sandstone-Shotblasted-Tumbled-1024x768.jpg",
    "/assets/sand-stone/Rainbow-Sandstone-Sawn-Tiles-1024x1024.jpg",
    "/assets/sand-stone/slab1-600x500.jpg",
    "/assets/sand-stone/IMG-20151210-WA0004-600x600.jpg"
  ],
  kotadoria: [
    "/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg",
    "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-602.jpg",
    "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-754-.jpg",
    "/assets/kota-doria/bagru-hand-block-print-kota-doria-cotton-natural-dyed-3pc-unstitched-918.jpg",
    "/assets/kota-doria/black-bagh-hand-block-print-natural-dyed-kota-doria-cotton-3pc-572.jpg",
    "/assets/kota-doria/lucknowi-chikankari-hand-embroidered-kota-doria-cotton-2pc-unstitched-127.jpg",
    "/assets/kota-doria/green-kota-doria-cotton-hand-block-sanganeri-print-3pc-unstitched-858.jpg",
    "/assets/kota-doria/brown-kota-doria-cotton-hand-block-sanganeri-print-3pc-unstitched-834.jpg"
  ]
};

export function detectCompanyFamily(comp) {
  if (!comp) return "garlic";
  const fam = resolveCompanyCategory(comp);
  return fam === "general" ? "editorial" : fam;
}

export function isProductCompatibleWithFamily(product, fam) {
  if (!product) return false;
  if (!fam) return true;
  const pName = (product.name || product.title || "").toLowerCase();
  const pCat = (product.category || "").toLowerCase();
  const pSub = (product.subcategory || product.productType || "").toLowerCase();
  const pBrand = (product.brand || "").toLowerCase();
  let pImg = "";
  if (typeof product.image === "string") pImg = product.image.toLowerCase();
  else if (typeof product.img === "string") pImg = product.img.toLowerCase();
  else if (Array.isArray(product.images) && product.images[0]) {
    const f = product.images[0];
    pImg = (typeof f === "string" ? f : (f?.url || f?.img || "")).toLowerCase();
  }
  const fullP = `${pName} ${pCat} ${pSub} ${pBrand} ${pImg}`;

  if (fam === "garlic") {
    // REJECT sarees, fabrics, stones, sandstones, tiles
    if (fullP.includes("saree") || fullP.includes("doria") || fullP.includes("handloom") || fullP.includes("dupatta") || fullP.includes("lehenga") || fullP.includes("stone") || fullP.includes("sandstone") || fullP.includes("granite") || fullP.includes("marble") || fullP.includes("limestone") || fullP.includes("tile") || fullP.includes("paving") || pImg.includes("kota-doria") || pImg.includes("kota-stone") || pImg.includes("sand-stone")) {
      return false;
    }
    return fullP.includes("garlic") || fullP.includes("clove") || fullP.includes("lahsun") || fullP.includes("agro") || fullP.includes("spice") || fullP.includes("produce") || fullP.includes("fresh") || fullP.includes("kg") || fullP.includes("grade") || pImg.includes("garlic");
  }

  if (fam === "kotastone") {
    // REJECT sarees, fabrics, garlic, sandstone
    if (fullP.includes("saree") || fullP.includes("doria") || fullP.includes("handloom") || fullP.includes("garlic") || fullP.includes("clove") || fullP.includes("lahsun") || (fullP.includes("sand") && !fullP.includes("kota")) || pImg.includes("kota-doria") || pImg.includes("garlic") || pImg.includes("sand-stone")) {
      return false;
    }
    return fullP.includes("kota") || fullP.includes("limestone") || fullP.includes("stone") || fullP.includes("paving") || fullP.includes("blue") || fullP.includes("flooring") || fullP.includes("slab") || fullP.includes("tile") || pImg.includes("kota-stone");
  }

  if (fam === "sandstone") {
    // REJECT sarees, fabrics, garlic, kota limestone
    if (fullP.includes("saree") || fullP.includes("doria") || fullP.includes("handloom") || fullP.includes("garlic") || fullP.includes("clove") || fullP.includes("lahsun") || fullP.includes("kota stone") || pImg.includes("kota-doria") || pImg.includes("garlic") || pImg.includes("kota-stone")) {
      return false;
    }
    return fullP.includes("sand") || fullP.includes("sandstone") || fullP.includes("bundi") || fullP.includes("agra") || fullP.includes("dholpur") || fullP.includes("teakwood") || fullP.includes("jali") || fullP.includes("cladding") || fullP.includes("stone") || pImg.includes("sand-stone");
  }

  if (fam === "kotadoria") {
    // REJECT garlic, stones
    if (fullP.includes("garlic") || fullP.includes("clove") || fullP.includes("lahsun") || fullP.includes("stone") || fullP.includes("limestone") || fullP.includes("sandstone") || fullP.includes("granite") || fullP.includes("paving") || pImg.includes("garlic") || pImg.includes("kota-stone") || pImg.includes("sand-stone")) {
      return false;
    }
    return fullP.includes("doria") || fullP.includes("saree") || fullP.includes("handloom") || fullP.includes("khat") || fullP.includes("dupatta") || fullP.includes("silk") || fullP.includes("zari") || fullP.includes("cotton") || fullP.includes("fabric") || pImg.includes("kota-doria");
  }

  return true;
}

const FAMILY_DEFAULT_TEMPLATES = {
  garlic: "garlic:garlic-1",
  kotastone: "kotastone:ks-b1",
  sandstone: "sandstone:ss-1",
  kotadoria: "kotadoria:kd-1",
  editorial: "editorial:ed-kd1",
  simple: "simple:kd1",
  stonecat: "stonecat:x1a"
};

export default function DynamicCatalogueStudio({
  company,
  products = [],
  activeQrList = [],
  includeQr = true,
  onBack,
  allProducts = [],
  companies = [],
  onSelectCompany,
  companyProducts = [],
  selectedProductIds = [],
  onToggleProduct,
  onSelectAllProducts,
  onDeselectAllProducts
}) {
  // Template & Category Selection
  const [selectedUid, setSelectedUid] = useState(() => {
    const fam = detectCompanyFamily(company);
    return FAMILY_DEFAULT_TEMPLATES[fam] || "garlic:garlic-1";
  });
  const [activeCategory, setActiveCategory] = useState(() => {
    return detectCompanyFamily(company);
  });
  const [colorOverride, setColorOverride] = useState(null);
  const [themeOverride, setThemeOverride] = useState(null);
  const [bgTexture, setBgTexture] = useState("none");
  const [bgTextureEffect, setBgTextureEffect] = useState("high");
  const [bgTexturePlacement, setBgTexturePlacement] = useState("full");
  const [bgTextureColor, setBgTextureColor] = useState("");
  const [bgTextureScale, setBgTextureScale] = useState(100);
  const [bgTextureOpacity, setBgTextureOpacity] = useState(null);
  const [bgTextureBold, setBgTextureBold] = useState(false);
  const [customColor, setCustomColor] = useState("#2c3e91");

  const PAGE_TEXTURES = useMemo(() => [
    {
      id: "none",
      label: "Plain",
      preview: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
      getStyle: () => ({ image: "none", size: "auto", repeat: "repeat" })
    },
    {
      id: "silk-weave",
      label: "Silk Damask",
      preview: "repeating-linear-gradient(45deg, rgba(16,185,129,0.22) 0px, rgba(16,185,129,0.22) 2px, transparent 2px, transparent 8px), repeating-linear-gradient(-45deg, rgba(201,164,92,0.22) 0px, rgba(201,164,92,0.22) 2px, transparent 2px, transparent 8px), linear-gradient(180deg, rgba(201,164,92,0.08), transparent)",
      getStyle: (acc = "#c9a45c") => ({
        image: `repeating-linear-gradient(45deg, ${acc}24 0px, ${acc}24 1px, transparent 1px, transparent 12px), repeating-linear-gradient(-45deg, ${acc}1a 0px, ${acc}1a 1px, transparent 1px, transparent 12px), linear-gradient(180deg, ${acc}10 0%, transparent 35%, ${acc}0d 100%)`,
        size: "auto",
        repeat: "repeat"
      })
    },
    {
      id: "royal-glow",
      label: "Royal Glow",
      preview: "radial-gradient(circle at 15% 20%, rgba(212,175,55,0.45), transparent 55%), radial-gradient(circle at 85% 80%, rgba(16,185,129,0.38), transparent 55%), linear-gradient(135deg, rgba(212,175,55,0.12), rgba(16,185,129,0.12))",
      getStyle: (acc = "#c9a45c") => ({
        image: `radial-gradient(circle at 10% 10%, ${acc}36 0%, transparent 45%), radial-gradient(circle at 90% 90%, ${acc}30 0%, transparent 48%), radial-gradient(circle at 50% 50%, ${acc}12 0%, transparent 72%)`,
        size: "100% 100%",
        repeat: "no-repeat"
      })
    },
    {
      id: "heritage-mandala",
      label: "Royal Jaali",
      preview: "radial-gradient(circle at 50% 50%, rgba(201,164,92,0.35) 2px, transparent 2px), repeating-linear-gradient(45deg, rgba(201,164,92,0.22) 0 1px, transparent 1px 10px), repeating-linear-gradient(-45deg, rgba(201,164,92,0.22) 0 1px, transparent 1px 10px)",
      getStyle: (acc = "#c9a45c") => {
        const enc = encodeURIComponent(acc);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'><g fill='none' stroke='${enc}' stroke-opacity='0.22' stroke-width='1.1'><circle cx='48' cy='48' r='34'/><circle cx='48' cy='48' r='20'/><circle cx='48' cy='48' r='6'/><path d='M48 6 L56 40 L90 48 L56 56 L48 90 L40 56 L6 48 L40 40 Z'/><circle cx='0' cy='0' r='14'/><circle cx='96' cy='0' r='14'/><circle cx='0' cy='96' r='14'/><circle cx='96' cy='96' r='14'/></g></svg>`;
        return {
          image: `url("data:image/svg+xml,${svg}")`,
          size: "96px 96px",
          repeat: "repeat"
        };
      }
    },
    {
      id: "marble-veins",
      label: "Marble & Gold",
      preview: "linear-gradient(120deg, rgba(255,255,255,0.8) 0%, rgba(201,164,92,0.35) 35%, rgba(148,163,184,0.3) 65%, rgba(201,164,92,0.25) 100%)",
      getStyle: (acc = "#c9a45c") => ({
        image: `linear-gradient(115deg, transparent 18%, ${acc}28 29%, transparent 38%), linear-gradient(245deg, transparent 30%, ${acc}22 44%, transparent 56%), radial-gradient(ellipse at 82% 18%, ${acc}28 0%, transparent 52%), radial-gradient(ellipse at 18% 82%, ${acc}1e 0%, transparent 50%)`,
        size: "100% 100%",
        repeat: "no-repeat"
      })
    },
    {
      id: "art-deco",
      label: "Art Deco Arch",
      preview: "repeating-linear-gradient(60deg, rgba(201,164,92,0.32) 0 1.5px, transparent 1.5px 10px), repeating-linear-gradient(-60deg, rgba(201,164,92,0.32) 0 1.5px, transparent 1.5px 10px)",
      getStyle: (acc = "#c9a45c") => {
        const enc = encodeURIComponent(acc);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='${enc}' stroke-opacity='0.22' stroke-width='1.1'><path d='M0 64 A32 32 0 0 1 64 64'/><path d='M8 64 A24 24 0 0 1 56 64'/><path d='M16 64 A16 16 0 0 1 48 64'/><path d='M32 0 L32 32'/></g></svg>`;
        return {
          image: `url("data:image/svg+xml,${svg}")`,
          size: "64px 64px",
          repeat: "repeat"
        };
      }
    },
    {
      id: "botanical-leaf",
      label: "Botanical Luxe",
      preview: "radial-gradient(circle at 20% 30%, rgba(16,185,129,0.28) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(201,164,92,0.28) 0%, transparent 45%)",
      getStyle: (acc = "#c9a45c") => {
        const enc = encodeURIComponent(acc);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='${enc}' stroke-opacity='0.2' stroke-width='1.2'><path d='M50 15 C65 30, 65 55, 50 75 C35 55, 35 30, 50 15 Z'/><path d='M50 20 L50 72'/><path d='M20 50 C35 38, 65 38, 80 50 C65 62, 35 62, 20 50 Z'/></g></svg>`;
        return {
          image: `url("data:image/svg+xml,${svg}")`,
          size: "100px 100px",
          repeat: "repeat"
        };
      }
    },
    {
      id: "aurora-wash",
      label: "Color Aurora",
      preview: "linear-gradient(135deg, rgba(16,185,129,0.42) 0%, rgba(212,175,55,0.34) 50%, rgba(236,72,153,0.32) 100%)",
      getStyle: (acc = "#c9a45c") => ({
        image: `linear-gradient(135deg, ${acc}2e 0%, transparent 42%, ${acc}26 100%), radial-gradient(circle at 85% 15%, rgba(236,72,153,0.18) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(16,185,129,0.2) 0%, transparent 45%)`,
        size: "100% 100%",
        repeat: "no-repeat"
      })
    },
    {
      id: "editorial-grid",
      label: "Editorial Frame",
      preview: "linear-gradient(to right, rgba(27,67,50,0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,67,50,0.24) 1px, transparent 1px)",
      getStyle: (acc = "#c9a45c") => ({
        image: `linear-gradient(to right, ${acc}20 1px, transparent 1px), linear-gradient(to bottom, ${acc}20 1px, transparent 1px), radial-gradient(circle at 50% 50%, transparent 55%, ${acc}16 100%)`,
        size: "32px 32px, 32px 32px, 100% 100%",
        repeat: "repeat, repeat, no-repeat"
      })
    },
    {
      id: "paisley-heritage",
      label: "Paisley Buta",
      preview: "radial-gradient(circle at 30% 35%, rgba(201,164,92,0.38) 0%, transparent 35%), radial-gradient(circle at 70% 65%, rgba(16,185,129,0.28) 0%, transparent 35%)",
      getStyle: (acc = "#c9a45c") => {
        const enc = encodeURIComponent(acc);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='88' height='88' viewBox='0 0 88 88'><g fill='none' stroke='${enc}' stroke-opacity='0.22' stroke-width='1.2'><path d='M44 14 C60 14, 68 28, 62 44 C56 58, 38 66, 28 56 C18 46, 24 28, 36 24 C44 21, 50 28, 46 36 C42 42, 34 40, 36 33'/><circle cx='44' cy='74' r='3'/></g></svg>`;
        return {
          image: `url("data:image/svg+xml,${svg}")`,
          size: "88px 88px",
          repeat: "repeat"
        };
      }
    },
    {
      id: "terrazzo-luxe",
      label: "Terrazzo Luxe",
      preview: "radial-gradient(circle at 20% 25%, rgba(201,164,92,0.5) 2.5px, transparent 3px), radial-gradient(circle at 75% 35%, rgba(16,185,129,0.45) 2.5px, transparent 3px), radial-gradient(circle at 45% 75%, rgba(236,72,153,0.4) 2.5px, transparent 3px)",
      getStyle: (acc = "#c9a45c") => ({
        image: `radial-gradient(circle at 18% 22%, ${acc}45 3.5px, transparent 4px), radial-gradient(circle at 76% 32%, rgba(16,185,129,0.38) 3px, transparent 3.5px), radial-gradient(circle at 44% 74%, rgba(236,72,153,0.32) 3px, transparent 3.5px), radial-gradient(circle at 84% 82%, ${acc}35 2.5px, transparent 3px)`,
        size: "72px 72px",
        repeat: "repeat"
      })
    },
    {
      id: "chevron-luxe",
      label: "Chevron Weave",
      preview: "repeating-linear-gradient(135deg, rgba(201,164,92,0.28) 0 3px, transparent 3px 10px), repeating-linear-gradient(225deg, rgba(16,185,129,0.2) 0 3px, transparent 3px 10px)",
      getStyle: (acc = "#c9a45c") => {
        const enc = encodeURIComponent(acc);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='24' viewBox='0 0 48 24'><path d='M0 24 L24 0 L48 24' fill='none' stroke='${enc}' stroke-opacity='0.2' stroke-width='1.2'/></svg>`;
        return {
          image: `url("data:image/svg+xml,${svg}")`,
          size: "48px 24px",
          repeat: "repeat"
        };
      }
    },
    {
      id: "sunburst-halo",
      label: "Sunburst Halo",
      preview: "repeating-conic-gradient(from 0deg at 50% 50%, rgba(201,164,92,0.24) 0deg 10deg, transparent 10deg 20deg)",
      getStyle: (acc = "#c9a45c") => ({
        image: `repeating-conic-gradient(from 0deg at 50% 35%, ${acc}14 0deg 8deg, transparent 8deg 18deg), radial-gradient(circle at 50% 35%, ${acc}22 0%, transparent 60%)`,
        size: "100% 100%",
        repeat: "no-repeat"
      })
    },
    {
      id: "zari-border",
      label: "Zari Frame",
      preview: "linear-gradient(to right, rgba(201,164,92,0.4) 3px, transparent 3px), linear-gradient(to left, rgba(201,164,92,0.4) 3px, transparent 3px), linear-gradient(to bottom, rgba(201,164,92,0.4) 3px, transparent 3px), linear-gradient(to top, rgba(201,164,92,0.4) 3px, transparent 3px)",
      getStyle: (acc = "#c9a45c") => {
        const enc = encodeURIComponent(acc);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%' preserveAspectRatio='none' viewBox='0 0 400 560'><rect x='10' y='10' width='380' height='540' fill='none' stroke='${enc}' stroke-opacity='0.35' stroke-width='1.5'/><rect x='16' y='16' width='368' height='528' fill='none' stroke='${enc}' stroke-opacity='0.2' stroke-width='0.8'/></svg>`;
        return {
          image: `url("data:image/svg+xml,${svg}")`,
          size: "100% 100%",
          repeat: "no-repeat"
        };
      }
    },
    {
      id: "watercolor-wash",
      label: "Watercolor",
      preview: "radial-gradient(circle at 20% 20%, rgba(236,72,153,0.32), transparent 55%), radial-gradient(circle at 80% 30%, rgba(16,185,129,0.3), transparent 55%), radial-gradient(circle at 50% 85%, rgba(212,175,55,0.32), transparent 55%)",
      getStyle: (acc = "#c9a45c") => ({
        image: `radial-gradient(ellipse at 18% 18%, rgba(236,72,153,0.14) 0%, transparent 50%), radial-gradient(ellipse at 85% 25%, rgba(16,185,129,0.15) 0%, transparent 50%), radial-gradient(ellipse at 45% 88%, ${acc}26 0%, transparent 55%)`,
        size: "100% 100%",
        repeat: "no-repeat"
      })
    },
    {
      id: "polka-dots",
      label: "Polka Dots",
      preview: "radial-gradient(circle, rgba(201,164,92,0.55) 2px, transparent 2.5px)",
      getStyle: (acc = "#c9a45c") => ({
        image: `radial-gradient(circle, ${acc}40 2px, transparent 2.5px), radial-gradient(circle, ${acc}28 1.5px, transparent 2px)`,
        size: "24px 24px",
        repeat: "repeat"
      })
    }
  ], []);

  // Whenever the target company changes from Step 1, auto-switch the template and category to match
  const lastCompanyIdRef = useRef("");
  useEffect(() => {
    const compKey = `${company?._id || ""}_${company?.name || ""}_${company?.odopProduct || ""}_${company?.district || ""}`;
    if (compKey && compKey !== lastCompanyIdRef.current) {
      lastCompanyIdRef.current = compKey;
      setEditorCompanyId(company?._id || null);
      clearAllEditorEdits();

      const targetFam = detectCompanyFamily(company);
      const targetUid = FAMILY_DEFAULT_TEMPLATES[targetFam] || "garlic:garlic-1";

      // Check if user has a saved draft or edits in localStorage for this company
      let restoredFromDraft = false;
      try {
        const draftKey = `catalogue_draft_${company?._id || 'default'}`;
        const draftStr = localStorage.getItem(draftKey);
        if (draftStr) {
          const draft = JSON.parse(draftStr);
          const draftFam = (draft.template_uid || "").split(":")[0];
          // Only restore template and edits if it strictly belongs to targetFam!
          if (draft.template_uid && draftFam === targetFam) {
            setSelectedUid(draft.template_uid);
            setActiveCategory(targetFam);
            restoredFromDraft = true;
            if (draft.color) setColorOverride(draft.color);
            if (draft.form_json) setTextOverrides(draft.form_json);
            if (draft.design_edits_json) {
              window.DesignEdits = window.DesignEdits || {};
              window.DesignEdits[draft.template_uid] = draft.design_edits_json;
            }
          }
        }
      } catch (_) {}

      if (!restoredFromDraft) {
        setSelectedUid(targetUid);
        setActiveCategory(targetFam);
        setColorOverride(company?.brandColors?.primary || null);
        setTextOverrides({ tagline: "", why: "", apps: "", values: "" });
        if (typeof window !== "undefined") {
          window.DesignEdits = {};
        }
      }

      // In the background, check if this company has a saved MongoDB catalogue record
      if (company?._id) {
        fetchCatalogueRecords({ companyId: company._id }).then((res) => {
          if (res?.data && res.data.length > 0) {
            // Find record matching targetFam, or take latest
            const matchRec = res.data.find(r => (r.template_uid || "").split(":")[0] === targetFam) || res.data[0];
            const matchFam = (matchRec.template_uid || "").split(":")[0];
            if (matchRec.template_uid && matchFam === targetFam) {
              setCurrentRecordId(matchRec._id);
              setSelectedUid(matchRec.template_uid);
              setActiveCategory(targetFam);
              if (matchRec.design_edits_json) {
                window.DesignEdits = window.DesignEdits || {};
                window.DesignEdits[matchRec.template_uid] = Object.assign(
                  {},
                  matchRec.design_edits_json,
                  window.DesignEdits[matchRec.template_uid] || {}
                );
              }
              if (matchRec.color) setColorOverride(matchRec.color);
            } else {
              setSelectedUid(targetUid);
              setActiveCategory(targetFam);
            }
          }
        }).catch(() => {});
      }
    }
  }, [company?._id, company?.name, company?.odopProduct, company?.district]);

  // Sidebar Tool Tabs: "edit-text", "edit-photos", "templates", "copywriting"
  const [sidebarTab, setSidebarTab] = useState("templates");

  // Mobile-only 3-stage flow: "templates" -> "preview" -> "editor"
  const [isMobileScreen, setIsMobileScreen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );
  const [mobileStudioStage, setMobileStudioStage] = useState("templates");

  useEffect(() => {
    const onResize = () => setIsMobileScreen(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Catalogue Text Overrides
  const [textOverrides, setTextOverrides] = useState({
    tagline: "",
    why: "",
    apps: "",
    values: ""
  });

  // Editor & Render State
  const [isEditMode, setIsEditMode] = useState(false); // Off by default until user clicks Enable Editor
  const [pagesHtml, setPagesHtml] = useState([]);
  const [currentSel, setCurrentSel] = useState(null);
  const [catalogInfo, setCatalogInfo] = useState(null);
  const [isRendering, setIsRendering] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState({ current: 0, total: 0 });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const exportModalHostRef = useRef(null);
  const [previewScale, setPreviewScale] = useState(0.8);
  const [showHelpGuide, setShowHelpGuide] = useState(false);

  // Live Inspected Page Elements
  const [selectedInspectPage, setSelectedInspectPage] = useState(0);
  const [inspectedTexts, setInspectedTexts] = useState([]);
  const [inspectedPhotos, setInspectedPhotos] = useState([]);

  // MongoDB Catalogue Record State
  const [currentRecordId, setCurrentRecordId] = useState(null);
  const [isSavingRecord, setIsSavingRecord] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState("");
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [savedRecords, setSavedRecords] = useState([]);
  const [isLoadingRecords, setIsLoadingRecords] = useState(false);

  // Drag and Drop States
  const [draggedPageIdx, setDraggedPageIdx] = useState(null);
  const [dragOverPageIdx, setDragOverPageIdx] = useState(null);

  // Custom Gallery of Photos filtered to user's signup product category when available
  const [customGallery, setCustomGallery] = useState(() => {
    try {
      const raw = (localStorage.getItem("user_product_category") || company?.odopProduct || "").trim().toLowerCase();
      const fam = raw.includes("garlic")
        ? "garlic"
        : (raw.includes("kota stone") || raw.includes("kotastone"))
          ? "kotastone"
          : (raw.includes("sandstone") || raw.includes("sand stone"))
            ? "sandstone"
            : (raw.includes("kota doria") || raw.includes("doria") || raw.includes("handloom"))
              ? "kotadoria"
              : null;
      const saved = localStorage.getItem("catalogue_custom_gallery");
      if (fam && SPECIALTY_GALLERY_PHOTOS[fam]) {
        const uploads = saved
          ? JSON.parse(saved).filter((u) => typeof u === "string" && (u.startsWith("data:") || u.startsWith("blob:")))
          : [];
        return [...new Set([...uploads, ...SPECIALTY_GALLERY_PHOTOS[fam]])];
      }
      return saved ? JSON.parse(saved) : [
        ...SPECIALTY_GALLERY_PHOTOS.garlic.slice(0, 4),
        ...SPECIALTY_GALLERY_PHOTOS.kotastone.slice(0, 4),
        ...SPECIALTY_GALLERY_PHOTOS.kotadoria.slice(0, 3),
        ...SPECIALTY_GALLERY_PHOTOS.sandstone.slice(0, 3),
      ];
    } catch {
      return [];
    }
  });

  // Photo Upscale Dialog in Studio
  const [isStudioUpscaleOpen, setIsStudioUpscaleOpen] = useState(false);
  const [pendingStudioUploadImg, setPendingStudioUploadImg] = useState("");

  // Live Online Publishing States
  const [isPublishingLive, setIsPublishingLive] = useState(false);
  const [isLiveModalOpen, setIsLiveModalOpen] = useState(false);
  const [currentLiveUrl, setCurrentLiveUrl] = useState("");
  const [liveQrCodeUrl, setLiveQrCodeUrl] = useState("");
  const [copiedLiveLink, setCopiedLiveLink] = useState(false);

  // Company Data Bank Integration States
  const [isCompanyDataBankModalOpen, setIsCompanyDataBankModalOpen] = useState(false);
  const [companyDataBank, setCompanyDataBank] = useState(() => null);
  const [editingBankItem, setEditingBankItem] = useState(null);

  const handleSaveInlineBankEdit = async () => {
    if (!editingBankItem) return;
    const { section, index, text } = editingBankItem;
    const trimmed = String(text || "").trim();
    if (!trimmed) {
      alert("Text cannot be empty.");
      return;
    }
    const base = effectiveDataBank || {};
    const list = Array.isArray(base[section]) ? [...base[section]] : [];
    if (!list[index]) return;
    list[index] = { ...list[index], text: trimmed };
    const updated = { ...base, [section]: list };
    setCompanyDataBank(updated);
    setEditingBankItem(null);

    const compId = activeCompany?._id || company?._id;
    if (compId) {
      try {
        await updateCompanyDataBank(compId, updated);
      } catch (err) {
        console.error("Failed to update Data Bank item:", err);
      }
    }
  };
  const [dataBankFilter, setDataBankFilter] = useState("all"); // "all", "headings", "taglines", "paragraphs", "specs"
  const [dataBankCopiedId, setDataBankCopiedId] = useState(null);

  const detectedCompFam = detectCompanyFamily(company);
  const selectedPrefix = selectedUid?.split(":")[0];
  const currentFam = (selectedPrefix && !["editorial", "simple", "stonecat"].includes(selectedPrefix))
    ? selectedPrefix
    : (detectedCompFam || "garlic");

  // Dynamic Resolution of Active Category Products based on selected template / category
  const activeProducts = useMemo(() => {
    const fam = currentFam;
    const normalizeAngles = (list) =>
      (list || []).map((p) => {
        if (!p || typeof p !== "object") return p;
        const fromImages = Array.isArray(p.images)
          ? p.images.map((x) => (typeof x === "string" ? x : x?.url || x?.src || "")).filter(Boolean)
          : [];
        const unique = Array.from(
          new Set(
            [p.image, p.img, p._src, p.url, p.imageUrl, ...fromImages, p.angle1, p.angle2, p.angle3, p.angle4, p.angle5, p.angle6]
              .map((u) => (typeof u === "string" ? u.trim() : ""))
              .filter(Boolean)
          )
        ).slice(0, 6);
        if (unique.length === 0) return p;
        const angles = {};
        for (let i = 0; i < 6; i++) {
          angles[`angle${i + 1}`] = unique[i % unique.length];
        }
        return {
          ...p,
          image: unique[0],
          img: p.img || unique[0],
          ...angles,
        };
      });

    // If parent manages product selection (selectedProductIds or companyProducts is provided),
    // strictly respect the selected products (show 0 products when 0 are selected).
    if (Array.isArray(selectedProductIds) || (Array.isArray(companyProducts) && companyProducts.length > 0)) {
      if (!Array.isArray(products) || products.length === 0) {
        return [];
      }
      return normalizeAngles(products);
    }

    // 1. If explicit products array is passed from parent, filter out cross-category items!
    if (Array.isArray(products) && products.length > 0) {
      const compatible = products.filter(p => isProductCompatibleWithFamily(p, fam));
      if (compatible.length > 0) {
        return normalizeAngles(compatible);
      }
    }

    // If a real company is selected and has no products yet, return [] (do not pull other companies' or demo products)
    if (company?._id) {
      return [];
    }

    // 2. Fallback to allProducts matching this family (only when no company is selected)
    const matchingAll = (allProducts || []).filter(p => isProductCompatibleWithFamily(p, fam));
    if (matchingAll.length > 0) {
      return normalizeAngles(matchingAll);
    }

    // 3. Fallback to authentic specialty demo products for this family
    return normalizeAngles(SPECIALTY_DEMO_PRODUCTS[fam] || SPECIALTY_DEMO_PRODUCTS.garlic);
  }, [currentFam, products, allProducts, company?._id, selectedProductIds, companyProducts]);

  // Dynamic Resolution of Active Company:
  // If a company profile is selected or provided by the user, faithfully keep and use that registered company!
  const activeCompany = useMemo(() => {
    const compFam = detectCompanyFamily(company);
    const fam = currentFam;

    // Always preserve the user's selected/registered company profile when present
    const targetComp = (company && (company._id || company.name))
      ? company
      : (SPECIALTY_COMPANIES[fam] || company);

    const effectiveFam = detectCompanyFamily(targetComp);
    const defaults = SPECIALTY_COMPANIES[effectiveFam] || SPECIALTY_COMPANIES[fam] || SPECIALTY_COMPANIES.sandstone;

    if (targetComp && (targetComp.name || targetComp._id)) {
      const name = (targetComp.name || "").toLowerCase();
      const addr = (targetComp.contact?.address || "").toLowerCase();

      let resolvedOdop = targetComp.odopProduct ? targetComp.odopProduct.trim() : "";
      let resolvedDist = targetComp.district ? targetComp.district.trim() : "";

      // Correct accidental legacy defaults if present
      if ((resolvedOdop === "Kota Doria" || !resolvedOdop) && (name.includes("garlic") || name.includes("stone") || name.includes("sand") || addr.includes("mandsaur") || addr.includes("jodhpur"))) {
        if (name.includes("garlic") || addr.includes("mandsaur")) resolvedOdop = "Garlic";
        else if (name.includes("sand") || addr.includes("jodhpur") || addr.includes("bundi")) resolvedOdop = "Sandstone";
        else if (name.includes("stone") || addr.includes("jhalawar") || addr.includes("suket") || addr.includes("bangalore")) resolvedOdop = "Kota Stone";
      }

      if ((resolvedDist === "Kota" || resolvedDist === "Kota, Rajasthan" || !resolvedDist || resolvedDist === "India") &&
          (name.includes("garlic") || addr.includes("mandsaur") || addr.includes("baran") ||
           addr.includes("bangalore") || addr.includes("jigani") ||
           addr.includes("jodhpur") || name.includes("marwar") || addr.includes("bundi") ||
           addr.includes("suket") || addr.includes("jhalawar"))) {
        if (addr.includes("mandsaur")) resolvedDist = "Mandsaur, MP";
        else if (addr.includes("baran")) resolvedDist = "Baran, Rajasthan";
        else if (addr.includes("jodhpur") || name.includes("marwar")) resolvedDist = "Jodhpur, Rajasthan";
        else if (addr.includes("bundi")) resolvedDist = "Bundi, Rajasthan";
        else if (addr.includes("jhalawar") || addr.includes("suket")) resolvedDist = "Jhalawar, Rajasthan";
        else if (addr.includes("bangalore") || addr.includes("jigani")) resolvedDist = "Bangalore, Karnataka";
        else if (resolvedOdop === "Garlic") resolvedDist = "Baran, Rajasthan";
        else if (resolvedOdop === "Kota Stone") resolvedDist = "Jhalawar, Rajasthan";
        else if (resolvedOdop === "Sandstone") resolvedDist = "Bundi, Rajasthan";
      }

      const isSavedCompany = Boolean(targetComp._id);
      return {
        ...(isSavedCompany ? {} : defaults),
        ...targetComp,
        name: targetComp.name || defaults.name,
        district: resolvedDist || (targetComp.contact?.address ? targetComp.contact.address.split(",").slice(-2).join(",").trim() : (isSavedCompany ? (targetComp.state || "") : defaults.district)),
        odopProduct: resolvedOdop || targetComp.odopProduct || targetComp.industry || defaults.odopProduct,
        tagline: targetComp.tagline || (isSavedCompany ? "" : defaults.tagline),
        industry: targetComp.industry || defaults.industry,
        contact: isSavedCompany
          ? { ...(targetComp.contact || {}) }
          : { ...defaults.contact, ...(targetComp.contact || {}) },
        brandColors: targetComp.brandColors || defaults.brandColors,
        logoUrl: targetComp.logoUrl || (isSavedCompany ? "" : defaults.logoUrl)
      };
    }

    return defaults;
  }, [currentFam, company, companies]);

  // Sync Data Bank from activeCompany or fetch from server
  useEffect(() => {
    const targetComp = activeCompany || company;
    const targetFam = detectCompanyFamily(targetComp);

    if (activeCompany?.dataBank && (!activeCompany.dataBank.family || activeCompany.dataBank.family === targetFam)) {
      setCompanyDataBank(activeCompany.dataBank);
    } else if (company?.dataBank && (!company.dataBank.family || company.dataBank.family === targetFam)) {
      setCompanyDataBank(company.dataBank);
    } else if (targetComp?._id) {
      fetchCompanyDataBank(targetComp._id)
        .then((res) => {
          const bank = res?.data?.data || res?.data?.dataBank;
          if (bank && (!bank.family || bank.family === targetFam)) {
            setCompanyDataBank(bank);
          } else {
            setCompanyDataBank(getDefaultDataBank(targetComp));
          }
        })
        .catch(() => {
          setCompanyDataBank(getDefaultDataBank(targetComp));
        });
    } else {
      setCompanyDataBank(getDefaultDataBank(targetComp));
    }
  }, [activeCompany?._id, company?._id, activeCompany?.dataBank, company?.dataBank, currentFam]);

  // Effective Data Bank: Use company's custom MongoDB Data Bank, or auto-seed ODOP industry defaults
  const effectiveDataBank = useMemo(() => {
    let bank = null;
    if (companyDataBank && (companyDataBank.headings || companyDataBank.specifications)) {
      bank = companyDataBank;
    } else {
      bank = getDefaultDataBank(activeCompany || company) || {};
    }
    return {
      headings: [],
      taglines: [],
      paragraphs: [],
      featureHighlights: [],
      ...bank,
      specifications: {
        thicknesses: [],
        sizes: [],
        finishes: [],
        materials: [],
        applications: [],
        priceRanges: [],
        ...(bank?.specifications || {})
      }
    };
  }, [companyDataBank, activeCompany, company]);

  // Derive signup product family from user_product_category
  const signupFamily = useMemo(() => {
    const raw = (localStorage.getItem("user_product_category") || company?.odopProduct || "").trim().toLowerCase();
    if (raw.includes("garlic")) return "garlic";
    if (raw.includes("kota stone") || raw.includes("kotastone")) return "kotastone";
    if (raw.includes("sandstone") || raw.includes("sand stone")) return "sandstone";
    if (raw.includes("kota doria") || raw.includes("doria") || raw.includes("handloom")) return "kotadoria";
    return null;
  }, [company?.odopProduct]);

  // Real Photo Bank (Garlic, Kota Stone, Kota Doria, Sandstone) state & filtering
  const [assetTab, setAssetTab] = useState(() => signupFamily || "all");
  const [assetSearch, setAssetSearch] = useState("");

  useEffect(() => {
    if (signupFamily) {
      setAssetTab(signupFamily);
    }
  }, [signupFamily]);

  const filteredAssets = useMemo(() => {
    const effectiveTab = signupFamily || assetTab;
    let list = [];
    if (effectiveTab === "all") {
      list = [...GARLIC_ASSETS, ...KOTA_STONE_ASSETS, ...KOTA_DORIA_ASSETS, ...SAND_STONE_ASSETS];
    } else if (effectiveTab === "garlic") {
      list = GARLIC_ASSETS;
    } else if (effectiveTab === "kotastone") {
      list = KOTA_STONE_ASSETS;
    } else if (effectiveTab === "kotadoria") {
      list = KOTA_DORIA_ASSETS;
    } else if (effectiveTab === "sandstone") {
      list = SAND_STONE_ASSETS;
    }
    if (assetSearch.trim()) {
      const q = assetSearch.toLowerCase().trim();
      list = list.filter(a => a.title.toLowerCase().includes(q) || a.filename.toLowerCase().includes(q));
    }
    return list;
  }, [assetTab, assetSearch, signupFamily]);

  const handleInsertAssetPhoto = (assetUrl, targetPageIdx = selectedInspectPage) => {
    const host = previewHostRef.current;
    if (!host) return;
    const cards = host.querySelectorAll(".pvpage");
    const targetCard = cards[targetPageIdx] || cards[0];
    if (!targetCard) return;
    const pg = targetCard.firstElementChild;
    if (!pg) return;

    const existingCustomEls = pg.querySelectorAll(".custom-user-el");
    const topOffset = Math.min(820, 160 + existingCustomEls.length * 60);

    const el = document.createElement("div");
    el.className = "custom-user-el photo-frame";
    el.setAttribute("data-custom-el", "true");
    el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;width:320px;height:220px;border-radius:12px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.18);cursor:move;z-index:60;background:#f8fafc;`;

    const img = document.createElement("img");
    img.src = assetUrl;
    img.alt = "Inserted asset";
    img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
    el.appendChild(img);

    pg.appendChild(el);
    select(el, targetCard);
    refreshInspectedElements(targetPageIdx);
    confetti({ particleCount: 40, spread: 50 });
  };

  // Interactive Swap Image Modal State
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);
  const [swapModalTarget, setSwapModalTarget] = useState(null); // { el, inner, url, pageIdx, pIdx, key, label }
  const [swapModalCategory, setSwapModalCategory] = useState("all");
  const [swapModalSearch, setSwapModalSearch] = useState("");
  const [customPhotoUrlInput, setCustomPhotoUrlInput] = useState("");

  const swapModalImages = useMemo(() => {
    let list = [];
    if (swapModalCategory === "all") {
      list = [...SAND_STONE_ASSETS, ...KOTA_STONE_ASSETS, ...KOTA_DORIA_ASSETS, ...GARLIC_ASSETS];
    } else if (swapModalCategory === "sandstone") {
      list = SAND_STONE_ASSETS;
    } else if (swapModalCategory === "kotastone") {
      list = KOTA_STONE_ASSETS;
    } else if (swapModalCategory === "kotadoria") {
      list = KOTA_DORIA_ASSETS;
    } else if (swapModalCategory === "garlic") {
      list = GARLIC_ASSETS;
    } else if (swapModalCategory === "products") {
      list = activeProducts.map((p, idx) => ({
        title: p.name || p.title || `Product #${idx + 1}`,
        filename: p.sku || `Product-${idx + 1}`,
        url: p.image || (p.images && p.images[0]?.url) || ""
      })).filter(p => Boolean(p.url));
    }
    if (swapModalSearch.trim()) {
      const q = swapModalSearch.toLowerCase().trim();
      list = list.filter(a => a.title.toLowerCase().includes(q) || (a.filename && a.filename.toLowerCase().includes(q)));
    }
    return list;
  }, [swapModalCategory, swapModalSearch, activeProducts]);

  const handleOpenSwapForInspectedPhoto = (photoItem, photoIdx) => {
    setSwapModalTarget({
      el: photoItem.el,
      inner: photoItem.el,
      url: photoItem.url,
      pageIdx: selectedInspectPage,
      pIdx: photoIdx,
      key: photoItem.key,
      label: `Photo #${photoIdx + 1} on Page ${selectedInspectPage + 1}`
    });
    if (currentFam === "sandstone") setSwapModalCategory("sandstone");
    else if (currentFam === "kotastone") setSwapModalCategory("kotastone");
    else if (currentFam === "kotadoria") setSwapModalCategory("kotadoria");
    else if (currentFam === "garlic") setSwapModalCategory("garlic");
    else setSwapModalCategory("all");

    setIsSwapModalOpen(true);
  };

  const handleExecutePhotoSwap = (newImageUrl) => {
    if (!swapModalTarget || !swapModalTarget.el || !newImageUrl) return;

    applyEdit(swapModalTarget.el, { customImg: newImageUrl, photo: undefined }, newImageUrl);

    // Immediately update the DOM element in real time
    const targetInner = swapModalTarget.inner || swapModalTarget.el;
    if (targetInner) {
      if (targetInner.tagName === "IMG") {
        targetInner.src = newImageUrl;
      } else if (targetInner.tagName && targetInner.tagName.toLowerCase() === "image") {
        targetInner.setAttribute("href", newImageUrl);
        targetInner.setAttribute("xlink:href", newImageUrl);
      } else {
        const childImg = targetInner.querySelector && targetInner.querySelector("img");
        if (childImg) childImg.src = newImageUrl;
        else targetInner.style.backgroundImage = `url("${newImageUrl}")`;
      }
    }

    const pv = swapModalTarget.el.closest(".pvpage");
    if (pv) {
      const key = keyFor(swapModalTarget.el, pv);
      if (!window.DesignEdits) window.DesignEdits = {};
      if (!window.DesignEdits[selectedUid]) window.DesignEdits[selectedUid] = {};
      window.DesignEdits[selectedUid][key] = Object.assign(
        {},
        window.DesignEdits[selectedUid][key] || {},
        { kind: "photo", customImg: newImageUrl, photo: undefined }
      );
    }

    if (!customGallery.includes(newImageUrl)) {
      const updated = [newImageUrl, ...customGallery.slice(0, 19)];
      setCustomGallery(updated);
      try {
        localStorage.setItem("catalogue_custom_gallery", JSON.stringify(updated));
      } catch (_) {}
    }

    refreshInspectedElements(swapModalTarget.pageIdx != null ? swapModalTarget.pageIdx : selectedInspectPage);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setIsSwapModalOpen(false);
    setSwapModalTarget(null);
  };

  const handleApplyAssetImage = (assetUrl) => {
    if (swapModalTarget && swapModalTarget.el) {
      handleApplyCustomPhoto(swapModalTarget, assetUrl);
      confetti({ particleCount: 35, spread: 50 });
      return;
    }
    if (inspectedPhotos.length > 0) {
      handleApplyCustomPhoto(inspectedPhotos[0], assetUrl);
      confetti({ particleCount: 35, spread: 50 });
    } else {
      handleInsertAssetPhoto(assetUrl);
    }
  };

  const handleReorderPages = (fromIdx, toIdx) => {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0) return;
    const newPages = [...pagesHtml];
    const [moved] = newPages.splice(fromIdx, 1);
    newPages.splice(toIdx, 0, moved);
    setPagesHtml(newPages);

    // Reorder DOM cards in previewHostRef
    const host = previewHostRef.current;
    if (host) {
      const cards = Array.from(host.querySelectorAll(".pvpage"));
      if (cards[fromIdx]) {
        const movedCard = cards[fromIdx];
        if (toIdx >= cards.length - 1) {
          host.appendChild(movedCard);
        } else {
          const refCard = toIdx > fromIdx ? cards[toIdx].nextSibling : cards[toIdx];
          host.insertBefore(movedCard, refCard);
        }
        // Update tags and dataset.i
        const updatedCards = host.querySelectorAll(".pvpage");
        updatedCards.forEach((c, i) => {
          c.dataset.i = i;
          const tag = c.querySelector(".pvtag");
          if (tag) tag.textContent = `Page ${i + 1} of ${updatedCards.length}`;
        });
        if (currentSel) onRendered(currentSel);
        refreshInspectedElements(0);
      }
    }
  };

  // Add a new page to the catalogue (blank, showcase, or gallery)
  const handleAddPage = (layoutType = "blank") => {
    const [pw, ph] = (currentSel && currentSel.size) || [794, 1123];
    const brandColor = colorOverride || "#2563eb";
    const compName = company?.name || "Supreme Granite & Stones";
    const pNum = pagesHtml.length + 1;

    let pageContentHtml = "";
    if (layoutType === "blank") {
      pageContentHtml = `
        <div style="position:absolute;left:56px;top:50px;right:56px;height:4px;background:${brandColor};border-radius:2px;"></div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:70px;font-size:28px;font-weight:800;font-family:'Montserrat',sans-serif;color:#1e293b;line-height:1.2;">
          Page ${pNum} Title
        </div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:115px;font-size:14px;font-weight:600;font-family:'Montserrat',sans-serif;color:${brandColor};letter-spacing:1.5px;text-transform:uppercase;">
          Custom Section Subtitle
        </div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:150px;width:80px;height:2px;background:${brandColor};border-radius:1px;"></div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:175px;font-size:14px;font-weight:400;font-family:'Montserrat',sans-serif;color:#475569;line-height:1.6;max-width:620px;">
          This is a fresh custom page. Use the "+ Elements" panel on the left to add more headings, paragraphs, callout boxes, price tags, and custom photos!
        </div>
      `;
    } else if (layoutType === "showcase") {
      pageContentHtml = `
        <div style="position:absolute;left:0;top:0;right:0;height:6px;background:${brandColor};"></div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:50px;font-size:28px;font-weight:800;font-family:'Montserrat',sans-serif;color:#1e293b;">
          Featured Collection Spotlight
        </div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:95px;font-size:14px;font-weight:600;color:${brandColor};text-transform:uppercase;letter-spacing:1px;">
          Architectural Mastery &bull; ${compName}
        </div>
        <div class="custom-user-el photo-frame" data-custom-el="true" style="position:absolute;left:56px;top:135px;width:${pw - 112}px;height:380px;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.12);background:#f1f5f9;">
          <img src="/assets/kota-stone/Blue-Kota-Stone-Tiles-1.jpg" alt="Showcase" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:540px;font-size:20px;font-weight:700;color:#1e293b;">
          Specifications &amp; Applications
        </div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:575px;font-size:13.5px;color:#475569;line-height:1.6;max-width:${pw - 112}px;">
          Direct-from-quarry processing with computerized high-precision calibration. Suited for heavy-footfall commercial walkways, luxury residential villas, and exterior facade claddings.
        </div>
      `;
    } else if (layoutType === "gallery") {
      const gWidth = Math.floor((pw - 112 - 20) / 2);
      pageContentHtml = `
        <div style="position:absolute;left:56px;top:50px;right:56px;height:4px;background:${brandColor};border-radius:2px;"></div>
        <div class="custom-user-el" data-custom-el="true" style="position:absolute;left:56px;top:70px;font-size:28px;font-weight:800;font-family:'Montserrat',sans-serif;color:#1e293b;">
          Product Gallery &amp; Finishes
        </div>
        <div class="custom-user-el photo-frame" data-custom-el="true" style="position:absolute;left:56px;top:130px;width:${gWidth}px;height:240px;border-radius:10px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,0.1);">
          <img src="/assets/kota-stone/Designer-Kota-Stone-Tiles.jpg" alt="G1" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
        <div class="custom-user-el photo-frame" data-custom-el="true" style="position:absolute;left:${56 + gWidth + 20}px;top:130px;width:${gWidth}px;height:240px;border-radius:10px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,0.1);">
          <img src="/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg" alt="G2" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
        <div class="custom-user-el photo-frame" data-custom-el="true" style="position:absolute;left:56px;top:400px;width:${gWidth}px;height:240px;border-radius:10px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,0.1);">
          <img src="/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg" alt="G3" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
        <div class="custom-user-el photo-frame" data-custom-el="true" style="position:absolute;left:${56 + gWidth + 20}px;top:400px;width:${gWidth}px;height:240px;border-radius:10px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,0.1);">
          <img src="/assets/garlic/garlic-01.jpeg" alt="G4 (Garlic)" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
      `;
    }

    const newPageHtml = `<div class="pg custom-added-page" style="width:${pw}px;height:${ph}px;position:relative;overflow:hidden;background:#ffffff;box-sizing:border-box;">${pageContentHtml}</div>`;
    const newPages = [...pagesHtml, newPageHtml];
    setPagesHtml(newPages);

    // Append to live DOM
    const host = previewHostRef.current;
    if (host) {
      const s = previewScale;
      const W = Math.round(pw * s);
      const H = Math.round(ph * s);
      const pageCard = document.createElement("div");
      pageCard.className = "pvpage";
      pageCard.dataset.i = newPages.length - 1;
      pageCard.dataset.s = s;
      pageCard.style.cssText = `position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#ffffff;margin:0 auto 24px;box-shadow:0 12px 36px rgba(0,0,0,0.45);border-radius:6px;`;
      pageCard.innerHTML = newPageHtml;

      const pg = pageCard.firstElementChild;
      if (pg) {
        pg.style.cssText += `;position:absolute;left:0;top:0;margin:0;transform-origin:0 0;transform:scale(${s})`;
        if (themeOverride) {
          if (themeOverride.bg) {
            pg.style.setProperty("--bg", themeOverride.bg);
            pg.style.setProperty("--page-bg", themeOverride.bg);
            pg.style.setProperty("--paper", themeOverride.bg);
            pg.style.setProperty("--cream", themeOverride.bg);
            pg.style.setProperty("--soft", themeOverride.bg);
            pg.style.background = themeOverride.bg;
          }
          if (themeOverride.acc) {
            pg.style.setProperty("--acc", themeOverride.acc);
            pg.style.setProperty("--accent", themeOverride.acc);
            pg.style.setProperty("--gold", themeOverride.acc);
            pg.style.setProperty("--teal", themeOverride.acc);
          }
          if (themeOverride.ink) {
            pg.style.setProperty("--ink", themeOverride.ink);
            pg.style.setProperty("--onDark", themeOverride.ink);
            pg.style.color = themeOverride.ink;
          }
        }
        if (bgTexture && bgTexture !== "none") {
          const tex = PAGE_TEXTURES.find((t) => t.id === bgTexture);
          if (tex) {
            const activeAcc = bgTextureColor || (themeOverride && themeOverride.acc) || colorOverride || (sel && sel.theme && sel.theme.acc) || "#c9a45c";
            const st = tex.getStyle(activeAcc);
            const texLayer = document.createElement("div");
            texLayer.className = "pv-texture-overlay";
            const effectOpacity = bgTextureOpacity !== null
              ? (bgTextureOpacity / 100).toFixed(2)
              : (bgTextureEffect === "low" ? "0.35" : bgTextureEffect === "medium" ? "0.68" : "1");
            const scaledSize = bgTextureScale !== 100 && typeof st.size === "string" && st.size.includes("px")
              ? st.size.replace(/(\d+(?:\.\d+)?)px/g, (_, n) => `${Math.round(Number(n) * (bgTextureScale / 100))}px`)
              : st.size;
            const maskCss = bgTexturePlacement === "sidelined"
              ? "mask-image:linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%);-webkit-mask-image:linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%);"
              : bgTexturePlacement === "border"
              ? "mask-image:radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%);-webkit-mask-image:radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%);"
              : "";
            const boldFilter = bgTextureBold
              ? `filter:drop-shadow(0 0 0.85px ${activeAcc}) drop-shadow(0 0 0.85px ${activeAcc}) saturate(1.4);`
              : "";
            pg.style.isolation = "isolate";
            texLayer.style.cssText = `position:absolute;inset:0;pointer-events:none;z-index:-1;opacity:${effectOpacity};${boldFilter}${maskCss}`;
            texLayer.style.backgroundImage = st.image;
            texLayer.style.backgroundSize = scaledSize;
            texLayer.style.backgroundRepeat = st.repeat;
            pg.insertBefore(texLayer, pg.firstChild);
          }
        }
      }

      const tag = document.createElement("div");
      tag.className = "pvtag";
      tag.textContent = `Page ${newPages.length} of ${newPages.length}`;
      pageCard.appendChild(tag);
      host.appendChild(pageCard);

      // Re-index all pvtag labels
      const allCards = host.querySelectorAll(".pvpage");
      allCards.forEach((c, idx) => {
        c.dataset.i = idx;
        const tg = c.querySelector(".pvtag");
        if (tg) tg.textContent = `Page ${idx + 1} of ${allCards.length}`;
      });

      if (currentSel) onRendered(currentSel);
      setSelectedInspectPage(newPages.length - 1);
      refreshInspectedElements(newPages.length - 1);
      setTimeout(() => {
        scrollToCard(pageCard);
      }, 50);
    }

    confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } });
  };

  // Duplicate an existing page
  const handleDuplicatePage = (pageIdx) => {
    const host = previewHostRef.current;
    let pageHtmlToCopy = pagesHtml[pageIdx];
    if (host) {
      const cards = host.querySelectorAll(".pvpage");
      if (cards[pageIdx] && cards[pageIdx].firstElementChild) {
        pageHtmlToCopy = cards[pageIdx].firstElementChild.outerHTML;
      }
    }

    const newPages = [...pagesHtml];
    newPages.splice(pageIdx + 1, 0, pageHtmlToCopy);
    setPagesHtml(newPages);

    // Sync DOM host
    if (host) {
      const [pw, ph] = (currentSel && currentSel.size) || [794, 1123];
      const s = previewScale;
      const W = Math.round(pw * s);
      const H = Math.round(ph * s);

      const pageCard = document.createElement("div");
      pageCard.className = "pvpage";
      pageCard.dataset.s = s;
      pageCard.style.cssText = `position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#ffffff;margin:0 auto 24px;box-shadow:0 12px 36px rgba(0,0,0,0.45);border-radius:6px;`;
      pageCard.innerHTML = pageHtmlToCopy;

      const pg = pageCard.firstElementChild;
      if (pg) {
        pg.style.cssText += `;position:absolute;left:0;top:0;margin:0;transform-origin:0 0;transform:scale(${s})`;
        if (themeOverride) {
          if (themeOverride.bg) {
            pg.style.setProperty("--bg", themeOverride.bg);
            pg.style.setProperty("--page-bg", themeOverride.bg);
            pg.style.setProperty("--paper", themeOverride.bg);
            pg.style.setProperty("--cream", themeOverride.bg);
            pg.style.setProperty("--soft", themeOverride.bg);
            pg.style.background = themeOverride.bg;
          }
          if (themeOverride.acc) {
            pg.style.setProperty("--acc", themeOverride.acc);
            pg.style.setProperty("--accent", themeOverride.acc);
            pg.style.setProperty("--gold", themeOverride.acc);
            pg.style.setProperty("--teal", themeOverride.acc);
          }
          if (themeOverride.ink) {
            pg.style.setProperty("--ink", themeOverride.ink);
            pg.style.setProperty("--onDark", themeOverride.ink);
            pg.style.color = themeOverride.ink;
          }
        }
        if (bgTexture && bgTexture !== "none") {
          const tex = PAGE_TEXTURES.find((t) => t.id === bgTexture);
          if (tex) {
            const activeAcc = bgTextureColor || (themeOverride && themeOverride.acc) || colorOverride || (sel && sel.theme && sel.theme.acc) || "#c9a45c";
            const st = tex.getStyle(activeAcc);
            const texLayer = document.createElement("div");
            texLayer.className = "pv-texture-overlay";
            const effectOpacity = bgTextureOpacity !== null
              ? (bgTextureOpacity / 100).toFixed(2)
              : (bgTextureEffect === "low" ? "0.35" : bgTextureEffect === "medium" ? "0.68" : "1");
            const scaledSize = bgTextureScale !== 100 && typeof st.size === "string" && st.size.includes("px")
              ? st.size.replace(/(\d+(?:\.\d+)?)px/g, (_, n) => `${Math.round(Number(n) * (bgTextureScale / 100))}px`)
              : st.size;
            const maskCss = bgTexturePlacement === "sidelined"
              ? "mask-image:linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%);-webkit-mask-image:linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%);"
              : bgTexturePlacement === "border"
              ? "mask-image:radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%);-webkit-mask-image:radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%);"
              : "";
            const boldFilter = bgTextureBold
              ? `filter:drop-shadow(0 0 0.85px ${activeAcc}) drop-shadow(0 0 0.85px ${activeAcc}) saturate(1.4);`
              : "";
            pg.style.isolation = "isolate";
            texLayer.style.cssText = `position:absolute;inset:0;pointer-events:none;z-index:-1;opacity:${effectOpacity};${boldFilter}${maskCss}`;
            texLayer.style.backgroundImage = st.image;
            texLayer.style.backgroundSize = scaledSize;
            texLayer.style.backgroundRepeat = st.repeat;
            pg.insertBefore(texLayer, pg.firstChild);
          }
        }
      }

      const tag = document.createElement("div");
      tag.className = "pvtag";
      pageCard.appendChild(tag);

      const cards = Array.from(host.querySelectorAll(".pvpage"));
      if (pageIdx >= cards.length - 1) {
        host.appendChild(pageCard);
      } else {
        host.insertBefore(pageCard, cards[pageIdx + 1]);
      }

      const allCards = host.querySelectorAll(".pvpage");
      allCards.forEach((c, idx) => {
        c.dataset.i = idx;
        const tg = c.querySelector(".pvtag");
        if (tg) tg.textContent = `Page ${idx + 1} of ${allCards.length}`;
      });

      if (currentSel) onRendered(currentSel);
      setSelectedInspectPage(pageIdx + 1);
      refreshInspectedElements(pageIdx + 1);
      setTimeout(() => {
        scrollToCard(pageCard);
      }, 50);
    }

    confetti({ particleCount: 50, spread: 50 });
  };

  // Delete a page
  const [pendingDeletePageIdx, setPendingDeletePageIdx] = useState(null);

  const handleDeletePage = (pageIdx) => {
    if (pagesHtml.length <= 1) {
      alert("A catalogue must contain at least one page.");
      return;
    }
    setPendingDeletePageIdx(pageIdx);
  };

  const confirmDeletePage = () => {
    if (pendingDeletePageIdx === null) return;
    const pageIdx = pendingDeletePageIdx;
    setPendingDeletePageIdx(null);

    const newPages = pagesHtml.filter((_, i) => i !== pageIdx);
    setPagesHtml(newPages);

    const host = previewHostRef.current;
    if (host) {
      const cards = Array.from(host.querySelectorAll(".pvpage"));
      if (cards[pageIdx]) {
        cards[pageIdx].remove();
        const remaining = host.querySelectorAll(".pvpage");
        remaining.forEach((c, idx) => {
          c.dataset.i = idx;
          const tg = c.querySelector(".pvtag");
          if (tg) tg.textContent = `Page ${idx + 1} of ${remaining.length}`;
          const db = c.querySelector(".pvdel-mobile");
          if (db) {
            db.setAttribute("aria-label", `Delete Page ${idx + 1}`);
            db.onclick = (e) => {
              e.stopPropagation();
              handleDeletePage(idx);
            };
          }
        });
        if (currentSel) onRendered(currentSel);
        const nextIdx = Math.max(0, Math.min(pageIdx, remaining.length - 1));
        setSelectedInspectPage(nextIdx);
        refreshInspectedElements(nextIdx);
      }
    }
  };

  // Add an extra element to a page (heading, subheading, paragraph, callout, price tag, bullet, photo, divider)
  const handleAddElement = (type, targetPageIdx = selectedInspectPage, customText = null) => {
    const host = previewHostRef.current;
    if (!host) return;
    const cards = host.querySelectorAll(".pvpage");
    const targetCard = cards[targetPageIdx] || cards[0];
    if (!targetCard) return;
    const pg = targetCard.firstElementChild;
    if (!pg) return;

    const brandColor = colorOverride || "#2563eb";
    const existingCustomEls = pg.querySelectorAll(".custom-user-el");
    const topOffset = Math.min(850, 150 + existingCustomEls.length * 65);

    let el = document.createElement("div");
    el.className = "custom-user-el";
    el.setAttribute("data-custom-el", "true");

    if (type === "heading" || type === "h1") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:30px;font-weight:800;font-family:'Montserrat',sans-serif;color:#1e293b;line-height:1.2;cursor:move;z-index:60;max-width:640px;`;
      el.textContent = customText || "New Headline Title";
    } else if (type === "subheading" || type === "h2") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:18px;font-weight:700;font-family:'Montserrat',sans-serif;color:${brandColor};text-transform:uppercase;letter-spacing:1.5px;cursor:move;z-index:60;max-width:640px;`;
      el.textContent = customText || "Section Subheading";
    } else if (type === "paragraph" || type === "body") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:14px;font-weight:400;font-family:'Montserrat',sans-serif;color:#475569;line-height:1.6;cursor:move;z-index:60;max-width:560px;`;
      el.textContent = customText || "Enter descriptive paragraph copy here. Natural split textures, precision calibration, and durable architectural appeal.";
    } else if (type === "textarea") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:14px;font-weight:400;font-family:'Montserrat',sans-serif;color:#334155;line-height:1.6;cursor:move;z-index:60;max-width:580px;background:rgba(248,250,252,0.9);border:1px solid #e2e8f0;border-radius:8px;padding:12px 16px;`;
      el.textContent = customText || "Multi-line text area content. Ideal for detailed technical specifications, project certifications, warranty terms, and company narrative.";
    } else if (type === "text") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:15px;font-weight:600;font-family:'Montserrat',sans-serif;color:#1e293b;cursor:move;z-index:60;max-width:480px;`;
      el.textContent = customText || "Custom Text Element";
    } else if (type === "callout") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:13.5px;font-weight:600;font-family:'Montserrat',sans-serif;color:#1e293b;background:rgba(59,130,246,0.08);border-left:4px solid ${brandColor};border-radius:6px;padding:12px 18px;cursor:move;z-index:60;max-width:480px;line-height:1.5;`;
      el.textContent = customText || " Special Note: Available in custom finishes, edge profiles, and direct nationwide dispatch.";
    } else if (type === "price") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:18px;font-weight:800;font-family:'Montserrat',sans-serif;color:#ffffff;background:#0f172a;border-radius:99px;padding:8px 22px;display:inline-block;cursor:move;z-index:60;box-shadow:0 4px 14px rgba(0,0,0,0.18);`;
      el.textContent = customText || "₹ 1,450 / sq.ft";
    } else if (type === "bullet") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;font-size:13.5px;font-weight:600;font-family:'Montserrat',sans-serif;color:#059669;background:#ecfdf5;border:1.5px solid #a7f3d0;border-radius:8px;padding:8px 16px;display:inline-block;cursor:move;z-index:60;`;
      el.textContent = customText || " 100% Anti-Slip & Weatherproof Natural Stone";
    } else if (type === "photo") {
      el.className = "custom-user-el photo-frame";
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;width:300px;height:200px;border-radius:10px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.12);cursor:move;z-index:60;background:#f8fafc;`;
      const img = document.createElement("img");
      const famDefaultImg = currentFam === "kotadoria" ? "/assets/kota-doria/0X2A0389_db4c4b42-1d9b-405b-9ea0-664b5017af38.jpg" : currentFam === "sandstone" ? "/assets/sand-stone/Agra-Red-Sandstone-Sandblasted.jpg" : "/assets/kota-stone/Blue-Kota-Stone-Tiles-1.jpg";
      img.src = famDefaultImg;
      img.alt = "Added photo";
      img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
      el.appendChild(img);
    } else if (type === "divider") {
      el.style.cssText = `position:absolute;left:56px;top:${topOffset}px;width:240px;height:3px;background:${brandColor};border-radius:2px;cursor:move;z-index:60;`;
    }

    pg.appendChild(el);

    // Select the new element & start inline text editing if text
    select(el, targetCard);
    if (type !== "photo" && type !== "divider") {
      startText(el);
    }

    refreshInspectedElements(targetPageIdx);
    setSidebarTab("edit-text");
  };

  // Delete an inspected element
  const handleDeleteElement = (item) => {
    if (!item || !item.el) return;
    item.el.remove();
    select(null);
    if (currentSel) onRendered(currentSel);
    refreshInspectedElements(selectedInspectPage);
  };

  const previewHostRef = useRef(null);
  const containerRef = useRef(null);

  const scrollToCard = (target) => {
    if (!target) return;
    const card = target.closest ? (target.closest(".pvpage") || target) : target;
    const container = card.closest ? card.closest(".dyn-preview-container") : null;
    if (container && card.offsetTop !== undefined) {
      const topOffset = card.offsetTop - container.offsetTop - 16;
      container.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
    }
  };

  // Group templates by family with 4 primary product categories
  const categoryGroups = useMemo(() => {
    const groups = [
      { key: "garlic", title: " Garlic Specialty (8 Templates)", desc: "Organic farm harvest, bulb sizing 40-65mm, dehydrated flakes, export specifications & B2B matrices", fam: "garlic" },
      { key: "kotastone", title: " Kota Stone Specialty (8 Templates)", desc: "Geometric architectural cuts, calibrated limestone, mirror polish, leather finishes & heavy paving", fam: "kotastone" },
      { key: "sandstone", title: " Sand Stone Specialty (8 Templates)", desc: "Royal Jodhpur gold, exotic rainbow/teakwood veins, facade cladding & ASTM tested physical properties", fam: "sandstone" },
      { key: "kotadoria", title: " Kota Doria Specialty (10 Templates)", desc: "Royal gossamer handlooms, Parampara wholesale suite, Silken Saga celebration wedding lookbook & GI sarees", fam: "kotadoria" },
      { key: "editorial", title: " Editorial Luxury Lookbook", desc: "High-fashion magazine spreads, soft serif typography, large hero imagery", fam: "editorial" },
      { key: "stonecat", title: " Trade & Export Catalogue", desc: "Commercial landscape spreads, technical spec matrices, mosaic swatches", fam: "stonecat" },
      { key: "simple", title: " Modern & Clean Signatures", desc: "Versatile, structured card grids, spec rows, masonry & contact closing", fam: "simple" }
    ];

    const rawCat = (localStorage.getItem("user_product_category") || company?.odopProduct || "").trim().toLowerCase();
    let visibleGroups = groups;
    if (rawCat.includes("garlic")) {
      visibleGroups = groups.filter((g) => g.key === "garlic");
    } else if (rawCat.includes("kota stone")) {
      visibleGroups = groups.filter((g) => g.key === "kotastone");
    } else if (rawCat.includes("sandstone") || rawCat.includes("sand stone")) {
      visibleGroups = groups.filter((g) => g.key === "sandstone");
    } else if (rawCat.includes("kota doria") || rawCat.includes("doria")) {
      visibleGroups = groups.filter((g) => g.key === "kotadoria");
    }

    return visibleGroups.map(g => {
      const items = TEMPLATE_REGISTRY.filter(r => r.fam === g.fam);
      return { ...g, items };
    });
  }, [company?.odopProduct]);

  // Initialize text defaults and auto-align copywriting based on activeCompany & selected template
  useEffect(() => {
    const comp = activeCompany || company;
    if (comp) {
      const compFam = detectCompanyFamily(comp) || currentFam || "garlic";
      const cProd = comp.odopProduct || (
        compFam === "garlic" ? "Garlic" :
        compFam === "kotastone" ? "Kota Stone" :
        compFam === "sandstone" ? "Sandstone" :
        "Kota Doria"
      );
      const resolvedDist = comp.district || (
        compFam === "garlic" ? "Baran, Rajasthan" :
        compFam === "kotastone" ? "Jhalawar, Rajasthan" :
        compFam === "sandstone" ? "Bundi, Rajasthan" :
        "Kota, Rajasthan"
      );
      const copy = getCopy({
        ent: comp.name,
        district: resolvedDist,
        product: cProd
      });
      setTextOverrides({
        tagline: comp.tagline || copy.tagline || "",
        why: (copy.why || []).join("\n"),
        apps: (copy.apps || []).join("\n"),
        values: (copy.values || []).map(v => `${v[0]}: ${v[1]}`).join("\n")
      });
    }
  }, [activeCompany?.name, activeCompany?.odopProduct, currentFam]);

  // Adjust preview scaler width dynamically based on available container width
  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current && currentSel) {
        const isMobile = window.innerWidth <= 768;
        const pad = isMobile ? 8 : 56;
        const hostW = isMobile && previewHostRef.current?.clientWidth ? previewHostRef.current.clientWidth : containerRef.current.clientWidth;
        const availableW = hostW - pad;
        const pageW = (currentSel.size && currentSel.size[0]) || 794;
        if (availableW > 0) {
          const minScale = isMobile ? 0.25 : 0.4;
          const s = Math.min(1.0, Math.max(minScale, availableW / pageW));
          setPreviewScale(Number(s.toFixed(2)));
        }
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    let ro;
    if (containerRef.current && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateScale);
      ro.observe(containerRef.current);
    }
    return () => {
      window.removeEventListener("resize", updateScale);
      if (ro) ro.disconnect();
    };
  }, [currentSel]);

  // Scan current page for all text elements & photos for the inspector
  const refreshInspectedElements = (pageIdx = selectedInspectPage) => {
    const host = previewHostRef.current;
    if (!host) return;
    const cards = host.querySelectorAll(".pvpage");
    const card = cards[pageIdx] || cards[0];
    if (!card) return;
    const pg = card.firstElementChild;
    if (!pg) return;

    const texts = [];
    const photos = [];

    const walk = (node) => {
      if (!node) return;
      if (node.nodeType === 1) {
        if (/^(SCRIPT|STYLE|BR)$/i.test(node.tagName)) return;
        if (node.classList.contains("pvtag") || node.classList.contains("dz-sel") || node.classList.contains("dz-bar")) return;

        // Check for photo
        if (isPhoto(node)) {
          let url = "";
          if (node.tagName === "IMG") url = node.getAttribute("src") || "";
          else if (node.tagName === "IMAGE" || node.tagName === "image") url = node.getAttribute("href") || node.getAttribute("xlink:href") || "";
          else {
            const m = /url\(["']?([^"')]+)["']?\)/.exec(node.getAttribute("style") || "");
            if (m) url = m[1];
          }
          if (url) {
            photos.push({
              el: node,
              url,
              key: keyFor(node, card),
              tag: node.tagName.toLowerCase()
            });
          }
        }

        // Direct Text Node
        const directText = [...node.childNodes]
          .filter((n) => n.nodeType === 3 && n.textContent.trim().length > 0)
          .map((n) => n.textContent.trim())
          .join(" ");

        const isCustom = node.classList.contains("custom-user-el") || node.getAttribute("data-custom-el");
        if ((isCustom || (directText && directText.length > 0)) && !isPhoto(node)) {
          texts.push({
            el: node,
            tag: node.tagName.toLowerCase(),
            key: keyFor(node, card),
            text: directText || node.textContent.trim() || "(Empty text element)",
            fullHtml: node.innerHTML
          });
        }
        [...node.children].forEach(walk);
      }
    };

    walk(pg);
    setInspectedTexts(texts);
    setInspectedPhotos(photos);
  };

  // Render compiled pages to preview DOM host
  const renderPagesToHost = (pages, sel) => {
    if (!previewHostRef.current || !pages || !pages.length) return;
    const host = previewHostRef.current;
    host.innerHTML = "";
    const [pw, ph] = (sel && sel.size) || [794, 1123];
    const s = previewScale;
    const W = Math.round(pw * s);
    const H = Math.round(ph * s);

    const cardBg = (themeOverride && themeOverride.bg) || (sel && sel.theme && sel.theme.bg) || "#ffffff";
    pages.forEach((html, idx) => {
      const pageCard = document.createElement("div");
      pageCard.className = "pvpage";
      pageCard.dataset.i = idx;
      pageCard.dataset.s = s;
      pageCard.style.cssText = `position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${cardBg};margin:0 auto 24px;box-shadow:0 12px 36px rgba(0,0,0,0.45);border-radius:6px;`;
      pageCard.innerHTML = html;

      const pg = pageCard.firstElementChild;
      if (pg) {
        pg.style.cssText += `;position:absolute;left:0;top:0;margin:0;transform-origin:0 0;transform:scale(${s})`;
        if (themeOverride) {
          if (themeOverride.bg) {
            pg.style.setProperty("--bg", themeOverride.bg);
            pg.style.setProperty("--page-bg", themeOverride.bg);
            pg.style.setProperty("--paper", themeOverride.bg);
            pg.style.setProperty("--cream", themeOverride.bg);
            pg.style.setProperty("--soft", themeOverride.bg);
            pg.style.background = themeOverride.bg;
          }
          if (themeOverride.acc) {
            pg.style.setProperty("--acc", themeOverride.acc);
            pg.style.setProperty("--accent", themeOverride.acc);
            pg.style.setProperty("--gold", themeOverride.acc);
            pg.style.setProperty("--teal", themeOverride.acc);
          }
          if (themeOverride.ink) {
            pg.style.setProperty("--ink", themeOverride.ink);
            pg.style.setProperty("--onDark", themeOverride.ink);
            pg.style.color = themeOverride.ink;
          }
        }
        if (bgTexture && bgTexture !== "none") {
          const tex = PAGE_TEXTURES.find((t) => t.id === bgTexture);
          if (tex) {
            const activeAcc = bgTextureColor || (themeOverride && themeOverride.acc) || colorOverride || (sel && sel.theme && sel.theme.acc) || "#c9a45c";
            const st = tex.getStyle(activeAcc);
            const texLayer = document.createElement("div");
            texLayer.className = "pv-texture-overlay";
            const effectOpacity = bgTextureOpacity !== null
              ? (bgTextureOpacity / 100).toFixed(2)
              : (bgTextureEffect === "low" ? "0.35" : bgTextureEffect === "medium" ? "0.68" : "1");
            const scaledSize = bgTextureScale !== 100 && typeof st.size === "string" && st.size.includes("px")
              ? st.size.replace(/(\d+(?:\.\d+)?)px/g, (_, n) => `${Math.round(Number(n) * (bgTextureScale / 100))}px`)
              : st.size;
            const maskCss = bgTexturePlacement === "sidelined"
              ? "mask-image:linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%);-webkit-mask-image:linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%);"
              : bgTexturePlacement === "border"
              ? "mask-image:radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%);-webkit-mask-image:radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%);"
              : "";
            const boldFilter = bgTextureBold
              ? `filter:drop-shadow(0 0 0.85px ${activeAcc}) drop-shadow(0 0 0.85px ${activeAcc}) saturate(1.4);`
              : "";
            pg.style.isolation = "isolate";
            texLayer.style.cssText = `position:absolute;inset:0;pointer-events:none;z-index:-1;opacity:${effectOpacity};${boldFilter}${maskCss}`;
            texLayer.style.backgroundImage = st.image;
            texLayer.style.backgroundSize = scaledSize;
            texLayer.style.backgroundRepeat = st.repeat;
            pg.insertBefore(texLayer, pg.firstChild);
          }
        }
      }

      const tag = document.createElement("div");
      tag.className = "pvtag";
      tag.textContent = `Page ${idx + 1} of ${pages.length}`;
      pageCard.appendChild(tag);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "pvdel-mobile";
      delBtn.setAttribute("aria-label", `Delete Page ${idx + 1}`);
      delBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;
      delBtn.onclick = (e) => {
        e.stopPropagation();
        handleDeletePage(idx);
      };
      pageCard.appendChild(delBtn);
      host.appendChild(pageCard);
    });

    onRendered(sel || currentSel);
    const targetUid = (sel && sel.uid) || (currentSel && currentSel.uid) || selectedUid;
    if (targetUid) {
      applyAll(host, targetUid, activeProducts);
    }
    setMode(isEditMode);
    refreshInspectedElements(selectedInspectPage);

    window.onCatalogueTextEdited = () => {
      refreshInspectedElements(selectedInspectPage);
    };
  };

  // Compile catalogue pages
  const compileCatalogue = async (live = false) => {
    setIsRendering(true);
    try {
      const preparedText = {
        tagline: textOverrides.tagline ? textOverrides.tagline.trim() : undefined,
        why: textOverrides.why ? textOverrides.why.split("\n").map(s => s.trim()).filter(Boolean) : undefined,
        apps: textOverrides.apps ? textOverrides.apps.split("\n").map(s => s.trim()).filter(Boolean) : undefined,
        values: textOverrides.values ? textOverrides.values.split("\n").map(line => {
          const idx = line.indexOf(":");
          return idx > 0 ? [line.slice(0, idx).trim(), line.slice(idx + 1).trim()] : [line.trim(), ""];
        }).filter(v => v[0]) : undefined
      };

      const result = await buildCatalogue({
        company: activeCompany,
        products: activeProducts,
        templateUid: selectedUid,
        colorOverride,
        themeOverride,
        textOverrides: preparedText,
        includeQr,
        customQrList: activeQrList
      });

      // Keep cover, visual/image pages, and QR/contact pages; omit text-only info pages
      let orderedPages = Array.isArray(result.pages) ? result.pages : [];
      if (orderedPages.length > 2 && result.sel?.fam !== 'kotadoria') {
        const cover = orderedPages[0];
        const rest = orderedPages.slice(1);
        const hasVisualOrQr = (html) =>
          /<img\b/i.test(html) ||
          /background-image\s*:\s*url\(/i.test(html) ||
          /Scan\s*&amp;\s*Connect|Scan\s*&\s*Connect/i.test(html);
        const visualPages = rest.filter(hasVisualOrQr);
        orderedPages = [cover, ...visualPages];
      }

      setCurrentSel(result.sel);
      setPagesHtml(orderedPages);
      setCatalogInfo(result.info);

      setTimeout(() => {
        renderPagesToHost(orderedPages, result.sel);
      }, 50);

      window.renderDynamicCatalogue = () => compileCatalogue(true);
    } catch (err) {
      console.error("Catalogue compilation failed:", err);
      // Defensive Fallback: If for any reason compilation fails, render with category demo products
      try {
        const fallback = await buildCatalogue({
          company: activeCompany,
          products: SPECIALTY_DEMO_PRODUCTS[currentFam] || SPECIALTY_DEMO_PRODUCTS.garlic,
          templateUid: selectedUid,
          colorOverride: null,
          includeQr
        });
        if (fallback && fallback.pages && fallback.pages.length > 0) {
          setCurrentSel(fallback.sel);
          setPagesHtml(fallback.pages);
          setCatalogInfo(fallback.info);
          setTimeout(() => {
            renderPagesToHost(fallback.pages, fallback.sel);
          }, 50);
        }
      } catch (fbErr) {
        console.error("Fallback compilation also failed:", fbErr);
      }
    } finally {
      setIsRendering(false);
    }
  };

  // Sync edit mode & trigger photo swap callbacks from editor.js
  useEffect(() => {
    window.onCatalogueModeChanged = (active) => {
      setIsEditMode(active);
    };

    window.onTriggerPhotoSwap = (sel) => {
      if (!sel || !sel.el) return;
      const targetPv = sel.pv || sel.el.closest(".pvpage");
      const pIdx = targetPv ? Number(targetPv.dataset.i || 0) : selectedInspectPage;
      setSelectedInspectPage(pIdx);

      const inner = sel.inner || sel.el;
      let currentUrl = "";
      if (inner.tagName === "IMG") {
        currentUrl = inner.getAttribute("src") || "";
      } else if (inner.tagName && inner.tagName.toLowerCase() === "image") {
        currentUrl = inner.getAttribute("href") || inner.getAttribute("xlink:href") || "";
      } else {
        const bgMatch = /url\(["']?([^"')]+)["']?\)/.exec(inner.getAttribute("style") || "");
        if (bgMatch) currentUrl = bgMatch[1];
      }

      setSwapModalTarget({
        el: sel.el,
        inner: inner,
        url: currentUrl,
        pageIdx: pIdx,
        key: sel.key,
        label: `Photo on Page ${pIdx + 1}`
      });

      if (currentFam === "sandstone") setSwapModalCategory("sandstone");
      else if (currentFam === "kotastone") setSwapModalCategory("kotastone");
      else if (currentFam === "kotadoria") setSwapModalCategory("kotadoria");
      else if (currentFam === "garlic") setSwapModalCategory("garlic");
      else setSwapModalCategory("all");

      // Hide editor handles, blue selection box, and floating toolbar while swap modal is open
      select(null);
      if (typeof window !== "undefined" && window.hideCatalogueEditorOverlays) {
        window.hideCatalogueEditorOverlays(true);
      }

      setIsSwapModalOpen(true);
    };

    return () => {
      window.onCatalogueModeChanged = null;
      window.onTriggerPhotoSwap = null;
    };
  }, [currentFam, selectedInspectPage]);

  // Suppress all floating toolbars, selection outlines, and sticky panels while any modal is open
  const isAnyModalOpen = Boolean(isSwapModalOpen || isLoadModalOpen || isExporting || isLiveModalOpen);
  useEffect(() => {
    if (isAnyModalOpen) {
      document.body.classList.add("modal-open", "dynamic-catalogue-modal-active");
      if (typeof window !== "undefined" && window.hideCatalogueEditorOverlays) {
        window.hideCatalogueEditorOverlays(true);
      }
    } else {
      document.body.classList.remove("modal-open", "dynamic-catalogue-modal-active");
      if (typeof window !== "undefined" && window.hideCatalogueEditorOverlays) {
        window.hideCatalogueEditorOverlays(false);
      }
    }
    return () => {
      document.body.classList.remove("modal-open", "dynamic-catalogue-modal-active");
      if (typeof window !== "undefined" && window.hideCatalogueEditorOverlays) {
        window.hideCatalogueEditorOverlays(false);
      }
    };
  }, [isAnyModalOpen]);

  // Compile on template, color, products, company, or QR toggle change
  const themeKey = themeOverride ? `${themeOverride.bg || ""}|${themeOverride.acc || ""}|${themeOverride.ink || ""}` : "";
  useEffect(() => {
    if (previewHostRef.current) {
      const el = previewHostRef.current;
      ["--bg", "--page-bg", "--paper", "--cream", "--soft", "--acc", "--accent", "--gold", "--teal", "--dark", "--ink", "--onDark"].forEach((prop) => {
        el.style.removeProperty(prop);
      });
      if (themeOverride) {
        if (themeOverride.bg) {
          el.style.setProperty("--bg", themeOverride.bg);
          el.style.setProperty("--page-bg", themeOverride.bg);
          el.style.setProperty("--paper", themeOverride.bg);
          el.style.setProperty("--cream", themeOverride.bg);
          el.style.setProperty("--soft", themeOverride.bg);
        }
        if (themeOverride.acc) {
          el.style.setProperty("--acc", themeOverride.acc);
          el.style.setProperty("--accent", themeOverride.acc);
          el.style.setProperty("--gold", themeOverride.acc);
          el.style.setProperty("--teal", themeOverride.acc);
        }
        if (themeOverride.ink) {
          el.style.setProperty("--ink", themeOverride.ink);
          el.style.setProperty("--onDark", themeOverride.ink);
        }
      }
    }
    compileCatalogue();
  }, [selectedUid, colorOverride, themeKey, bgTexture, bgTextureEffect, bgTexturePlacement, bgTextureColor, bgTextureScale, bgTextureOpacity, activeProducts?.length, activeCompany?._id, activeCompany?.name, includeQr, activeQrList?.length]);

  // Instant live update for texture color, size, opacity, and coverage without waiting for recompile
  useEffect(() => {
    if (!previewHostRef.current || !bgTexture || bgTexture === "none") return;
    const tex = PAGE_TEXTURES.find((t) => t.id === bgTexture);
    if (!tex) return;
    const activeAcc = bgTextureColor || (themeOverride && themeOverride.acc) || colorOverride || (currentSel && currentSel.theme && currentSel.theme.acc) || "#c9a45c";
    const st = tex.getStyle(activeAcc);
    const effectOpacity = bgTextureOpacity !== null
      ? (bgTextureOpacity / 100).toFixed(2)
      : (bgTextureEffect === "low" ? "0.35" : bgTextureEffect === "medium" ? "0.68" : "1");
    const scaledSize = bgTextureScale !== 100 && typeof st.size === "string" && st.size.includes("px")
      ? st.size.replace(/(\d+(?:\.\d+)?)px/g, (_, n) => `${Math.round(Number(n) * (bgTextureScale / 100))}px`)
      : st.size;
    const maskVal = bgTexturePlacement === "sidelined"
      ? "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,1) 100%)"
      : bgTexturePlacement === "border"
      ? "radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(0,0,0,1) 84%)"
      : "none";

    const overlays = previewHostRef.current.querySelectorAll(".pv-texture-overlay");
    overlays.forEach((el) => {
      el.style.opacity = effectOpacity;
      el.style.backgroundImage = st.image;
      el.style.backgroundSize = scaledSize;
      el.style.backgroundRepeat = st.repeat;
      el.style.maskImage = maskVal;
      el.style.webkitMaskImage = maskVal;
      el.style.filter = bgTextureBold
        ? `drop-shadow(0 0 0.85px ${activeAcc}) drop-shadow(0 0 0.85px ${activeAcc}) saturate(1.4)`
        : "none";
    });
  }, [bgTexture, bgTextureColor, bgTextureScale, bgTextureOpacity, bgTextureEffect, bgTexturePlacement, bgTextureBold, colorOverride, themeKey]);

  // Instantly re-scale DOM page cards on zoom changes
  useEffect(() => {
    if (pagesHtml.length > 0 && currentSel) {
      renderPagesToHost(pagesHtml, currentSel);
    }
  }, [previewScale]);

  // Update text from sidebar inspector
  const handleUpdateTextValue = (item, newVal) => {
    item.el.textContent = newVal;
    item.text = newVal;
    const pv = item.el.closest(".pvpage");
    if (pv) {
      const key = keyFor(item.el, pv);
      if (!window.DesignEdits) window.DesignEdits = {};
      if (!window.DesignEdits[selectedUid]) window.DesignEdits[selectedUid] = {};
      window.DesignEdits[selectedUid][key] = Object.assign(
        {},
        window.DesignEdits[selectedUid][key] || {},
        { html: newVal }
      );
    }
    setInspectedTexts([...inspectedTexts]);
  };

  // Handle Template Selection: update template, reset color override, update activeCategory, update gallery & notify
  const handleSelectTemplate = (tmpl) => {
    if (!tmpl) return;
    setSelectedUid(tmpl.uid);
    if (typeof window !== "undefined" && window.innerWidth <= 768) {
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }

    // Clear color override so the selected template's authentic designer colors & theme apply!
    setColorOverride(null);
    setThemeOverride(null);

    // Update activeCategory
    if (tmpl.fam && activeCategory !== tmpl.fam) {
      setActiveCategory(tmpl.fam);
    }

    // Auto-align asset tab in photos drawer
    if (["garlic", "kotastone", "sandstone", "kotadoria"].includes(tmpl.fam)) {
      setAssetTab(tmpl.fam);
    }

    // Update custom gallery to bring category photos to front
    const catPhotos = SPECIALTY_GALLERY_PHOTOS[tmpl.fam] || [];
    if (catPhotos.length > 0) {
      setCustomGallery((prev) => {
        const customUploads = prev.filter((u) => u.startsWith("data:") || u.startsWith("blob:"));
        const merged = [...new Set([...catPhotos.slice(0, 10), ...customUploads, ...prev])].slice(0, 24);
        try { localStorage.setItem("catalogue_custom_gallery", JSON.stringify(merged)); } catch (_) {}
        return merged;
      });
    }

    // If template belongs to another specialty family and parent provided onSelectCompany, synchronize company
    if (tmpl.fam && onSelectCompany && companies && companies.length > 0) {
      const curCompFam = detectCompanyFamily(company);
      if (curCompFam !== tmpl.fam) {
        const matchComp = companies.find((c) => detectCompanyFamily(c) === tmpl.fam);
        if (matchComp && matchComp._id !== company?._id) {
          onSelectCompany(matchComp);
        }
      }
    }
  };

  // Handle Category Group Selection: set activeCategory and switch to first template in that category
  const handleSelectCategoryGroup = (group) => {
    setActiveCategory(group.key);
    if (group.fam && currentFam !== group.fam && group.items && group.items.length > 0) {
      handleSelectTemplate(group.items[0]);
    }
  };

  // Typography styling from sidebar inspector (Bold, Italic, Casing, Font)
  const handleToggleItemTypography = (item, prop, val) => {
    const pv = item.el.closest(".pvpage");
    if (!pv) return;
    const key = keyFor(item.el, pv);
    if (!window.DesignEdits) window.DesignEdits = {};
    if (!window.DesignEdits[selectedUid]) window.DesignEdits[selectedUid] = {};
    const curEd = window.DesignEdits[selectedUid][key] || {};
    let patch = {};
    if (prop === 'bold') {
      const isBold = curEd.bold !== undefined ? curEd.bold : (getComputedStyle(item.el).fontWeight >= 600);
      patch.bold = !isBold;
    } else if (prop === 'italic') {
      const isItalic = curEd.italic !== undefined ? curEd.italic : (getComputedStyle(item.el).fontStyle === 'italic');
      patch.italic = !isItalic;
    } else if (prop === 'transform') {
      patch.transform = curEd.transform === val ? 'none' : val;
    } else if (prop === 'fontFamily') {
      patch.fontFamily = val;
    } else if (prop === 'color') {
      patch.color = val;
    } else if (prop === 'bg') {
      patch.bg = val;
    }
    const updatedEd = Object.assign({}, curEd, patch);
    applyEdit(item.el, updatedEd);
    window.DesignEdits[selectedUid][key] = updatedEd;
    setInspectedTexts([...inspectedTexts]);
  };

  // Update photo from sidebar inspector
  const handleSwapPhoto = (photoItem, photoIdx) => {
    const prod = activeProducts[photoIdx];
    const newUrl = prod ? (prod.image || (prod.images && prod.images[0]?.url) || "") : "";
    if (!newUrl) return;

    applyEdit(photoItem.el, { photo: photoIdx, customImg: null }, newUrl);
    const pv = photoItem.el.closest(".pvpage");
    if (pv) {
      const key = keyFor(photoItem.el, pv);
      if (!window.DesignEdits) window.DesignEdits = {};
      if (!window.DesignEdits[selectedUid]) window.DesignEdits[selectedUid] = {};
      window.DesignEdits[selectedUid][key] = Object.assign(
        {},
        window.DesignEdits[selectedUid][key] || {},
        { kind: "photo", photo: photoIdx, customImg: null }
      );
    }
    refreshInspectedElements(selectedInspectPage);
  };

  // Apply custom non-product photo (file upload or custom URL)
  const handleApplyCustomPhoto = (photoItem, customUrl) => {
    if (!customUrl) return;
    applyEdit(photoItem.el, { customImg: customUrl, photo: null }, customUrl);
    const pv = photoItem.el.closest(".pvpage");
    if (pv) {
      const key = keyFor(photoItem.el, pv);
      if (!window.DesignEdits) window.DesignEdits = {};
      if (!window.DesignEdits[selectedUid]) window.DesignEdits[selectedUid] = {};
      window.DesignEdits[selectedUid][key] = Object.assign(
        {},
        window.DesignEdits[selectedUid][key] || {},
        { kind: "photo", customImg: customUrl, photo: undefined }
      );
    }
    if (!customGallery.includes(customUrl)) {
      const updated = [customUrl, ...customGallery.slice(0, 19)];
      setCustomGallery(updated);
      try {
        localStorage.setItem("catalogue_custom_gallery", JSON.stringify(updated));
      } catch (_) { }
    }
    refreshInspectedElements(selectedInspectPage);
  };

  const handleFileUpload = (photoItem, file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      handleApplyCustomPhoto(photoItem, dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleSetShape = (photoItem, shape) => {
    applyEdit(photoItem.el, { shape }, null);
    const pv = photoItem.el.closest(".pvpage");
    if (pv) {
      const key = keyFor(photoItem.el, pv);
      if (!window.DesignEdits) window.DesignEdits = {};
      if (!window.DesignEdits[selectedUid]) window.DesignEdits[selectedUid] = {};
      window.DesignEdits[selectedUid][key] = Object.assign(
        {},
        window.DesignEdits[selectedUid][key] || {},
        { kind: "photo", shape }
      );
    }
    refreshInspectedElements(selectedInspectPage);
  };

  // Toggle in-place edit mode
  const handleToggleEditMode = () => {
    const next = !isEditMode;
    setIsEditMode(next);
    setMode(next);
  };

  // Export PDF
  const handleExportPdf = async () => {
    if (!currentSel || !catalogInfo) return;
    try {
      setIsExporting(true);

      // Extract current live HTML from DOM host so any added pages or added elements are included
      let livePages = pagesHtml;
      const host = previewHostRef.current;
      if (host) {
        const cards = Array.from(host.querySelectorAll(".pvpage"));
        if (cards.length) {
          livePages = cards.map(c => {
            if (c.firstElementChild) {
              const clone = c.firstElementChild.cloneNode(true);
              // Reset preview-only transforms and positioning for high-definition full-view capture
              clone.style.transform = "none";
              clone.style.transformOrigin = "initial";
              clone.style.position = "relative";
              clone.style.left = "0";
              clone.style.top = "0";
              return clone.outerHTML;
            }
            return c.innerHTML;
          });
        }
      }

      setExportProgress({ current: 0, total: livePages.length });

      // Give React a tick to mount exportModalHostRef before starting capture
      await new Promise(r => setTimeout(r, 80));

      await exportDynamicPdf({
        pages: livePages,
        sel: currentSel,
        info: catalogInfo,
        items: activeProducts,
        targetContainer: exportModalHostRef.current,
        onProgress: (cur, tot) => setExportProgress({ current: cur, total: tot })
      });
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error("PDF export failed:", err);
      alert("PDF generation failed: " + err.message);
    } finally {
      setIsExporting(false);
    }
  };

  // Save to MongoDB
  const handleSaveToMongo = async () => {
    try {
      setIsSavingRecord(true);
      let edits = {};
      if (window.DesignEdits) {
        if (selectedUid && window.DesignEdits[selectedUid]) {
          edits = Object.assign({}, edits, window.DesignEdits[selectedUid]);
        }
        if (currentSel?.uid && window.DesignEdits[currentSel.uid]) {
          edits = Object.assign({}, edits, window.DesignEdits[currentSel.uid]);
        }
      }
      if (selectedUid && window.DesignEdits) {
        window.DesignEdits[selectedUid] = edits;
      }

      const cName = (company?.name || "").toLowerCase();
      const cInd = (company?.industry || "").toLowerCase();
      const cProd = (company?.odopProduct || "").toLowerCase();
      const cDist = (company?.district || "").toLowerCase();

      const resolvedDist = (company?.district && company?.district !== "India") ? company.district : (
        (cProd.includes("garlic") || cInd.includes("garlic") || cName.includes("garlic") || cDist.includes("baran")) ? "Baran, Rajasthan" :
        (cProd.includes("kota stone") || cInd.includes("kota stone") || cName.includes("kota stone") || cDist.includes("jhalawar")) ? "Jhalawar, Rajasthan" :
        (cProd.includes("sand") || cInd.includes("sand") || cName.includes("sand") || cDist.includes("bundi")) ? "Bundi, Rajasthan" :
        "Kota, Rajasthan"
      );
      const resolvedProd = company?.odopProduct || (
        (cProd.includes("garlic") || cInd.includes("garlic") || cName.includes("garlic") || cDist.includes("baran")) ? "Garlic" :
        (cProd.includes("kota stone") || cInd.includes("kota stone") || cName.includes("kota stone") || cDist.includes("jhalawar")) ? "Kota Stone" :
        (cProd.includes("sand") || cInd.includes("sand") || cName.includes("sand") || cDist.includes("bundi")) ? "Sandstone" :
        "Kota Doria"
      );

      const activeColor = colorOverride || (company?.brandColors && (company.brandColors.primary || company.brandColors.accent)) || "";

      const payload = {
        ent_name: activeCompany?.name || company?.name || "Supreme Granite & Stones",
        companyId: activeCompany?._id || company?._id || null,
        district: activeCompany?.district || resolvedDist,
        product: activeCompany?.odopProduct || resolvedProd,
        template_uid: selectedUid,
        color: activeColor,
        status: "draft",
        form_json: textOverrides,
        variants_json: activeProducts,
        design_edits_json: edits,
        logo_file: company?.logoUrl || ""
      };

      try {
        const draftKey = `catalogue_draft_${activeCompany?._id || company?._id || 'default'}`;
        localStorage.setItem(draftKey, JSON.stringify(payload));
        if (selectedUid) {
          localStorage.setItem(`catalogue_edits_${selectedUid}`, JSON.stringify(edits));
        }
      } catch (_) {}

      let res;
      if (currentRecordId) {
        res = await updateCatalogueRecord(currentRecordId, payload);
      } else {
        res = await createCatalogueRecord(payload);
        if (res.data?._id) setCurrentRecordId(res.data._id);
      }

      setSaveSuccessMsg("Saved successfully!");
      setTimeout(() => setSaveSuccessMsg(""), 3500);
      confetti({ particleCount: 50, spread: 60 });
    } catch (err) {
      console.error("Save error:", err);
      alert("Failed to save: " + err.message);
    } finally {
      setIsSavingRecord(false);
    }
  };

  // Make Live on Public URL & Generate Share Link
  const handleMakeLive = async () => {
    try {
      setIsPublishingLive(true);
      let edits = {};
      if (window.DesignEdits) {
        if (selectedUid && window.DesignEdits[selectedUid]) {
          edits = Object.assign({}, edits, window.DesignEdits[selectedUid]);
        }
        if (currentSel?.uid && window.DesignEdits[currentSel.uid]) {
          edits = Object.assign({}, edits, window.DesignEdits[currentSel.uid]);
        }
      }
      if (selectedUid && window.DesignEdits) {
        window.DesignEdits[selectedUid] = edits;
      }

      // Extract current live HTML from DOM host so all in-place text edits, custom elements, and swapped photos are captured
      let livePages = pagesHtml;
      const host = previewHostRef.current;
      if (host) {
        const cards = Array.from(host.querySelectorAll(".pvpage"));
        if (cards.length) {
          livePages = cards.map(c => {
            if (c.firstElementChild) {
              const clone = c.firstElementChild.cloneNode(true);
              clone.style.transform = "none";
              clone.style.transformOrigin = "initial";
              clone.style.position = "relative";
              clone.style.left = "0";
              clone.style.top = "0";
              return clone.outerHTML;
            }
            return c.innerHTML;
          });
        }
      }

      const cName = (company?.name || "").toLowerCase();
      const cInd = (company?.industry || "").toLowerCase();
      const cProd = (company?.odopProduct || "").toLowerCase();
      const cDist = (company?.district || "").toLowerCase();

      const resolvedDist = (company?.district && company?.district !== "India") ? company.district : (
        (cProd.includes("garlic") || cInd.includes("garlic") || cName.includes("garlic") || cDist.includes("baran")) ? "Baran, Rajasthan" :
        (cProd.includes("kota stone") || cInd.includes("kota stone") || cName.includes("kota stone") || cDist.includes("jhalawar")) ? "Jhalawar, Rajasthan" :
        (cProd.includes("sand") || cInd.includes("sand") || cName.includes("sand") || cDist.includes("bundi")) ? "Bundi, Rajasthan" :
        "Kota, Rajasthan"
      );
      const resolvedProd = company?.odopProduct || (
        (cProd.includes("garlic") || cInd.includes("garlic") || cName.includes("garlic") || cDist.includes("baran")) ? "Garlic" :
        (cProd.includes("kota stone") || cInd.includes("kota stone") || cName.includes("kota stone") || cDist.includes("jhalawar")) ? "Kota Stone" :
        (cProd.includes("sand") || cInd.includes("sand") || cName.includes("sand") || cDist.includes("bundi")) ? "Sandstone" :
        "Kota Doria"
      );

      const activeColor = colorOverride || (company?.brandColors && (company.brandColors.primary || company.brandColors.accent)) || "";
      const entName = activeCompany?.name || company?.name || "Supreme Granite & Stones";
      const cleanSlug = entName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const payload = {
        ent_name: entName,
        companyId: activeCompany?._id || company?._id || null,
        district: activeCompany?.district || resolvedDist,
        product: activeCompany?.odopProduct || resolvedProd,
        template_uid: selectedUid,
        color: activeColor,
        status: "final",
        isLive: true,
        pagesHtml: livePages,
        liveSlug: cleanSlug,
        liveUrl: `${window.location.origin}/c/${cleanSlug}`,
        form_json: textOverrides,
        variants_json: activeProducts,
        design_edits_json: edits,
        logo_file: company?.logoUrl || ""
      };

      try {
        const draftKey = `catalogue_draft_${activeCompany?._id || company?._id || 'default'}`;
        localStorage.setItem(draftKey, JSON.stringify(payload));
        if (selectedUid) {
          localStorage.setItem(`catalogue_edits_${selectedUid}`, JSON.stringify(edits));
        }
      } catch (_) {}

      let recId = currentRecordId;
      let res;
      if (recId) {
        res = await updateCatalogueRecord(recId, payload);
      } else {
        res = await createCatalogueRecord(payload);
        if (res?.data?._id) {
          recId = res.data._id;
          setCurrentRecordId(recId);
        }
      }

      const recordId = res?.data?._id || recId;
      const targetSlug = res?.data?.liveSlug || recordId;
      const liveUrl = `${window.location.origin}/c/${targetSlug}`;
      setCurrentLiveUrl(liveUrl);

      // Generate QR Code data URL for immediate mobile camera scanning
      try {
        const qr = await qrDataUrl(liveUrl);
        setLiveQrCodeUrl(qr);
      } catch (qrErr) {
        console.warn("QR code generation error:", qrErr);
      }

      setIsLiveModalOpen(true);
      setSaveSuccessMsg(" Catalogue is LIVE on Web URL!");
      setTimeout(() => setSaveSuccessMsg(""), 4500);
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.5 } });
    } catch (err) {
      console.error("Make Live error:", err);
      alert("Failed to make catalogue live: " + (err.response?.data?.message || err.message));
    } finally {
      setIsPublishingLive(false);
    }
  };

  const handleCopyLiveLink = async () => {
    if (!currentLiveUrl) return;
    try {
      await navigator.clipboard.writeText(currentLiveUrl);
      setCopiedLiveLink(true);
      setTimeout(() => setCopiedLiveLink(false), 2500);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = currentLiveUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedLiveLink(true);
      setTimeout(() => setCopiedLiveLink(false), 2500);
    }
  };

  // Open Saved Records Modal
  const handleOpenLoadModal = async () => {
    try {
      setIsLoadingRecords(true);
      setIsLoadModalOpen(true);
      const res = await fetchCatalogueRecords();
      if (res.data) setSavedRecords(res.data);
    } catch (err) {
      console.error("Fetch records error:", err);
    } finally {
      setIsLoadingRecords(false);
    }
  };

  // Load a record into the studio
  const handleSelectRecord = (rec) => {
    setCurrentRecordId(rec._id);
    if (rec.template_uid) setSelectedUid(rec.template_uid);
    if (rec.color !== undefined) setColorOverride(rec.color || null);
    if (rec.form_json) {
      setTextOverrides({
        tagline: rec.form_json.tagline || "",
        why: Array.isArray(rec.form_json.why) ? rec.form_json.why.join("\n") : (rec.form_json.why || ""),
        apps: Array.isArray(rec.form_json.apps) ? rec.form_json.apps.join("\n") : (rec.form_json.apps || ""),
        values: Array.isArray(rec.form_json.values) ? rec.form_json.values.map(v => Array.isArray(v) ? `${v[0]}: ${v[1]}` : v).join("\n") : (rec.form_json.values || "")
      });
    }
    if (rec.design_edits_json && rec.template_uid) {
      if (!window.DesignEdits) window.DesignEdits = {};
      let parsed = rec.design_edits_json;
      if (typeof parsed === 'string') {
        try { parsed = JSON.parse(parsed); } catch (_) {}
      }
      window.DesignEdits[rec.template_uid] = parsed;
      try {
        localStorage.setItem(`catalogue_edits_${rec.template_uid}`, JSON.stringify(parsed));
      } catch (_) {}
    }
    setIsLoadModalOpen(false);
    setSaveSuccessMsg(`Loaded "${rec.ent_name}"!`);
    setTimeout(() => setSaveSuccessMsg(""), 3500);
    setTimeout(() => compileCatalogue(true), 100);
  };

  // Delete a record
  const handleDeleteRecord = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Delete this saved catalogue design?")) return;
    try {
      await deleteCatalogueRecord(id);
      setSavedRecords(prev => prev.filter(r => r._id !== id));
      if (currentRecordId === id) setCurrentRecordId(null);
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  const selectedTemplate = byUid(selectedUid);
  const currentCategoryObj = categoryGroups.find(g => g.items.some(t => t.uid === selectedUid));

  return (
    <div
      data-mobile-stage={isMobileScreen ? mobileStudioStage : "desktop"}
      style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
    >
      <style>{`
        [data-mobile-stage="templates"] .dyn-studio-sidebar-tabs,
        [data-mobile-stage="templates"] .dyn-workspace-grid > :last-child {
          display: none !important;
        }
        [data-mobile-stage="preview"] .dyn-studio-sidebar-col,
        [data-mobile-stage="preview"] .dyn-preview-actions {
          display: none !important;
        }
      `}</style>
      {/* Mobile-Only 3-Stage Flow Header: Templates -> Preview -> Editor */}
      {isMobileScreen && (
        <div
          className="card"
          style={{
            padding: "0.85rem 1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "0.95rem", fontWeight: 800, color: "var(--text-primary)" }}>
              {mobileStudioStage === "templates"
                ? "Select a Template"
                : mobileStudioStage === "preview"
                ? `Preview (${pagesHtml.length} Pages)`
                : "Editor Mode"}
            </span>
            {mobileStudioStage === "editor" && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setMobileStudioStage("preview")}
                style={{ fontWeight: 700, fontSize: "0.78rem" }}
              >
                ← Back to Preview
              </button>
            )}
          </div>

          {mobileStudioStage === "preview" && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setSidebarTab("templates");
                  setIsEditMode(false);
                  setMobileStudioStage("templates");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                style={{ flex: 1, fontWeight: 700 }}
              >
                ← Change Template
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setMobileStudioStage("editor");
                  setIsEditMode(true);
                }}
                style={{ flex: 1, fontWeight: 700 }}
              >
                View in Editor Mode
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mobile-Only Bottom Action Bar */}
      {isMobileScreen && (mobileStudioStage === "templates" || mobileStudioStage === "preview") && (
        <div
          className="card"
          style={{
            order: 99,
            padding: "0.85rem 1rem",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          {mobileStudioStage === "templates" && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setMobileStudioStage("preview");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{ width: "100%", fontWeight: 700 }}
            >
              Generate Catalogue PDF →
            </button>
          )}

          {mobileStudioStage === "preview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleMakeLive}
                disabled={isPublishingLive}
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, #166534 0%, #15803d 100%)",
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.88rem",
                  padding: "10px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  border: "none",
                  borderRadius: "8px",
                }}
              >
                <Globe size={15} /> {isPublishingLive ? "Publishing Live..." : (currentLiveUrl ? "Live Link & Share" : "Make Live on URL")}
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleExportPdf}
                disabled={isExporting}
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, var(--primary) 0%, #14532d 100%)",
                  fontWeight: 800,
                  fontSize: "0.88rem",
                  padding: "10px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                <Download size={15} /> {isExporting ? `Compiling PDF (${exportProgress.current}/${exportProgress.total})...` : "Download Multi-Page PDF"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Top Studio Control Bar */}
      <div
        className="card"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          boxShadow: "var(--shadow-sm)",
          padding: "1rem 1.25rem",
          display: isMobileScreen && mobileStudioStage !== "editor" ? "none" : "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          borderRadius: "14px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flexWrap: "wrap" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "var(--primary-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--primary)"
            }}
          >
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)", margin: 0 }}>
                Dynamic Catalogue Studio
              </h2>
              <span
                className="hide-on-mobile"
                style={{
                  fontSize: "0.72rem",
                  padding: "3px 10px",
                  borderRadius: "99px",
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  border: "1px solid #bfdbfe",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                 District: {catalogInfo?.district || company?.district || "Baran / Kota / Jhalawar / Bundi, Rajasthan"}
              </span>
              <span
                className="hide-on-mobile"
                style={{
                  fontSize: "0.72rem",
                  padding: "3px 10px",
                  borderRadius: "99px",
                  background: "#fffbeb",
                  color: "#b45309",
                  border: "1px solid #fde68a",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                 ODOP: {catalogInfo?.odopProduct || company?.odopProduct || "Verified Product"}
              </span>
            </div>
            <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "2px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span>
                Layout: <strong style={{ color: "var(--text-primary)" }}>{selectedTemplate?.title || selectedUid}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSidebarTab("templates")}
                style={{
                  background: "var(--bg-surface-elevated)",
                  border: "1px solid var(--border-medium)",
                  color: "var(--primary)",
                  padding: "1px 8px",
                  borderRadius: "6px",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
                title="Browse and select catalogue templates"
              >
                <Palette size={11} />  Change Layout ({TEMPLATE_REGISTRY.length})
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => {
                  setIsSidebarCollapsed(false);
                  setSidebarTab("products");
                }}
                style={{
                  background: sidebarTab === "products" ? "var(--primary)" : "var(--bg-surface-elevated)",
                  border: "1px solid var(--border-medium)",
                  color: sidebarTab === "products" ? "#ffffff" : "var(--primary)",
                  padding: "1px 8px",
                  borderRadius: "6px",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
                title="Manage which products are included in this catalogue"
              >
                <Boxes size={11} />  Products ({activeProducts.length})
              </button>
              <span>•</span>
              <span style={{ color: "var(--text-secondary)", fontWeight: 600 }}>Single-Click ANY Text or Photo to Edit</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="dyn-header-actions" style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
          {/* Full View / Hide Sidebar Toggle */}
          <button
            type="button"
            className={`btn btn-sm ${isSidebarCollapsed ? "btn-primary" : "btn-outline"}`}
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            style={{
              fontWeight: 800,
              fontSize: "0.82rem",
              background: isSidebarCollapsed ? "var(--primary)" : "var(--bg-surface-elevated)",
              borderColor: "var(--primary)",
              color: isSidebarCollapsed ? "#ffffff" : "var(--primary)",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
            title={isSidebarCollapsed ? "Switch back to side-by-side editing tools" : "Expand canvas to centered Full View without sidebar tools"}
          >
            {isSidebarCollapsed ? <PanelLeftOpen size={14} /> : <Maximize2 size={14} />}
            {isSidebarCollapsed ? "Show Tools" : "Hide Tools"}
          </button>

          <button
            type="button"
            className={`btn btn-sm ${sidebarTab === "templates" ? "btn-primary" : "btn-outline"}`}
            onClick={() => setSidebarTab("templates")}
            style={{
              fontWeight: 800,
              fontSize: "0.82rem",
              background: sidebarTab === "templates" ? "var(--primary)" : "var(--bg-surface-elevated)",
              borderColor: "#8b5cf6",
              color: sidebarTab === "templates" ? "#ffffff" : "#c4b5fd",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
            title="Browse and select catalogue layout templates"
          >
            <Palette size={14} />  Layouts ({TEMPLATE_REGISTRY.length})
          </button>

          <button
            type="button"
            className={`btn btn-sm ${isEditMode ? "btn-primary" : "btn-outline"}`}
            onClick={handleToggleEditMode}
            style={{
              fontWeight: 700,
              fontSize: "0.82rem",
              background: isEditMode ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : undefined,
              borderColor: isEditMode ? "#10b981" : "#475569",
              color: isEditMode ? "#ffffff" : "#94a3b8"
            }}
          >
            <Edit3 size={14} /> {isEditMode ? " Editor: ON" : " Enable Editor"}
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setShowHelpGuide(!showHelpGuide)}
            style={{ color: "#94a3b8", borderColor: "#475569", fontWeight: 700, fontSize: "0.82rem" }}
          >
            <HelpCircle size={15} /> {showHelpGuide ? "Hide Help" : "How to Edit"}
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleOpenLoadModal}
            style={{ color: "#38bdf8", borderColor: "#0284c7", fontWeight: 700, fontSize: "0.82rem" }}
          >
            <FolderOpen size={15} /> Load
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleSaveToMongo}
            disabled={isSavingRecord}
            style={{ color: "#10b981", borderColor: "#059669", fontWeight: 700, fontSize: "0.82rem" }}
          >
            <Save size={15} /> {isSavingRecord ? "Saving..." : (currentRecordId ? "Update" : "Save")}
          </button>

          {/* MAKE LIVE ON URL BUTTON */}
          <button
            type="button"
            className="btn btn-sm"
            onClick={handleMakeLive}
            disabled={isPublishingLive}
            title="Publish this catalogue live online and generate a shareable web link & QR code"
            style={{
              background: "linear-gradient(135deg, #166534 0%, #15803d 100%)",
              color: "#ffffff",
              fontWeight: 800,
              fontSize: "0.84rem",
              padding: "7px 16px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              border: "none",
              borderRadius: "8px",
              boxShadow: "0 4px 14px rgba(22, 101, 52, 0.28)",
              cursor: isPublishingLive ? "not-allowed" : "pointer"
            }}
          >
            <Globe size={15} /> {isPublishingLive ? "Publishing Live..." : (currentLiveUrl ? " Live Link & Share" : " Make Live on URL")}
          </button>

          {/* DOWNLOAD MULTI-PAGE PDF BUTTON */}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleExportPdf}
            disabled={isExporting}
            style={{
              background: "linear-gradient(135deg, var(--primary) 0%, #14532d 100%)",
              fontWeight: 800,
              fontSize: "0.84rem",
              padding: "7px 16px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <Download size={15} /> {isExporting ? `Compiling PDF (${exportProgress.current}/${exportProgress.total})...` : " Download Multi-Page PDF"}
          </button>
        </div>
      </div>

      {/* Save Success Banner */}
      {saveSuccessMsg && (
        <div
          style={{
            background: "#dcfce7",
            border: "1.5px solid #16a34a",
            borderRadius: "10px",
            padding: "10px 16px",
            color: "#065f46",
            fontWeight: 700,
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <CheckCircle size={18} /> {saveSuccessMsg}
        </div>
      )}

      {/* STEP-BY-STEP USER GUIDE (Collapsible) */}
      {showHelpGuide && (
        <div
          style={{
            background: "linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)",
            border: "1.5px solid rgba(59, 130, 246, 0.3)",
            borderRadius: "14px",
            padding: "1rem 1.25rem",
            color: "#f8fafc"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
            <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#60a5fa", display: "flex", alignItems: "center", gap: "6px" }}>
              <Info size={18} /> Direct Text &amp; Photo Editing: How It Works
            </div>
            <button
              type="button"
              onClick={() => setShowHelpGuide(false)}
              style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}
            >
              <X size={16} />
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
            <div style={{ background: "rgba(255, 255, 255, 0.04)", padding: "10px 14px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "#38bdf8", marginBottom: "4px" }}>
                1.  Edit Directly On Canvas (Single-Click)
              </div>
              <div style={{ fontSize: "0.8rem", color: "#cbd5e1", lineHeight: 1.45 }}>
                Click directly on <strong>ANY word, headline, specification, or price</strong> on the page. You get an active cursor to type inline immediately, plus a floating toolbar to adjust font size, bold, or color!
              </div>
            </div>

            <div style={{ background: "rgba(255, 255, 255, 0.04)", padding: "10px 14px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "#a78bfa", marginBottom: "4px" }}>
                2.  Edit in Sidebar Form ("Edit All Text")
              </div>
              <div style={{ fontSize: "0.8rem", color: "#cbd5e1", lineHeight: 1.45 }}>
                Prefer typing into clean input fields? Use the <strong>" Edit All Text"</strong> tab on the left! It lists every headline, phrase, and spec for that page in real-time.
              </div>
            </div>

            <div style={{ background: "rgba(255, 255, 255, 0.04)", padding: "10px 14px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "#34d399", marginBottom: "4px" }}>
                3.  Swap &amp; Shape Any Photo
              </div>
              <div style={{ fontSize: "0.8rem", color: "#cbd5e1", lineHeight: 1.45 }}>
                Click ANY image (including arch cutouts and stone swatches) to change shape (<strong>Arch, Rounded, Square, Circle</strong>), swap with any other product photo, or resize with drag handles!
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Studio Layout: Toggleable between 2-Column Editor and Centered Full View */}
      <div className="dyn-workspace-grid" style={{ display: "grid", gridTemplateColumns: isSidebarCollapsed ? "1fr" : "380px minmax(0, 1fr)", gap: "1.25rem", alignItems: "start", width: "100%", maxWidth: "100%", transition: "grid-template-columns 0.25s ease" }}>

        {/* Left Sidebar: Comprehensive Multi-Tab Tools */}
        {!isSidebarCollapsed && (
          <div className="dyn-studio-sidebar-col" style={{ display: "flex", flexDirection: "column", gap: "1rem", minWidth: 0, maxWidth: "100%" }}>

          {/* Navigation Pill Tabs - 7 Spacious Grid Tabs */}
          <div className="dyn-studio-sidebar-tabs" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", background: "var(--bg-surface-elevated)", padding: "6px", borderRadius: "12px", border: "1px solid var(--border-medium)", gap: "5px" }}>
            {/* TAB 1: LAYOUTS / TEMPLATES (PROMINENT FIRST) */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "templates" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSidebarTab("templates")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                background: sidebarTab === "templates" ? "var(--primary)" : "var(--bg-surface-elevated)",
                color: sidebarTab === "templates" ? "#ffffff" : "var(--text-primary)",
                borderColor: sidebarTab === "templates" ? "var(--primary)" : "var(--border-medium)",
                boxShadow: "none"
              }}
              title="Select Catalogue Layout Templates & Color Palettes"
            >
              <Palette size={12} /> Layouts
            </button>

            {/* TAB 2: PRODUCTS MANAGER */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "products" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSidebarTab("products")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                background: sidebarTab === "products" ? "var(--primary)" : "var(--bg-surface-elevated)",
                color: sidebarTab === "products" ? "#ffffff" : "var(--text-primary)",
                borderColor: sidebarTab === "products" ? "var(--primary)" : "var(--border-medium)",
                boxShadow: "none"
              }}
              title="Select which products to include or exclude from this catalogue"
            >
              <Boxes size={12} /> Products ({activeProducts.length})
            </button>

            {/* TAB 3: TEXT INSPECTOR */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "edit-text" ? "btn-primary" : "btn-outline"}`}
              onClick={() => {
                setSidebarTab("edit-text");
                refreshInspectedElements(selectedInspectPage);
              }}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px"
              }}
              title="Edit all text and typography on the active page"
            >
              <Type size={12} /> Text
            </button>

            {/* TAB 4: PHOTOS INSPECTOR */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "edit-photos" ? "btn-primary" : "btn-outline"}`}
              onClick={() => {
                setSidebarTab("edit-photos");
                refreshInspectedElements(selectedInspectPage);
              }}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px"
              }}
              title="Inspect and swap photos on the active page"
            >
              <ImageIcon size={12} /> Photos
            </button>

            {/* TAB 5: COMPANY DATA BANK */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "databank" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSidebarTab("databank")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                background: sidebarTab === "databank" ? "var(--primary)" : "var(--bg-surface-elevated)",
                color: sidebarTab === "databank" ? "#ffffff" : "var(--text-primary)",
                borderColor: sidebarTab === "databank" ? "var(--primary)" : "var(--border-medium)",
                boxShadow: "none"
              }}
              title="Company Data Bank: Headings, Taglines, Stories & Sizing Specs"
            >
              <Database size={12} /> Data Bank
            </button>

            {/* TAB 6: 101 PHOTO BANK */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "assets" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSidebarTab("assets")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                background: sidebarTab === "assets" ? "linear-gradient(135deg, #8b5cf6, #6d28d9)" : undefined,
                color: sidebarTab === "assets" ? "#ffffff" : undefined,
                borderColor: sidebarTab === "assets" ? "#8b5cf6" : undefined
              }}
              title="Browse 101 Real Images: Garlic, Kota Stone, Kota Doria & Sand Stone"
            >
              <FolderOpen size={12} /> Photo Bank
            </button>

            {/* TAB 7: INSERT ELEMENTS */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "add-elements" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSidebarTab("add-elements")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                background: sidebarTab === "add-elements" ? "linear-gradient(135deg, #2563eb, #1d4ed8)" : undefined,
                color: sidebarTab === "add-elements" ? "#ffffff" : undefined,
                borderColor: sidebarTab === "add-elements" ? "#2563eb" : undefined
              }}
              title="Insert Extra Headings, Paragraphs, Badges & Photo Frames"
            >
              <PlusCircle size={12} /> + Add
            </button>

            {/* TAB 8: REORDER PAGES */}
            <button
              type="button"
              className={`btn btn-sm ${sidebarTab === "drag-drop" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSidebarTab("drag-drop")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                padding: "8px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                background: sidebarTab === "drag-drop" ? "linear-gradient(135deg, #10b981, #059669)" : undefined,
                color: sidebarTab === "drag-drop" ? "#ffffff" : undefined,
                borderColor: sidebarTab === "drag-drop" ? "#10b981" : undefined
              }}
              title="Reorder and arrange pages in your catalogue"
            >
              <Layers size={12} /> Pages
            </button>
          </div>

          {/* TAB: PRODUCTS MANAGER */}
          {sidebarTab === "products" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem", flexWrap: "wrap", gap: "0.5rem" }}>
                <div>
                  <h4 style={{ margin: "0 0 2px", fontSize: "0.95rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Boxes size={16} color="var(--primary)" /> Products ({activeProducts.length} Included)
                  </h4>
                  <p style={{ margin: 0, fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                    Select which products appear on your catalogue page spreads:
                  </p>
                </div>
                <div style={{ display: "flex", gap: "5px" }}>
                  {onSelectAllProducts && (
                    <button
                      type="button"
                      className="btn btn-outline btn-xs"
                      onClick={onSelectAllProducts}
                      style={{ fontSize: "0.72rem", padding: "3px 8px", fontWeight: 700 }}
                    >
                      Select All
                    </button>
                  )}
                  {onDeselectAllProducts && (
                    <button
                      type="button"
                      className="btn btn-outline btn-xs"
                      onClick={onDeselectAllProducts}
                      style={{ fontSize: "0.72rem", padding: "3px 8px", fontWeight: 700, color: "var(--danger)", borderColor: "var(--danger)" }}
                    >
                      Deselect All
                    </button>
                  )}
                </div>
              </div>

              {/* Product pool list */}
              {(() => {
                const pool = (companyProducts && companyProducts.length > 0) ? companyProducts : activeProducts;
                if (!pool || pool.length === 0) {
                  return (
                    <div style={{ textAlign: "center", padding: "1.5rem", color: "var(--text-secondary)", fontSize: "0.82rem" }}>
                      No products found for this company. Add products in Step 4 or the company catalogue.
                    </div>
                  );
                }
                return (
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "420px", overflowY: "auto", paddingRight: "4px" }}>
                    {pool.map((prod, pIdx) => {
                      const isIncluded = Array.isArray(selectedProductIds)
                        ? selectedProductIds.includes(prod._id)
                        : activeProducts.some((ap) => (ap._id && ap._id === prod._id) || ap.name === prod.name);
                      const thumb = prod.img || prod.image || (prod.images && prod.images[0]?.url) || (prod.images && prod.images[0]) || "";
                      return (
                        <div
                          key={prod._id || pIdx}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "8px 10px",
                            borderRadius: "8px",
                            background: isIncluded ? "var(--bg-surface-elevated)" : "transparent",
                            border: `1px solid ${isIncluded ? "var(--primary)" : "var(--border-subtle)"}`,
                            gap: "8px"
                          }}
                        >
                          <label style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0, cursor: "pointer", margin: 0, flex: 1 }}>
                            <input
                              type="checkbox"
                              checked={isIncluded}
                              onChange={() => {
                                if (onToggleProduct && prod._id) {
                                  onToggleProduct(prod._id);
                                }
                              }}
                              style={{ accentColor: "var(--primary)", transform: "scale(1.15)", cursor: "pointer" }}
                            />
                            {thumb && (
                              <img
                                src={thumb}
                                alt=""
                                style={{ width: "28px", height: "28px", borderRadius: "5px", objectFit: "cover", flexShrink: 0 }}
                              />
                            )}
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                {prod.name || prod.title}
                              </div>
                              <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                                <span style={{ fontWeight: 800, color: "var(--primary)" }}>{prod.sku || `#${(prod._id || pIdx).toString().slice(-4)}`}</span>
                                {prod.price ? ` • ₹${prod.price}` : ""}
                              </div>
                            </div>
                          </label>
                          <span
                            style={{
                              fontSize: "0.68rem",
                              fontWeight: 800,
                              padding: "2px 6px",
                              borderRadius: "4px",
                              background: isIncluded ? "rgba(16, 185, 129, 0.12)" : "rgba(148, 163, 184, 0.12)",
                              color: isIncluded ? "#10b981" : "#94a3b8",
                              flexShrink: 0
                            }}
                          >
                            {isIncluded ? "INCLUDED" : "EXCLUDED"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 1: EDIT ALL TEXT ON CURRENT PAGE */}
          {sidebarTab === "edit-text" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem" }}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Type size={17} color="var(--primary)" />
                  Page Text Inspector
                </div>

                {/* Page Selector Dropdown */}
                <select
                  value={selectedInspectPage}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setSelectedInspectPage(idx);
                    refreshInspectedElements(idx);
                  }}
                  style={{ padding: "4px 8px", fontSize: "0.8rem", borderRadius: "6px", background: "var(--bg-surface-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-medium)", fontWeight: 700 }}
                >
                  {pagesHtml.map((_, pIdx) => (
                    <option key={pIdx} value={pIdx}>
                      Page {pIdx + 1} {pIdx === 0 ? "(Cover)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                Type in any field below to update that exact text on <strong>Page {selectedInspectPage + 1}</strong> instantly:
              </div>

              {/* Add Extra Elements to Page (Direct Quick Inserter) */}
              <div
                style={{
                  marginBottom: "0.85rem",
                  padding: "10px 12px",
                  background: "var(--bg-surface-elevated)",
                  borderRadius: "10px",
                  border: "1.5px dashed var(--primary, #3b82f6)",
                  boxShadow: "0 2px 8px rgba(37,99,235,0.06)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                    <PlusCircle size={15} color="#2563eb" />
                    + Add Extra Element to Page {selectedInspectPage + 1}:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSidebarTab("add-elements")}
                    style={{ background: "none", border: "none", color: "#2563eb", fontSize: "0.72rem", cursor: "pointer", fontWeight: 700, textDecoration: "underline" }}
                  >
                    All Elements &amp; Pages →
                  </button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "6px" }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("heading", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Large Bold H1 Heading"
                  >
                    <Type size={12} color="#2563eb" /> + Heading (H1)
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("subheading", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Tracking H2 Subheading"
                  >
                    <Type size={12} color="#059669" /> + Subheading (H2)
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("paragraph", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Paragraph Body Copy"
                  >
                    <FileText size={12} color="#8b5cf6" /> + Paragraph
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("textarea", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Multi-line Text Area"
                  >
                    <Edit3 size={12} color="#0891b2" /> + Text Area
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("callout", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Callout Note Box"
                  >
                    <Sparkles size={12} color="#f59e0b" /> + Callout Note
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("price", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Price Tag Pill"
                  >
                    <span style={{ fontSize: "11px", fontWeight: 900, color: "#e11d48" }}>₹</span> + Price Badge
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("bullet", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Feature Pill / Key Spec Tag"
                  >
                    <CheckCircle size={12} color="#10b981" /> + Feature Pill
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => handleAddElement("photo", selectedInspectPage)}
                    style={{ fontSize: "0.74rem", padding: "5px 7px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-start", background: "var(--bg-surface)" }}
                    title="Insert Resizable Photo Frame"
                  >
                    <ImageIcon size={12} color="#d97706" /> + Photo Frame
                  </button>
                </div>
              </div>

              {inspectedTexts.length === 0 ? (
                <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.85rem", border: "1px dashed var(--border-medium)", borderRadius: "8px" }}>
                  No text elements detected on Page {selectedInspectPage + 1}. You can also click directly on the canvas page to edit!
                </div>
              ) : (
                <div style={{ maxHeight: "420px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "0.75rem", paddingRight: "4px" }}>
                  {inspectedTexts.map((item, tIdx) => {
                    const pv = item.el ? item.el.closest(".pvpage") : null;
                    const elKey = pv ? keyFor(item.el, pv) : null;
                    const curEd = (window.DesignEdits && selectedUid && elKey && window.DesignEdits[selectedUid] && window.DesignEdits[selectedUid][elKey]) || {};
                    return (
                    <div
                      key={item.key || tIdx}
                      style={{
                        padding: "8px 10px",
                        background: "var(--bg-surface-elevated)",
                        borderRadius: "8px",
                        border: "1px solid var(--border-subtle)"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--primary)", textTransform: "uppercase" }}>
                          Field #{tIdx + 1} ({item.tag})
                        </span>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <button
                            type="button"
                            onClick={() => {
                              scrollToCard(item.el);
                              try { item.el.focus({ preventScroll: true }); } catch (_) { item.el.focus(); }
                            }}
                            style={{ background: "none", border: "none", color: "#38bdf8", fontSize: "0.72rem", cursor: "pointer", fontWeight: 700 }}
                          >
                            Focus ↗
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteElement(item)}
                            style={{ background: "none", border: "none", color: "#ef4444", fontSize: "0.72rem", cursor: "pointer", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "2px" }}
                            title="Delete this text element from page"
                          >
                            <Trash2 size={11} /> Delete
                          </button>
                        </div>
                      </div>

                      {item.text.length > 50 ? (
                        <textarea
                          rows={2}
                          className="input-field"
                          value={item.text}
                          onChange={(e) => handleUpdateTextValue(item, e.target.value)}
                          style={{ width: "100%", padding: "6px 8px", fontSize: "0.82rem", resize: "vertical" }}
                        />
                      ) : (
                        <input
                          type="text"
                          className="input-field"
                          value={item.text}
                          onChange={(e) => handleUpdateTextValue(item, e.target.value)}
                          style={{ width: "100%", padding: "6px 8px", fontSize: "0.84rem" }}
                        />
                      )}

                      {/* Quick typography bar */}
                      <div style={{ display: "flex", gap: "4px", marginTop: "5px", alignItems: "center", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() => handleToggleItemTypography(item, "bold")}
                          style={{ padding: "2px 6px", fontSize: "0.72rem", fontWeight: 800, borderRadius: "4px", border: "1px solid var(--border-medium)", background: "var(--bg-surface)", cursor: "pointer", color: "var(--text-primary)" }}
                          title="Toggle Bold (B)"
                        >
                          B
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleItemTypography(item, "italic")}
                          style={{ padding: "2px 6px", fontSize: "0.72rem", fontStyle: "italic", fontFamily: "serif", fontWeight: 700, borderRadius: "4px", border: "1px solid var(--border-medium)", background: "var(--bg-surface)", cursor: "pointer", color: "var(--text-primary)" }}
                          title="Toggle Italic / Emphasis (I)"
                        >
                          I
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleItemTypography(item, "transform", "uppercase")}
                          style={{ padding: "2px 5px", fontSize: "0.68rem", fontWeight: 800, borderRadius: "4px", border: "1px solid var(--border-medium)", background: "var(--bg-surface)", cursor: "pointer", color: "var(--text-primary)" }}
                          title="UPPERCASE"
                        >
                          AA
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleItemTypography(item, "transform", "lowercase")}
                          style={{ padding: "2px 5px", fontSize: "0.68rem", fontWeight: 700, borderRadius: "4px", border: "1px solid var(--border-medium)", background: "var(--bg-surface)", cursor: "pointer", color: "var(--text-primary)" }}
                          title="lowercase"
                        >
                          aa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleItemTypography(item, "transform", "capitalize")}
                          style={{ padding: "2px 5px", fontSize: "0.68rem", fontWeight: 800, borderRadius: "4px", border: "1px solid var(--border-medium)", background: "var(--bg-surface)", cursor: "pointer", color: "var(--text-primary)" }}
                          title="Capitalize"
                        >
                          Aa
                        </button>
                        <select
                          onChange={(e) => handleToggleItemTypography(item, "fontFamily", e.target.value)}
                          style={{ padding: "2px 4px", fontSize: "0.68rem", borderRadius: "4px", border: "1px solid var(--border-medium)", background: "var(--bg-surface)", color: "var(--text-primary)", maxWidth: "105px" }}
                          title="Font Family"
                        >
                          <option value="">Font...</option>
                          <option value="'Playfair Display', serif">Playfair</option>
                          <option value="'Cinzel', serif">Cinzel</option>
                          <option value="'Cormorant Garamond', serif">Cormorant</option>
                          <option value="'Lora', serif">Lora</option>
                          <option value="'Montserrat', sans-serif">Montserrat</option>
                          <option value="'Outfit', sans-serif">Outfit</option>
                          <option value="'Inter', sans-serif">Inter</option>
                          <option value="'Poppins', sans-serif">Poppins</option>
                          <option value="Georgia, serif">Georgia</option>
                        </select>
                        <label style={{ display: "inline-flex", alignItems: "center", gap: "2px", fontSize: "0.68rem", fontWeight: 700, cursor: "pointer", color: "var(--text-secondary)" }} title="Text Font Color">
                          <span>Color</span>
                          <input
                            type="color"
                            value={curEd.color || "#0f172a"}
                            onChange={(e) => handleToggleItemTypography(item, "color", e.target.value)}
                            style={{ width: "20px", height: "18px", padding: 0, border: "none", borderRadius: "3px", cursor: "pointer" }}
                          />
                        </label>
                        <label style={{ display: "inline-flex", alignItems: "center", gap: "2px", fontSize: "0.68rem", fontWeight: 700, cursor: "pointer", color: "var(--text-secondary)" }} title="Background Fill Color">
                          <span>Bg</span>
                          <input
                            type="color"
                            value={curEd.bg && curEd.bg !== "transparent" ? curEd.bg : "#ffffff"}
                            onChange={(e) => handleToggleItemTypography(item, "bg", e.target.value)}
                            style={{ width: "20px", height: "18px", padding: 0, border: "none", borderRadius: "3px", cursor: "pointer" }}
                          />
                        </label>
                      </div>
                    </div>
                  );})}

                  {/* Bottom Add Another Text Element Card */}
                  <div
                    onClick={() => handleAddElement("paragraph", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      textAlign: "center",
                      border: "1.5px dashed var(--primary, #3b82f6)",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--primary, #2563eb)",
                      background: "rgba(37,99,235,0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      transition: "all 0.15s ease"
                    }}
                    title="Add another text element to this page"
                  >
                    <Plus size={14} /> + Add Another Text to Page {selectedInspectPage + 1}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: EDIT PHOTOS ON CURRENT PAGE */}
          {sidebarTab === "edit-photos" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem" }}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                  <ImageIcon size={17} color="var(--primary)" />
                  Page Photos (Page {selectedInspectPage + 1})
                </div>

                <select
                  value={selectedInspectPage}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setSelectedInspectPage(idx);
                    refreshInspectedElements(idx);
                  }}
                  style={{ padding: "4px 8px", fontSize: "0.8rem", borderRadius: "6px", background: "var(--bg-surface-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-medium)", fontWeight: 700 }}
                >
                  {pagesHtml.map((_, pIdx) => (
                    <option key={pIdx} value={pIdx}>
                      Page {pIdx + 1}
                    </option>
                  ))}
                </select>
              </div>

              {inspectedPhotos.length === 0 ? (
                <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.85rem", border: "1px dashed var(--border-medium)", borderRadius: "8px" }}>
                  No photos detected on Page {selectedInspectPage + 1}. You can click directly on any photo on the page to customize.
                </div>
              ) : (
                <div style={{ maxHeight: "420px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "0.85rem", paddingRight: "4px" }}>
                  {inspectedPhotos.map((photoItem, pIdx) => (
                    <div
                      key={photoItem.key || pIdx}
                      style={{
                        padding: "10px",
                        background: "var(--bg-surface-elevated)",
                        borderRadius: "10px",
                        border: "1px solid var(--border-subtle)"
                      }}
                    >
                      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                        <div
                          onClick={() => handleOpenSwapForInspectedPhoto(photoItem, pIdx)}
                          style={{ width: "56px", height: "56px", borderRadius: "6px", overflow: "hidden", background: "#f1f5f9", flexShrink: 0, border: "1.5px solid var(--border-medium)", cursor: "pointer" }}
                          title="Click to swap this image"
                        >
                          <img src={photoItem.url} alt="Photo thumbnail" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--text-primary)" }}>
                            Photo #{pIdx + 1}
                          </div>
                          <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {photoItem.tag} frame
                          </div>
                        </div>
                      </div>

                      {/* Primary Swap Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenSwapForInspectedPhoto(photoItem, pIdx)}
                        style={{
                          marginBottom: "8px",
                          width: "100%",
                          padding: "6px 10px",
                          fontSize: "0.78rem",
                          fontWeight: 800,
                          background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          boxShadow: "0 2px 8px rgba(139, 92, 246, 0.35)"
                        }}
                      >
                        <RefreshCw size={13} />  Select &amp; Swap This Image
                      </button>

                      {/* Shape Changer */}
                      <div style={{ marginBottom: "6px" }}>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>Frame Shape:</div>
                        <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                          {[
                            { id: "original", label: "Original" },
                            { id: "arch", label: "Arch" },
                            { id: "rounded", label: "Rounded" },
                            { id: "circle", label: "Circle" },
                            { id: "square", label: "Square" }
                          ].map((shp) => (
                            <button
                              key={shp.id}
                              type="button"
                              onClick={() => handleSetShape(photoItem, shp.id)}
                              style={{ padding: "3px 8px", fontSize: "0.72rem", borderRadius: "4px", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", cursor: "pointer", fontWeight: 600, color: "var(--text-primary)" }}
                            >
                              {shp.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Swap with Product Variants */}
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>Swap with Product:</div>
                        <select
                          onChange={(e) => {
                            if (e.target.value !== "") handleSwapPhoto(photoItem, Number(e.target.value));
                          }}
                          style={{ width: "100%", padding: "5px 8px", fontSize: "0.78rem", borderRadius: "6px", background: "var(--bg-surface)", color: "var(--text-primary)", border: "1px solid var(--border-medium)" }}
                        >
                          <option value="">Select product to swap...</option>
                          {activeProducts.map((p, idx) => (
                            <option key={p._id || idx} value={idx}>
                              Item #{idx + 1}: {p.name || p.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Custom Non-Product Photo: Upload from Computer or Paste URL */}
                      <div style={{ marginTop: "8px", paddingTop: "8px", borderTop: "1px dashed var(--border-subtle)" }}>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--primary)", marginBottom: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                          <Upload size={12} /> Or Use Non-Product Custom Photo:
                        </div>

                        <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
                          <label
                            style={{
                              flex: 1,
                              padding: "5px 8px",
                              fontSize: "0.75rem",
                              borderRadius: "6px",
                              background: "rgba(59, 130, 246, 0.1)",
                              border: "1px dashed #3b82f6",
                              cursor: "pointer",
                              color: "#38bdf8",
                              fontWeight: 700,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "5px"
                            }}
                          >
                            <Upload size={13} /> Upload File (Desktop/Folder)
                            <input
                              type="file"
                              accept="image/*"
                              style={{ display: "none" }}
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  handleFileUpload(photoItem, e.target.files[0]);
                                }
                              }}
                            />
                          </label>
                        </div>

                        {/* Paste Image URL */}
                        <div style={{ display: "flex", gap: "4px" }}>
                          <input
                            type="url"
                            placeholder="Or paste Image URL (https://...)"
                            id={`custom-url-${pIdx}`}
                            style={{
                              flex: 1,
                              padding: "4px 8px",
                              fontSize: "0.74rem",
                              borderRadius: "6px",
                              background: "var(--bg-surface)",
                              color: "var(--text-primary)",
                              border: "1px solid var(--border-medium)"
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && e.target.value.trim()) {
                                handleApplyCustomPhoto(photoItem, e.target.value.trim());
                                e.target.value = "";
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            style={{ fontSize: "0.72rem", padding: "4px 8px" }}
                            onClick={() => {
                              const inp = document.getElementById(`custom-url-${pIdx}`);
                              if (inp && inp.value.trim()) {
                                handleApplyCustomPhoto(photoItem, inp.value.trim());
                                inp.value = "";
                              }
                            }}
                          >
                            Apply
                          </button>
                        </div>

                        {/* Quick pick from gallery */}
                        {customGallery.length > 0 && (
                          <div style={{ marginTop: "6px" }}>
                            <div style={{ fontSize: "0.68rem", color: "var(--text-secondary)", marginBottom: "3px" }}>Saved Custom Photos:</div>
                            <div style={{ display: "flex", gap: "4px", overflowX: "auto", paddingBottom: "2px" }}>
                              {customGallery.map((gUrl, gIdx) => (
                                <div
                                  key={gIdx}
                                  onClick={() => handleApplyCustomPhoto(photoItem, gUrl)}
                                  style={{ width: "30px", height: "30px", borderRadius: "4px", overflow: "hidden", border: "1px solid var(--border-medium)", cursor: "pointer", flexShrink: 0 }}
                                  title="Click to apply this custom photo"
                                >
                                  <img src={gUrl} alt="custom thumb" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: COMPANY DATA BANK */}
          {sidebarTab === "databank" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.96rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Database size={17} color="#4f46e5" />
                    Company Data Bank
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    {activeCompany?.name || company?.name || "Our Enterprise"} • {activeCompany?.odopProduct || company?.odopProduct || "Specialty"}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsCompanyDataBankModalOpen(true)}
                  style={{
                    background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
                    borderColor: "#4f46e5",
                    fontSize: "0.74rem",
                    fontWeight: 750,
                    padding: "4px 8px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    whiteSpace: "nowrap"
                  }}
                  title="Open full Data Bank manager to add, edit or customize pre-filled data"
                >
                  <Sliders size={12} /> Manage Bank
                </button>
              </div>

              {/* Target Page Helper Banner */}
              <div
                style={{
                  background: "rgba(79, 70, 229, 0.08)",
                  border: "1px solid rgba(79, 70, 229, 0.25)",
                  borderRadius: "8px",
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.5rem"
                }}
              >
                <div style={{ fontSize: "0.75rem", color: "var(--text-primary)", fontWeight: 650 }}>
                  Target: <strong>Page {selectedInspectPage + 1}</strong> {selectedInspectPage === 0 ? "(Cover)" : ""}
                </div>
                <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
                  <select
                    value={selectedInspectPage}
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      setSelectedInspectPage(idx);
                      refreshInspectedElements(idx);
                    }}
                    className="input-field"
                    style={{ fontSize: "0.72rem", padding: "3px 6px", height: "auto" }}
                  >
                    {pagesHtml.map((_, pIdx) => (
                      <option key={pIdx} value={pIdx}>
                        Pg {pIdx + 1} {pIdx === 0 ? "(Cover)" : ""}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      refreshInspectedElements(selectedInspectPage);
                      setSidebarTab("edit-text");
                    }}
                    style={{ fontSize: "0.72rem", padding: "3px 8px", background: "#4f46e5", borderColor: "#4f46e5", fontWeight: 700 }}
                  >
                    <Edit3 size={11} /> Edit Page
                  </button>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                {[
                  { id: "all", label: "All Items" },
                  { id: "headings", label: `Headings (${effectiveDataBank.headings?.length || 0})` },
                  { id: "taglines", label: `Taglines (${effectiveDataBank.taglines?.length || 0})` },
                  { id: "stories", label: `Stories (${effectiveDataBank.paragraphs?.length || 0})` },
                  { id: "specs", label: "Sizing & Specs" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setDataBankFilter(f.id)}
                    style={{
                      background: dataBankFilter === f.id ? "#4f46e5" : "var(--bg-surface-elevated)",
                      color: dataBankFilter === f.id ? "#ffffff" : "var(--text-secondary)",
                      border: "1px solid",
                      borderColor: dataBankFilter === f.id ? "#4f46e5" : "var(--border-subtle)",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "0.72rem",
                      fontWeight: dataBankFilter === f.id ? 750 : 600,
                      cursor: "pointer"
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* SECTION: HEADINGS */}
              {(dataBankFilter === "all" || dataBankFilter === "headings") && effectiveDataBank.headings?.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "5px" }}>
                     Pre-filled Headings &amp; Page Titles
                  </div>
                  {effectiveDataBank.headings.map((h, hIdx) => (
                    <div
                      key={h.id || hIdx}
                      style={{
                        background: "var(--bg-surface-elevated)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "8px",
                        padding: "7px 10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#6366f1", background: "rgba(99, 102, 241, 0.1)", padding: "1px 6px", borderRadius: "4px" }}>
                          {h.category || "Headline"}
                        </span>
                        <div style={{ display: "flex", gap: "4px" }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setEditingBankItem({ section: "headings", index: hIdx, text: h.text })}
                            style={{ fontSize: "0.68rem", padding: "2px 7px", fontWeight: 700 }}
                          >
                            <Edit3 size={11} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm hide-on-mobile"
                            onClick={() => {
                              navigator.clipboard.writeText(h.text);
                              setDataBankCopiedId(`h_${hIdx}`);
                              setTimeout(() => setDataBankCopiedId(null), 1600);
                            }}
                            style={{ fontSize: "0.68rem", padding: "2px 6px" }}
                            title="Copy to clipboard"
                          >
                            {dataBankCopiedId === `h_${hIdx}` ? " Copied" : " Copy"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm hide-on-mobile"
                            onClick={() => handleAddElement("heading", selectedInspectPage, h.text, true)}
                            style={{ fontSize: "0.68rem", padding: "2px 7px", background: "#4f46e5", borderColor: "#4f46e5" }}
                            title={`Insert this heading onto Page ${selectedInspectPage + 1}`}
                          >
                            + Insert
                          </button>
                        </div>
                      </div>
                      {editingBankItem?.section === "headings" && editingBankItem.index === hIdx ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
                          <input
                            type="text"
                            className="input-field"
                            value={editingBankItem.text}
                            onChange={(e) => setEditingBankItem({ ...editingBankItem, text: e.target.value })}
                            style={{ fontSize: "0.8rem", padding: "6px 8px" }}
                          />
                          <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingBankItem(null)} style={{ fontSize: "0.72rem", padding: "3px 8px" }}>Cancel</button>
                            <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveInlineBankEdit} style={{ fontSize: "0.72rem", padding: "3px 10px" }}>Update</button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: "1.3" }}>
                          {h.text}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION: TAGLINES */}
              {(dataBankFilter === "all" || dataBankFilter === "taglines") && effectiveDataBank.taglines?.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "5px" }}>
                     Brand Taglines &amp; Subheadings
                  </div>
                  {effectiveDataBank.taglines.map((t, tIdx) => (
                    <div
                      key={t.id || tIdx}
                      style={{
                        background: "var(--bg-surface-elevated)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "8px",
                        padding: "7px 10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "6px"
                      }}
                    >
                      {editingBankItem?.section === "taglines" && editingBankItem.index === tIdx ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
                          <input
                            type="text"
                            className="input-field"
                            value={editingBankItem.text}
                            onChange={(e) => setEditingBankItem({ ...editingBankItem, text: e.target.value })}
                            style={{ fontSize: "0.8rem", padding: "6px 8px" }}
                          />
                          <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingBankItem(null)} style={{ fontSize: "0.72rem", padding: "3px 8px" }}>Cancel</button>
                            <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveInlineBankEdit} style={{ fontSize: "0.72rem", padding: "3px 10px" }}>Update</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", flex: 1, minWidth: 0 }}>
                            “{t.text}”
                          </div>
                          <div style={{ display: "flex", gap: "4px", flexShrink: 0 }}>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => setEditingBankItem({ section: "taglines", index: tIdx, text: t.text })}
                              style={{ fontSize: "0.68rem", padding: "2px 7px", fontWeight: 700 }}
                            >
                              <Edit3 size={11} /> Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm hide-on-mobile"
                              onClick={() => handleAddElement("subheading", selectedInspectPage, t.text, true)}
                              style={{ fontSize: "0.68rem", padding: "2px 7px", background: "#4f46e5", borderColor: "#4f46e5" }}
                            >
                              + Insert
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION: BRAND STORIES & PARAGRAPHS */}
              {(dataBankFilter === "all" || dataBankFilter === "stories") && effectiveDataBank.paragraphs?.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "5px" }}>
                     Brand Stories &amp; Narrative Paragraphs
                  </div>
                  {effectiveDataBank.paragraphs.map((p, pIdx) => (
                    <div
                      key={p.id || pIdx}
                      style={{
                        background: "var(--bg-surface-elevated)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "8px",
                        padding: "8px 10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "5px"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                        <div style={{ fontSize: "0.76rem", fontWeight: 800, color: "var(--text-primary)" }}>
                          {p.title || `Story #${pIdx + 1}`}
                        </div>
                        <div style={{ display: "flex", gap: "4px" }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setEditingBankItem({ section: "paragraphs", index: pIdx, text: p.text })}
                            style={{ fontSize: "0.68rem", padding: "2px 7px", fontWeight: 700 }}
                          >
                            <Edit3 size={11} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm hide-on-mobile"
                            onClick={() => {
                              navigator.clipboard.writeText(p.text);
                              setDataBankCopiedId(`p_${pIdx}`);
                              setTimeout(() => setDataBankCopiedId(null), 1600);
                            }}
                            style={{ fontSize: "0.68rem", padding: "2px 6px" }}
                          >
                            {dataBankCopiedId === `p_${pIdx}` ? " Copied" : " Copy"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm hide-on-mobile"
                            onClick={() => handleAddElement("paragraph", selectedInspectPage, p.text, true)}
                            style={{ fontSize: "0.68rem", padding: "2px 7px", background: "#4f46e5", borderColor: "#4f46e5" }}
                          >
                            + Insert
                          </button>
                        </div>
                      </div>
                      {editingBankItem?.section === "paragraphs" && editingBankItem.index === pIdx ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
                          <textarea
                            rows={3}
                            className="input-field"
                            value={editingBankItem.text}
                            onChange={(e) => setEditingBankItem({ ...editingBankItem, text: e.target.value })}
                            style={{ fontSize: "0.78rem", padding: "6px 8px" }}
                          />
                          <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingBankItem(null)} style={{ fontSize: "0.72rem", padding: "3px 8px" }}>Cancel</button>
                            <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveInlineBankEdit} style={{ fontSize: "0.72rem", padding: "3px 10px" }}>Update</button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: "1.45" }}>
                          {p.text}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION: PRODUCT SPECIFICATIONS & THICKNESSES */}
              {(dataBankFilter === "all" || dataBankFilter === "specs") && effectiveDataBank.specifications && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "5px" }}>
                    {currentFam === "garlic"
                      ? " Produce Sizing, Calibers & Mandi Bank"
                      : currentFam === "kotadoria"
                      ? " Fabric Lengths, Cuts & Weaver Bank"
                      : currentFam === "sandstone" || currentFam === "kotastone"
                      ? " Stone Sizing, Thicknesses & Quarry Bank"
                      : " Sizing, Thicknesses & Pricing Bank"}
                  </div>

                  {/* Thicknesses / Grades with rates */}
                  {effectiveDataBank.specifications.thicknesses?.length > 0 && (
                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>
                        {currentFam === "garlic"
                          ? " Bulb Calibers & Mandi Rates:"
                          : currentFam === "kotadoria"
                          ? " Fabric Lengths & Weaver Rates:"
                          : currentFam === "sandstone" || currentFam === "kotastone"
                          ? " Stone Thicknesses & Quarry Rates:"
                          : " Sizes, Grades & Rates:"}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        {effectiveDataBank.specifications.thicknesses.map((th, thIdx) => (
                          <div
                            key={thIdx}
                            style={{
                              background: "var(--bg-surface-elevated)",
                              border: "1px solid var(--border-subtle)",
                              borderRadius: "6px",
                              padding: "5px 8px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "4px"
                            }}
                          >
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <span style={{ fontSize: "0.76rem", fontWeight: 750, color: "var(--text-primary)" }}>
                                {th.value}
                              </span>
                              {th.price && (
                                <span style={{ marginLeft: "6px", fontSize: "0.72rem", color: "#16a34a", fontWeight: 800 }}>
                                  ₹{th.price}{currentFam === "garlic" ? "/kg" : currentFam === "sandstone" || currentFam === "kotastone" ? "/sq.ft" : ""}
                                </span>
                              )}
                            </div>
                            <div style={{ display: "flex", gap: "3px" }}>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => {
                                  const specStr = `${th.value}${th.price ? ` — ₹${th.price}` : ""}`;
                                  navigator.clipboard.writeText(specStr);
                                  setDataBankCopiedId(`th_${thIdx}`);
                                  setTimeout(() => setDataBankCopiedId(null), 1600);
                                }}
                                style={{ fontSize: "0.66rem", padding: "1px 5px" }}
                              >
                                {dataBankCopiedId === `th_${thIdx}` ? "" : ""}
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                  const unitLabel = currentFam === "garlic" ? "/kg" : currentFam === "sandstone" || currentFam === "kotastone" ? "/sq.ft" : "";
                                  const specPrefix = currentFam === "garlic" ? "Caliber: " : currentFam === "kotadoria" ? "Length: " : "Thickness: ";
                                  const specStr = `${specPrefix}${th.value}${th.price ? ` (₹${th.price}${unitLabel})` : ""}`;
                                  handleAddElement("bullet", selectedInspectPage, specStr, true);
                                }}
                                style={{ fontSize: "0.66rem", padding: "1px 6px", background: "#4f46e5", borderColor: "#4f46e5" }}
                              >
                                + Insert
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sizing / Dimensions */}
                  {effectiveDataBank.specifications.sizes?.length > 0 && (
                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>
                        {currentFam === "garlic"
                          ? " Sizing & Grading Calibers:"
                          : currentFam === "kotadoria"
                          ? " Saree Lengths & Drape Cuts:"
                          : " Plan Dimensions / Sizes:"}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                        {effectiveDataBank.specifications.sizes.map((sz, szIdx) => (
                          <button
                            key={szIdx}
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleAddElement("bullet", selectedInspectPage, `Size: ${sz.value}`, true)}
                            style={{ fontSize: "0.7rem", padding: "3px 6px", display: "inline-flex", alignItems: "center", gap: "4px" }}
                            title={`Click to insert "${sz.value}" onto Page ${selectedInspectPage + 1}`}
                          >
                            <span>+</span> {sz.chipLabel || sz.value}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Finishes */}
                  {effectiveDataBank.specifications.finishes?.length > 0 && (
                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>
                        {currentFam === "garlic"
                          ? " Curing & Skin Finishes:"
                          : currentFam === "kotadoria"
                          ? " Zari & Weave Finishes:"
                          : " Surface Finishes & Textures:"}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                        {effectiveDataBank.specifications.finishes.map((fn, fnIdx) => (
                          <button
                            key={fnIdx}
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleAddElement("bullet", selectedInspectPage, `Finish: ${fn.value}`, true)}
                            style={{ fontSize: "0.7rem", padding: "3px 6px", display: "inline-flex", alignItems: "center", gap: "4px" }}
                            title={`Click to insert "${fn.value}" onto Page ${selectedInspectPage + 1}`}
                          >
                            <span>+</span> {fn.chipLabel || fn.value}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Price Ranges & Wholesale Lots */}
                  {effectiveDataBank.specifications.priceRanges?.length > 0 && (
                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>
                         Price Ranges &amp; Wholesale Lots:
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                        {effectiveDataBank.specifications.priceRanges.map((pr, prIdx) => (
                          <button
                            key={prIdx}
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleAddElement("price", selectedInspectPage, pr.value, true)}
                            style={{ fontSize: "0.7rem", padding: "3px 6px", display: "inline-flex", alignItems: "center", gap: "4px" }}
                            title={`Click to insert price badge "${pr.value}" onto Page ${selectedInspectPage + 1}`}
                          >
                            <span>+</span> {pr.value}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: ADD ELEMENTS & PAGES */}
          {sidebarTab === "add-elements" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", display: "flex", flexDirection: "column", gap: "1rem" }}>
              {/* Header with Page Target Selector */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                  <PlusCircle size={17} color="#2563eb" />
                  Add Elements &amp; Pages
                </div>

                <select
                  value={selectedInspectPage}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setSelectedInspectPage(idx);
                    refreshInspectedElements(idx);
                  }}
                  style={{ padding: "4px 8px", fontSize: "0.8rem", borderRadius: "6px", background: "var(--bg-surface-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-medium)", fontWeight: 700 }}
                >
                  {pagesHtml.map((_, pIdx) => (
                    <option key={pIdx} value={pIdx}>
                      Target: Page {pIdx + 1} {pIdx === 0 ? "(Cover)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* 1. Page Operations: Add New Page, Duplicate, Delete */}
              <div style={{ padding: "10px", background: "var(--bg-surface-elevated)", borderRadius: "8px", border: "1px solid var(--border-subtle)", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span> Page Management:</span>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>Total: {pagesHtml.length} Pages</span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "6px" }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleAddPage("blank")}
                    style={{ fontSize: "0.75rem", padding: "6px 8px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px", background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
                  >
                    <Plus size={13} strokeWidth={2.5} /> + Blank Page
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleAddPage("showcase")}
                    style={{ fontSize: "0.75rem", padding: "6px 8px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}
                  >
                    <Sparkles size={13} color="#f59e0b" /> + Showcase Page
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleAddPage("gallery")}
                    style={{ fontSize: "0.75rem", padding: "6px 8px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}
                  >
                    <ImageIcon size={13} color="#10b981" /> + Gallery Page
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleDuplicatePage(selectedInspectPage)}
                    style={{ fontSize: "0.75rem", padding: "6px 8px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}
                    title={`Clone Page ${selectedInspectPage + 1}`}
                  >
                    <Copy size={13} color="#8b5cf6" /> ⎘ Clone Current
                  </button>
                </div>

                {pagesHtml.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeletePage(selectedInspectPage)}
                    style={{
                      marginTop: "2px",
                      background: "rgba(239, 68, 68, 0.08)",
                      border: "1px solid rgba(239, 68, 68, 0.25)",
                      color: "#ef4444",
                      borderRadius: "6px",
                      padding: "5px 8px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px"
                    }}
                  >
                    <Trash2 size={13} /> Delete Page {selectedInspectPage + 1}
                  </button>
                )}
              </div>

              {/* 2. Extra Elements to Add to Current Page */}
              <div>
                <div style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px" }}>
                   Add Elements to Page {selectedInspectPage + 1}:
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Click any element to place it on the page. You can drag to move or type inline:
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "6px", maxHeight: "380px", overflowY: "auto", paddingRight: "4px" }}>
                  {/* Heading */}
                  <div
                    onClick={() => handleAddElement("heading", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      transition: "all var(--transition-fast)"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "var(--text-primary)" }}>
                        Headline (H1 Title)
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Large bold headline for section headers
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(37,99,235,0.1)", color: "#2563eb", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Subheading */}
                  <div
                    onClick={() => handleAddElement("subheading", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "var(--primary)" }}>
                        Subheading (H2 Subtitle)
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Uppercase colored tracking subtitle
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(37,99,235,0.1)", color: "#2563eb", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Paragraph */}
                  <div
                    onClick={() => handleAddElement("paragraph", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "var(--text-primary)" }}>
                        Paragraph (Body Copy)
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Multi-line descriptive product or brand text
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(37,99,235,0.1)", color: "#2563eb", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Callout Box */}
                  <div
                    onClick={() => handleAddElement("callout", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "#10b981" }}>
                        Callout Box / Special Note
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Highlighted accent box with colored left border
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(16,185,129,0.1)", color: "#10b981", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Price Tag Badge */}
                  <div
                    onClick={() => handleAddElement("price", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "#f59e0b" }}>
                        Price Tag Pill (₹ Price / Unit)
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        High-contrast rounded pill badge for pricing
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(245,158,11,0.1)", color: "#f59e0b", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Feature Pill */}
                  <div
                    onClick={() => handleAddElement("bullet", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "#06b6d4" }}>
                        Feature Pill ( Key Advantage)
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Certification, finish, or warranty badge
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(6,182,212,0.1)", color: "#06b6d4", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Photo Frame */}
                  <div
                    onClick={() => handleAddElement("photo", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "#8b5cf6" }}>
                        Photo / Image Frame
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Drop-in photo container (swap via upload or drag)
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(139,92,246,0.1)", color: "#8b5cf6", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>

                  {/* Divider Line */}
                  <div
                    onClick={() => handleAddElement("divider", selectedInspectPage)}
                    style={{
                      padding: "8px 12px",
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    className="add-element-card"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "var(--text-primary)" }}>
                        Divider Rule Line
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                        Sleek horizontal divider rule
                      </div>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "rgba(37,99,235,0.1)", color: "#2563eb", padding: "3px 8px", borderRadius: "6px", fontWeight: 700 }}>
                      + Add
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: REAL ASSET BANK (101 Images) */}
          {sidebarTab === "assets" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                    <FolderOpen size={17} color="#8b5cf6" />
                    Specialty Photo Bank
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                    101 High-Res Images (Garlic, Kota Stone, Kota Doria, Sandstone)
                  </div>
                </div>

                <select
                  value={selectedInspectPage}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setSelectedInspectPage(idx);
                    refreshInspectedElements(idx);
                  }}
                  style={{ padding: "4px 8px", fontSize: "0.78rem", borderRadius: "6px", background: "var(--bg-surface-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-medium)", fontWeight: 700 }}
                >
                  {pagesHtml.map((_, pIdx) => (
                    <option key={pIdx} value={pIdx}>
                      Target: Page {pIdx + 1}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter Pills */}
              <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                {[
                  { key: "all", label: `All (${GARLIC_ASSETS.length + KOTA_STONE_ASSETS.length + KOTA_DORIA_ASSETS.length + SAND_STONE_ASSETS.length})` },
                  { key: "garlic", label: ` Garlic (${GARLIC_ASSETS.length})` },
                  { key: "kotastone", label: ` Kota Stone (${KOTA_STONE_ASSETS.length})` },
                  { key: "kotadoria", label: ` Kota Doria (${KOTA_DORIA_ASSETS.length})` },
                  { key: "sandstone", label: ` Sand Stone (${SAND_STONE_ASSETS.length})` }
                ]
                  .filter(tab => !signupFamily || tab.key === signupFamily)
                  .map(tab => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setAssetTab(tab.key)}
                    style={{
                      padding: "4px 8px",
                      fontSize: "0.72rem",
                      borderRadius: "6px",
                      fontWeight: 700,
                      cursor: "pointer",
                      border: "1px solid",
                      background: assetTab === tab.key ? "#8b5cf6" : "var(--bg-surface-elevated)",
                      color: assetTab === tab.key ? "#ffffff" : "var(--text-primary)",
                      borderColor: assetTab === tab.key ? "#8b5cf6" : "var(--border-medium)"
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Filter Box */}
              <div>
                <input
                  type="text"
                  placeholder="Search photos (e.g. blue, bagru, mirror, tile)..."
                  value={assetSearch}
                  onChange={(e) => setAssetSearch(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "6px 10px",
                    fontSize: "0.78rem",
                    borderRadius: "6px",
                    background: "var(--bg-surface-elevated)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-medium)",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              {/* Image Grid */}
              <div className="dyn-two-col-grid" style={{ maxHeight: "460px", overflowY: "auto", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", paddingRight: "4px" }}>
                {filteredAssets.map((asset, aIdx) => (
                  <div
                    key={aIdx}
                    style={{
                      background: "var(--bg-surface-elevated)",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
                    }}
                  >
                    <div style={{ width: "100%", height: "95px", position: "relative", background: "#0f172a", overflow: "hidden" }}>
                      <img
                        src={asset.url}
                        alt={asset.title}
                        loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ padding: "6px 8px", display: "flex", flexDirection: "column", gap: "4px", flex: 1, justifyContent: "space-between" }}>
                      <div
                        style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                        title={asset.title}
                      >
                        {asset.title}
                      </div>

                      <div style={{ display: "flex", gap: "3px", marginTop: "2px" }}>
                        <button
                          type="button"
                          onClick={() => handleInsertAssetPhoto(asset.url, selectedInspectPage)}
                          style={{
                            flex: 1,
                            padding: "3px 4px",
                            fontSize: "0.68rem",
                            borderRadius: "4px",
                            background: "rgba(37,99,235,0.1)",
                            color: "#2563eb",
                            border: "1px solid rgba(37,99,235,0.3)",
                            cursor: "pointer",
                            fontWeight: 700
                          }}
                          title={`Insert photo frame with this image onto Page ${selectedInspectPage + 1}`}
                        >
                          + Insert
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyAssetImage(asset.url)}
                          style={{
                            flex: 1,
                            padding: "3px 4px",
                            fontSize: "0.68rem",
                            borderRadius: "4px",
                            background: "rgba(16,185,129,0.1)",
                            color: "#10b981",
                            border: "1px solid rgba(16,185,129,0.3)",
                            cursor: "pointer",
                            fontWeight: 700
                          }}
                          title="Apply this image to the current page's photo slot"
                        >
                          Swap
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: DRAG & DROP STUDIO */}
          {sidebarTab === "drag-drop" && (
            <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", display: "flex", flexDirection: "column", gap: "1rem" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Layers size={17} color="#10b981" />
                  Drag &amp; Drop Control Center
                </div>
                <span style={{ fontSize: "0.72rem", background: "rgba(16, 185, 129, 0.15)", color: "#10b981", padding: "2px 8px", borderRadius: "99px", fontWeight: 700 }}>
                  Active &amp; Live
                </span>
              </div>

              {/* Feature Instructions Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.78rem" }}>
                <div style={{ padding: "8px 10px", background: "var(--bg-surface-elevated)", borderRadius: "8px", border: "1px solid var(--border-subtle)" }}>
                  <strong style={{ color: "#38bdf8" }}>1.  Drag Elements on Page:</strong> Click any text block or photo. A blue <strong> Drag to Move</strong> pill handle appears. Drag it anywhere on the page to reposition!
                </div>
                <div style={{ padding: "8px 10px", background: "var(--bg-surface-elevated)", borderRadius: "8px", border: "1px solid var(--border-subtle)" }}>
                  <strong style={{ color: "#34d399" }}>2.  Drag Photos onto Canvas:</strong> Drag any product photo card below directly onto any photo or image frame on the canvas to swap it instantly!
                </div>
                <div style={{ padding: "8px 10px", background: "var(--bg-surface-elevated)", borderRadius: "8px", border: "1px solid var(--border-subtle)" }}>
                  <strong style={{ color: "#fbbf24" }}>3.  Desktop Image Drop:</strong> Drag any image file from your computer folder directly onto any photo placeholder on the page!
                </div>
              </div>

              {/* Draggable Product Photos Shelf */}
              <div>
                <div style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span>⠿ Drag Product Photos into Canvas:</span>
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Drag any card below and drop it onto any photo on the page:
                </div>

                <div className="dyn-two-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", maxHeight: "280px", overflowY: "auto", paddingRight: "4px" }}>
                  {activeProducts.map((p, idx) => {
                    const imgUrl = (p.images && p.images[0] && (p.images[0].url || p.images[0])) || p.image || "";
                    return (
                      <div
                        key={p._id || idx}
                        draggable="true"
                        onDragStart={(e) => {
                          const payload = JSON.stringify({ type: "product-photo", index: idx, url: imgUrl });
                          e.dataTransfer.setData("application/json", payload);
                          e.dataTransfer.setData("text/plain", payload);
                          e.dataTransfer.effectAllowed = "copy";
                        }}
                        className="draggable-asset-card"
                        style={{
                          padding: "8px",
                          background: "var(--bg-surface-elevated)",
                          borderRadius: "8px",
                          border: "1px solid var(--border-medium)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px"
                        }}
                      >
                        <div style={{ position: "relative", width: "100%", height: "70px", borderRadius: "6px", overflow: "hidden", background: "#f8fafc" }}>
                          <img src={imgUrl} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
                          <div style={{ position: "absolute", bottom: "4px", right: "4px", background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: "0.65rem", padding: "2px 6px", borderRadius: "4px", display: "flex", alignItems: "center", gap: "2px" }}>
                            <span>⠿ Drag</span>
                          </div>
                        </div>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {p.name}
                        </div>
                        <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                          Item #{idx + 1} &bull; ₹{p.price || 0}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Custom Non-Product Photos (Facility, Project, Showroom) */}
              <div>
                <div style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span> Non-Product Custom Photos:</span>
                  <label style={{ fontSize: "0.72rem", color: "#38bdf8", cursor: "pointer", display: "flex", alignItems: "center", gap: "3px", fontWeight: 700, background: "rgba(56, 189, 248, 0.12)", padding: "2px 8px", borderRadius: "4px" }}>
                    <Upload size={11} /> + Upload &amp; Upscale
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          const reader = new FileReader();
                          reader.onload = (rev) => {
                            setPendingStudioUploadImg(rev.target.result);
                            setIsStudioUpscaleOpen(true);
                          };
                          reader.readAsDataURL(e.target.files[0]);
                          e.target.value = "";
                        }
                      }}
                    />
                  </label>
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Drag any custom photo below onto any frame on the canvas:
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
                  {customGallery.map((imgUrl, gIdx) => (
                    <div
                      key={gIdx}
                      draggable="true"
                      onDragStart={(e) => {
                        const payload = JSON.stringify({ type: "product-photo", index: null, url: imgUrl });
                        e.dataTransfer.setData("application/json", payload);
                        e.dataTransfer.setData("text/plain", payload);
                        e.dataTransfer.effectAllowed = "copy";
                      }}
                      className="draggable-asset-card"
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "60px",
                        borderRadius: "6px",
                        overflow: "hidden",
                        border: "1px solid var(--border-medium)",
                        background: "#1e293b"
                      }}
                      title="Drag onto any photo on the page"
                    >
                      <img src={imgUrl} alt="custom" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
                      <div style={{ position: "absolute", bottom: "2px", right: "2px", background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: "0.55rem", padding: "1px 4px", borderRadius: "3px" }}>
                        ⠿ Drag
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Drag to Reorder Pages Tray */}
              <div>
                <div style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span> Drag to Reorder Pages ({pagesHtml.length} pages):</span>
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Drag any page chip and drop it over another page to rearrange:
                </div>

                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {pagesHtml.map((_, pIdx) => (
                    <div
                      key={pIdx}
                      draggable="true"
                      onDragStart={(e) => {
                        setDraggedPageIdx(pIdx);
                        e.dataTransfer.setData("text/plain", String(pIdx));
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverPageIdx(pIdx);
                      }}
                      onDragLeave={() => {
                        if (dragOverPageIdx === pIdx) setDragOverPageIdx(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverPageIdx(null);
                        const from = draggedPageIdx !== null ? draggedPageIdx : Number(e.dataTransfer.getData("text/plain"));
                        if (from !== undefined && !isNaN(from)) {
                          handleReorderPages(from, pIdx);
                        }
                        setDraggedPageIdx(null);
                      }}
                      className={`page-reorder-chip ${dragOverPageIdx === pIdx ? "drag-over" : ""}`}
                      style={{
                        padding: "6px 10px",
                        background: dragOverPageIdx === pIdx ? "rgba(16, 185, 129, 0.2)" : "var(--bg-surface-elevated)",
                        borderRadius: "8px",
                        border: `1px solid ${dragOverPageIdx === pIdx ? "#10b981" : "var(--border-medium)"}`,
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      <span style={{ color: "#94a3b8" }}>⠿</span> Page {pIdx + 1} {pIdx === 0 ? "(Cover)" : ""}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TEMPLATES & HARMONIOUS COLOR PALETTES */}
          {sidebarTab === "templates" && (
            <>
              {/* CATEGORY & TEMPLATE PICKER */}
              {(() => {
                const hasSingleCategory = categoryGroups.length === 1;
                const effectiveCategory = hasSingleCategory ? categoryGroups[0].key : activeCategory;
                const visibleTemplateCount = categoryGroups.reduce((sum, g) => sum + g.items.length, 0);
                return (
              <div className="card" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", overflow: "hidden" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "0.85rem" }}>
                  <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Layers size={17} color="var(--primary)" />
                    {hasSingleCategory ? (
                      <span>{categoryGroups[0].title}</span>
                    ) : effectiveCategory ? (
                      <span>
                        <button
                          type="button"
                          onClick={() => setActiveCategory(null)}
                          style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", fontWeight: 700, padding: 0, textDecoration: "underline", marginRight: "4px" }}
                        >
                          Categories
                        </button>
                        / {categoryGroups.find(g => g.key === effectiveCategory)?.title}
                      </span>
                    ) : (
                      <span>{visibleTemplateCount} Dynamic Specialty Templates</span>
                    )}
                  </div>
                  {!hasSingleCategory && effectiveCategory && (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setActiveCategory(null)}
                      style={{ fontSize: "0.75rem", padding: "4px 10px", width: "auto", flexShrink: 0 }}
                    >
                      <ArrowLeft size={12} /> All Categories
                    </button>
                  )}
                </div>

                {/* Category Cards View */}
                {!effectiveCategory ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    {categoryGroups.map((group) => {
                      const isActive = currentCategoryObj?.key === group.key;
                      return (
                        <div
                          key={group.key}
                          onClick={() => handleSelectCategoryGroup(group)}
                          style={{
                            padding: "0.85rem 1rem",
                            borderRadius: "10px",
                            background: isActive ? "rgba(59, 130, 246, 0.12)" : "var(--bg-surface-elevated)",
                            border: isActive ? "2px solid #3b82f6" : "1px solid var(--border-subtle)",
                            cursor: "pointer",
                            transition: "all var(--transition-fast)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "var(--text-primary)" }}>
                              {group.title}
                            </div>
                            <div style={{ fontSize: "0.76rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                              {group.desc}
                            </div>
                            <div style={{ fontSize: "0.72rem", color: "var(--primary)", fontWeight: 700, marginTop: "4px" }}>
                              {group.items.length} Layouts Available • Click to load category
                            </div>
                          </div>
                          <ChevronRight size={18} color="var(--text-secondary)" />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Subcategory Templates List */
                  <div className="dyn-mobile-tmpl-list" style={{ maxHeight: "360px", overflowY: "auto", overflowX: "hidden", display: "flex", flexDirection: "column", gap: "0.5rem", paddingRight: "4px", width: "100%", boxSizing: "border-box" }}>
                    {categoryGroups.find(g => g.key === effectiveCategory)?.items.map((tmpl) => {
                      const isSelected = selectedUid === tmpl.uid;
                      return (
                        <div
                          key={tmpl.uid}
                          className="dyn-mobile-tmpl-card"
                          onClick={() => handleSelectTemplate(tmpl)}
                          style={{
                            padding: "0.75rem 0.9rem",
                            borderRadius: "8px",
                            background: isSelected ? "var(--primary-light)" : "var(--bg-surface-elevated)",
                            border: isSelected ? "2px solid var(--primary)" : "1px solid var(--border-subtle)",
                            cursor: "pointer",
                            transition: "all var(--transition-fast)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          }}
                        >
                          <div style={{ flex: 1, marginRight: "10px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                              <span className="dyn-mobile-tmpl-title" style={{ fontWeight: 800, fontSize: "0.86rem", color: isSelected ? "var(--primary)" : "var(--text-primary)" }}>
                                {tmpl.title}
                              </span>
                              {tmpl.badge && (
                                <span className="hide-on-mobile" style={{ fontSize: "0.62rem", padding: "1px 5px", borderRadius: "4px", background: isSelected ? "var(--primary)" : "rgba(59, 130, 246, 0.12)", color: isSelected ? "#fff" : "var(--primary)", fontWeight: 800, letterSpacing: "0.03em", textTransform: "uppercase" }}>
                                  {tmpl.badge}
                                </span>
                              )}
                            </div>
                            <div className="dyn-mobile-tmpl-desc" style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                              {tmpl.desc || "A4 Full Spread Catalogue Layout"}
                            </div>
                            {tmpl.theme && (
                              <div style={{ display: "flex", flexDirection: "column", gap: "3px", marginTop: "6px", alignItems: "flex-start" }}>
                                <span style={{ fontSize: "0.66rem", color: "var(--text-secondary)", fontWeight: 600 }}>Palette:</span>
                                <div style={{ display: "flex", gap: "4px", alignItems: "center", flexWrap: "nowrap" }}>
                                  <span style={{ width: "13px", height: "13px", borderRadius: "3px", background: tmpl.theme.bg, border: "1px solid rgba(0,0,0,0.18)" }} title={`Background: ${tmpl.theme.bg}`} />
                                  <span style={{ width: "13px", height: "13px", borderRadius: "3px", background: tmpl.theme.acc }} title={`Accent: ${tmpl.theme.acc}`} />
                                  <span style={{ width: "13px", height: "13px", borderRadius: "3px", background: tmpl.theme.dark }} title={`Dark / Text: ${tmpl.theme.dark}`} />
                                  {tmpl.theme.gold && (
                                    <span style={{ width: "13px", height: "13px", borderRadius: "3px", background: tmpl.theme.gold }} title={`Gold: ${tmpl.theme.gold}`} />
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                          {isSelected && <CheckCircle size={16} color="var(--primary)" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
                );
              })()}

              {/* CUSTOMIZE TEMPLATE THEME COLORS (Mobile + Desktop) */}
              {(() => {
                const rawTheme = (currentSel && currentSel.theme) || { bg: "#F5F6F0", acc: "#4E5C43", ink: "#1C1917" };
                const baseTheme = colorOverride ? recolorTheme(rawTheme, colorOverride) : rawTheme;
                const activeBg = (themeOverride && themeOverride.bg) || baseTheme.bg || "#ffffff";
                const activeAcc = (themeOverride && themeOverride.acc) || baseTheme.acc || "#2563eb";
                const activeInk = (themeOverride && themeOverride.ink) || baseTheme.ink || baseTheme.dark || "#111827";
                return (
                  <div className="card" style={{ padding: "0.95rem 1.05rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", borderRadius: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.65rem" }}>
                      <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                        <Palette size={16} color="var(--primary)" />
                        <span>Edit Theme Colors</span>
                      </div>
                      {(themeOverride || colorOverride) && (
                        <button
                          type="button"
                          onClick={() => {
                            setThemeOverride(null);
                            setColorOverride(null);
                          }}
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: "var(--primary)",
                            background: "transparent",
                            border: "1px solid var(--border-medium)",
                            borderRadius: "6px",
                            padding: "2px 8px",
                            cursor: "pointer",
                          }}
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.6rem" }}>
                      {[
                        { key: "bg", label: "Background", value: activeBg },
                        { key: "acc", label: "Highlight", value: activeAcc },
                        { key: "ink", label: "Text Color", value: activeInk },
                      ].map((item) => (
                        <label
                          key={item.key}
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "5px",
                            padding: "7px 6px",
                            borderRadius: "8px",
                            border: "1px solid var(--border-subtle)",
                            background: "var(--bg-surface-elevated)",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="color"
                            value={item.value.startsWith("#") && item.value.length === 7 ? item.value : "#ffffff"}
                            onChange={(e) => {
                              const nextVal = e.target.value;
                              setThemeOverride((prev) => ({
                                ...(prev || {}),
                                [item.key]: nextVal,
                              }));
                            }}
                            style={{
                              width: "34px",
                              height: "26px",
                              padding: 0,
                              border: "1px solid rgba(0,0,0,0.18)",
                              borderRadius: "6px",
                              background: "transparent",
                              cursor: "pointer",
                            }}
                          />
                          <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-secondary)" }}>
                            {item.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* PAGE BACKGROUND DESIGNS & TEXTURES */}
              <div className="card" style={{ padding: "0.95rem 1.05rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)", borderRadius: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.65rem" }}>
                  <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Sparkles size={16} color="var(--primary)" />
                    <span>Page Background Designs & Textures</span>
                  </div>
                  {bgTexture !== "none" && (
                    <button
                      type="button"
                      onClick={() => setBgTexture("none")}
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "var(--primary)",
                        background: "transparent",
                        border: "1px solid var(--border-medium)",
                        borderRadius: "6px",
                        padding: "2px 8px",
                        cursor: "pointer",
                      }}
                    >
                      Plain
                    </button>
                  )}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
                  {PAGE_TEXTURES.map((tex) => {
                    const isSelected = bgTexture === tex.id;
                    return (
                      <button
                        key={tex.id}
                        type="button"
                        onClick={() => setBgTexture(tex.id)}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "5px",
                          padding: "7px 5px",
                          borderRadius: "8px",
                          background: isSelected ? "var(--bg-surface-elevated)" : "transparent",
                          border: isSelected ? "2px solid var(--primary)" : "1px solid var(--border-subtle)",
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{
                            width: "100%",
                            height: "24px",
                            borderRadius: "5px",
                            backgroundColor: "#ffffff",
                            backgroundImage: tex.preview,
                            backgroundSize: tex.id === "terrazzo-dots" || tex.id === "editorial-grid" ? "12px 12px" : "cover",
                            border: "1px solid rgba(0,0,0,0.12)",
                            display: "block",
                          }}
                        />
                        <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "var(--text-primary)", textAlign: "center", lineHeight: 1.15 }}>
                          {tex.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {bgTexture !== "none" && (
                  <div style={{ marginTop: "0.75rem", paddingTop: "0.7rem", borderTop: "1px solid var(--border-subtle)", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)" }}>Effect</span>
                      <div style={{ display: "flex", gap: "4px" }}>
                        {[
                          { id: "low", label: "Low" },
                          { id: "medium", label: "Medium" },
                          { id: "high", label: "High" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBgTextureEffect(opt.id)}
                            style={{
                              padding: "3px 9px",
                              borderRadius: "6px",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              border: bgTextureEffect === opt.id ? "1px solid var(--primary)" : "1px solid var(--border-subtle)",
                              background: bgTextureEffect === opt.id ? "var(--primary)" : "transparent",
                              color: bgTextureEffect === opt.id ? "#ffffff" : "var(--text-primary)",
                              cursor: "pointer",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)" }}>Coverage</span>
                      <div style={{ display: "flex", gap: "4px" }}>
                        {[
                          { id: "full", label: "Full Page" },
                          { id: "sidelined", label: "Side Lined" },
                          { id: "border", label: "Full Border" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBgTexturePlacement(opt.id)}
                            style={{
                              padding: "3px 9px",
                              borderRadius: "6px",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              border: bgTexturePlacement === opt.id ? "1px solid var(--primary)" : "1px solid var(--border-subtle)",
                              background: bgTexturePlacement === opt.id ? "var(--primary)" : "transparent",
                              color: bgTexturePlacement === opt.id ? "#ffffff" : "var(--text-primary)",
                              cursor: "pointer",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)" }}>Impact</span>
                      <div style={{ display: "flex", gap: "4px" }}>
                        {[
                          { id: false, label: "Normal" },
                          { id: true, label: "Bold" },
                        ].map((opt) => (
                          <button
                            key={String(opt.id)}
                            type="button"
                            onClick={() => setBgTextureBold(opt.id)}
                            style={{
                              padding: "3px 10px",
                              borderRadius: "6px",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              border: bgTextureBold === opt.id ? "1px solid var(--primary)" : "1px solid var(--border-subtle)",
                              background: bgTextureBold === opt.id ? "var(--primary)" : "transparent",
                              color: bgTextureBold === opt.id ? "#ffffff" : "var(--text-primary)",
                              cursor: "pointer",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)" }}>Texture Color</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <input
                          type="color"
                          value={bgTextureColor || "#c9a45c"}
                          onChange={(e) => setBgTextureColor(e.target.value)}
                          style={{ width: "28px", height: "22px", padding: 0, border: "1px solid rgba(0,0,0,0.18)", borderRadius: "4px", cursor: "pointer", background: "transparent" }}
                        />
                        {bgTextureColor && (
                          <button
                            type="button"
                            onClick={() => setBgTextureColor("")}
                            style={{ fontSize: "0.68rem", fontWeight: 700, color: "var(--text-muted)", background: "transparent", border: "1px solid var(--border-subtle)", borderRadius: "4px", padding: "1px 6px", cursor: "pointer" }}
                          >
                            Auto
                          </button>
                        )}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)" }}>Size ({bgTextureScale}%)</span>
                      <input
                        type="range"
                        min={50}
                        max={200}
                        step={10}
                        value={bgTextureScale}
                        onChange={(e) => setBgTextureScale(Number(e.target.value))}
                        style={{ width: "120px", accentColor: "var(--primary)", cursor: "pointer" }}
                      />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)" }}>
                        Opacity ({bgTextureOpacity !== null ? `${bgTextureOpacity}%` : bgTextureEffect})
                      </span>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        step={5}
                        value={bgTextureOpacity !== null ? bgTextureOpacity : (bgTextureEffect === "low" ? 35 : bgTextureEffect === "medium" ? 68 : 100)}
                        onChange={(e) => setBgTextureOpacity(Number(e.target.value))}
                        style={{ width: "120px", accentColor: "var(--primary)", cursor: "pointer" }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* PALETTE / COLOR RE-THEMER */}
              <div className="card hide-on-mobile" style={{ padding: "1.1rem", background: "var(--bg-surface)", border: "1px solid var(--border-medium)" }}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px", marginBottom: "0.75rem" }}>
                  <Palette size={17} color="var(--primary)" />
                  Harmonious Color Palettes
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem" }}>
                  {PRESET_SWATCHES.map((swatch) => {
                    const isSelected = colorOverride === swatch.color;
                    return (
                      <button
                        key={swatch.label}
                        type="button"
                        onClick={() => {
                          setThemeOverride(null);
                          setColorOverride(swatch.color);
                        }}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "4px",
                          padding: "8px 4px",
                          borderRadius: "8px",
                          background: isSelected ? "var(--bg-surface-elevated)" : "transparent",
                          border: isSelected ? "2px solid var(--primary)" : "1px solid var(--border-subtle)",
                          cursor: "pointer"
                        }}
                      >
                        <span
                          style={{
                            width: "22px",
                            height: "22px",
                            borderRadius: "50%",
                            background: swatch.color || "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
                            border: "1px solid rgba(0,0,0,0.2)",
                            display: "block"
                          }}
                        />
                        <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "var(--text-primary)", textAlign: "center" }}>
                          {swatch.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Input */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)" }}>Custom Color:</span>
                  <input
                    type="color"
                    value={customColor}
                    onChange={(e) => {
                      setThemeOverride(null);
                      setCustomColor(e.target.value);
                      setColorOverride(e.target.value);
                    }}
                    style={{ width: "32px", height: "30px", padding: 0, border: "none", cursor: "pointer", borderRadius: "6px" }}
                  />
                  <span style={{ fontSize: "0.78rem", fontFamily: "monospace", color: "var(--text-primary)", fontWeight: 700 }}>
                    {colorOverride || "Preset"}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
        )}

        {/* Right Column: Live Scaled Preview & In-Place Editor Canvas */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
            minWidth: 0,
            maxWidth: isSidebarCollapsed ? "1100px" : "100%",
            width: "100%",
            margin: isSidebarCollapsed ? "0 auto" : undefined
          }}
          ref={containerRef}
        >

          {/* Zoom and Preview Toolbar */}
          <div
            style={{
              position: "relative",
              zIndex: 20,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
              background: "var(--bg-surface)",
              padding: "8px 12px",
              borderRadius: "10px",
              border: "1px solid var(--border-medium)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--text-primary)" }}>
                Preview ({pagesHtml.length} Pages)
              </span>
              <span className="hide-on-mobile" style={{ fontSize: "0.74rem", padding: "2px 8px", borderRadius: "6px", background: "rgba(59, 130, 246, 0.15)", color: "#38bdf8", fontWeight: 700 }}>
                Click ANY text to type inline
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
              <button
                type="button"
                className={`btn btn-sm hide-on-mobile ${isSidebarCollapsed ? "btn-primary" : "btn-outline"}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSidebarCollapsed((prev) => !prev);
                }}
                style={{
                  padding: "3px 10px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  marginRight: "6px",
                  borderRadius: "6px"
                }}
                title={isSidebarCollapsed ? "Show Tools Sidebar (2-Column Editor)" : "Hide Tools Sidebar (Centered Full Canvas View)"}
              >
                {isSidebarCollapsed ? <PanelLeftOpen size={13} /> : <Maximize2 size={13} />}
                {isSidebarCollapsed ? "Show Tools" : "Hide Tools"}
              </button>

              <div className="hide-on-mobile" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 600 }}>Zoom:</span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setPreviewScale(s => Math.max(0.4, Number((s - 0.1).toFixed(2))))}
                  style={{ padding: "2px 7px", fontSize: "0.75rem" }}
                  title="Zoom Out"
                >
                  <ZoomOut size={13} />
                </button>
                <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--text-primary)", minWidth: "40px", textAlign: "center" }}>
                  {Math.round(previewScale * 100)}%
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setPreviewScale(s => Math.min(1.4, Number((s + 0.1).toFixed(2))))}
                  style={{ padding: "2px 7px", fontSize: "0.75rem" }}
                  title="Zoom In"
                >
                  <ZoomIn size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewScale(1);
                  }}
                  style={{ padding: "2px 7px", fontSize: "0.75rem" }}
                >
                  Reset Zoom
                </button>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  clearAllEditorEdits();
                  setColorOverride(null);
                  setThemeOverride(null);
                  setBgTexture("none");
                  setBgTextureEffect("high");
                  setBgTexturePlacement("full");
                  const comp = activeCompany || company;
                  const compFam = detectCompanyFamily(comp) || currentFam || "garlic";
                  const cProd = comp?.odopProduct || (compFam === "garlic" ? "Garlic" : compFam === "kotastone" ? "Kota Stone" : compFam === "sandstone" ? "Sandstone" : "Kota Doria");
                  const resolvedDist = comp?.district || (compFam === "garlic" ? "Baran, Rajasthan" : compFam === "kotastone" ? "Jhalawar, Rajasthan" : compFam === "sandstone" ? "Bundi, Rajasthan" : "Kota, Rajasthan");
                  const copy = getCopy({ ent: comp?.name, district: resolvedDist, product: cProd });
                  setTextOverrides({
                    tagline: comp?.tagline || copy.tagline || "",
                    why: (copy.why || []).join("\n"),
                    apps: (copy.apps || []).join("\n"),
                    values: (copy.values || []).map(v => `${v[0]}: ${v[1]}`).join("\n")
                  });
                  setTimeout(() => compileCatalogue(true), 50);
                }}
                style={{ padding: "2px 8px", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-primary, #3b82f6)" }}
                title="Reset all element moves, styling and text overrides to pristine template defaults"
              >
                ↺ Reset Design
              </button>
            </div>
          </div>

          {/* Quick Page Reorder & Management Strip */}
          <div
            className="hide-on-mobile"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--bg-surface)",
              padding: "8px 12px",
              borderRadius: "10px",
              border: "1px solid var(--border-medium)",
              overflowX: "auto",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
            }}
          >
            <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--text-primary)", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: "4px" }}>
               Pages ({pagesHtml.length}):
            </span>
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              {pagesHtml.map((_, pIdx) => (
                <div
                  key={pIdx}
                  draggable="true"
                  onDragStart={(e) => {
                    setDraggedPageIdx(pIdx);
                    e.dataTransfer.setData("text/plain", String(pIdx));
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverPageIdx(pIdx);
                  }}
                  onDragLeave={() => {
                    if (dragOverPageIdx === pIdx) setDragOverPageIdx(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverPageIdx(null);
                    const from = draggedPageIdx !== null ? draggedPageIdx : Number(e.dataTransfer.getData("text/plain"));
                    if (from !== undefined && !isNaN(from)) {
                      handleReorderPages(from, pIdx);
                    }
                    setDraggedPageIdx(null);
                  }}
                  onClick={() => {
                    setSelectedInspectPage(pIdx);
                    refreshInspectedElements(pIdx);
                    const host = previewHostRef.current;
                    if (host) {
                      const cards = host.querySelectorAll(".pvpage");
                      if (cards[pIdx]) scrollToCard(cards[pIdx]);
                    }
                  }}
                  className={`page-reorder-chip ${dragOverPageIdx === pIdx ? "drag-over" : ""}`}
                  style={{
                    padding: "4px 8px",
                    background: selectedInspectPage === pIdx ? "var(--primary-light, rgba(37,99,235,0.12))" : (dragOverPageIdx === pIdx ? "rgba(16, 185, 129, 0.25)" : "var(--bg-surface-elevated)"),
                    borderRadius: "6px",
                    border: `1.5px solid ${selectedInspectPage === pIdx ? "var(--primary, #2563eb)" : (dragOverPageIdx === pIdx ? "#10b981" : "var(--border-subtle)")}`,
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    whiteSpace: "nowrap",
                    cursor: "pointer"
                  }}
                  title="Click to view & edit, or drag to reorder"
                >
                  <span style={{ color: "#94a3b8" }}>⠿</span> Page {pIdx + 1}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDuplicatePage(pIdx);
                    }}
                    style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", padding: "1px 2px", display: "inline-flex", alignItems: "center" }}
                    title="Duplicate this page"
                  >
                    <Copy size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePage(pIdx);
                    }}
                    style={{ background: "rgba(239, 68, 68, 0.12)", border: "none", borderRadius: "4px", color: "#dc2626", cursor: "pointer", padding: "3px 5px", display: "inline-flex", alignItems: "center" }}
                    title="Delete this page"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Add Page Buttons */}
            <div style={{ marginLeft: "auto", display: "flex", gap: "6px", alignItems: "center", flexShrink: 0 }}>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => handleAddPage("blank")}
                style={{ fontSize: "0.74rem", padding: "4px 10px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px", background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
                title="Add a blank A4 canvas page"
              >
                <Plus size={13} strokeWidth={3} /> Add Page
              </button>
            </div>
          </div>

          {/* Actual Scaled A4 Multi-Page Container */}
          <div className="dyn-preview-container">
            <div id="pageInfo" style={{ display: "none" }} />
            <div className="dyn-preview-scaler">
              <div id="previewHost" ref={previewHostRef} />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Restore Pill if Sidebar is collapsed (desktop only) */}
      {isSidebarCollapsed && (
        <button
          type="button"
          className="hide-on-mobile"
          onClick={() => setIsSidebarCollapsed(false)}
          style={{
            position: "fixed",
            left: "20px",
            top: "140px",
            zIndex: 999,
            background: "rgba(30, 41, 59, 0.95)",
            backdropFilter: "blur(10px)",
            color: "#38bdf8",
            border: "1.5px solid #0284c7",
            borderRadius: "999px",
            padding: "8px 14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.4), 0 0 15px rgba(2, 132, 199, 0.3)",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "0.78rem",
            fontWeight: 800,
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
          title="Open left editing tools sidebar"
        >
          <PanelLeftOpen size={15} />  Show Tools Sidebar
        </button>
      )}

      {/* HIGH-DEFINITION PUBLICATION PDF DOWNLOAD MODAL (FULL VIEW - ZERO TOOLS OVERLAP) */}
      {isExporting && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999999,
            background: "rgba(11, 15, 25, 0.94)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflowY: "auto",
            overflowX: "hidden",
            padding: "16px"
          }}
        >
          {/* Top Sticky HUD / Progress Card */}
          <div
            style={{
              position: "sticky",
              top: "0px",
              left: "0px",
              zIndex: 100,
              width: "100%",
              maxWidth: "460px",
              boxSizing: "border-box",
              background: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "16px",
              padding: "16px 20px",
              boxShadow: "var(--shadow-lg)",
              marginBottom: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", flexWrap: "wrap", gap: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: "var(--primary-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                  }}
                >
                  <Download size={20} />
                </div>
                <div>
                  <div style={{ fontSize: "1.02rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                    Compiling High-Resolution Catalogue PDF
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#94a3b8", display: "flex", alignItems: "center", gap: "6px" }}>
                    <span>Full-view render without toolbars or clipping</span>
                    <span>•</span>
                    <span style={{ color: "#38bdf8", fontWeight: 700 }}>A4 300 DPI Ready</span>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span
                  style={{
                    fontSize: "0.84rem",
                    fontWeight: 800,
                    padding: "4px 14px",
                    borderRadius: "20px",
                    background: "rgba(59, 130, 246, 0.2)",
                    color: "#60a5fa",
                    border: "1px solid rgba(59, 130, 246, 0.4)"
                  }}
                >
                  Page {exportProgress.current || 1} of {exportProgress.total || 1}
                </span>
                <div style={{ fontSize: "0.78rem", color: "#cbd5e1", marginTop: "4px", fontWeight: 700 }}>
                  {Math.round(((exportProgress.current || 1) / Math.max(1, exportProgress.total || 1)) * 100)}% Complete
                </div>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div
              style={{
                width: "100%",
                height: "8px",
                background: "rgba(255, 255, 255, 0.12)",
                borderRadius: "999px",
                overflow: "hidden",
                position: "relative"
              }}
            >
              <div
                style={{
                  width: `${Math.round(((exportProgress.current || 1) / Math.max(1, exportProgress.total || 1)) * 100)}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)",
                  borderRadius: "999px",
                  transition: "width 0.3s ease-out"
                }}
              />
            </div>
          </div>

          {/* Centered Full-View Catalogue Area */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              maxWidth: "820px"
            }}
          >
            <div
              style={{
                fontSize: "0.78rem",
                color: "#94a3b8",
                marginBottom: "10px",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}
            >
              <span> Live Export Feed:</span>
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>Full-view page being compiled in pristine center view</span>
            </div>

            {/* Target host container for engine.js */}
            <div
              ref={exportModalHostRef}
              id="dynamic-pdf-export-modal-host"
              style={{
                width: "794px",
                minHeight: "1123px",
                background: "#ffffff",
                borderRadius: "6px",
                boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.1)",
                overflow: "hidden",
                position: "relative",
                margin: "0 auto"
              }}
            />
          </div>
        </div>
      )}

      {/* LOAD SAVED DESIGN FROM MONGODB MODAL */}
      {isLoadModalOpen && (
        <div
          className="drawer-backdrop dynamic-catalogue-modal-backdrop"
          onClick={() => setIsLoadModalOpen(false)}
        >
          <div
            className="card"
            style={{
              width: "100%",
              maxWidth: "600px",
              margin: "auto",
              position: "relative",
              zIndex: 100000,
              background: "var(--bg-surface)",
              boxShadow: "var(--shadow-lg)",
              borderRadius: "14px",
              padding: "1.5rem"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <div style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
                <Database size={20} color="var(--primary)" /> Saved Designs ({savedRecords.length})
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setIsLoadModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            {isLoadingRecords ? (
              <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}>
                Loading saved designs...
              </div>
            ) : savedRecords.length === 0 ? (
              <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)", border: "1px dashed var(--border-medium)", borderRadius: "10px" }}>
                No saved catalogue designs found yet. Click "Save" to store your customized designs!
              </div>
            ) : (
              <div style={{ maxHeight: "360px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {savedRecords.map((rec) => (
                  <div
                    key={rec._id}
                    onClick={() => handleSelectRecord(rec)}
                    style={{
                      padding: "0.85rem 1rem",
                      borderRadius: "10px",
                      background: "var(--bg-surface-elevated)",
                      border: "1px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      transition: "all var(--transition-fast)"
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)" }}>
                        {rec.ent_name}
                      </div>
                      <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                        Layout: <strong style={{ color: "var(--primary)" }}>{rec.template_uid}</strong> • {rec.district} • {new Date(rec.updatedAt || rec.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ fontSize: "0.78rem", padding: "4px 10px" }}
                        onClick={() => handleSelectRecord(rec)}
                      >
                        Open
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ color: "#ef4444", borderColor: "#f87171", padding: "4px 8px" }}
                        onClick={(e) => handleDeleteRecord(e, rec._id)}
                        title="Delete from MongoDB"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* INTERACTIVE IMAGE SWAP MODAL */}
      {isSwapModalOpen && (
        <div
          className="drawer-backdrop dynamic-catalogue-modal-backdrop"
          onClick={() => {
            setIsSwapModalOpen(false);
            setSwapModalTarget(null);
          }}
        >
          <div
            className="card"
            style={{
              width: "100%",
              maxWidth: "860px",
              margin: "auto",
              position: "relative",
              zIndex: 100000,
              background: "var(--bg-surface)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
              borderRadius: "16px",
              padding: "1.5rem",
              border: "1.5px solid var(--border-medium)",
              maxHeight: "90vh",
              display: "flex",
              flexDirection: "column",
              gap: "1rem"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff", boxShadow: "0 4px 12px rgba(109, 40, 217, 0.4)" }}>
                  <RefreshCw size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.15rem", color: "var(--text-primary)" }}>
                    Select &amp; Swap Image
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    {swapModalTarget?.label || `Page ${selectedInspectPage + 1} Image Frame`} • Click any photo below to swap instantly
                  </div>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={() => setIsSwapModalOpen(false)}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "34px",
                  height: "34px",
                  minWidth: "34px",
                  padding: 0,
                  borderRadius: "50%",
                  border: "1px solid var(--border-medium)",
                  background: "var(--bg-surface-elevated)",
                  color: "var(--text-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={17} />
              </button>
            </div>

            {/* Current Target Comparison Strip */}
            {swapModalTarget?.url && (
              <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--bg-surface-elevated)", padding: "10px 14px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "8px", overflow: "hidden", border: "1.5px solid var(--border-medium)", flexShrink: 0 }}>
                  <img src={swapModalTarget.url} alt="Current" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", fontWeight: 700, textTransform: "uppercase" }}>Current Active Image</div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {swapModalTarget.url.split("/").pop()}
                  </div>
                </div>
                <span style={{ fontSize: "0.75rem", padding: "4px 10px", borderRadius: "6px", background: "rgba(139, 92, 246, 0.12)", color: "#a78bfa", fontWeight: 700 }}>
                  Click any image below to swap ⬇
                </span>
              </div>
            )}

            {/* Category Filter Pills & Search */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                {[
                  { key: "sandstone", label: ` Sand Stone (${SAND_STONE_ASSETS.length})` },
                  { key: "all", label: `All 101 (${SAND_STONE_ASSETS.length + KOTA_STONE_ASSETS.length + KOTA_DORIA_ASSETS.length + GARLIC_ASSETS.length})` },
                  { key: "kotastone", label: ` Kota Stone (${KOTA_STONE_ASSETS.length})` },
                  { key: "kotadoria", label: ` Kota Doria (${KOTA_DORIA_ASSETS.length})` },
                  { key: "garlic", label: ` Garlic (${GARLIC_ASSETS.length})` },
                  { key: "products", label: ` Catalogue Products (${activeProducts.length})` },
                  { key: "upload", label: " Upload / URL" }
                ]
                  .filter((tab) => !signupFamily || tab.key === signupFamily || tab.key === "products" || tab.key === "upload")
                  .map(tab => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSwapModalCategory(tab.key)}
                    style={{
                      padding: "5px 10px",
                      fontSize: "0.75rem",
                      borderRadius: "7px",
                      fontWeight: 700,
                      cursor: "pointer",
                      border: "1px solid",
                      background: swapModalCategory === tab.key ? "#8b5cf6" : "var(--bg-surface-elevated)",
                      color: swapModalCategory === tab.key ? "#ffffff" : "var(--text-primary)",
                      borderColor: swapModalCategory === tab.key ? "#8b5cf6" : "var(--border-medium)"
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {swapModalCategory !== "upload" && (
                <input
                  type="text"
                  placeholder="Search images..."
                  value={swapModalSearch}
                  onChange={(e) => setSwapModalSearch(e.target.value)}
                  style={{
                    padding: "5px 10px",
                    fontSize: "0.78rem",
                    borderRadius: "7px",
                    background: "var(--bg-surface-elevated)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-medium)",
                    width: "180px"
                  }}
                />
              )}
            </div>

            {/* Modal Body: Upload Tab vs Image Grid */}
            {swapModalCategory === "upload" ? (
              <div style={{ padding: "1.5rem", background: "var(--bg-surface-elevated)", borderRadius: "12px", border: "1px solid var(--border-subtle)", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "var(--text-primary)", marginBottom: "6px" }}>
                    1. Upload an Image File from your Computer
                  </div>
                  <label
                    style={{
                      padding: "16px",
                      border: "2px dashed #8b5cf6",
                      borderRadius: "10px",
                      background: "rgba(139, 92, 246, 0.05)",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      textAlign: "center"
                    }}
                  >
                    <Upload size={24} color="#8b5cf6" />
                    <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "#8b5cf6" }}>Click to browse image files (PNG, JPG, WEBP)</span>
                    <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>Selected file will immediately replace the targeted image</span>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          const reader = new FileReader();
                          reader.onload = (re) => {
                            handleExecutePhotoSwap(re.target.result);
                          };
                          reader.readAsDataURL(e.target.files[0]);
                        }
                      }}
                    />
                  </label>
                </div>

                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "var(--text-primary)", marginBottom: "6px" }}>
                    2. Or Paste an Online Image Web URL
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      type="url"
                      placeholder="https://example.com/photo.jpg"
                      value={customPhotoUrlInput}
                      onChange={(e) => setCustomPhotoUrlInput(e.target.value)}
                      style={{ flex: 1, padding: "8px 12px", fontSize: "0.82rem", borderRadius: "8px", background: "var(--bg-surface)", color: "var(--text-primary)", border: "1px solid var(--border-medium)" }}
                    />
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        if (customPhotoUrlInput.trim()) {
                          handleExecutePhotoSwap(customPhotoUrlInput.trim());
                        }
                      }}
                      style={{ fontWeight: 700, padding: "8px 16px", background: "linear-gradient(135deg, #8b5cf6, #6d28d9)" }}
                    >
                      Apply URL
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
                  gap: "10px",
                  maxHeight: "460px",
                  overflowY: "auto",
                  paddingRight: "6px"
                }}
              >
                {swapModalImages.map((asset, idx) => (
                  <div
                    key={asset.url || idx}
                    onClick={() => handleExecutePhotoSwap(asset.url)}
                    style={{
                      borderRadius: "10px",
                      overflow: "hidden",
                      background: "var(--bg-surface-elevated)",
                      border: "1.5px solid var(--border-subtle)",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      position: "relative",
                      transition: "all 0.15s ease",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
                    }}
                    className="swap-thumb-card"
                    title={`Click to swap with: ${asset.title}`}
                  >
                    <div style={{ width: "100%", height: "105px", overflow: "hidden", background: "#0f172a", position: "relative" }}>
                      <img
                        src={asset.url}
                        alt={asset.title}
                        loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                      <div className="swap-hover-overlay">
                        <span>Click to Swap</span>
                      </div>
                    </div>
                    <div style={{ padding: "6px 8px", fontSize: "0.7rem", fontWeight: 700, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", background: "var(--bg-surface-elevated)" }}>
                      {asset.title}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {/* CATALOGUE IS LIVE & PUBLIC SHARE MODAL */}
      {isLiveModalOpen && (
        <div
          className="drawer-backdrop dynamic-catalogue-modal-backdrop"
          onClick={() => setIsLiveModalOpen(false)}
        >
          <div
            className="card modal-card dyn-live-modal-card"
            style={{
              width: "100%",
              maxWidth: "640px",
              maxHeight: "90vh",
              overflowY: "auto",
              margin: "auto",
              position: "relative",
              zIndex: 100000,
              background: "var(--bg-surface)",
              boxShadow: "0 25px 65px rgba(0,0,0,0.55)",
              borderRadius: "18px",
              padding: "1.75rem",
              border: "1.5px solid rgba(16, 185, 129, 0.4)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingRight: "42px", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.35)",
                    flexShrink: 0
                  }}
                >
                  <Globe size={20} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 800, fontSize: "1.12rem", color: "var(--text-primary)" }}>
                    Catalogue is Live!
                  </span>
                  <span style={{ fontSize: "0.68rem", padding: "2px 8px", borderRadius: "99px", background: "rgba(16, 185, 129, 0.14)", color: "#10b981", border: "1px solid rgba(16, 185, 129, 0.45)", fontWeight: 700 }}>
                    PUBLIC
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLiveModalOpen(false)}
                aria-label="Close"
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "34px",
                  height: "34px",
                  minWidth: "34px",
                  padding: 0,
                  borderRadius: "50%",
                  border: "1px solid var(--border-medium)",
                  background: "var(--bg-surface-elevated)",
                  color: "var(--text-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={17} />
              </button>
            </div>

            {/* QR Code Section (Above Link) */}
            <div
              className="dyn-live-qr-banner"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "10px",
                background: "var(--bg-surface-elevated)",
                padding: "14px",
                borderRadius: "14px",
                border: "1px solid var(--border-subtle)",
                marginBottom: "1rem"
              }}
            >
              {liveQrCodeUrl ? (
                <div style={{ background: "#ffffff", padding: "8px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
                  <img src={liveQrCodeUrl} alt="Catalogue QR Code" style={{ width: "118px", height: "118px", display: "block" }} />
                </div>
              ) : (
                <div style={{ width: "118px", height: "118px", background: "rgba(255,255,255,0.05)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <QrCode size={40} color="var(--text-secondary)" />
                </div>
              )}

              <div style={{ fontWeight: 700, fontSize: "0.84rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
                <QrCode size={15} color="var(--primary)" /> Scan to Open Catalogue
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
                {currentLiveUrl && (
                  <a
                    href={currentLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qr-click-btn"
                    style={{
                      fontSize: "0.75rem",
                      color: "#ffffff",
                      background: "#10b981",
                      fontWeight: 700,
                      padding: "5px 12px",
                      borderRadius: "99px",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      boxShadow: "0 2px 6px rgba(16,185,129,0.28)"
                    }}
                  >
                    Open Link ↗
                  </a>
                )}
                {liveQrCodeUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      const fname = `${(activeCompany?.name || company?.name || "catalogue").toLowerCase().replace(/[^a-z0-9]+/g, "_")}_live_qr.png`;
                      triggerFileDownload({ dataUrl: liveQrCodeUrl, filename: fname, mimeType: "image/png" });
                    }}
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: "0.75rem", padding: "5px 12px", display: "inline-flex", alignItems: "center", gap: "5px", width: "auto" }}
                  >
                    <Download size={13} /> Save QR
                  </button>
                )}
              </div>
            </div>

            {/* Live URL Copy Box */}
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", fontSize: "0.74rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Shareable Link
              </label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "var(--bg-surface-elevated)",
                  padding: "6px 8px",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border-medium)"
                }}
              >
                <input
                  type="text"
                  readOnly
                  value={currentLiveUrl}
                  onClick={(e) => e.target.select()}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "var(--text-primary)",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    padding: "6px 8px",
                    fontFamily: "monospace"
                  }}
                />
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={handleCopyLiveLink}
                  style={{
                    background: copiedLiveLink ? "#10b981" : "var(--primary)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    padding: "7px 12px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    border: "none",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "all 0.2s ease"
                  }}
                >
                  {copiedLiveLink ? <Check size={14} /> : <Copy size={14} />}
                  {copiedLiveLink ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Quick Share Action Row */}
            <div className="dyn-live-share-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.open(currentLiveUrl, "_blank")}
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, #14532d 100%)",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)"
                }}
              >
                <ExternalLink size={16} /> Open Live Viewer
              </button>

              <button
                type="button"
                className="btn"
                onClick={() => {
                  const ent = activeCompany?.name || company?.name || "Our Enterprise";
                  const msg = encodeURIComponent(`Explore our official digital product catalogue for ${ent}:\n${currentLiveUrl}`);
                  window.open(`https://wa.me/?text=${msg}`, "_blank");
                }}
                style={{
                  background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  borderRadius: "10px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(37, 211, 102, 0.3)",
                  cursor: "pointer"
                }}
              >
                <MessageCircle size={16} /> Share on WhatsApp
              </button>
            </div>

            {/* Viewer Features Pill List */}
            <div className="hide-on-mobile" style={{ marginTop: "1rem", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "0.74rem", color: "var(--text-secondary)" }}>
              <span style={{ padding: "4px 8px", background: "rgba(16, 185, 129, 0.1)", borderRadius: "6px", color: "#10b981", fontWeight: 600 }}>
                 No Login Needed for Buyers
              </span>
              <span style={{ padding: "4px 8px", background: "rgba(59, 130, 246, 0.1)", borderRadius: "6px", color: "#38bdf8", fontWeight: 600 }}>
                 Single Slide &amp; Continuous Scroll
              </span>
              <span style={{ padding: "4px 8px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "6px", color: "#a78bfa", fontWeight: 600 }}>
                 In-Viewer PDF Download
              </span>
              <span style={{ padding: "4px 8px", background: "rgba(245, 158, 11, 0.1)", borderRadius: "6px", color: "#fbbf24", fontWeight: 600 }}>
                 1-Click WhatsApp Inquiries
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Company Data Bank Modal */}
      {isCompanyDataBankModalOpen && (
        <CompanyDataBankModal
          isOpen={isCompanyDataBankModalOpen}
          onClose={() => setIsCompanyDataBankModalOpen(false)}
          company={activeCompany || company}
          onSave={(updatedDataBank) => {
            setCompanyDataBank(updatedDataBank);
            if (activeCompany) activeCompany.dataBank = updatedDataBank;
            if (company) company.dataBank = updatedDataBank;
          }}
        />
      )}

      {/* Smart Photo Upscaler & Enhancement Dialog */}
      <ImageUpscaleModal
        isOpen={isStudioUpscaleOpen}
        onClose={() => setIsStudioUpscaleOpen(false)}
        imageSrc={pendingStudioUploadImg}
        productData={{
          companyId: company?._id,
        }}
        onApply={(upscaledImg) => {
          const nu = [upscaledImg, ...customGallery.slice(0, 19)];
          setCustomGallery(nu);
          try { localStorage.setItem("catalogue_custom_gallery", JSON.stringify(nu)); } catch (_) { }
          confetti({ particleCount: 40, spread: 55 });
        }}
      />

      {/* Delete Page Confirmation Toast Popup */}
      {pendingDeletePageIdx !== null && (
        <div
          className="no-print"
          onClick={() => setPendingDeletePageIdx(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99998,
            background: "rgba(15, 23, 42, 0.48)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(92vw, 360px)",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              borderRadius: "16px",
              border: "1px solid var(--border-medium)",
              boxShadow: "0 18px 44px rgba(0, 0, 0, 0.24)",
              padding: "1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "12px",
                  background: "rgba(220, 38, 38, 0.12)",
                  color: "#dc2626",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Trash2 size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: "1rem" }}>Delete Page {pendingDeletePageIdx + 1}?</div>
                <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                  Are you sure you want to delete this page from your catalogue?
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.65rem", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setPendingDeletePageIdx(null)}
                style={{ flex: 1, minHeight: 40, fontWeight: 700 }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={confirmDeletePage}
                style={{
                  flex: 1,
                  minHeight: 40,
                  fontWeight: 700,
                  background: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
