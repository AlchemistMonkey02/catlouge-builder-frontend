/* Kota Doria Saree Catalogue Templates - Editorial Mosaic */

const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const getProdImg = p => {
  if (!p) return '';
  return p.img || p._src || p.url || p.imageUrl || p.image || (Array.isArray(p.images) && (typeof p.images[0] === 'string' ? p.images[0] : p.images[0]?.url)) || p.angle1 || '';
};

const getProdImgs = (p, max = 6, fallback = '') => {
  if (!p) return fallback ? Array(max).fill(fallback) : [];
  const fromImages = Array.isArray(p.images)
    ? p.images.map(x => (typeof x === 'string' ? x : x?.url || x?.src || '')).filter(Boolean)
    : [];
  const unique = Array.from(
    new Set(
      [p.img, p._src, p.url, p.imageUrl, p.image, ...fromImages, p.angle1, p.angle2, p.angle3, p.angle4, p.angle5, p.angle6]
        .map(u => (typeof u === 'string' ? u.trim() : ''))
        .filter(Boolean)
    )
  ).slice(0, max);
  if (unique.length === 0) return fallback ? Array(max).fill(fallback) : [];
  return Array.from({ length: max }, (_, idx) => unique[idx % unique.length]);
};

const getCoverImg = (items, ctx) => {
  if (Array.isArray(items)) {
    for (const p of items) {
      const u = getProdImg(p);
      if (u) return u;
    }
  }
  const photos = ctx?.photos || ctx?.photoBank || [];
  if (Array.isArray(photos) && photos.length > 0) {
    const ph = photos[0];
    return typeof ph === 'string' ? ph : (ph?.url || ph?.src || '');
  }
  return '';
};

const coverImgTag = (src) => src
  ? `<img src="${E(src)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:2;" onerror="this.style.display='none'" />`
  : '';

const coverFallbackHtml = (brand, district, fg = '#d4a457') =>
  `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8mm;z-index:1;">
    <div style="width:26mm;height:26mm;border-radius:50%;border:2px solid ${fg};display:flex;align-items:center;justify-content:center;font-size:28pt;font-weight:800;color:${fg};margin-bottom:4mm;">${E((brand || 'K')[0].toUpperCase())}</div>
    <div style="font-size:13pt;font-weight:700;letter-spacing:.12em;color:${fg};text-transform:uppercase;">${E(brand)}</div>
    <div style="font-size:8pt;letter-spacing:.2em;color:${fg};opacity:.85;margin-top:2mm;text-transform:uppercase;">${E(district)} · KOTA DORIA</div>
  </div>`;

const TEMPLATES = [
  {
    id: 'kd-editorial-mosaic',
    cat: 'Kota Doria Specialty',
    name: 'Editorial Mosaic Catalogue',
    desc: 'Editorial Mosaic A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Editorial Mosaic Catalogue',
      bg: '#fafaf7',
      ink: '#161616',
      mute: '#6b6b66',
      acc: '#e0392b',
      dark: '#161616',
      soft: '#f5eee2',
      line: '#e5d7c0',
      card: '#ffffff'
    },
    hf: "'DM Serif Display', 'Playfair Display', serif",
    bf: "'Inter', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-pallu-stripe',
    cat: 'Kota Doria Specialty',
    name: 'Pallu Stripe Catalogue',
    desc: 'Pallu Stripe A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Pallu Stripe Catalogue',
      bg: '#fbf4ea',
      ink: '#2a1219',
      mute: '#7a5a64',
      acc: '#4A0E22',
      dark: '#2a1219',
      soft: '#f3e4d0',
      line: '#d4a457',
      card: '#ffffff'
    },
    hf: "'Playfair Display', serif",
    bf: "'Poppins', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-royal-classic',
    cat: 'Kota Doria Specialty',
    name: 'Royal Classic Catalogue',
    desc: 'Royal Classic A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Royal Classic Catalogue',
      bg: '#fbf4ea',
      ink: '#2a1219',
      mute: '#6a4a55',
      acc: '#4A0E22',
      dark: '#2a1219',
      soft: '#f3e4d0',
      line: '#d4a457',
      card: '#ffffff'
    },
    hf: "'Playfair Display', serif",
    bf: "'Poppins', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-postage-stamp',
    cat: 'Kota Doria Specialty',
    name: 'Postage Stamp Catalogue',
    desc: 'Postage Stamp A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Postage Stamp Catalogue',
      bg: '#f7f1e3',
      ink: '#1d2b2a',
      mute: '#48605e',
      acc: '#0f5c5a',
      dark: '#1d2b2a',
      soft: '#ebe2ce',
      line: '#0f5c5a',
      card: '#ffffff'
    },
    hf: "'Bebas Neue', sans-serif",
    bf: "'Inter', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-sunrise',
    cat: 'Kota Doria Specialty',
    name: 'Sunrise Catalogue',
    desc: 'Sunrise Gradient A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Sunrise Catalogue',
      bg: '#fff5ef',
      ink: '#2d1b24',
      mute: '#8a5a6a',
      acc: '#f0517a',
      dark: '#7a2a5a',
      soft: '#ffe4d6',
      line: '#f0517a',
      card: '#ffffff'
    },
    hf: "'Fraunces', serif",
    bf: "'Nunito', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-parampara',
    cat: 'Kota Doria Specialty',
    name: 'Parampara Wholesale Catalogue',
    desc: 'Parampara Maroon & Gold A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Parampara Wholesale Catalogue',
      bg: '#fbf6ee',
      ink: '#241815',
      mute: '#6e5c55',
      acc: '#541625',
      dark: '#241815',
      soft: '#f2e6d3',
      line: '#c99a4b',
      card: '#ffffff'
    },
    hf: "'Cormorant Garamond', serif",
    bf: "'Plus Jakarta Sans', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-creative-styles',
    cat: 'Kota Doria Specialty',
    name: 'Creative Styles Catalogue',
    desc: 'Creative Styles A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Creative Styles Catalogue',
      bg: '#efe9dc',
      ink: '#2a2622',
      mute: '#6b655e',
      acc: '#e8b04b',
      dark: '#15151a',
      soft: '#e4dccb',
      line: '#c9bfa8',
      card: '#ffffff'
    },
    hf: "'Bebas Neue', sans-serif",
    bf: "'Inter', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-hindi-english',
    cat: 'Kota Doria Specialty',
    name: 'Hindi-English Bilingual Catalogue',
    desc: 'Bilingual A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Hindi-English Bilingual Catalogue',
      bg: '#fbf6ec',
      ink: '#1e2a38',
      mute: '#5b6775',
      acc: '#1e3a5f',
      dark: '#1e3a5f',
      soft: '#f0e8d5',
      line: '#c99a4b',
      card: '#ffffff'
    },
    hf: "'Playfair Display', serif",
    bf: "'Noto Sans', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-kalamkari',
    cat: 'Kota Doria Specialty',
    name: 'Kalamkari Heritage Catalogue',
    desc: 'Kalamkari Indigo & Parchment A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Kalamkari Heritage Catalogue',
      bg: '#f9f3e5',
      ink: '#1b2430',
      mute: '#5e564a',
      acc: '#1b365d',
      dark: '#1b365d',
      soft: '#efe5ce',
      line: '#c98a2c',
      card: '#ffffff'
    },
    hf: "'Cormorant Garamond', serif",
    bf: "'Inter', sans-serif",
    badge: 'Kota Doria'
  },
  {
    id: 'kd-mehfil-night',
    cat: 'Kota Doria Specialty',
    name: 'Mehfil Night Catalogue',
    desc: 'Mehfil Night Midnight & Gold A4 Kota Doria Saree Catalogue',
    theme: {
      name: 'Mehfil Night Catalogue',
      bg: '#140d18',
      ink: '#f7efe2',
      mute: '#b8a898',
      acc: '#e5c16c',
      dark: '#140d18',
      soft: '#221729',
      line: '#e5c16c',
      card: '#1d1323'
    },
    hf: "'Playfair Display', serif",
    bf: "'Inter', sans-serif",
    badge: 'Kota Doria'
  }
];

