import React from 'react';

/**
 * ProductImage component renders custom vector product bottle visuals
 * matching SAB CHEMICALS product lines with exact color coding.
 */
export default function ProductImage({ slug, name, category, className = "h-48 w-full" }) {
  // Determine color themes based on product
  let bgGradient = ['#1E3A8A', '#0B192C'];
  let bottleColor = '#2563EB';
  let capColor = '#DC2626';
  let liquidColor = 'rgba(255,255,255,0.85)';
  let accentColor = '#DC2626';
  let iconSymbol = 'chemical';

  switch (slug) {
    case 'harpic':
      bgGradient = ['#0F172A', '#1E3A8A'];
      bottleColor = '#1E40AF';
      capColor = '#DC2626';
      liquidColor = '#3B82F6';
      accentColor = '#EF4444';
      iconSymbol = 'toilet';
      break;
    case 'washroom-cleaner':
      bgGradient = ['#0284C7', '#0F172A'];
      bottleColor = '#0284C7';
      capColor = '#DC2626';
      liquidColor = '#38BDF8';
      iconSymbol = 'sparkles';
      break;
    case 'sweep':
      bgGradient = ['#065F46', '#064E3B'];
      bottleColor = '#10B981';
      capColor = '#047857';
      liquidColor = '#34D399';
      iconSymbol = 'floor';
      break;
    case 'phynyle':
      bgGradient = ['#1F2937', '#111827'];
      bottleColor = '#374151';
      capColor = '#DC2626';
      liquidColor = '#4B5563';
      iconSymbol = 'shield';
      break;
    case 'glass-cleaner':
      bgGradient = ['#0891B2', '#155E75'];
      bottleColor = '#06B6D4';
      capColor = '#DC2626';
      liquidColor = '#67E8F9';
      iconSymbol = 'spray';
      break;
    case 'bleach':
      bgGradient = ['#1E3A8A', '#312E81'];
      bottleColor = '#F8FAFC';
      capColor = '#DC2626';
      liquidColor = '#E2E8F0';
      iconSymbol = 'bleach';
      break;
    case 'hand-wash':
      bgGradient = ['#E11D48', '#881337'];
      bottleColor = '#F43F5E';
      capColor = '#1E3A8A';
      liquidColor = '#FB7185';
      iconSymbol = 'hand';
      break;
    case 'dishwash':
      bgGradient = ['#15803D', '#166534'];
      bottleColor = '#22C55E';
      capColor = '#DC2626';
      liquidColor = '#4ADE80';
      iconSymbol = 'dish';
      break;
    case 'surface-cleaner':
      bgGradient = ['#4338CA', '#312E81'];
      bottleColor = '#6366F1';
      capColor = '#DC2626';
      liquidColor = '#818CF8';
      iconSymbol = 'surface';
      break;
    case 'furniture-polish':
      bgGradient = ['#78350F', '#451A03'];
      bottleColor = '#B45309';
      capColor = '#1E3A8A';
      liquidColor = '#F59E0B';
      iconSymbol = 'wood';
      break;
    case 'insect-killer':
      bgGradient = ['#991B1B', '#450A0A'];
      bottleColor = '#DC2626';
      capColor = '#0B192C';
      liquidColor = '#EF4444';
      iconSymbol = 'spray-can';
      break;
    default:
      break;
  }

  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-t-xl ${className}`} style={{ background: `linear-gradient(135deg, ${bgGradient[0]} 0%, ${bgGradient[1]} 100%)` }}>
      {/* Background Decorative Pattern */}
      <svg className="absolute inset-0 opacity-15 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <pattern id={`pattern-${slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="#FFFFFF" />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#pattern-${slug})`} />
      </svg>

      {/* Chemical Product Vector Illustration */}
      <svg className="h-44 w-36 z-10 filter drop-shadow-lg" viewBox="0 0 160 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Cap */}
        <rect x="64" y="12" width="32" height="18" rx="3" fill={capColor} stroke="#0B192C" strokeWidth="2" />
        <rect x="68" y="16" width="24" height="4" fill="#FFFFFF" opacity="0.4" />

        {/* Neck */}
        <path d="M 66 30 L 94 30 L 98 48 L 62 48 Z" fill={bottleColor} stroke="#0B192C" strokeWidth="2" />

        {/* Main Bottle Body */}
        {slug === 'harpic' ? (
          // Curved Toilet Nozzle Neck
          <path d="M 62 48 C 62 48, 48 65, 48 90 C 48 180, 112 180, 112 90 C 112 65, 98 48, 98 48 Z" fill={bottleColor} stroke="#0B192C" strokeWidth="2" />
        ) : slug === 'glass-cleaner' || slug === 'insect-killer' ? (
          // Spray Can / Trigger Shape
          <path d="M 52 48 L 108 48 C 114 48, 118 54, 118 60 L 114 190 C 114 196, 108 200, 100 200 L 60 200 C 52 200, 46 196, 46 190 L 42 60 C 42 54, 46 48, 52 48 Z" fill={bottleColor} stroke="#0B192C" strokeWidth="2" />
        ) : (
          // Standard Heavy Duty Jug/Bottle Body
          <path d="M 54 48 C 50 48, 44 54, 42 62 L 36 185 C 36 194, 44 200, 54 200 L 106 200 C 116 200, 124 194, 124 185 L 118 62 C 116 54, 110 48, 106 48 Z" fill={bottleColor} stroke="#0B192C" strokeWidth="2" />
        )}

        {/* Liquid Gloss Highlight */}
        <path d="M 48 70 C 48 70, 52 180, 54 190" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.3" />

        {/* SAB CHEMICALS Official Bottle Label */}
        <rect x="48" y="90" width="64" height="75" rx="6" fill="#FFFFFF" stroke="#0B192C" strokeWidth="1.5" />
        
        {/* Label Header */}
        <rect x="48" y="90" width="64" height="18" rx="0" fill="#0B192C" />
        <text x="80" y="102" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="8" fill="#FFFFFF" textAnchor="middle">SAB CHEMICALS</text>

        {/* Label Red Accent */}
        <rect x="48" y="108" width="64" height="3" fill="#DC2626" />

        {/* Product Title on Label */}
        <text x="80" y="126" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="8.5" fill="#0B192C" textAnchor="middle">{name.toUpperCase()}</text>
        
        {/* Sub-label Category */}
        <text x="80" y="136" fontFamily="'Inter', sans-serif" fontWeight="600" fontSize="6.5" fill="#DC2626" textAnchor="middle">{category}</text>

        {/* Quality Seal Icon on Label */}
        <circle cx="80" cy="150" r="7" fill={bottleColor} />
        <path d="M 76 150 L 79 153 L 84 147" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Floating Badge */}
      <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
        SAB Grade
      </div>
    </div>
  );
}
