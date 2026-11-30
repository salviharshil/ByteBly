import { ASSETS } from '../constants/assets'
import { ProjectData } from '../components/projects/ProjectDetails'
import sanderiHeroImage from '../assets/sanderi-hero.png'
import sanderiTradeImage from '../assets/sanderi-trade.png'
import sanderiProductsImage from '../assets/sanderi-products.png'
import sanderiCategoriesImage from '../assets/sanderi-categories.png'
import sanderiFooterImage from '../assets/sanderi-footer.png'
import gajanandHeroImage from '../assets/gajanand-hero.png'
import gajanandProductsImage from '../assets/gajanand-products.png'
import gajanandProcessImage from '../assets/gajanand-process.png'
import gajanandFooterImage from '../assets/gajanand-footer.png'

export const PROJECTS_DATA: Record<string, ProjectData> = {
  'Gajanand Packaging Solutions': {
    id: 'gajanand-packaging-solutions',
    title: 'Gajanand Packaging Solutions',
    category: 'Industrial Machinery & Packaging Platform',
    date: 'October 2026',
    image: gajanandHeroImage,
    gallery: [
      gajanandHeroImage,
      gajanandProductsImage,
      gajanandProcessImage,
      gajanandFooterImage,
    ],
    client: 'Gajanand Packaging Solutions (Rajkot, Gujarat)',
    duration: '15 Days',
    role: 'B2B Catalog Architecture, UI/UX Engineering, WhatsApp Lead Automation, Technical SEO',
    website: 'https://www.gajanandpakagingsolution.com/',
    summary: 'A high-converting B2B industrial machinery catalog and quotation platform designed for Rajkot’s leading packaging machine manufacturer—showcasing strapping, shrink tunnel, vacuum sealing, and band sealer machines with real-time WhatsApp inquiry capture.',
    challenge: 'Gajanand Packaging Solutions manufactures a wide spectrum of industrial packaging machines with dozens of specific models (11+ strapping models, 8+ vacuum sealers, 6+ shrink tunnels). Prospective factory buyers and industrial procurement teams struggled to compare technical capacities and find the right machinery through traditional static catalogs.',
    solution: 'Bytebly engineered a responsive, high-speed digital machinery showroom featuring category-level model comparison tables, a transparent 5-step working process (Inquiry -> Consultation -> Machine Selection -> Delivery & Installation -> After Sales Support), and persistent WhatsApp and call triggers for immediate engineer consultation.',
    results: [
      { value: '45+', label: 'Machinery Models Cataloged Online' },
      { value: '+210%', label: 'Inbound WhatsApp Buyer Enquiries' },
      { value: '4.9/5', label: 'Client & Dealer Trust Rating' },
    ],
    quote: {
      text: 'The digital catalog Bytebly created for us completely streamlined our sales pipeline. Industrial buyers can instantly see the exact machine models they need and connect directly with our engineers via WhatsApp.',
      author: 'Gajanand Packaging Solutions Management',
      title: 'Managing Director, Gajanand Packaging Solutions',
    },
    features: [
      'Industrial Machine Catalog (Strapping, Shrink Tunnels, Vacuum Packing, Band Sealers)',
      'Instant WhatsApp & Call Now Lead Generation Triggers',
      '5-Stage Interactive Working Process Flowchart',
      'Comprehensive Technical Model Specifications & Capacity Guides',
      'Mobile-Optimized Responsive Experience for Factory Floor Buyers',
      'Localized Rajkot & Pan-India Industrial Machinery SEO',
    ],
  },
  'Sanderi Exporters': {
    id: 'sanderi-exporters',
    title: 'Sanderi Exporters',
    category: 'Agricultural Export & Global Trade Platform',
    date: 'September 2026',
    image: sanderiHeroImage,
    gallery: [
      sanderiTradeImage,
      sanderiProductsImage,
      sanderiCategoriesImage,
      sanderiFooterImage,
    ],
    client: 'Sanderi Exporters',
    duration: '21 Days',
    role: 'Full-Stack Development, UI/UX Architecture, Global Trade Desk, SEO',
    website: 'https://sanderiexporters.com/',
    summary: 'A high-performance digital export platform built for Sanderi Exporters to connect international buyers across 40+ countries with premium Indian agricultural commodities—spanning rice, spices, oil seeds, peanuts, pulses, and fresh produce.',
    challenge: 'Sanderi Exporters supplies international commodity buyers across the Middle East, Southeast Asia, Europe, and the Americas. Their international communication previously relied on static PDF catalogs and slow correspondence, leading to elongated quotation cycles and difficulty demonstrating verified sourcing capability to new foreign importers.',
    solution: 'Bytebly engineered an intuitive, international-ready web architecture featuring a "Moving Export Desk" for product categories, direct WhatsApp trade enquiry buttons on every product card, transparent export packaging specs (bulk and private label), and clear company credentials (1,120+ shipments, 40+ countries served, established since 2010).',
    results: [
      { value: '40+', label: 'Global Trade Countries Reached' },
      { value: '1,120+', label: 'Verified Trade Shipments' },
      { value: '3.8x', label: 'Inbound Quote Request Conversion' },
    ],
    quote: {
      text: 'Bytebly understood the nuances of international commodity trading. The website immediately established credibility with foreign importers and streamlined our product inquiries tenfold.',
      author: 'Sanderi Exporters Management',
      title: 'Managing Director, Sanderi Exporters',
    },
    features: [
      'Interactive Product Desk (Rice, Spices, Peanuts, Sesame, Pulses)',
      'One-Click WhatsApp Trader Direct Connect',
      'Bulk & Private Label Packaging Specifications',
      'Sub-Second Global Edge Load Speeds',
      'Complete Responsive Layout & Mobile Trade Desk',
      'SEO Optimization for Agricultural Export Keywords',
    ],
  },
}

// Aliases for alternate project card labels
PROJECTS_DATA['WebSite Development'] = PROJECTS_DATA['Market Branding']