const CSS = `
.catt-em, .catt-em * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-em {
  --ink: #161616;
  --red: #e0392b;
  --paper: #fafaf7;
  --mute: #6b6b66;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--paper);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 14mm;
}
.catt-em .serif { font-family: 'DM Serif Display', 'Playfair Display', serif; }

/* COVER */
.catt-em.cover { display: grid; grid-template-rows: auto 1fr auto; gap: 6mm; }
.catt-em .masthead { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 3px solid var(--ink); padding-bottom: 3mm; }
.catt-em .masthead b { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 22pt; }
.catt-em .masthead span { font-size: 8pt; letter-spacing: .2em; color: var(--mute); font-weight: 600; text-transform: uppercase; }
.catt-em.cover .main { display: grid; grid-template-columns: 1.3fr 1fr; gap: 6mm; min-height: 0; }
.catt-em.cover .big { background: linear-gradient(135deg, #6e1a35, #2a1219); border-radius: 2mm; position: relative; overflow: hidden; background-size: cover; background-position: center; }
.catt-em.cover .big span { position: absolute; left: 4mm; bottom: 4mm; background: rgba(22,22,22,0.72); color: #fff; padding: 1.5mm 3mm; border-radius: 2px; font-size: 8pt; letter-spacing: .15em; text-transform: uppercase; }
.catt-em.cover .side { display: flex; flex-direction: column; justify-content: flex-end; }
.catt-em.cover h1 { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 40pt; line-height: .98; }
.catt-em.cover h1 em { color: var(--red); font-style: italic; }
.catt-em.cover .side p { font-size: 9.5pt; line-height: 1.6; margin-top: 4mm; color: #333; }
.catt-em.cover .bar { background: var(--red); color: #fff; padding: 3mm 5mm; font-size: 9pt; font-weight: 600; letter-spacing: .06em; display: flex; justify-content: space-between; }

/* INTRO */
.catt-em.intro { display: flex; flex-direction: column; justify-content: center; }
.catt-em.intro h2 { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 34pt; line-height: 1.05; margin: 6mm 0; }
.catt-em.intro .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; font-size: 10pt; line-height: 1.7; }
.catt-em.intro .cols p:first-child::first-letter { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 40pt; float: left; line-height: .9; margin: 2mm 2mm 0 0; color: var(--red); }
.catt-em.intro .stat { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 10mm; border-top: 3px solid var(--ink); }
.catt-em.intro .stat div { padding: 4mm 0 0; }
.catt-em.intro .stat b { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 24pt; display: block; }
.catt-em.intro .stat span { font-size: 8.5pt; color: var(--mute); letter-spacing: .05em; }

/* CATALOGUE PAGE */
.catt-em.cp { display: grid; grid-template-rows: auto auto 1fr auto auto auto; gap: 4mm; }
.catt-em.cp .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid var(--ink); padding-bottom: 3mm; }
.catt-em.cp .top .no { font-size: 8pt; letter-spacing: .2em; color: var(--red); font-weight: 800; }
.catt-em.cp h2 { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 28pt; line-height: 1; }
.catt-em.cp .occ { font-size: 9pt; color: var(--mute); text-align: right; }
.catt-em.cp .tags { display: flex; gap: 2mm; flex-wrap: wrap; }
.catt-em.cp .tags span { border: 1px solid var(--ink); font-size: 7.5pt; padding: 1mm 3mm; border-radius: 99px; }
.catt-em.cp .mosaic { display: grid; grid-template-columns: 1.8fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 3mm; min-height: 115mm; }
.catt-em.cp .m { border-radius: 2mm; position: relative; overflow: hidden; background-color: #ffffff; border: 1px solid #e5d7c0; background-size: cover; background-repeat: no-repeat; background-position: center; }
.catt-em.cp .m.cover-cell { grid-row: span 2; }
.catt-em.cp .m span { position: absolute; left: 2mm; bottom: 2mm; background: var(--paper); color: var(--ink); font-size: 7pt; font-weight: 600; padding: .8mm 2mm; border-radius: 2px; border: 1px solid #e5d7c0; }
.catt-em.cp .specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; border-top: 2px solid var(--ink); padding-top: 3mm; }
.catt-em.cp .specs div { font-size: 9pt; }
.catt-em.cp .specs b { display: block; font-size: 7pt; letter-spacing: .15em; color: var(--red); text-transform: uppercase; margin-bottom: 1mm; }
.catt-em.cp .rate { display: flex; justify-content: space-between; align-items: center; background: var(--ink); color: var(--paper); padding: 4mm 5mm; font-size: 9pt; border-radius: 2mm; }
.catt-em.cp .rate b { color: #ffb4a9; }
.catt-em.cp .ft { display: flex; justify-content: space-between; font-size: 7pt; color: var(--mute); letter-spacing: .12em; text-transform: uppercase; }

/* CLOSING */
.catt-em.close { background: var(--red); color: #fff; display: flex; flex-direction: column; justify-content: center; }
.catt-em.close h2 { font-family: 'DM Serif Display', 'Playfair Display', serif; font-size: 46pt; line-height: 1; color: #fff; }
.catt-em.close .info { margin-top: 10mm; font-size: 10.5pt; line-height: 2; border-top: 2px solid #fff; padding-top: 6mm; }
.catt-em.close .info b { letter-spacing: .08em; }
.catt-em.close .q { margin-top: 10mm; font-family: 'DM Serif Display', 'Playfair Display', serif; font-style: italic; font-size: 16pt; }

/* PALLU STRIPE (.catt-ps) */
.catt-ps, .catt-ps * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-ps {
  --mar: #4A0E22;
  --mar2: #7a2541;
  --gold: #d4a457;
  --cream: #fbf4ea;
  --ink: #2a1219;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--cream);
  font-family: 'Poppins', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
}
.catt-ps h1, .catt-ps h2 { font-family: 'Playfair Display', serif; }
.catt-ps .stripes { position: absolute; left: 0; top: 0; bottom: 0; width: 10mm; background: linear-gradient(90deg, var(--mar) 0 3mm, var(--gold) 3mm 4mm, var(--mar2) 4mm 7mm, var(--gold) 7mm 8mm, var(--mar) 8mm); }
.catt-ps.cover { background: var(--mar); color: var(--cream); display: flex; flex-direction: column; justify-content: center; padding: 0 22mm 0 26mm; }
.catt-ps.cover .arch { width: 120mm; height: 150mm; border-radius: 60mm 60mm 6mm 6mm; border: 3px solid var(--gold); background-color: #6e1a35; background-size: cover; background-repeat: no-repeat; background-position: center; position: relative; overflow: hidden; margin-bottom: 10mm; }
.catt-ps.cover .arch::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(74,14,34,.85)); border-radius: 60mm 60mm 6mm 6mm; }
.catt-ps.cover h1 { font-size: 38pt; line-height: 1.05; font-style: italic; margin-top: 2mm; position: relative; z-index: 2; color: var(--cream); }
.catt-ps.cover h1 span { color: var(--gold); }
.catt-ps.cover p { font-size: 10pt; letter-spacing: .12em; margin-top: 5mm; text-transform: uppercase; opacity: .9; }
.catt-ps.intro { padding: 24mm 24mm 24mm 26mm; display: flex; flex-direction: column; justify-content: center; }
.catt-ps.intro .k { font-size: 8pt; letter-spacing: .3em; color: var(--mar2); font-weight: 600; text-transform: uppercase; }
.catt-ps.intro h2 { font-size: 26pt; margin: 4mm 0 8mm; line-height: 1.15; color: var(--mar); }
.catt-ps.intro p { font-size: 10.5pt; line-height: 1.75; margin-bottom: 5mm; }
.catt-ps.intro .big { margin-top: 10mm; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4mm; }
.catt-ps.intro .big div { border-top: 3px solid var(--gold); padding-top: 3mm; }
.catt-ps.intro .big b { display: block; font-family: 'Playfair Display', serif; font-size: 18pt; color: var(--mar); }
.catt-ps.intro .big span { font-size: 8.5pt; }
.catt-ps.cat-page { padding: 0 12mm 0 18mm; }
.catt-ps .angle { height: 74mm; margin: 0 -12mm 0 -18mm; clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); background-color: var(--mar); background-size: cover; background-position: center; position: relative; color: #fff; }
.catt-ps .angle::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(74,14,34,.85), rgba(74,14,34,.15)); }
.catt-ps .angle .tx { position: absolute; left: 18mm; bottom: 12mm; z-index: 2; }
.catt-ps .angle .no { font-size: 8pt; letter-spacing: .25em; color: var(--gold); font-weight: 600; }
.catt-ps .angle h2 { font-size: 28pt; font-style: italic; line-height: 1; margin-top: 2mm; color: #fff; }
.catt-ps .angle .occ { font-size: 9pt; margin-top: 2mm; opacity: .95; }
.catt-ps .row { display: flex; justify-content: space-between; align-items: center; margin-top: 5mm; font-size: 9pt; }
.catt-ps .row .tags span { display: inline-block; border: 1px solid var(--mar2); color: var(--mar2); padding: 1mm 3mm; border-radius: 99px; margin-right: 2mm; font-size: 8pt; }
.catt-ps .specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin-top: 5mm; border-top: 2px solid var(--gold); padding-top: 4mm; }
.catt-ps .specs div { font-size: 9pt; color: var(--ink); }
.catt-ps .specs b { display: block; font-size: 7pt; letter-spacing: .18em; color: var(--mar2); text-transform: uppercase; margin-bottom: 1mm; }
.catt-ps .arches { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin-top: 5mm; }
.catt-ps .ar { text-align: center; }
.catt-ps .ar .img { height: 50mm; border: 2px solid var(--gold); border-radius: 30mm 30mm 3mm 3mm; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; position: relative; overflow: hidden; }
.catt-ps .ar .img span { position: absolute; bottom: 2mm; left: 50%; transform: translateX(-50%); background: var(--mar); color: var(--gold); font-size: 7pt; padding: 1mm 3mm; border-radius: 99px; white-space: nowrap; }
.catt-ps .ar small { display: block; font-size: 8pt; color: var(--mar); margin-top: 2mm; }
.catt-ps .rate { margin-top: 6mm; background: var(--mar); color: var(--cream); border-radius: 8px; padding: 4mm 6mm; display: flex; justify-content: space-between; align-items: center; }
.catt-ps .rate b { font-family: 'Playfair Display', serif; color: var(--gold); font-size: 13pt; }
.catt-ps .rate span { font-size: 8.5pt; }
.catt-ps .foot { position: absolute; bottom: 8mm; left: 18mm; right: 12mm; display: flex; justify-content: space-between; font-size: 7pt; letter-spacing: .15em; color: #7a5a64; text-transform: uppercase; }
.catt-ps.close { background: var(--mar); color: var(--cream); padding: 0 22mm 0 26mm; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.catt-ps.close h2 { font-size: 30pt; color: var(--gold); margin-bottom: 6mm; }
.catt-ps.close .info { font-size: 10pt; line-height: 1.9; }
.catt-ps.close .info b { color: var(--gold); }
.catt-ps.close .btn { margin: 10mm auto 0; display: inline-block; border: 1.5px solid var(--gold); color: var(--gold); padding: 3mm 7mm; border-radius: 99px; font-size: 10pt; }

/* ROYAL CLASSIC (.catt-rc) */
.catt-rc, .catt-rc * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-rc {
  --mar: #4A0E22;
  --mar2: #6e1a35;
  --gold: #d4a457;
  --cream: #fbf4ea;
  --ink: #2a1219;
  --soft: #f3e4d0;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--cream);
  font-family: 'Poppins', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
}
.catt-rc h1, .catt-rc h2, .catt-rc h3 { font-family: 'Playfair Display', serif; }
.catt-rc .kick { font-size: 8.5pt; letter-spacing: .3em; color: var(--mar2); text-transform: uppercase; font-weight: 600; }
.catt-rc.cover { background: var(--mar); color: var(--cream); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.catt-rc.cover .img { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: .18; }
.catt-rc.cover .in { position: relative; z-index: 2; padding: 0 20mm; }
.catt-rc.cover .brand-box { display: inline-block; background: var(--cream); color: var(--mar); border-radius: 6px; padding: 4mm 10mm; margin: 0 auto 12mm; font-family: 'Playfair Display', serif; font-size: 22pt; font-weight: 700; box-shadow: 0 10px 30px rgba(0,0,0,.35); }
.catt-rc.cover h1 { font-size: 34pt; font-style: italic; line-height: 1.1; margin-bottom: 5mm; color: var(--cream); }
.catt-rc.cover .sub { font-size: 11pt; letter-spacing: .06em; opacity: .9; margin-bottom: 12mm; }
.catt-rc.cover .chips { display: flex; gap: 4mm; justify-content: center; flex-wrap: wrap; }
.catt-rc.cover .chip { border: 1px solid var(--gold); color: var(--gold); padding: 2mm 4mm; border-radius: 99px; font-size: 8.5pt; letter-spacing: .08em; }
.catt-rc.cover .ft { position: absolute; bottom: 14mm; left: 0; right: 0; font-size: 8pt; letter-spacing: .2em; color: var(--gold); z-index: 2; }
.catt-rc.about { padding: 20mm; }
.catt-rc.about h2 { font-size: 26pt; line-height: 1.15; margin: 3mm 0 6mm; color: var(--mar); }
.catt-rc.about p { font-size: 10.5pt; line-height: 1.7; margin-bottom: 4mm; }
.catt-rc.about .hero { height: 85mm; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; border-radius: 4px; margin: 6mm 0 4mm; border: 3px solid var(--gold); overflow: hidden; }
.catt-rc.about .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-top: 6mm; }
.catt-rc.about .st { background: var(--mar); color: var(--cream); border-radius: 6px; padding: 5mm 3mm; text-align: center; }
.catt-rc.about .st b { display: block; font-family: 'Playfair Display', serif; font-size: 18pt; color: var(--gold); }
.catt-rc.about .st span { font-size: 8pt; letter-spacing: .05em; }
.catt-rc.how { background: var(--soft); padding: 20mm; display: flex; flex-direction: column; justify-content: center; }
.catt-rc.how h2 { font-size: 26pt; margin: 3mm 0 10mm; color: var(--mar); }
.catt-rc .steps { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; }
.catt-rc .step { background: #fff; border-radius: 10px; padding: 7mm; position: relative; box-shadow: 0 6px 16px rgba(74,14,34,.08); }
.catt-rc .step .n { position: absolute; top: -4mm; right: 6mm; width: 12mm; height: 12mm; border-radius: 50%; background: var(--mar); color: var(--gold); display: flex; align-items: center; justify-content: center; font-family: 'Playfair Display', serif; font-size: 15pt; font-weight: 700; }
.catt-rc .step h3 { font-size: 14pt; margin-bottom: 2mm; color: var(--mar); }
.catt-rc .step p { font-size: 9.5pt; line-height: 1.6; }
.catt-rc .note { margin-top: 10mm; background: var(--mar); color: var(--cream); border-radius: 10px; padding: 6mm 8mm; font-size: 10pt; line-height: 1.6; }
.catt-rc .note b { color: var(--gold); }
.catt-rc.cp { padding: 0; }
.catt-rc.cp .hd { height: 70mm; position: relative; background-color: var(--mar); background-size: cover; background-position: center; color: #fff; }
.catt-rc.cp .hd::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.05), rgba(42,18,25,.85)); }
.catt-rc.cp .hd .tx { position: absolute; bottom: 7mm; left: 12mm; right: 12mm; z-index: 2; }
.catt-rc.cp .hd h2 { font-size: 28pt; font-style: italic; line-height: 1; color: #fff; }
.catt-rc.cp .hd .occ { font-size: 9pt; letter-spacing: .08em; margin-top: 2mm; color: var(--gold); }
.catt-rc.cp .bd { padding: 7mm 12mm; }
.catt-rc.cp .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 8mm; margin-bottom: 5mm; }
.catt-rc.cp .meta div { border-bottom: 1px solid #e0cdb4; padding-bottom: 2mm; }
.catt-rc.cp .meta b { display: block; font-size: 7.5pt; letter-spacing: .2em; color: var(--mar2); text-transform: uppercase; }
.catt-rc.cp .meta span { font-size: 10pt; }
.catt-rc.cp .grid6 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.catt-rc .slot { background: #fff; border: 1.5px solid var(--gold); border-radius: 6px; overflow: hidden; }
.catt-rc .slot .ph { height: 46mm; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; position: relative; overflow: hidden; }
.catt-rc .slot .ph span { position: absolute; bottom: 2mm; left: 2mm; background: var(--mar); color: var(--cream); font-size: 7.5pt; padding: 1mm 2mm; border-radius: 3px; }
.catt-rc .slot .cap { padding: 2mm 2.5mm; font-size: 8pt; text-align: center; color: var(--mar); }
.catt-rc.cp .rate { margin-top: 5mm; display: flex; justify-content: space-between; align-items: center; background: var(--mar); color: var(--cream); padding: 4mm 6mm; border-radius: 8px; }
.catt-rc.cp .rate b { font-family: 'Playfair Display', serif; font-size: 13pt; color: var(--gold); }
.catt-rc.cp .rate span { font-size: 8.5pt; }
.catt-rc.cp .ft { position: absolute; bottom: 8mm; left: 12mm; right: 12mm; font-size: 7pt; letter-spacing: .15em; color: #6a4a55; display: flex; justify-content: space-between; text-transform: uppercase; }

/* POSTAGE STAMP (.catt-st) */
.catt-st, .catt-st * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-st {
  --teal: #0f5c5a;
  --cream: #f7f1e3;
  --red: #c8442d;
  --ink: #1d2b2a;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--cream);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 14mm 16mm;
}
.catt-st.cover { background: var(--teal); color: var(--cream); display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
.catt-st .stamp { background: var(--cream); color: var(--ink); padding: 14mm 12mm; width: 150mm; position: relative; border: 2px dashed var(--teal); }
.catt-st .stamp .img { height: 90mm; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; margin-bottom: 8mm; border: 1.5mm solid var(--teal); overflow: hidden; }
.catt-st .stamp h1 { font-family: 'Bebas Neue', sans-serif; font-size: 42pt; letter-spacing: .03em; line-height: 1; color: var(--teal); }
.catt-st .stamp p { font-size: 9pt; letter-spacing: .18em; margin-top: 3mm; text-transform: uppercase; }
.catt-st.cover .mark { margin-top: 10mm; font-size: 9pt; letter-spacing: .2em; }
.catt-st.intro { display: flex; flex-direction: column; justify-content: center; }
.catt-st.intro .k { font-size: 8.5pt; letter-spacing: .25em; color: var(--red); font-weight: 600; text-transform: uppercase; }
.catt-st.intro h2 { font-family: 'Bebas Neue', sans-serif; font-size: 40pt; line-height: 1; color: var(--teal); margin: 4mm 0 8mm; }
.catt-st.intro p { font-family: 'Lora', serif; font-size: 11pt; line-height: 1.8; margin-bottom: 5mm; }
.catt-st.intro .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; margin-top: 10mm; }
.catt-st .tk { background: #fff; padding: 6mm 4mm; text-align: center; position: relative; border: 1px dashed var(--teal); }
.catt-st .tk b { font-family: 'Bebas Neue', sans-serif; font-size: 28pt; color: var(--red); display: block; line-height: 1; }
.catt-st .tk span { font-size: 8pt; letter-spacing: .1em; }
.catt-st.cp .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid var(--teal); padding-bottom: 3mm; }
.catt-st.cp h2 { font-family: 'Bebas Neue', sans-serif; font-size: 38pt; line-height: .95; color: var(--teal); }
.catt-st.cp .no { font-size: 8pt; letter-spacing: .2em; color: var(--red); font-weight: 600; }
.catt-st.cp .occ { font-size: 8.5pt; color: #48605e; text-align: right; }
.catt-st .sheet { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5mm; margin-top: 6mm; }
.catt-st .st { background: #fff; padding: 3.5mm; position: relative; box-shadow: 0 1mm 3mm rgba(0,0,0,.1); border: 1px dashed #cfc6b0; }
.catt-st .st .pic { height: 42mm; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; border: 1px solid #cfc6b0; overflow: hidden; }
.catt-st .st.big { grid-column: span 2; }
.catt-st .st .cap { font-size: 7.5pt; font-weight: 600; color: var(--teal); margin-top: 2mm; text-align: center; }
.catt-st.cp .specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin-top: 6mm; border-top: 2px solid var(--teal); padding-top: 4mm; }
.catt-st.cp .specs div { font-size: 9pt; }
.catt-st.cp .specs b { display: block; font-size: 7pt; letter-spacing: .15em; color: var(--red); text-transform: uppercase; margin-bottom: 1mm; }
.catt-st.cp .rate { margin-top: 6mm; background: var(--teal); color: var(--cream); padding: 4mm 6mm; display: flex; justify-content: space-between; align-items: center; border-radius: 4px; }
.catt-st.cp .ft { position: absolute; bottom: 8mm; left: 16mm; right: 16mm; display: flex; justify-content: space-between; font-size: 7pt; color: #48605e; letter-spacing: .15em; text-transform: uppercase; }
.catt-st.close { background: var(--teal); color: var(--cream); display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
.catt-st.close h2 { font-family: 'Bebas Neue', sans-serif; font-size: 46pt; color: var(--cream); margin-bottom: 6mm; }
.catt-st.close .info { font-size: 10.5pt; line-height: 2; border-top: 2px dashed var(--cream); border-bottom: 2px dashed var(--cream); padding: 6mm 10mm; }
.catt-st.close .q { margin-top: 8mm; font-family: 'Lora', serif; font-style: italic; font-size: 13pt; }

/* SUNRISE (.catt-sr) */
.catt-sr, .catt-sr * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-sr {
  --acc: #f0517a;
  --dark: #7a2a5a;
  --bg: #fff5ef;
  --ink: #2d1b24;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--bg);
  font-family: 'Nunito', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 14mm 16mm;
}
.catt-sr h1, .catt-sr h2 { font-family: 'Fraunces', serif; }
.catt-sr.cover { background: linear-gradient(170deg, #ff9a6b 0%, var(--acc) 45%, var(--dark) 100%); color: #fff; display: flex; flex-direction: column; justify-content: space-between; text-align: center; }
.catt-sr.cover .sun { width: 105mm; height: 105mm; border-radius: 50%; margin: 8mm auto 0; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; border: 4mm solid rgba(255,255,255,.35); box-shadow: 0 0 0 8mm rgba(255,255,255,.12); overflow: hidden; }
.catt-sr.cover h1 { font-size: 38pt; line-height: 1.05; font-style: italic; margin-top: 6mm; color: #fff; }
.catt-sr.cover p { font-size: 10pt; letter-spacing: .15em; text-transform: uppercase; margin-top: 4mm; opacity: .95; }
.catt-sr.cover .pills { display: flex; justify-content: center; gap: 3mm; margin-top: 6mm; flex-wrap: wrap; }
.catt-sr.cover .pills span { background: rgba(255,255,255,.2); border: 1px solid rgba(255,255,255,.5); padding: 2mm 5mm; border-radius: 99px; font-size: 9pt; font-weight: 800; }
.catt-sr.cover .foot { font-size: 8pt; letter-spacing: .2em; opacity: .9; }
.catt-sr.intro { background: var(--bg); display: flex; flex-direction: column; justify-content: center; }
.catt-sr.intro .k { font-size: 9pt; font-weight: 800; letter-spacing: .2em; color: var(--acc); text-transform: uppercase; }
.catt-sr.intro h2 { font-size: 28pt; line-height: 1.1; margin: 4mm 0 8mm; color: var(--dark); }
.catt-sr.intro p { font-size: 11pt; line-height: 1.8; margin-bottom: 5mm; }
.catt-sr.intro .bubbles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; margin-top: 10mm; }
.catt-sr .bub { background: linear-gradient(160deg, #ff9a6b, var(--acc)); color: #fff; border-radius: 50%; aspect-ratio: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 6mm; }
.catt-sr .bub b { font-family: 'Fraunces', serif; font-size: 17pt; }
.catt-sr .bub span { font-size: 8pt; font-weight: 600; }
.catt-sr.cp { background: linear-gradient(180deg, var(--bg) 0%, #ffe4d6 100%); display: flex; flex-direction: column; justify-content: space-between; }
.catt-sr.cp .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--acc); padding-bottom: 3mm; }
.catt-sr.cp .no { font-size: 8pt; font-weight: 800; letter-spacing: .18em; color: var(--acc); }
.catt-sr.cp h2 { font-size: 26pt; color: var(--dark); line-height: 1.05; }
.catt-sr.cp .occ { font-size: 9pt; color: #8a5a6a; }
.catt-sr.cp .grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 4mm; flex: 1; margin: 5mm 0; min-height: 120mm; }
.catt-sr.cp .card { background: #fff; border-radius: 10px; border: 1px solid #f7c5b4; background-size: cover; background-repeat: no-repeat; background-position: center; position: relative; overflow: hidden; }
.catt-sr.cp .card span { position: absolute; left: 3mm; bottom: 3mm; background: var(--dark); color: #fff; font-size: 7.5pt; padding: 1mm 2.5mm; border-radius: 99px; }
.catt-sr.cp .specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; border-top: 2px solid var(--acc); padding-top: 3mm; margin-bottom: 4mm; }
.catt-sr.cp .specs div { font-size: 9pt; }
.catt-sr.cp .specs b { display: block; font-size: 7pt; letter-spacing: .15em; color: var(--acc); text-transform: uppercase; margin-bottom: 1mm; }
.catt-sr.cp .rate { background: var(--dark); color: #fff; padding: 4mm 6mm; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 9.5pt; }
.catt-sr.cp .ft { display: flex; justify-content: space-between; font-size: 7.5pt; color: #8a5a6a; margin-top: 2mm; }
.catt-sr.close { background: linear-gradient(170deg, var(--acc) 0%, var(--dark) 100%); color: #fff; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.catt-sr.close h2 { font-size: 38pt; color: #fff; margin-bottom: 6mm; }
.catt-sr.close .info { font-size: 10.5pt; line-height: 2; background: rgba(255,255,255,.12); border-radius: 12px; padding: 6mm 8mm; }
.catt-sr.close .q { margin-top: 8mm; font-style: italic; font-size: 13pt; opacity: .95; }

/* PARAMPARA (.catt-pm) */
.catt-pm, .catt-pm * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-pm {
  --acc: #541625;
  --gold: #c99a4b;
  --bg: #fbf6ee;
  --ink: #241815;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--bg);
  font-family: 'Plus Jakarta Sans', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 16mm;
}
.catt-pm h1, .catt-pm h2 { font-family: 'Cormorant Garamond', serif; }
.catt-pm.cover { background: var(--acc); color: var(--bg); display: flex; flex-direction: column; justify-content: space-between; text-align: center; border: 3px solid var(--gold); }
.catt-pm.cover .top { font-size: 8.5pt; letter-spacing: .28em; color: var(--gold); text-transform: uppercase; }
.catt-pm.cover .ring { width: 92mm; height: 92mm; border-radius: 50%; border: 2px solid var(--gold); margin: 0 auto; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-pm.cover h1 { font-size: 36pt; line-height: 1.08; color: var(--bg); }
.catt-pm.cover .rule { width: 40mm; height: 2px; background: var(--gold); margin: 5mm auto; }
.catt-pm.cover .sub { font-size: 10pt; letter-spacing: .12em; opacity: .9; }
.catt-pm.cover .pills { display: flex; justify-content: center; gap: 3mm; margin-top: 5mm; flex-wrap: wrap; }
.catt-pm.cover .pills span { border: 1px solid var(--gold); color: var(--gold); padding: 1.5mm 4mm; border-radius: 99px; font-size: 8pt; }
.catt-pm.cover .foot { font-size: 8pt; letter-spacing: .2em; color: var(--gold); }
.catt-pm.about { display: flex; flex-direction: column; justify-content: center; }
.catt-pm.about .kicker { font-size: 8.5pt; letter-spacing: .25em; color: var(--acc); font-weight: 700; text-transform: uppercase; }
.catt-pm.about h2 { font-size: 30pt; line-height: 1.1; color: var(--acc); margin: 4mm 0 6mm; }
.catt-pm.about p { font-size: 10.5pt; line-height: 1.75; margin-bottom: 4mm; }
.catt-pm.about .boxes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 8mm; }
.catt-pm.about .bx { background: #fff; border: 1px solid var(--gold); border-radius: 6px; padding: 5mm; text-align: center; }
.catt-pm.about .bx b { display: block; font-family: 'Cormorant Garamond', serif; font-size: 22pt; color: var(--acc); }
.catt-pm.about .bx span { font-size: 8pt; color: #6e5c55; }
.catt-pm.prod { display: flex; flex-direction: column; justify-content: space-between; }
.catt-pm .phdr { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid var(--acc); padding-bottom: 3mm; }
.catt-pm .phdr .no { font-size: 8pt; letter-spacing: .2em; color: var(--acc); font-weight: 700; }
.catt-pm .phdr h2 { font-size: 28pt; color: var(--acc); line-height: 1; }
.catt-pm .phdr .occ { font-size: 9pt; color: #6e5c55; }
.catt-pm .pbody { display: grid; grid-template-columns: 1.2fr 1fr; gap: 6mm; flex: 1; margin: 5mm 0; min-height: 120mm; }
.catt-pm .pimg { background-color: #ffffff; border: 1.5px solid var(--gold); border-radius: 6px; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-pm .pinfo { display: flex; flex-direction: column; justify-content: space-between; }
.catt-pm .pspec { border-bottom: 1px solid #e5d7c0; padding: 2.5mm 0; font-size: 9.5pt; }
.catt-pm .pspec b { display: block; font-size: 7.5pt; letter-spacing: .15em; color: var(--acc); text-transform: uppercase; }
.catt-pm .prate { background: var(--acc); color: var(--bg); padding: 4mm 5mm; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; font-size: 9.5pt; }
.catt-pm .prate b { color: var(--gold); font-size: 13pt; }
.catt-pm .pfoot { display: flex; justify-content: space-between; font-size: 7.5pt; color: #6e5c55; letter-spacing: .12em; text-transform: uppercase; }
.catt-pm.close { background: var(--acc); color: var(--bg); display: flex; flex-direction: column; justify-content: center; text-align: center; border: 3px solid var(--gold); }
.catt-pm.close h2 { font-size: 36pt; color: var(--gold); margin-bottom: 6mm; }
.catt-pm.close .info { font-size: 10.5pt; line-height: 2; }
.catt-pm.close .q { margin-top: 8mm; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 15pt; color: var(--gold); }

/* CREATIVE STYLES (.catt-cs) */
.catt-cs, .catt-cs * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-cs {
  --acc: #e8b04b;
  --dark: #15151a;
  --bg: #efe9dc;
  --ink: #2a2622;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--bg);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 16mm;
}
.catt-cs.cover { background: var(--dark); color: #f5efe3; padding: 16mm; }
.catt-cs.cover .swatches { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0; height: 115mm; position: absolute; left: 0; right: 0; top: 0; }
.catt-cs.cover .swatches div { background: var(--s); }
.catt-cs.cover .cnt { position: absolute; left: 16mm; top: 126mm; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; font-size: 20pt; color: var(--acc); }
.catt-cs.cover .big { position: absolute; left: 16mm; right: 16mm; bottom: 20mm; }
.catt-cs.cover h1 { font-family: 'Bebas Neue', sans-serif; font-weight: 900; font-size: 76pt; line-height: 0.88; letter-spacing: .01em; color: #f5efe3; }
.catt-cs.cover h1 span { color: var(--acc); }
.catt-cs.cover .meta { display: flex; justify-content: space-between; margin-top: 8mm; border-top: 1px solid #444; padding-top: 4mm; font-size: 9pt; letter-spacing: .1em; }
.catt-cs.intro { display: flex; flex-direction: column; justify-content: center; }
.catt-cs.intro .k { font-size: 8.5pt; letter-spacing: .25em; color: var(--acc); font-weight: 800; text-transform: uppercase; background: var(--dark); display: inline-block; padding: 1.5mm 4mm; align-self: flex-start; border-radius: 3px; }
.catt-cs.intro h2 { font-family: 'Bebas Neue', sans-serif; font-size: 40pt; line-height: 1; color: var(--dark); margin: 5mm 0 6mm; }
.catt-cs.intro p { font-size: 10.5pt; line-height: 1.75; margin-bottom: 4mm; }
.catt-cs.intro .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 8mm; }
.catt-cs.intro .st { background: #fff; padding: 5mm; border-left: 4px solid var(--acc); }
.catt-cs.intro .st b { display: block; font-family: 'Bebas Neue', sans-serif; font-size: 26pt; color: var(--dark); }
.catt-cs.intro .st span { font-size: 8pt; color: #6b655e; }
.catt-cs.prod { display: flex; flex-direction: column; justify-content: space-between; }
.catt-cs.prod .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid var(--dark); padding-bottom: 3mm; }
.catt-cs.prod .no { font-size: 8pt; letter-spacing: .2em; color: var(--acc); font-weight: 800; background: var(--dark); padding: 1mm 3mm; display: inline-block; margin-bottom: 2mm; }
.catt-cs.prod h2 { font-family: 'Bebas Neue', sans-serif; font-size: 36pt; line-height: .95; color: var(--dark); }
.catt-cs.prod .occ { font-size: 9pt; color: #6b655e; }
.catt-cs.prod .wall { display: grid; grid-template-columns: 1.3fr 1fr; gap: 5mm; flex: 1; margin: 5mm 0; min-height: 120mm; }
.catt-cs.prod .pol { background: #fff; padding: 3.5mm 3.5mm 9mm; box-shadow: 0 4px 12px rgba(0,0,0,.1); display: flex; flex-direction: column; }
.catt-cs.prod .pol .pic { flex: 1; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-cs.prod .pol span { font-size: 8pt; font-weight: 700; color: var(--dark); margin-top: 2mm; text-align: center; }
.catt-cs.prod .specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; border-top: 2px solid var(--dark); padding-top: 3mm; margin-bottom: 4mm; }
.catt-cs.prod .specs div { font-size: 9pt; }
.catt-cs.prod .specs b { display: block; font-size: 7pt; letter-spacing: .15em; color: #6b655e; text-transform: uppercase; margin-bottom: 1mm; }
.catt-cs.prod .rate { background: var(--dark); color: #f5efe3; padding: 4mm 5mm; display: flex; justify-content: space-between; align-items: center; font-size: 9.5pt; }
.catt-cs.prod .rate b { color: var(--acc); font-size: 12pt; }
.catt-cs.prod .ft { display: flex; justify-content: space-between; font-size: 7.5pt; color: #6b655e; margin-top: 2mm; }
.catt-cs.close { background: var(--dark); color: #f5efe3; display: flex; flex-direction: column; justify-content: center; }
.catt-cs.close h2 { font-family: 'Bebas Neue', sans-serif; font-size: 46pt; color: var(--acc); margin-bottom: 6mm; }
.catt-cs.close .info { font-size: 10.5pt; line-height: 2; border-top: 1px solid #444; padding-top: 6mm; }
.catt-cs.close .q { margin-top: 8mm; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 16pt; color: var(--acc); }

/* HINDI-ENGLISH BILINGUAL (.catt-he) */
.catt-he, .catt-he * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-he {
  --acc: #1e3a5f;
  --gold: #c99a4b;
  --bg: #fbf6ec;
  --ink: #1e2a38;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--bg);
  font-family: 'Noto Sans', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 16mm;
}
.catt-he h1, .catt-he h2 { font-family: 'Playfair Display', serif; }
.catt-he.cover { display: flex; flex-direction: column; justify-content: space-between; text-align: center; border: 6px solid var(--acc); }
.catt-he.cover .top { font-size: 9pt; letter-spacing: .24em; color: var(--acc); font-weight: 700; text-transform: uppercase; }
.catt-he.cover .frame { height: 115mm; border: 2px solid var(--gold); border-radius: 6px; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; margin: 4mm 0; overflow: hidden; }
.catt-he.cover h1 { font-size: 34pt; line-height: 1.1; color: var(--acc); }
.catt-he.cover p { font-size: 10pt; color: #5b6775; margin-top: 3mm; }
.catt-he.cover .bar { background: var(--acc); color: #fff; padding: 3.5mm 6mm; display: flex; justify-content: space-between; font-size: 9pt; font-weight: 600; border-radius: 4px; }
.catt-he.intro { display: flex; flex-direction: column; justify-content: center; border: 6px solid var(--acc); }
.catt-he.intro .k { font-size: 8.5pt; letter-spacing: .22em; color: var(--gold); font-weight: 700; text-transform: uppercase; }
.catt-he.intro h2 { font-size: 28pt; color: var(--acc); margin: 3mm 0 6mm; line-height: 1.15; }
.catt-he.intro p { font-size: 10.5pt; line-height: 1.8; margin-bottom: 4mm; }
.catt-he.intro .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 8mm; }
.catt-he.intro .st { background: #fff; border: 1.5px solid var(--acc); border-radius: 6px; padding: 5mm; text-align: center; }
.catt-he.intro .st b { display: block; font-family: 'Playfair Display', serif; font-size: 20pt; color: var(--acc); }
.catt-he.intro .st span { font-size: 8pt; color: #5b6775; }
.catt-he.prod { display: flex; flex-direction: column; justify-content: space-between; border: 6px solid var(--acc); }
.catt-he.prod .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid var(--acc); padding-bottom: 3mm; }
.catt-he.prod .no { font-size: 8pt; letter-spacing: .2em; color: var(--gold); font-weight: 700; }
.catt-he.prod h2 { font-size: 26pt; color: var(--acc); line-height: 1.05; }
.catt-he.prod .occ { font-size: 9pt; color: #5b6775; }
.catt-he.prod .body { display: grid; grid-template-columns: 1.25fr 1fr; gap: 6mm; flex: 1; margin: 5mm 0; min-height: 120mm; }
.catt-he.prod .img { background-color: #ffffff; border: 1.5px solid var(--gold); border-radius: 6px; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-he.prod .info { display: flex; flex-direction: column; justify-content: space-between; }
.catt-he.prod .sp { border-bottom: 1px solid #d9d0be; padding: 2.5mm 0; font-size: 9.5pt; }
.catt-he.prod .sp b { display: block; font-size: 7.5pt; letter-spacing: .15em; color: var(--acc); text-transform: uppercase; }
.catt-he.prod .rate { background: var(--acc); color: #fff; padding: 4mm 5mm; border-radius: 4px; display: flex; justify-content: space-between; align-items: center; font-size: 9.5pt; }
.catt-he.prod .ft { display: flex; justify-content: space-between; font-size: 7.5pt; color: #5b6775; }
.catt-he.close { background: var(--acc); color: #fff; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.catt-he.close h2 { font-size: 36pt; color: var(--gold); margin-bottom: 6mm; }
.catt-he.close .info { font-size: 10.5pt; line-height: 2; }
.catt-he.close .q { margin-top: 8mm; font-style: italic; font-size: 14pt; color: var(--gold); }

/* KALAMKARI HERITAGE (.catt-kk) */
.catt-kk, .catt-kk * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-kk {
  --acc: #1b365d;
  --gold: #c98a2c;
  --bg: #f9f3e5;
  --ink: #1b2430;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--bg);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 16mm;
}
.catt-kk h1, .catt-kk h2 { font-family: 'Cormorant Garamond', serif; }
.catt-kk.cover { display: flex; flex-direction: column; justify-content: space-between; text-align: center; border: 8px double var(--acc); }
.catt-kk.cover .top { font-size: 9pt; letter-spacing: .25em; color: var(--acc); font-weight: 700; text-transform: uppercase; }
.catt-kk.cover .frame { height: 115mm; border: 2px solid var(--gold); border-radius: 50% 50% 6px 6px; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; margin: 4mm auto; width: 110mm; overflow: hidden; }
.catt-kk.cover h1 { font-size: 36pt; line-height: 1.08; color: var(--acc); }
.catt-kk.cover p { font-size: 10pt; color: #5e564a; margin-top: 3mm; }
.catt-kk.cover .bar { background: var(--acc); color: #fff; padding: 3.5mm 6mm; display: flex; justify-content: space-between; font-size: 9pt; font-weight: 600; }
.catt-kk.intro { display: flex; flex-direction: column; justify-content: center; border: 8px double var(--acc); }
.catt-kk.intro .k { font-size: 8.5pt; letter-spacing: .22em; color: var(--gold); font-weight: 700; text-transform: uppercase; }
.catt-kk.intro h2 { font-size: 30pt; color: var(--acc); margin: 3mm 0 6mm; line-height: 1.12; }
.catt-kk.intro p { font-size: 10.5pt; line-height: 1.8; margin-bottom: 4mm; }
.catt-kk.intro .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 8mm; }
.catt-kk.intro .st { background: #fff; border: 1.5px solid var(--gold); border-radius: 6px; padding: 5mm; text-align: center; }
.catt-kk.intro .st b { display: block; font-family: 'Cormorant Garamond', serif; font-size: 22pt; color: var(--acc); }
.catt-kk.intro .st span { font-size: 8pt; color: #5e564a; }
.catt-kk.prod { display: flex; flex-direction: column; justify-content: space-between; border: 8px double var(--acc); }
.catt-kk.prod .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid var(--acc); padding-bottom: 3mm; }
.catt-kk.prod .no { font-size: 8pt; letter-spacing: .2em; color: var(--gold); font-weight: 700; }
.catt-kk.prod h2 { font-size: 28pt; color: var(--acc); line-height: 1; }
.catt-kk.prod .occ { font-size: 9pt; color: #5e564a; }
.catt-kk.prod .body { display: grid; grid-template-columns: 1.25fr 1fr; gap: 6mm; flex: 1; margin: 5mm 0; min-height: 120mm; }
.catt-kk.prod .img { background-color: #ffffff; border: 1.5px solid var(--gold); border-radius: 6px; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-kk.prod .info { display: flex; flex-direction: column; justify-content: space-between; }
.catt-kk.prod .sp { border-bottom: 1px solid #dfd3ba; padding: 2.5mm 0; font-size: 9.5pt; }
.catt-kk.prod .sp b { display: block; font-size: 7.5pt; letter-spacing: .15em; color: var(--acc); text-transform: uppercase; }
.catt-kk.prod .rate { background: var(--acc); color: #fff; padding: 4mm 5mm; display: flex; justify-content: space-between; align-items: center; font-size: 9.5pt; }
.catt-kk.prod .ft { display: flex; justify-content: space-between; font-size: 7.5pt; color: #5e564a; }
.catt-kk.close { background: var(--acc); color: #fff; display: flex; flex-direction: column; justify-content: center; text-align: center; border: 8px double var(--gold); }
.catt-kk.close h2 { font-size: 36pt; color: var(--gold); margin-bottom: 6mm; }
.catt-kk.close .info { font-size: 10.5pt; line-height: 2; }
.catt-kk.close .q { margin-top: 8mm; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 15pt; color: var(--gold); }

/* MEHFIL NIGHT (.catt-mn) */
.catt-mn, .catt-mn * { box-sizing: border-box; margin: 0; padding: 0; }
.catt-mn {
  --acc: #e5c16c;
  --bg: #140d18;
  --ink: #f7efe2;
  --card: #1d1323;
  width: 794px !important;
  min-width: 794px !important;
  flex: 1 1 794px !important;
  height: 1123px !important;
  min-height: 1123px !important;
  background: var(--bg);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  position: relative;
  overflow: hidden;
  padding: 16mm;
}
.catt-mn h1, .catt-mn h2 { font-family: 'Playfair Display', serif; }
.catt-mn.cover { display: flex; flex-direction: column; justify-content: space-between; text-align: center; border: 2px solid var(--acc); }
.catt-mn.cover .top { font-size: 9pt; letter-spacing: .28em; color: var(--acc); text-transform: uppercase; }
.catt-mn.cover .frame { height: 115mm; width: 110mm; margin: 4mm auto; border: 2px solid var(--acc); border-radius: 60mm 60mm 6px 6px; background-color: #ffffff; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-mn.cover h1 { font-size: 36pt; line-height: 1.08; color: var(--ink); }
.catt-mn.cover p { font-size: 10pt; color: #b8a898; margin-top: 3mm; }
.catt-mn.cover .bar { background: var(--acc); color: #140d18; padding: 3.5mm 6mm; display: flex; justify-content: space-between; font-size: 9pt; font-weight: 700; }
.catt-mn.intro { display: flex; flex-direction: column; justify-content: center; border: 2px solid var(--acc); }
.catt-mn.intro .k { font-size: 8.5pt; letter-spacing: .25em; color: var(--acc); font-weight: 700; text-transform: uppercase; }
.catt-mn.intro h2 { font-size: 30pt; color: var(--acc); margin: 3mm 0 6mm; line-height: 1.12; }
.catt-mn.intro p { font-size: 10.5pt; line-height: 1.8; margin-bottom: 4mm; color: var(--ink); }
.catt-mn.intro .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 8mm; }
.catt-mn.intro .st { background: var(--card); border: 1px solid var(--acc); border-radius: 6px; padding: 5mm; text-align: center; }
.catt-mn.intro .st b { display: block; font-family: 'Playfair Display', serif; font-size: 22pt; color: var(--acc); }
.catt-mn.intro .st span { font-size: 8pt; color: #b8a898; }
.catt-mn.prod { display: flex; flex-direction: column; justify-content: space-between; border: 2px solid var(--acc); }
.catt-mn.prod .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid var(--acc); padding-bottom: 3mm; }
.catt-mn.prod .no { font-size: 8pt; letter-spacing: .2em; color: var(--acc); font-weight: 700; }
.catt-mn.prod h2 { font-size: 28pt; color: var(--ink); line-height: 1; }
.catt-mn.prod .occ { font-size: 9pt; color: #b8a898; }
.catt-mn.prod .body { display: grid; grid-template-columns: 1.25fr 1fr; gap: 6mm; flex: 1; margin: 5mm 0; min-height: 120mm; }
.catt-mn.prod .img { background-color: #ffffff; border: 2px solid var(--acc); border-radius: 6px; background-size: cover; background-repeat: no-repeat; background-position: center; overflow: hidden; }
.catt-mn.prod .info { display: flex; flex-direction: column; justify-content: space-between; }
.catt-mn.prod .sp { border-bottom: 1px solid #352440; padding: 2.5mm 0; font-size: 9.5pt; }
.catt-mn.prod .sp b { display: block; font-size: 7.5pt; letter-spacing: .15em; color: var(--acc); text-transform: uppercase; }
.catt-mn.prod .rate { background: var(--acc); color: #140d18; padding: 4mm 5mm; display: flex; justify-content: space-between; align-items: center; font-size: 9.5pt; font-weight: 700; border-radius: 4px; }
.catt-mn.prod .ft { display: flex; justify-content: space-between; font-size: 7.5pt; color: #b8a898; }
.catt-mn.close { background: var(--bg); color: var(--ink); display: flex; flex-direction: column; justify-content: center; text-align: center; border: 2px solid var(--acc); }
.catt-mn.close h2 { font-size: 36pt; color: var(--acc); margin-bottom: 6mm; }
.catt-mn.close .info { font-size: 10.5pt; line-height: 2; }
.catt-mn.close .q { margin-top: 8mm; font-family: 'Playfair Display', serif; font-style: italic; font-size: 15pt; color: var(--acc); }
`;

