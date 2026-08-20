/**
 * Initial Seed Data for SAB CHEMICALS (Siddiqui & Brothers Chemicals)
 */
const bcrypt = require('bcryptjs');

const initialAdmin = {
  name: 'SAB Admin',
  email: 'admin@sabchemicals.com',
  password: 'adminpassword123', // Default admin password
  role: 'admin'
};

const initialProducts = [
  {
    name: 'Harpic',
    slug: 'harpic',
    category: 'Toilet & Washroom',
    description: 'Thick liquid disinfectant toilet cleaner designed for 100% stain removal, germ killing, and deep bowl shine.',
    usage_instructions: 'Direct nozzle under rim, squeeze evenly, allow formula to act for 20 minutes, then brush & flush.',
    safety_info: 'Avoid contact with skin and eyes. Wear gloves during application. Keep out of reach of children.',
    image_url: '/images/products/harpic.png',
    is_featured: true,
    variants: [
      { size: '250 ML', price: 150, stock: 150, sku: 'SAB-HRP-250' },
      { size: '500 ML', price: 250, stock: 120, sku: 'SAB-HRP-500' },
      { size: '750 ML', price: 550, stock: 100, sku: 'SAB-HRP-750' },
      { size: '1000 ML', price: 700, stock: 80, sku: 'SAB-HRP-1000' }
    ]
  },
  {
    name: 'Washroom Cleaner',
    slug: 'washroom-cleaner',
    category: 'Toilet & Washroom',
    description: 'Heavy-duty washroom & tile surface cleaner engineered to dissolve limescale, soap scum, and tough grime.',
    usage_instructions: 'Dilute 50ml in 2 liters of water for regular floor wiping. Apply concentrated for tough tile stains.',
    safety_info: 'Store in cool ventilated place. Use protective gloves. Do not mix with acid solutions.',
    image_url: '/images/products/washroom-cleaner.png',
    is_featured: true,
    variants: [
      { size: '250 ML', price: 175, stock: 140, sku: 'SAB-WRC-250' },
      { size: '500 ML', price: 400, stock: 110, sku: 'SAB-WRC-500' }
    ]
  },
  {
    name: 'Sweep',
    slug: 'sweep',
    category: 'Surface & Floor',
    description: 'Multi-surface floor disinfectant cleaner leaving long-lasting fragrance and spotless hygienic floors.',
    usage_instructions: 'Add 1 capful to half a bucket of water. Wipe clean with mop. No rinsing required.',
    safety_info: 'For external surface cleaning only. Rinse thoroughly if exposed to eyes.',
    image_url: '/images/products/sweep.png',
    is_featured: true,
    variants: [
      { size: '600 ML', price: 80, stock: 200, sku: 'SAB-SWP-600' },
      { size: '1000 ML', price: 120, stock: 180, sku: 'SAB-SWP-1000' }
    ]
  },
  {
    name: 'Phynyle',
    slug: 'phynyle',
    category: 'Surface & Floor',
    description: 'Traditional commercial-grade concentrated black phynyle disinfectant for heavy sanitation and odor elimination.',
    usage_instructions: 'Dilute 1 part phynyle with 20 parts water. Ideal for drains, commercial floors, and outdoor corridors.',
    safety_info: 'Harmful if swallowed. Keep away from food products and pets.',
    image_url: '/images/products/phynyle.png',
    is_featured: true,
    variants: [
      { size: '3 Liter', price: 180, stock: 90, sku: 'SAB-PHN-3L' }
    ]
  },
  {
    name: 'Glass Cleaner',
    slug: 'glass-cleaner',
    category: 'Specialty Cleaning',
    description: 'Streak-free crystal clear glass cleaner formula with anti-dust shield for windows, mirrors, and glass tables.',
    usage_instructions: 'Spray fine mist onto glass surface and wipe immediately with clean dry micro-fiber cloth.',
    safety_info: 'Avoid spraying near direct eye contact. Do not inhale vapor excessively.',
    image_url: '/images/products/glass-cleaner.png',
    is_featured: false,
    variants: [
      { size: '500 ML', price: 250, stock: 130, sku: 'SAB-GLS-500' }
    ]
  },
  {
    name: 'Bleach',
    slug: 'bleach',
    category: 'Disinfectants',
    description: 'High-strength sodium hypochlorite whitening bleach for fabric whitening, surface sanitization, and germ eradication.',
    usage_instructions: 'Dilute 30ml in 5 liters of water for laundering white clothes or sanitizing hard non-porous surfaces.',
    safety_info: 'Strong oxidizing agent. Do not mix with ammonia or acidic liquids. Use chemical resistant gloves.',
    image_url: '/images/products/bleach.png',
    is_featured: false,
    variants: [
      { size: '250 ML', price: 250, stock: 100, sku: 'SAB-BLC-250' },
      { size: '500 ML', price: 350, stock: 90, sku: 'SAB-BLC-500' }
    ]
  },
  {
    name: 'Hand Wash',
    slug: 'hand-wash',
    category: 'Personal Hygiene',
    description: 'Antibacterial moisturizing liquid hand wash enriched with skin-soothing conditioners and fresh scent.',
    usage_instructions: 'Pump small amount onto wet hands, lather thoroughly for 20 seconds, and rinse with clean water.',
    safety_info: 'For external use only. Discontinue if skin irritation occurs.',
    image_url: '/images/products/hand-wash.png',
    is_featured: true,
    variants: [
      { size: '500 ML', price: 250, stock: 160, sku: 'SAB-HW-500' }
    ]
  },
  {
    name: 'Dishwash',
    slug: 'dishwash',
    category: 'Kitchen Cleaning',
    description: 'Grease-cutting concentrated dishwashing liquid gel that quickly breaks down stubborn oils and burnt residues.',
    usage_instructions: 'Dilute a spoon of gel in a bowl of water, apply with scrub sponge to utensils, then rinse.',
    safety_info: 'Avoid eye contact. Rinse hands after prolonged manual washing.',
    image_url: '/images/products/dishwash.png',
    is_featured: true,
    variants: [
      { size: '500 ML', price: 200, stock: 170, sku: 'SAB-DW-500' }
    ]
  },
  {
    name: 'Surface Cleaner',
    slug: 'surface-cleaner',
    category: 'Surface & Floor',
    description: 'All-purpose disinfectant surface cleaner formulation suitable for marble, granite, ceramic, and vinyl.',
    usage_instructions: 'Mix 1 capful per liter of water for routine surface wipe down. Apply undiluted for stubborn stains.',
    safety_info: 'Keep away from direct sunlight. Do not consume.',
    image_url: '/images/products/surface-cleaner.png',
    is_featured: false,
    variants: [
      { size: '500 ML', price: 350, stock: 120, sku: 'SAB-SRC-500' },
      { size: '1 Liter', price: 700, stock: 95, sku: 'SAB-SRC-1L' }
    ]
  },
  {
    name: 'Furniture Polish',
    slug: 'furniture-polish',
    category: 'Specialty Cleaning',
    description: 'Protective wood & furniture polish spray restoring natural wood luster while protecting against dust and moisture.',
    usage_instructions: 'Shake well before spray. Spray lightly 6-8 inches away onto soft cloth or surface, then buff softly.',
    safety_info: 'Flammable aerosol container. Do not pierce or expose to high temperatures above 50°C.',
    image_url: '/images/products/furniture-polish.png',
    is_featured: false,
    variants: [
      { size: '300 ML', price: 300, stock: 85, sku: 'SAB-FNP-300' }
    ]
  },
  {
    name: 'Insect Killer',
    slug: 'insect-killer',
    category: 'Specialty Cleaning',
    description: 'Fast-acting multi-insect aerosol spray providing instant knock-down effect against mosquitoes, flies, and roaches.',
    usage_instructions: 'Close windows & doors, spray into air for 4-5 seconds per average size room. Leave room closed for 15 min.',
    safety_info: 'Extremely flammable container under pressure. Do not spray near open flame. Keep away from children.',
    image_url: '/images/products/insect-killer.png',
    is_featured: false,
    variants: [
      { size: '400 ML', price: 300, stock: 110, sku: 'SAB-INK-400' }
    ]
  }
];

module.exports = { initialAdmin, initialProducts };
