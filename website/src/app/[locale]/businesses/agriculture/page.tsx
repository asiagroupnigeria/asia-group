import React from 'react';
import Link from 'next/link';
import { LocationsGrid } from '@/components/operations/LocationsGrid';
import { locations } from '@/data/locations';

export const metadata = {
  title: 'Asia Agricultural Products & Multi-Trade | Asia Group of Companies',
  description: 'Official subsidiary profile for Asia Agricultural Products and Multi Trade Company Ltd. (RC: 7888549). Sourcing, processing, and export of agro-commodities, solid minerals, livestock, and industrial supplies to Saudi Arabia and global markets.',
};

export default function AgriculturePage() {
  const subsidiaryLocations = locations.filter(loc => loc.subsidiaryId === 'agriculture');

  const products = [
    {
      name: 'Hibiscus Flower (Roselle)',
      packaging: '25kg Woven Bags',
      description: 'Hand-picked, dried, and cleaned premium red calyces meeting stringent international food and beverage export standards. High demand across Saudi Arabia, Europe, and the Americas.',
      icon: 'ri-plant-line',
      tag: 'Export Ready'
    },
    {
      name: 'Sesame Seeds (Beniseed)',
      packaging: '50kg Standard Bags',
      description: 'High-purity natural white and brown sesame seeds with high oil content. Aggregated directly from verified farming clusters and cleaned for direct food processing and oil extraction.',
      icon: 'ri-seedling-line',
      tag: 'Food Grade'
    },
    {
      name: 'Soybeans',
      packaging: '50kg Export Sacks',
      description: 'High-protein, thoroughly cleaned Nigerian soybeans suitable for vegetable oil milling, human consumption, poultry feed, and bulk agro-industrial processing.',
      icon: 'ri-contrast-drop-2-line',
      tag: 'Agro Industrial'
    },
    {
      name: 'Baobab Powder',
      packaging: '40kg Bags',
      description: 'Nutrient-rich, natural wild-harvested baobab fruit powder prepared for beverage manufacturers, health food brands, and pharmaceutical buyers across the Middle East.',
      icon: 'ri-leaf-line',
      tag: 'Organic'
    },
    {
      name: 'Cashew Nuts',
      packaging: 'Bulk Export Standard',
      description: 'Carefully sorted raw and shelled cashew nuts with high nut counts and exceptional kernel outturn ratio, ready for immediate confectionery and snacking use.',
      icon: 'ri-cake-3-line',
      tag: 'Premium'
    },
    {
      name: 'Coal & Solid Minerals',
      packaging: 'Containerized Bulk',
      description: 'High-calorific value thermal coal and industrial solid minerals sourced legally from licensed concessions for international manufacturing and energy utilities.',
      icon: 'ri-copper-diamond-line',
      tag: 'Mineral Concession'
    }
  ];

  const pillars = [
    {
      num: '01',
      title: 'Agriculture & Agro-Commodities',
      desc: 'Large-scale aggregation, cleaning, quality inspection, and marketing of agricultural staples including Hibiscus, Sesame, Ginger, Soybeans, Cashew Nuts, Sorghum, Millet, and Cassava.'
    },
    {
      num: '02',
      title: 'Mining & Solid Minerals',
      desc: 'Concession exploration, aggregation, and trading of mineral resources such as coal and solid minerals under strict regulatory compliance and sustainable extraction standards.'
    },
    {
      num: '03',
      title: 'Industrial Value Addition',
      desc: 'Transforming raw materials into semi-finished and finished commodities through agro-processing, modern cleaning and weighing lines, soap/detergent manufacturing, and machinery supply.'
    },
    {
      num: '04',
      title: 'Livestock & Cold Chain',
      desc: 'Export-grade Red Goat, sheep, and ram tailored for Saudi Arabia and Gulf markets during Hajj season, backed by a modern abattoir with 4-week refrigerated cold-storage preservation.'
    },
    {
      num: '05',
      title: 'Global Import & Export',
      desc: 'Streamlined trade logistics operating with 18-tonne ocean freight containers (4-week transit) and 10-tonne weekly air cargo routes, governed by secure Letter of Credit settlement.'
    }
  ];

  const leadershipTeam = [
    {
      name: 'Alh. Sani Isa Abubakar',
      role: 'Chairman & Chief Executive Officer',
      image: '/media/asia-agri/page_3_img_6_94.jpeg',
      desc: 'Visionary founder and Group Chairman driving the diversification of Asia Group into African agricultural wealth and transcontinental trade.'
    },
    {
      name: 'Alh. Abba Isa Abubakar',
      role: 'Managing Director (MD)',
      image: '/media/asia-agri/alh-abba-isa-abubakar-md.jpg',
      desc: 'Oversees operational execution, commodity supply contracts, processing plants, and international multi-trade ventures.'
    },
    {
      name: 'Alh. Abdullahi Sani Maikano',
      role: 'General Manager (GM)',
      image: '/media/asia-agri/alh-abdullahi-sani-maikano-gm.jpg',
      desc: 'Leads commercial development, bilateral diplomatic trade missions, and partnership channels across the Middle East and Africa.'
    },
    {
      name: 'Barrister Musbahu Ayuba',
      role: 'Legal Adviser',
      image: '/media/asia-agri/barrister-musbahu-ayuba-legal.jpg',
      desc: 'Manages statutory compliance, export licensing, concession rights, and transcontinental trade contract governance.'
    }
  ];

  const certifications = [
    { name: 'CAC Nigeria', note: 'RC: 7888549 Incorporated' },
    { name: 'NEPC', note: 'Nigerian Export Promotion Council' },
    { name: 'NEPZA', note: 'Export Processing Zones Authority' },
    { name: 'Ministry of Mines', note: 'Solid Minerals Trading Permit' },
    { name: 'NACCIMA', note: 'Chamber of Commerce & Industry' },
    { name: 'SON', note: 'Standards Organisation of Nigeria' },
    { name: 'NAFDAC', note: 'Food & Safety Quality Control' },
    { name: 'NAQS', note: 'Nigeria Agricultural Quarantine Service' },
    { name: 'Nigeria-Saudi Chamber', note: 'Accredited Bilateral Trade Member' }
  ];

  return (
    <div className="agriculture-page">
      <style dangerouslySetInnerHTML={{
        __html: `
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { font-family: var(--font-body); background: var(--bg-main); color: var(--text-main); overflow-x: hidden; }

  nav {
    position: fixed; top: 0; left: 0; right: 0; height: 80px;
    background: rgba(255,255,255,0.95); backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(0,0,0,0.06);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 60px; z-index: 1000;
  }
  .footer-new__nav { position: static; top: auto; left: auto; right: auto; height: auto; background: none; backdrop-filter: none; border-bottom: none; padding: 0; z-index: auto; flex-wrap: wrap; gap: 24px; }
  .nav-back {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--font-condensed); font-size: 12px; font-weight: 600;
    letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-muted);
    text-decoration: none; transition: color 0.2s;
  }
  .nav-back:hover { color: var(--text-main); }
  .nav-logo {
    display: flex; align-items: center; gap: 12px; text-decoration: none;
    font-family: var(--font-condensed); font-size: 17px; font-weight: 700;
    letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-main);
  }
  .nav-logo img { height: 40px; }
  .nav-cta {
    font-family: var(--font-condensed); font-size: 12px; font-weight: 600;
    letter-spacing: 0.15em; text-transform: uppercase; color: var(--white);
    background: var(--green); padding: 10px 24px; text-decoration: none;
  }

  /* HERO */
  .sub-hero {
    padding-top: 80px; min-height: 75vh; position: relative;
    display: flex; align-items: flex-end; overflow: hidden;
  }
  .sub-hero-bg {
    position: absolute; inset: 0;
    background-image: url('/media/asia-operation-cards/asia-agri.jpg');
    background-size: cover; background-position: center;
    filter: brightness(0.42);
  }
  .sub-hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.45) 60%, transparent 100%);
  }
  .sub-hero-content {
    position: relative; z-index: 2; padding: 80px 60px;
    max-width: 1300px; margin: 0 auto; width: 100%;
  }
  .sub-breadcrumb {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--font-condensed); font-size: 11px; font-weight: 600;
    letter-spacing: 0.2em; text-transform: uppercase; color: var(--white);
    margin-bottom: 24px; text-shadow: 0 2px 8px rgba(0,0,0,0.8);
  }
  .sub-breadcrumb a { color: var(--white); text-decoration: none; }
  .sub-hero-title {
    font-family: var(--font-display); font-size: clamp(40px, 5.5vw, 76px);
    font-weight: 800; line-height: 1.05; color: var(--white); max-width: 850px;
    text-shadow: 0 4px 20px rgba(0,0,0,0.8);
    text-transform: uppercase;
  }
  .sub-hero-title em { font-style: italic; color: #81C784; }
  .sub-hero-desc {
    font-size: 17px; font-weight: 300; line-height: 1.85;
    color: rgba(255,255,255,0.85); max-width: 680px; margin-top: 24px;
    text-shadow: 0 2px 12px rgba(0,0,0,0.85);
  }
  .hero-chips {
    display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px;
  }
  .hero-chip {
    background: rgba(255,255,255,0.08); backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.2);
    padding: 8px 16px; border-radius: 4px;
    color: #FFFFFF; font-family: var(--font-condensed);
    font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
  }
  .hero-chip strong { color: #81C784; margin-right: 6px; }

  /* GENERAL SECTIONS */
  .section-tag {
    font-family: var(--font-condensed); font-size: 11px; font-weight: 600;
    letter-spacing: 0.3em; text-transform: uppercase; color: var(--text-muted);
    display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
  }
  .section-tag::before { content:''; display:block; width:30px; height:1px; background: var(--text-muted); }
  .section-title {
    font-family: var(--font-display); font-size: clamp(32px, 4vw, 52px);
    font-weight: 800; line-height: 1.1; color: var(--text-main); margin-bottom: 24px;
    text-transform: uppercase;
  }
  .section-title em { font-style: italic; color: var(--text-muted); }

  /* OVERVIEW */
  .overview-section { padding: 120px 60px; background: var(--bg-card); }
  .overview-inner { max-width: 1300px; margin: 0 auto; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 70px; align-items: center; }
  .overview-text { font-size: 15px; font-weight: 300; line-height: 1.85; color: rgba(0,0,0,0.6); }
  .overview-text p + p { margin-top: 18px; }
  .values-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }
  .value-box { background: var(--bg-main); border: 1px solid var(--border-color); padding: 18px 20px; border-radius: 4px; }
  .value-box h4 { font-family: var(--font-condensed); font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--green); margin-bottom: 6px; }
  .value-box p { font-size: 12px; line-height: 1.6; color: var(--text-muted); }

  .overview-card-visual {
    background: var(--bg-main); border: 1px solid var(--border-color);
    padding: 36px; border-radius: 6px; box-shadow: 0 16px 36px rgba(0,0,0,0.06);
    display: flex; flex-direction: column; align-items: center; text-align: center;
  }
  .overview-logo { max-width: 260px; height: auto; margin-bottom: 24px; }
  .overview-reg-badge {
    background: #0E3A26; color: #FFFFFF; font-family: var(--font-condensed);
    font-size: 13px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    padding: 8px 20px; border-radius: 30px; margin-bottom: 20px; display: inline-block;
  }

  /* PILLARS */
  .pillars-section { padding: 120px 60px; background: var(--bg-main); }
  .pillars-inner { max-width: 1300px; margin: 0 auto; }
  .pillars-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; margin-top: 50px; }
  .pillar-card {
    background: var(--bg-card); border: 1px solid var(--border-color);
    padding: 36px 28px; position: relative; overflow: hidden;
    transition: all 0.3s ease; display: flex; flex-direction: column;
  }
  .pillar-card:hover {
    transform: translateY(-4px); box-shadow: 0 14px 32px rgba(0,0,0,0.1);
    border-color: rgba(76, 175, 80, 0.4);
  }
  .pillar-card::before {
    content:''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: #4CAF50; transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease;
  }
  .pillar-card:hover::before { transform: scaleX(1); }
  .pillar-num { font-family: var(--font-condensed); font-size: 28px; font-weight: 800; color: #4CAF50; margin-bottom: 16px; }
  .pillar-title { font-family: var(--font-condensed); font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; color: var(--text-main); }
  .pillar-desc { font-size: 13px; line-height: 1.7; color: var(--text-muted); font-weight: 300; }

  /* PRODUCTS GRID */
  .products-section { padding: 120px 60px; background: var(--bg-card); }
  .products-inner { max-width: 1300px; margin: 0 auto; }
  .products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 50px; }
  .product-item {
    background: var(--bg-main); border: 1px solid var(--border-color);
    padding: 36px 30px; display: flex; flex-direction: column;
    transition: all 0.3s ease; position: relative;
  }
  .product-item:hover {
    transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.08);
    border-color: rgba(76, 175, 80, 0.35);
  }
  .product-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .product-icon-wrap { font-size: 28px; color: #4CAF50; }
  .product-tag {
    font-family: var(--font-condensed); font-size: 10px; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase; background: rgba(76, 175, 80, 0.12);
    color: #2E7D32; padding: 4px 10px; border-radius: 2px;
  }
  .product-name { font-family: var(--font-condensed); font-size: 20px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-main); margin-bottom: 8px; }
  .product-pack { font-family: var(--font-body); font-size: 13px; font-weight: 600; color: #4CAF50; margin-bottom: 14px; }
  .product-desc { font-size: 13px; line-height: 1.7; color: var(--text-muted); font-weight: 300; flex-grow: 1; }

  /* LOGISTICS & FREIGHT */
  .logistics-section { padding: 120px 60px; background: #0E3A26; color: #FFFFFF; position: relative; overflow: hidden; }
  .logistics-inner { max-width: 1300px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: center; }
  .logistics-content h2 { font-family: var(--font-display); font-size: clamp(32px, 4vw, 52px); font-weight: 800; text-transform: uppercase; line-height: 1.1; margin-bottom: 24px; color: #FFFFFF; }
  .logistics-content h2 em { font-style: italic; color: #81C784; }
  .logistics-content p { font-size: 15px; font-weight: 300; line-height: 1.85; color: rgba(255,255,255,0.75); }
  .freight-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 36px; }
  .freight-card { background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.15); padding: 28px 24px; border-radius: 4px; }
  .freight-card h3 { font-family: var(--font-condensed); font-size: 16px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #81C784; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
  .freight-stat { font-family: var(--font-display); font-size: 32px; font-weight: 800; color: #FFFFFF; line-height: 1; margin-bottom: 6px; }
  .freight-note { font-size: 12px; color: rgba(255,255,255,0.65); line-height: 1.5; }
  .logistics-visual { position: relative; border-radius: 6px; overflow: hidden; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 20px 40px rgba(0,0,0,0.35); }
  .logistics-visual img { width: 100%; height: auto; display: block; }

  /* DIPLOMATIC & BILATERAL */
  .bilateral-section { padding: 120px 60px; background: var(--bg-main); }
  .bilateral-inner { max-width: 1300px; margin: 0 auto; }
  .gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 50px; }
  .gallery-item {
    background: var(--bg-card); border: 1px solid var(--border-color);
    overflow: hidden; border-radius: 4px; display: flex; flex-direction: column;
  }
  .gallery-item img { width: 100%; aspect-ratio: 16/10; object-fit: cover; display: block; }
  .gallery-caption { padding: 20px; font-size: 13px; line-height: 1.6; color: var(--text-muted); font-weight: 400; flex-grow: 1; }
  .gallery-caption strong { display: block; font-family: var(--font-condensed); font-size: 14px; text-transform: uppercase; color: var(--text-main); margin-bottom: 6px; }

  /* LEADERSHIP */
  .leadership-section { padding: 120px 60px; background: var(--bg-card); }
  .leadership-inner { max-width: 1300px; margin: 0 auto; }
  .exec-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 50px; }
  .exec-card {
    background: var(--bg-main); border: 1px solid var(--border-color);
    border-radius: 4px; overflow: hidden; text-align: center;
    padding: 36px 24px 28px; display: flex; flex-direction: column; align-items: center;
    transition: transform 0.3s ease;
  }
  .exec-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(0,0,0,0.08); }
  .exec-avatar {
    width: 120px; height: 120px; border-radius: 50%;
    object-fit: cover; margin-bottom: 20px; border: 3px solid #81C784;
    background: #E8F5E9;
  }
  .exec-name { font-family: var(--font-condensed); font-size: 17px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-main); margin-bottom: 6px; }
  .exec-role { font-family: var(--font-condensed); font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--green); letter-spacing: 0.1em; margin-bottom: 14px; }
  .exec-desc { font-size: 12px; line-height: 1.65; color: var(--text-muted); font-weight: 300; }

  /* CERTIFICATIONS */
  .cert-section { padding: 100px 60px; background: var(--bg-main); border-top: 1px solid var(--border-color); }
  .cert-inner { max-width: 1300px; margin: 0 auto; }
  .cert-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px; }
  .cert-card { background: var(--bg-card); border: 1px solid var(--border-color); padding: 20px 24px; display: flex; align-items: center; gap: 16px; border-radius: 4px; }
  .cert-icon { font-size: 24px; color: var(--green); }
  .cert-name { font-family: var(--font-condensed); font-size: 15px; font-weight: 700; text-transform: uppercase; color: var(--text-main); }
  .cert-note { font-size: 12px; color: var(--text-muted); }

  /* CTA */
  .cta-band { padding: 100px 60px; background: var(--bg-card); border-top: 1px solid var(--border-color); }
  .cta-band-inner { max-width: 1300px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
  .cta-band h2 { font-family: var(--font-display); font-size: clamp(32px, 4vw, 52px); font-weight: 800; color: var(--text-main); text-transform: uppercase; }
  .btn-primary {
    font-family: var(--font-condensed); font-size: 13px; font-weight: 600;
    letter-spacing: 0.15em; text-transform: uppercase; color: #FFFFFF;
    background: var(--green); padding: 18px 48px; text-decoration: none;
    display: inline-block; white-space: nowrap; transition: background 0.2s;
  }
  .btn-primary:hover { background: #0E3A26; }

  @media(max-width: 1024px) {
    .products-grid, .gallery-grid, .exec-grid { grid-template-columns: repeat(2, 1fr); }
    .cert-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media(max-width: 768px) {
    nav, .sub-hero-content, .overview-section, .pillars-section, .products-section, .logistics-section, .bilateral-section, .leadership-section, .cert-section, .cta-band { padding-left: 24px; padding-right: 24px; }
    .overview-inner, .logistics-inner { grid-template-columns: 1fr; gap: 40px; }
    .products-grid, .gallery-grid, .exec-grid, .freight-cards, .values-grid, .cert-grid { grid-template-columns: 1fr; }
  }
        `
      }} />

      {/* TOP NAVIGATION BAR */}
      <nav>
        <Link href="/businesses" className="nav-back">
          <i className="ri-arrow-left-line"></i> All Subsidiaries
        </Link>
        <Link href="/" className="nav-logo">
          <img src="/logo.jpg" alt="Asia Group" />
        </Link>
        <Link href="/contact" className="nav-cta">
          Trade Inquiry
        </Link>
      </nav>

      {/* HERO SECTION */}
      <section className="sub-hero">
        <div className="sub-hero-bg" />
        <div className="sub-hero-overlay" />
        <div className="sub-hero-content">
          <div className="sub-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/businesses">Subsidiaries</Link> <span>/</span> Asia Agricultural Products
          </div>
          <h1 className="sub-hero-title">
            Asia Agricultural Products<br />
            <em>& Multi-Trade</em>
          </h1>
          <p className="sub-hero-desc">
            The agricultural, solid minerals, and international commodity trading arm of Asia Group of Companies. We connect Africa&apos;s rich harvests, livestock, and natural resources directly to demanding international markets across Saudi Arabia, the Middle East, and beyond.
          </p>
          <div className="hero-chips">
            <div className="hero-chip"><strong>RC:</strong> 7888549</div>
            <div className="hero-chip"><strong>Ocean Freight:</strong> 18t / Container (4-Week Transit)</div>
            <div className="hero-chip"><strong>Air Cargo:</strong> 10t Weekly Capacity</div>
            <div className="hero-chip"><strong>Target Market:</strong> Saudi Arabia & Middle East</div>
          </div>
        </div>
      </section>

      {/* CORPORATE OVERVIEW */}
      <section className="overview-section">
        <div className="overview-inner">
          <div className="overview-left">
            <div className="section-tag">Corporate Profile</div>
            <h2 className="section-title">
              Bridging African Wealth<br /><em>To Global Markets</em>
            </h2>
            <div className="overview-text">
              <p>
                <strong>Asia Agricultural Products and Multi Trade Company Limited (RC: 7888549)</strong> is a key founding subsidiary of Asia Group of Companies. Established to strategically expand the Group&apos;s operations into agriculture, solid minerals, industrial production, livestock, and transcontinental trade, the company operates as a vital supply chain link connecting African producers to global off-takers.
              </p>
              <p>
                Headquartered in Kano, Nigeria, the commercial heart of Northern West Africa, the company leverages centuries of regional commerce tradition paired with modern logistics, rigorous laboratory quality testing, and international financial settlement systems including Letters of Credit (LC) and verified Bills of Lading.
              </p>
            </div>

            <div className="values-grid">
              <div className="value-box">
                <h4>Integrity</h4>
                <p>Conducting business with total transparency, honesty, and reliable execution.</p>
              </div>
              <div className="value-box">
                <h4>Excellence</h4>
                <p>Pursuing top product grading, standardized weighing, and pure commodities.</p>
              </div>
              <div className="value-box">
                <h4>Partnership</h4>
                <p>Building long-term supply relationships with farmers, traders, and foreign buyers.</p>
              </div>
              <div className="value-box">
                <h4>Sustainability</h4>
                <p>Supporting ethical agriculture, responsible mining, and fair regional commerce.</p>
              </div>
            </div>
          </div>

          <div className="overview-right">
            <div className="overview-card-visual">
              <img 
                src="/media/asia-agri/asia-agri-logo.png" 
                alt="Asia Agricultural Products and Multi Trade Company Ltd Logo" 
                className="overview-logo"
              />
              <span className="overview-reg-badge">CAC Registered: RC 7888549</span>
              <p style={{ fontSize: '13px', lineHeight: '1.7', color: 'var(--text-muted)' }}>
                Authorised multi-sector trade corporation licensed for commodity export, solid mineral aggregation, and agricultural value addition across the Federal Republic of Nigeria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE STRATEGIC PILLARS */}
      <section className="pillars-section">
        <div className="pillars-inner">
          <div className="section-tag">Business Architecture</div>
          <h2 className="section-title">
            Five Strategic Sectors<br /><em>Of Operational Excellence</em>
          </h2>
          <div className="pillars-grid">
            {pillars.map((p, idx) => (
              <div key={idx} className="pillar-card">
                <div className="pillar-num">{p.num}</div>
                <div className="pillar-title">{p.title}</div>
                <div className="pillar-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMODITIES & EXPORT SPECIFICATIONS */}
      <section className="products-section">
        <div className="products-inner">
          <div className="section-tag">Export Portfolio</div>
          <h2 className="section-title">
            Standardized Commodities<br /><em>Packaged For Export</em>
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '650px', marginBottom: '10px' }}>
            We package and weigh goods with strict precision to meet international customs, phytosanitary requirements, and buyer specifications.
          </p>

          <div className="products-grid">
            {products.map((prod, idx) => (
              <div key={idx} className="product-item">
                <div className="product-head">
                  <div className="product-icon-wrap">
                    <i className={prod.icon}></i>
                  </div>
                  <span className="product-tag">{prod.tag}</span>
                </div>
                <div className="product-name">{prod.name}</div>
                <div className="product-pack">{prod.packaging}</div>
                <div className="product-desc">{prod.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOGISTICS, AIR CARGO & SHIPPING */}
      <section className="logistics-section">
        <div className="logistics-inner">
          <div className="logistics-content">
            <div className="section-tag" style={{ color: '#A5D6A7' }}>Global Supply Chain</div>
            <h2>
              Integrated Logistics<br /><em>Air & Ocean Cargo</em>
            </h2>
            <p>
              To maintain dependable supply chains for international clients, Asia Agricultural Products operates a twin-mode shipping pipeline ensuring timely delivery for both fresh and dry commodities.
            </p>

            <div className="freight-cards">
              <div className="freight-card">
                <h3><i className="ri-ship-line"></i> Ocean Freight</h3>
                <div className="freight-stat">18t</div>
                <div className="freight-note">Per Container · 4-Week Delivery to Middle East and International Ports</div>
              </div>
              <div className="freight-card">
                <h3><i className="ri-flight-takeoff-line"></i> Air Cargo</h3>
                <div className="freight-stat">10t</div>
                <div className="freight-note">Weekly Express Freight for High-Priority Orders and Perishable Goods</div>
              </div>
            </div>

            <div style={{ marginTop: '30px', fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.7' }}>
              <strong>Commercial Settlement Framework:</strong> All international trade is supported by formal banking channels. Buyers provide Letters of Credit (LC) through accredited financial institutions, against which verified shipping documents (Bill of Lading) and inspection certificates are issued before final settlement.
            </div>
          </div>

          <div className="logistics-visual">
            <img 
              src="/media/asia-agri/cargo-shipping-hero.jpg" 
              alt="Cargo container shipping and air transport logistics" 
            />
          </div>
        </div>
      </section>

      {/* SAUDI-NIGERIA BILATERAL DIPLOMATIC TRADE */}
      <section className="bilateral-section">
        <div className="bilateral-inner">
          <div className="section-tag">International Relations</div>
          <h2 className="section-title">
            Strengthening Bilateral Ties<br /><em>With Saudi Arabia</em>
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '750px' }}>
            Asia Agricultural Products actively participates in high-level governmental and diplomatic forums, fostering trade corridors between the Federal Republic of Nigeria and the Kingdom of Saudi Arabia.
          </p>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img 
                src="/media/asia-agri/saudi-minister-kyari-alfadley.jpg" 
                alt="Nigeria Minister Sen. Abubakar Kyari with Saudi Minister Engr. Abdulrahman Abdulmohsen Alfadley" 
              />
              <div className="gallery-caption">
                <strong>Ministerial Delegation</strong>
                Senator Abubakar Kyari, Minister of Agriculture & Food Security, hosting Saudi Minister of Environment, Water and Agriculture Engr. Abdulrahman Abdulmohsen Alfadley in Abuja.
              </div>
            </div>

            <div className="gallery-item">
              <img 
                src="/media/asia-agri/saudi-minister-alfadley-gm-abdullahi.jpg" 
                alt="GM Alhaji Abdullahi Sani discussing with Saudi Minister" 
              />
              <div className="gallery-caption">
                <strong>High-Level Dialogue</strong>
                General Manager of Asia Agricultural Products, Alhaji Abdullahi Sani Maikano, in direct consultation with Saudi Minister Engr. Abdulrahman Abdulmohsen Alfadley during the Abuja trade summit.
              </div>
            </div>

            <div className="gallery-item">
              <img 
                src="/media/asia-agri/chamber-president-engr-ibrahim-gm-abdullahi.jpg" 
                alt="GM Alhaji Abdullahi Sani presenting profile to President of Nigeria-Saudi Chamber of Commerce" 
              />
              <div className="gallery-caption">
                <strong>Chamber of Commerce Partnership</strong>
                Alhaji Abdullahi Sani Maikano presenting the Asia Group corporate profile to Engr. Ibrahim Usman, President of the Nigeria-Saudi Chamber of Commerce, Industry, Mines and Agriculture.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE LEADERSHIP */}
      <section className="leadership-section">
        <div className="leadership-inner">
          <div className="section-tag">Executive Leadership</div>
          <h2 className="section-title">
            Experienced Governance<br /><em>Leading Expansion</em>
          </h2>

          <div className="exec-grid">
            {leadershipTeam.map((leader, idx) => (
              <div key={idx} className="exec-card">
                <img src={leader.image} alt={leader.name} className="exec-avatar" />
                <div className="exec-name">{leader.name}</div>
                <div className="exec-role">{leader.role}</div>
                <div className="exec-desc">{leader.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGULATORY LICENSES & ACCREDITATIONS */}
      <section className="cert-section">
        <div className="cert-inner">
          <div className="section-tag">Compliance & Standardization</div>
          <h2 className="section-title">
            Registered & Licensed<br /><em>Regulatory Authorities</em>
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '650px' }}>
            We adhere to rigorous legal, phytosanitary, and quality assurance frameworks governed by the following regulatory bodies:
          </p>

          <div className="cert-grid">
            {certifications.map((c, idx) => (
              <div key={idx} className="cert-card">
                <div className="cert-icon"><i className="ri-shield-check-line"></i></div>
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-note">{c.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS & OPERATIONS HUBS */}
      <section className="locations-section" style={{ padding: '120px 60px', background: 'var(--bg-main)' }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
          <div className="section-tag">Operational Presence</div>
          <h2 className="section-title">
            Head Office & Trade Hub
          </h2>
          <LocationsGrid locations={subsidiaryLocations} />
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <h2>Partner With Asia Agricultural Products</h2>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginTop: '8px' }}>
              Inquire about bulk export contracts, commodity aggregation, or international supply partnerships.
            </p>
          </div>
          <Link href="/contact" className="btn-primary">
            Initiate Trade Inquiry →
          </Link>
        </div>
      </section>
    </div>
  );
}