function renderPalluStripe(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek parivaar, ek loom, aur parampara ka tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hum kapde ki bunai se packing tak sab khud karte hain, isliye har design hamara apna hai.`;
  const introP2 = copy.storyP2 || 'Saree dukaan wale, reseller aur bulk kharidaar seedha hamse wholesale rate par maal lete hain.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const psVars = `--mar:${E(C.acc || '#4A0E22')};--mar2:${E(C.acc || '#7a2541')};--gold:#d4a457;--cream:${E(C.bg || '#fbf4ea')};--ink:${E(C.ink || '#2a1219')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-ps cover" style="${psVars}">
    <div class="stripes"></div>
    <div class="arch">${coverFallbackHtml(brand, district, '#d4a457')}${coverImgTag(coverImg)}</div>
    <h1>${E(coverTitle)}</h1>
    <p>${E(brand)} · ${E(district)} · Saree Wholesale Catalogue</p>
  </div>`;

  const introPage = `<div class="catt-ps intro" style="${psVars}">
    <div class="stripes"></div>
    <p class="k">Hamari Pehchaan</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="big">
      <div><b>100%</b><span>Kota Doria Weave</span></div>
      <div><b>Har Hafte</b><span>Naya Maal</span></div>
      <div><b>Pure India</b><span>Delivery Ke Saath</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding', tags: ['Kota Doria', 'Khat Weave'],
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pTags = Array.isArray(p.tags) && p.tags.length > 0 ? p.tags : ['Kota Doria', 'Khat Weave'];
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const imgs = getProdImgs(p, 6);
    const mainImg = imgs[0] || '';
    const angleBg = mainImg ? `background-image:url('${E(mainImg)}');` : '';
    const archBg = img => img ? `background-image:url('${E(img)}');` : '';

    return `<div class="catt-ps cat-page" style="${psVars}">
      <div class="stripes"></div>
      <div class="angle" style="${angleBg}">
        <div class="tx">
          <div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div>
          <h2>${pName}</h2>
          <div class="occ">${pOcc}</div>
        </div>
      </div>
      <div class="row">
        <div class="tags">${pTags.map(tag => `<span>${E(tag)}</span>`).join('')}</div>
        <div>MRP: ${pPrice}</div>
      </div>
      <div class="specs">
        <div><b>Size</b>${pSize}</div>
        <div><b>Material</b>${pMat}</div>
        <div><b>Finish</b>${pFin}</div>
        <div><b>Use</b>${pUse}</div>
      </div>
      <div class="arches">
        ${[0, 1, 2, 3, 4, 5].map(idx => `<div class="ar"><div class="img" style="${archBg(imgs[idx] || mainImg)}"><span>View ${idx + 1}</span></div><small>${pName}</small></div>`).join('')}
      </div>
      <div class="rate"><div><b>MRP: ${pPrice} · WhatsApp Karein</b><br><span>Stock jaldi badalta hai, order se pehle confirm karein</span></div><span>${E(mobile)}</span></div>
      <div class="foot"><span>${E(brand)} · ${E(district)}</span><span>${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-ps close" style="${psVars}">
    <div class="stripes" style="left:auto;right:0"></div>
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WhatsApp / Call:</b> ${E(mobile)}<br>
      <b>Dukaan:</b> ${E(addr)}<br>
      <b>Samay:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak<br>
      <b>Roz naye designs:</b> WhatsApp par sampark karein
    </div>
    <p class="btn">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function renderRoyalClassic(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek parivaar, ek loom, aur parampara ka tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye jo design aap dekhte hain, wo hamare apne hain.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const rcVars = `--mar:${E(C.acc || '#4A0E22')};--mar2:${E(C.acc || '#6e1a35')};--gold:#d4a457;--cream:${E(C.bg || '#fbf4ea')};--ink:${E(C.ink || '#2a1219')};--soft:${E(C.soft || '#f3e4d0')};`;
  const firstProd = items[0] || {};
  const coverImg = firstProd.img || firstProd.angle1 || '';
  const bgImg = coverImg ? `background-image:url('${E(coverImg)}');` : '';

  const coverPage = `<div class="catt-rc cover" style="${rcVars}">
    <div class="img" style="${bgImg}"></div>
    <div class="in">
      <div class="brand-box">${E(brand)}</div>
      <h1>${E(coverTitle)}</h1>
      <p class="sub">Saree Wholesale Catalogue · ${E(district)}</p>
      <div class="chips">
        <span class="chip">Kota Doria Weave</span>
        <span class="chip">Apne Designs</span>
        <span class="chip">Pure India Delivery</span>
      </div>
    </div>
    <p class="ft">${E(district)} · ${E(brand)}</p>
  </div>`;

  const aboutPage = `<div class="catt-rc about" style="${rcVars}">
    <p class="kick">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="hero" style="${bgImg}"></div>
    <div class="stats">
      <div class="st"><b>100%</b><span>Kota Doria</span></div>
      <div class="st"><b>Har Hafte</b><span>Naya Maal</span></div>
      <div class="st"><b>Direct</b><span>Factory Rate</span></div>
      <div class="st"><b>Pan India</b><span>Fast Dispatch</span></div>
    </div>
  </div>`;

  const howPage = `<div class="catt-rc how" style="${rcVars}">
    <p class="kick">Order Kaise Hota Hai</p>
    <h2>Sirf 4 Aasaan Step</h2>
    <div class="steps">
      <div class="step"><div class="n">1</div><h3>Catalogue Chuniye</h3><p>Is catalogue ya WhatsApp par photo dekhiye. Chahein to video call par live dekhiye.</p></div>
      <div class="step"><div class="n">2</div><h3>Rate Aur Stock Confirm</h3><p>Hum rate, stock aur parcel charge WhatsApp par bhejte hain.</p></div>
      <div class="step"><div class="n">3</div><h3>Advance Payment</h3><p>UPI ya bank transfer se payment confirm karein. Uske baad maal nikalta hai.</p></div>
      <div class="step"><div class="n">4</div><h3>Check, Pack, Dispatch</h3><p>Har saree check hoti hai, pack hoti hai aur jaldi dispatch hoti hai.</p></div>
    </div>
    <div class="note"><b>Dhyan dein:</b> ${E(closeNote)} Bulk orders ke liye sampark karein: ${E(mobile)}</div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const imgs = getProdImgs(p, 6);
    const mainImg = imgs[0] || '';
    const hdBg = mainImg ? `background-image:url('${E(mainImg)}');` : '';
    const phBg = img => img ? `background-image:url('${E(img)}');` : '';

    return `<div class="catt-rc cp" style="${rcVars}">
      <div class="hd" style="${hdBg}">
        <div class="tx">
          <p class="kick" style="color:var(--gold)">Catalogue ${String(i + 1).padStart(2, '0')} · Kota Doria</p>
          <h2>${pName}</h2>
          <p class="occ">${pOcc}</p>
        </div>
      </div>
      <div class="bd">
        <div class="meta">
          <div><b>Size</b><span>${pSize}</span></div>
          <div><b>Material</b><span>${pMat}</span></div>
          <div><b>Finish</b><span>${pFin}</span></div>
          <div><b>Use</b><span>${pUse}</span></div>
        </div>
        <div class="grid6">
          ${[0, 1, 2, 3, 4, 5].map(idx => `<div class="slot"><div class="ph" style="${phBg(imgs[idx] || mainImg)}"><span>View ${idx + 1}</span></div><div class="cap">${pName}</div></div>`).join('')}
        </div>
        <div class="rate"><div><b>MRP: ${pPrice}</b><br><span>Stock jaldi badalta hai, order se pehle confirm karein</span></div><span>${E(mobile)}</span></div>
      </div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>${i + 4}</span></div>
    </div>`;
  });

  return [coverPage, aboutPage, howPage, ...productPages];
}

function renderPostageStamp(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek Parivaar, Ek Loom, 25 Saal Ka Tajurba';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const stVars = `--teal:${E(C.acc || '#0f5c5a')};--cream:${E(C.bg || '#f7f1e3')};--red:#c8442d;--ink:${E(C.ink || '#1d2b2a')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-st cover" style="${stVars}">
    <div class="stamp">
      <div class="img" style="position:relative;overflow:hidden;">${coverFallbackHtml(brand, district, '#0f5c5a')}${coverImgTag(coverImg)}</div>
      <h1>${E(coverTitle)}</h1>
      <p>${E(brand)} · ${E(district)}</p>
    </div>
    <div class="mark">WHOLESALE CATALOGUE · ${E(mobile)}</div>
  </div>`;

  const introPage = `<div class="catt-st intro" style="${stVars}">
    <p class="k">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="row">
      <div class="tk"><b>100%</b><span>KOTA DORIA WEAVE</span></div>
      <div class="tk"><b>HAR HAFTE</b><span>NAYA MAAL</span></div>
      <div class="tk"><b>DIRECT</b><span>FACTORY RATE</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const imgs = getProdImgs(p, 5);
    const mainImg = imgs[0] || '';
    const picBg = img => img ? `background-image:url('${E(img)}');` : '';

    return `<div class="catt-st cp" style="${stVars}">
      <div class="top">
        <div><div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="sheet">
        <div class="st big"><div class="pic" style="${picBg(mainImg)}"></div><div class="cap">${pName}</div></div>
        <div class="st"><div class="pic" style="${picBg(imgs[1] || mainImg)}"></div><div class="cap">View 2</div></div>
        <div class="st"><div class="pic" style="${picBg(imgs[2] || mainImg)}"></div><div class="cap">View 3</div></div>
        <div class="st"><div class="pic" style="${picBg(imgs[3] || mainImg)}"></div><div class="cap">View 4</div></div>
        <div class="st"><div class="pic" style="${picBg(imgs[4] || mainImg)}"></div><div class="cap">View 5</div></div>
      </div>
      <div class="specs">
        <div><b>Size</b>${pSize}</div>
        <div><b>Material</b>${pMat}</div>
        <div><b>Finish</b>${pFin}</div>
        <div><b>Use</b>${pUse}</div>
      </div>
      <div class="rate"><span>MRP: <b>${pPrice}</b> · Rate ke liye WhatsApp karein</span><span>${E(mobile)}</span></div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-st close" style="${stVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WHATSAPP / CALL:</b> ${E(mobile)}<br>
      <b>DUKAAN:</b> ${E(addr)}<br>
      <b>SAMAY:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function renderSunrise(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek Parivaar, Ek Loom, Aur Parampara Ka Tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const srVars = `--acc:${E(C.acc || '#f0517a')};--dark:${E(C.dark || '#7a2a5a')};--bg:${E(C.bg || '#fff5ef')};--ink:${E(C.ink || '#2d1b24')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-sr cover" style="${srVars}">
    <div class="sun" style="position:relative;overflow:hidden;">${coverFallbackHtml(brand, district, '#7a2a5a')}${coverImgTag(coverImg)}</div>
    <div>
      <h1>${E(coverTitle)}</h1>
      <p>${E(brand)} · ${E(district)}</p>
      <div class="pills"><span>Kota Doria</span><span>Apne Designs</span><span>Pure India Delivery</span></div>
    </div>
    <div class="foot">WHOLESALE CATALOGUE · ${E(mobile)}</div>
  </div>`;

  const introPage = `<div class="catt-sr intro" style="${srVars}">
    <p class="k">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="bubbles">
      <div class="bub"><b>100%</b><span>Kota Doria Weave</span></div>
      <div class="bub"><b>Har Hafte</b><span>Naya Maal</span></div>
      <div class="bub"><b>Direct</b><span>Factory Rate</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const imgs = getProdImgs(p, 2);
    const mainImg = imgs[0] || '';
    const cardBg = img => img ? `background-image:url('${E(img)}');` : '';

    return `<div class="catt-sr cp" style="${srVars}">
      <div class="top">
        <div><div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="grid">
        <div class="card" style="${cardBg(mainImg)}"><span>${pName}</span></div>
        <div class="card" style="${cardBg(imgs[1] || mainImg)}"><span>Detail View</span></div>
      </div>
      <div class="specs">
        <div><b>Size</b>${pSize}</div>
        <div><b>Material</b>${pMat}</div>
        <div><b>Finish</b>${pFin}</div>
        <div><b>Use</b>${pUse}</div>
      </div>
      <div class="rate"><span>MRP: <b>${pPrice}</b> · Rate ke liye WhatsApp karein</span><span>${E(mobile)}</span></div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>Page ${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-sr close" style="${srVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WHATSAPP / CALL:</b> ${E(mobile)}<br>
      <b>DUKAAN:</b> ${E(addr)}<br>
      <b>SAMAY:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function renderParampara(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek parivaar, ek loom, aur parampara ka tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const pmVars = `--acc:${E(C.acc || '#541625')};--gold:#c99a4b;--bg:${E(C.bg || '#fbf6ee')};--ink:${E(C.ink || '#241815')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-pm cover" style="${pmVars}">
    <div class="top">${E(brand)} · ${E(district)}</div>
    <div class="ring" style="position:relative;overflow:hidden;">${coverFallbackHtml(brand, district, '#541625')}${coverImgTag(coverImg)}</div>
    <div>
      <h1>${E(coverTitle)}</h1>
      <div class="rule"></div>
      <p class="sub">KOTA DORIA SAREE WHOLESALE CATALOGUE</p>
      <div class="pills"><span>Kota Doria</span><span>Apne Designs</span><span>Pan India</span></div>
    </div>
    <div class="foot">WHOLESALE & RETAIL · ${E(mobile)}</div>
  </div>`;

  const aboutPage = `<div class="catt-pm about" style="${pmVars}">
    <p class="kicker">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="boxes">
      <div class="bx"><b>100%</b><span>Kota Doria Weave</span></div>
      <div class="bx"><b>Har Hafte</b><span>Naya Maal</span></div>
      <div class="bx"><b>Direct</b><span>Factory Rate</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const mainImg = getProdImgs(p, 1)[0] || '';

    return `<div class="catt-pm prod" style="${pmVars}">
      <div class="phdr">
        <div><div class="no">DESIGN ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="pbody">
        <div class="pimg" style="overflow:hidden;">${mainImg ? `<img src="${E(mainImg)}" alt="${pName}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : ''}</div>
        <div class="pinfo">
          <div>
            <div class="pspec"><b>Size</b>${pSize}</div>
            <div class="pspec"><b>Material</b>${pMat}</div>
            <div class="pspec"><b>Finish</b>${pFin}</div>
            <div class="pspec"><b>Use</b>${pUse}</div>
          </div>
          <div class="prate"><span>MRP: <b>${pPrice}</b></span><span>${E(mobile)}</span></div>
        </div>
      </div>
      <div class="pfoot"><span>${E(brand)} · ${E(district)}</span><span>Page ${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-pm close" style="${pmVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WhatsApp / Call:</b> ${E(mobile)}<br>
      <b>Dukaan:</b> ${E(addr)}<br>
      <b>Samay:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, aboutPage, ...productPages, closingPage];
}

function renderCreativeStyles(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'WEAVES 2026';
  const introTitle = copy.storyTitle || 'Ek Parivaar, Ek Loom, 25 Saal Ka Tajurba';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const csVars = `--acc:${E(C.acc || '#e8b04b')};--dark:${E(C.dark || '#15151a')};--bg:${E(C.bg || '#efe9dc')};--ink:${E(C.ink || '#2a2622')};`;

  const coverPage = `<div class="catt-cs cover" style="${csVars}">
    <div class="swatches">
      <div style="--s:#6e1a35"></div><div style="--s:#8a4b2a"></div><div style="--s:#2f5a6b"></div>
      <div style="--s:#7a2b48"></div><div style="--s:#3d4f2a"></div><div style="--s:#4b2f6b"></div>
    </div>
    <div class="cnt">${E(brand)} · ${E(district)}</div>
    <div class="big">
      <h1>${E(coverTitle)}</h1>
      <div class="meta"><span>KOTA DORIA WHOLESALE CATALOGUE</span><span>${E(mobile)}</span></div>
    </div>
  </div>`;

  const introPage = `<div class="catt-cs intro" style="${csVars}">
    <span class="k">Hamari Kahani</span>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="stats">
      <div class="st"><b>100%</b><span>KOTA DORIA WEAVE</span></div>
      <div class="st"><b>HAR HAFTE</b><span>NAYA MAAL</span></div>
      <div class="st"><b>DIRECT</b><span>FACTORY RATE</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const imgs = getProdImgs(p, 2);
    const mainImg = imgs[0] || '';
    const picBg = img => img ? `background-image:url('${E(img)}');` : '';

    return `<div class="catt-cs prod" style="${csVars}">
      <div class="top">
        <div><div class="no">DESIGN ${String(i + 1).padStart(2, '0')}</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="wall">
        <div class="pol"><div class="pic" style="${picBg(mainImg)}"></div><span>${pName}</span></div>
        <div class="pol"><div class="pic" style="${picBg(imgs[1] || mainImg)}"></div><span>Detail View</span></div>
      </div>
      <div class="specs">
        <div><b>Size</b>${pSize}</div>
        <div><b>Material</b>${pMat}</div>
        <div><b>Finish</b>${pFin}</div>
        <div><b>Use</b>${pUse}</div>
      </div>
      <div class="rate"><span>MRP: <b>${pPrice}</b> · Rate ke liye WhatsApp karein</span><span>${E(mobile)}</span></div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>Page ${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-cs close" style="${csVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WHATSAPP / CALL:</b> ${E(mobile)}<br>
      <b>DUKAAN:</b> ${E(addr)}<br>
      <b>SAMAY:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function renderHindiEnglish(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek Parivaar, Ek Loom, Aur Parampara Ka Tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const heVars = `--acc:${E(C.acc || '#1e3a5f')};--gold:#c99a4b;--bg:${E(C.bg || '#fbf6ec')};--ink:${E(C.ink || '#1e2a38')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-he cover" style="${heVars}">
    <div class="top">${E(brand)} · ${E(district)}</div>
    <div class="frame" style="position:relative;overflow:hidden;">${coverFallbackHtml(brand, district, '#1e3a5f')}${coverImgTag(coverImg)}</div>
    <div>
      <h1>${E(coverTitle)}</h1>
      <p>Kota Doria Saree Collection · Retail & Wholesale</p>
    </div>
    <div class="bar"><span>WHOLESALE CATALOGUE</span><span>${E(mobile)}</span></div>
  </div>`;

  const introPage = `<div class="catt-he intro" style="${heVars}">
    <p class="k">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="stats">
      <div class="st"><b>100%</b><span>Kota Doria Weave</span></div>
      <div class="st"><b>Har Hafte</b><span>Naya Maal</span></div>
      <div class="st"><b>Direct</b><span>Factory Rate</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const mainImg = getProdImgs(p, 1)[0] || '';
    const imgBg = mainImg ? `background-image:url('${E(mainImg)}');` : '';

    return `<div class="catt-he prod" style="${heVars}">
      <div class="top">
        <div><div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="body">
        <div class="img" style="overflow:hidden;">${mainImg ? `<img src="${E(mainImg)}" alt="${pName}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : ''}</div>
        <div class="info">
          <div>
            <div class="sp"><b>Size</b>${pSize}</div>
            <div class="sp"><b>Material</b>${pMat}</div>
            <div class="sp"><b>Finish</b>${pFin}</div>
            <div class="sp"><b>Use</b>${pUse}</div>
          </div>
          <div class="rate"><span>MRP: <b>${pPrice}</b></span><span>${E(mobile)}</span></div>
        </div>
      </div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>Page ${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-he close" style="${heVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WhatsApp / Call:</b> ${E(mobile)}<br>
      <b>Dukaan:</b> ${E(addr)}<br>
      <b>Samay:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function renderKalamkari(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek Parivaar, Ek Loom, Aur Parampara Ka Tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const kkVars = `--acc:${E(C.acc || '#1b365d')};--gold:#c98a2c;--bg:${E(C.bg || '#f9f3e5')};--ink:${E(C.ink || '#1b2430')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-kk cover" style="${kkVars}">
    <div class="top">${E(brand)} · ${E(district)}</div>
    <div class="frame" style="position:relative;overflow:hidden;">${coverFallbackHtml(brand, district, '#1b365d')}${coverImgTag(coverImg)}</div>
    <div>
      <h1>${E(coverTitle)}</h1>
      <p>Kota Doria Saree Collection · Retail & Wholesale</p>
    </div>
    <div class="bar"><span>WHOLESALE CATALOGUE</span><span>${E(mobile)}</span></div>
  </div>`;

  const introPage = `<div class="catt-kk intro" style="${kkVars}">
    <p class="k">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="stats">
      <div class="st"><b>100%</b><span>Kota Doria Weave</span></div>
      <div class="st"><b>Har Hafte</b><span>Naya Maal</span></div>
      <div class="st"><b>Direct</b><span>Factory Rate</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const mainImg = getProdImgs(p, 1)[0] || '';
    const imgBg = mainImg ? `background-image:url('${E(mainImg)}');` : '';

    return `<div class="catt-kk prod" style="${kkVars}">
      <div class="top">
        <div><div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="body">
        <div class="img" style="overflow:hidden;">${mainImg ? `<img src="${E(mainImg)}" alt="${pName}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : ''}</div>
        <div class="info">
          <div>
            <div class="sp"><b>Size</b>${pSize}</div>
            <div class="sp"><b>Material</b>${pMat}</div>
            <div class="sp"><b>Finish</b>${pFin}</div>
            <div class="sp"><b>Use</b>${pUse}</div>
          </div>
          <div class="rate"><span>MRP: <b>${pPrice}</b></span><span>${E(mobile)}</span></div>
        </div>
      </div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>Page ${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-kk close" style="${kkVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WhatsApp / Call:</b> ${E(mobile)}<br>
      <b>Dukaan:</b> ${E(addr)}<br>
      <b>Samay:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function renderMehfilNight(ctx, info, items, copy, C) {
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har Hafte Nayi Variety, Seedha Manufacturer Se';
  const introTitle = copy.storyTitle || 'Ek Parivaar, Ek Loom, Aur Parampara Ka Tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const mnVars = `--acc:${E(C.acc || '#e5c16c')};--bg:${E(C.bg || '#140d18')};--ink:${E(C.ink || '#f7efe2')};--card:${E(C.card || '#1d1323')};`;
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-mn cover" style="${mnVars}">
    <div class="top">${E(brand)} · ${E(district)}</div>
    <div class="frame" style="position:relative;overflow:hidden;">${coverFallbackHtml(brand, district, '#140d18')}${coverImgTag(coverImg)}</div>
    <div>
      <h1>${E(coverTitle)}</h1>
      <p>Kota Doria Saree Collection · Retail & Wholesale</p>
    </div>
    <div class="bar"><span>WHOLESALE CATALOGUE</span><span>${E(mobile)}</span></div>
  </div>`;

  const introPage = `<div class="catt-mn intro" style="${mnVars}">
    <p class="k">Hamari Kahani</p>
    <h2>${E(introTitle)}</h2>
    <p>${E(introP1)}</p>
    <p>${E(introP2)}</p>
    <div class="stats">
      <div class="st"><b>100%</b><span>Kota Doria Weave</span></div>
      <div class="st"><b>Har Hafte</b><span>Naya Maal</span></div>
      <div class="st"><b>Direct</b><span>Factory Rate</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree', occ: 'Daily · Festive · Wedding',
    size: '6.5 Metre (5.5m Saree + Blouse)', material: 'Cotton-Silk Mix', finish: 'Traditional Khat Bunai', use: 'Daily aur Festive Wear', mrp: 4800, img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const mainImg = getProdImgs(p, 1)[0] || '';
    const imgBg = mainImg ? `background-image:url('${E(mainImg)}');` : '';

    return `<div class="catt-mn prod" style="${mnVars}">
      <div class="top">
        <div><div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="body">
        <div class="img" style="overflow:hidden;">${mainImg ? `<img src="${E(mainImg)}" alt="${pName}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : ''}</div>
        <div class="info">
          <div>
            <div class="sp"><b>Size</b>${pSize}</div>
            <div class="sp"><b>Material</b>${pMat}</div>
            <div class="sp"><b>Finish</b>${pFin}</div>
            <div class="sp"><b>Use</b>${pUse}</div>
          </div>
          <div class="rate"><span>MRP: <b>${pPrice}</b></span><span>${E(mobile)}</span></div>
        </div>
      </div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>Page ${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-mn close" style="${mnVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WhatsApp / Call:</b> ${E(mobile)}<br>
      <b>Dukaan:</b> ${E(addr)}<br>
      <b>Samay:</b> Somvaar se Shanivaar, 10:00 se 19:30 tak
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function render(t, ctx) {
  const info = ctx?.info || {};
  const items = Array.isArray(ctx?.items) ? ctx.items : [];
  const copy = ctx?.copy || {};
  const C = (ctx && ctx.C && (ctx.C.acc || ctx.C.bg || ctx.C.ink)) ? ctx.C : (t?.theme || {});
  if (t?.id === 'kd-pallu-stripe') {
    return renderPalluStripe(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-royal-classic') {
    return renderRoyalClassic(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-postage-stamp') {
    return renderPostageStamp(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-sunrise') {
    return renderSunrise(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-parampara') {
    return renderParampara(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-creative-styles') {
    return renderCreativeStyles(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-hindi-english') {
    return renderHindiEnglish(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-kalamkari') {
    return renderKalamkari(ctx, info, items, copy, C);
  }
  if (t?.id === 'kd-mehfil-night') {
    return renderMehfilNight(ctx, info, items, copy, C);
  }
  const themeVars = `--ink:${E(C.ink || '#161616')};--red:${E(C.acc || '#e0392b')};--paper:${E(C.bg || '#fafaf7')};--mute:${E(C.mute || '#6b6b66')};`;
  const brand = info.ent || info.brand || '';
  const district = info.district || 'Kota, Rajasthan';
  const mobile = info.mobile || info.whatsapp || info.phone || '';
  const addr = info.addr || district;
  const coverTitle = copy.coverTitle || 'Har hafte nayi variety, seedha manufacturer se';
  const coverSub = copy.coverSub || 'Apne designs, retail aur wholesale ke liye taiyaar Kota Doria saree catalogues.';
  const introTitle = copy.storyTitle || 'Ek parivaar, ek loom, aur parampara ka tajurba.';
  const introP1 = copy.storyP1 || `${brand} ${district} ka saree manufacturer aur wholesaler hai. Hamari pehchaan traditional Kota Doria khat weave aur saaf finishing hai.`;
  const introP2 = copy.storyP2 || 'Kapde ki bunai se packing tak sab hamare haath mein hai, isliye har design apna hai aur rate seedha manufacturer se milta hai.';
  const closeNote = copy.closingNote || 'Koi zabardasti nahi. Dekhiye, pasand aaye tabhi lijiye.';
  const coverImg = getCoverImg(items, ctx);

  const coverPage = `<div class="catt-em cover" style="${themeVars}">
    <div class="masthead"><b>${E(brand)}</b><span>SAREE WHOLESALE · ${E(district)}</span></div>
    <div class="main">
      <div class="big" style="background:#f5eee2;">${coverFallbackHtml(brand, district, C.ink || '#161616')}${coverImgTag(coverImg)}<span>${E(brand)} · ${E(district)}</span></div>
      <div class="side">
        <h1>${E(coverTitle)}</h1>
        <p>${E(coverSub)}</p>
      </div>
    </div>
    <div class="bar"><span>WHOLESALE CATALOGUE</span><span>${E(mobile)}</span></div>
  </div>`;

  const introPage = `<div class="catt-em intro" style="${themeVars}">
    <span class="serif" style="font-size:9pt;letter-spacing:.2em;color:var(--red);font-weight:800">HAMARI KAHANI</span>
    <h2>${E(introTitle)}</h2>
    <div class="cols">
      <p>${E(introP1)}</p>
      <p>${E(introP2)}</p>
    </div>
    <div class="stat">
      <div><b>100%</b><span>KOTA DORIA WEAVE</span></div>
      <div><b>Har Hafte</b><span>NAYA MAAL</span></div>
      <div><b>Direct</b><span>FACTORY RATE</span></div>
    </div>
  </div>`;

  const prodList = items.length > 0 ? items : [{
    name: 'Kota Doria Saree',
    occ: 'Daily · Festive · Wedding',
    tags: ['Kota Doria', 'Khat Weave'],
    size: '6.5 Metre (5.5m Saree + Blouse)',
    material: 'Cotton-Silk Mix',
    finish: 'Traditional Khat Bunai',
    use: 'Daily aur Festive Wear',
    mrp: 4800,
    img: ''
  }];

  const productPages = prodList.map((p, i) => {
    const pName = E(p.name || p.title || 'Kota Doria Saree');
    const pOcc = E(p.occ || p.occasion || 'Daily · Festive · Wedding');
    const pTags = Array.isArray(p.tags) && p.tags.length > 0 ? p.tags : ['Kota Doria', 'Khat Weave'];
    const pSize = E(p.size || '6.5 Metre (5.5m Saree + Blouse)');
    const pMat = E(p.material || p.fabric || 'Cotton-Silk Mix');
    const pFin = E(p.finish || p.work || 'Traditional Khat Bunai');
    const pUse = E(p.use || 'Daily aur Festive Wear');
    const pPrice = p.price ? E(p.price) : (p.mrp ? '₹' + Number(p.mrp).toLocaleString('en-IN') : 'WhatsApp par');
    const imgs = getProdImgs(p, 5);
    const mainImg = imgs[0] || '';
    const cellStyle = img => img
      ? `background-image:url('${E(img)}');`
      : 'background-color:#f5eee2;';

    return `<div class="catt-em cp" style="${themeVars}">
      <div class="top">
        <div><div class="no">CATALOGUE ${String(i + 1).padStart(2, '0')} · KOTA DORIA</div><h2>${pName}</h2></div>
        <div class="occ">${pOcc}</div>
      </div>
      <div class="tags">${pTags.map(tag => `<span>${E(tag)}</span>`).join('')}</div>
      <div class="mosaic">
        <div class="m cover-cell" style="${cellStyle(mainImg)}"><span>${pName}</span></div>
        ${[1, 2, 3, 4].map(idx => `<div class="m" style="${cellStyle(imgs[idx] || mainImg)}"><span>View ${idx + 1}</span></div>`).join('')}
      </div>
      <div class="specs">
        <div><b>Size</b>${pSize}</div>
        <div><b>Material</b>${pMat}</div>
        <div><b>Finish</b>${pFin}</div>
        <div><b>Use</b>${pUse}</div>
      </div>
      <div class="rate"><span>MRP: <b>${pPrice}</b> · Rate ke liye WhatsApp karein</span><span>${E(mobile)}</span></div>
      <div class="ft"><span>${E(brand)} · ${E(district)}</span><span>${i + 3}</span></div>
    </div>`;
  });

  const closingPage = `<div class="catt-em close" style="${themeVars}">
    <h2>Order Aur Dukaan</h2>
    <div class="info">
      <b>WHATSAPP / CALL</b> ${E(mobile)}<br>
      <b>DUKAAN</b> ${E(addr)}<br>
      ${info.businessHours ? `<b>SAMAY</b> ${E(info.businessHours)}<br>` : ''}
      <b>ROZ NAYE DESIGNS</b> WhatsApp par sampark karein
    </div>
    <p class="q">${E(closeNote)}</p>
  </div>`;

  return [coverPage, introPage, ...productPages, closingPage];
}

function pageCount(t, ctx) {
  return render(t, ctx).length;
}

const KOTADORIA_TEMPLATES = { list: TEMPLATES, css: CSS, render, pageCount };
if (typeof window !== 'undefined') { window.KOTADORIA_TEMPLATES = KOTADORIA_TEMPLATES; }
export default KOTADORIA_TEMPLATES;
export { TEMPLATES, CSS, render, pageCount };
