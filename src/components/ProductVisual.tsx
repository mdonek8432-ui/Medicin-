import { useState } from 'react';
import { Package } from 'lucide-react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  className?: string;
  imageClassName?: string;
  zoomStyle?: React.CSSProperties;
}

function StudioProductIllustration({ variant }: { variant: Product['visualVariant'] }) {
  switch (variant) {
    case 'thermometer':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Digital thermometer illustration">
          <defs>
            <linearGradient id="bg-th" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F6F4" />
              <stop offset="100%" stopColor="#E9ECE9" />
            </linearGradient>
            <linearGradient id="body-th" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E5E9E7" />
            </linearGradient>
            <filter id="shadow-th" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.12" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-th)" />
          <ellipse cx="205" cy="216" rx="130" ry="18" fill="#1F2937" opacity="0.06" />
          <g transform="rotate(-14 200 155)" filter="url(#shadow-th)">
            {/* Metal tip */}
            <path d="M58 151 L108 143 L108 167 L58 159 Q50 155 58 151 Z" fill="#C4CCD1" />
            <path d="M58 153 L108 146 L108 151 L58 155 Z" fill="#E8ECEF" />
            {/* Main body */}
            <path
              d="M106 141 C148 134, 240 128, 304 128 C332 128, 344 139, 344 155 C344 171, 332 182, 304 182 C240 182, 148 176, 106 169 Z"
              fill="url(#body-th)"
              stroke="#D8DFDC"
              strokeWidth="1.5"
            />
            {/* Mint accent ring */}
            <rect x="275" y="135" width="44" height="40" rx="20" fill="#E6F6F0" />
            {/* LCD Screen */}
            <rect x="172" y="141" width="84" height="28" rx="6" fill="#2A3632" />
            <rect x="176" y="144" width="76" height="22" rx="4" fill="#CBE3D9" />
            <text
              x="214"
              y="160"
              textAnchor="middle"
              fill="#1E3028"
              fontFamily="Poppins, sans-serif"
              fontWeight="600"
              fontSize="14"
              letterSpacing="0.5"
            >
              36.6°C
            </text>
            {/* Power button */}
            <circle cx="297" cy="155" r="11" fill="#087D5B" />
            <circle cx="297" cy="155" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          </g>
        </svg>
      );

    case 'multivitamin':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Multivitamin tablets bottle illustration">
          <defs>
            <linearGradient id="bg-mv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F6F4" />
              <stop offset="100%" stopColor="#E9EBE8" />
            </linearGradient>
            <linearGradient id="jar-mv" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#075E45" />
              <stop offset="35%" stopColor="#087D5B" />
              <stop offset="80%" stopColor="#0A8F69" />
              <stop offset="100%" stopColor="#06523C" />
            </linearGradient>
            <filter id="shadow-mv" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-mv)" />
          <ellipse cx="195" cy="242" rx="95" ry="15" fill="#1F2937" opacity="0.08" />
          <g filter="url(#shadow-mv)">
            {/* Bottle */}
            <rect x="135" y="96" width="110" height="140" rx="22" fill="url(#jar-mv)" />
            {/* Neck & cap */}
            <rect x="150" y="78" width="80" height="24" rx="6" fill="#E8ECEA" />
            <rect x="145" y="54" width="90" height="30" rx="8" fill="#FFFFFF" stroke="#DCE2DF" strokeWidth="1.2" />
            {/* Ridges on cap */}
            <line x1="158" y1="58" x2="158" y2="80" stroke="#E5E9E7" strokeWidth="2" />
            <line x1="170" y1="58" x2="170" y2="80" stroke="#E5E9E7" strokeWidth="2" />
            <line x1="182" y1="58" x2="182" y2="80" stroke="#E5E9E7" strokeWidth="2" />
            <line x1="194" y1="58" x2="194" y2="80" stroke="#E5E9E7" strokeWidth="2" />
            <line x1="206" y1="58" x2="206" y2="80" stroke="#E5E9E7" strokeWidth="2" />
            <line x1="218" y1="58" x2="218" y2="80" stroke="#E5E9E7" strokeWidth="2" />
            {/* Minimalist label */}
            <rect x="135" y="130" width="110" height="74" fill="#FAFBF9" />
            <rect x="135" y="130" width="110" height="5" fill="#F59E0B" />
            <rect x="155" y="150" width="52" height="5" rx="2.5" fill="#1F2937" opacity="0.75" />
            <rect x="155" y="162" width="70" height="4" rx="2" fill="#94A3A0" opacity="0.6" />
            <rect x="155" y="172" width="44" height="4" rx="2" fill="#94A3A0" opacity="0.45" />
            <circle cx="222" cy="186" r="6" fill="#E6F6F0" />
            <path d="M222 182.5 V189.5 M218.5 186 H225.5" stroke="#087D5B" strokeWidth="1.8" strokeLinecap="round" />
            {/* Gloss reflection */}
            <rect x="147" y="102" width="8" height="126" rx="4" fill="#FFFFFF" opacity="0.16" />
          </g>
          {/* Decorative smooth tablets beside bottle */}
          <ellipse cx="272" cy="233" rx="18" ry="8" fill="#FFFFFF" stroke="#D7DFDC" strokeWidth="1" />
          <ellipse cx="272" cy="231" rx="15" ry="6" fill="#F59E0B" opacity="0.18" />
          <ellipse cx="294" cy="240" rx="16" ry="7" fill="#FFFFFF" stroke="#D7DFDC" strokeWidth="1" />
          <ellipse cx="294" cy="238" rx="13" ry="5" fill="#087D5B" opacity="0.16" />
        </svg>
      );

    case 'face-mask':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Medical face mask box illustration">
          <defs>
            <linearGradient id="bg-fm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7F6" />
              <stop offset="100%" stopColor="#E8ECEA" />
            </linearGradient>
            <filter id="shadow-fm" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.11" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-fm)" />
          <ellipse cx="200" cy="236" rx="125" ry="16" fill="#1F2937" opacity="0.07" />
          {/* Dispenser box */}
          <g filter="url(#shadow-fm)">
            <rect x="82" y="122" width="196" height="106" rx="10" fill="#FFFFFF" stroke="#DCE2DF" strokeWidth="1.2" />
            <rect x="82" y="196" width="196" height="32" rx="0" fill="#087D5B" />
            <path d="M82 218 L278 218 L278 220 Q278 228 270 228 L90 228 Q82 228 82 220 Z" fill="#087D5B" />
            <rect x="128" y="148" width="104" height="12" rx="6" fill="#E6F6F0" />
            <rect x="102" y="172" width="76" height="5" rx="2.5" fill="#1F2937" opacity="0.65" />
            <rect x="102" y="182" width="52" height="4" rx="2" fill="#94A3A0" opacity="0.6" />
            <rect x="242" y="172" width="16" height="16" rx="4" fill="#E6F6F0" />
            <path d="M250 176 V184 M246 180 H254" stroke="#087D5B" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          {/* Foreground pleated mask */}
          <g transform="rotate(8 270 140)" filter="url(#shadow-fm)">
            {/* Ear loops */}
            <path d="M206 112 C188 112, 186 156, 206 156" fill="none" stroke="#CBD5D1" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M322 112 C340 112, 342 156, 322 156" fill="none" stroke="#CBD5D1" strokeWidth="3.5" strokeLinecap="round" />
            {/* Mask body */}
            <rect x="206" y="102" width="116" height="66" rx="8" fill="#E6F6F0" stroke="#99D1BC" strokeWidth="1.4" />
            <line x1="212" y1="118" x2="316" y2="118" stroke="#85C7AE" strokeWidth="2" />
            <line x1="212" y1="135" x2="316" y2="135" stroke="#85C7AE" strokeWidth="2" />
            <line x1="212" y1="152" x2="316" y2="152" stroke="#85C7AE" strokeWidth="2" />
            {/* Nose bridge strip */}
            <rect x="244" y="106" width="40" height="4" rx="2" fill="#FFFFFF" opacity="0.9" />
          </g>
        </svg>
      );

    case 'rx-bottle':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Prescription pharmacy vial illustration">
          <defs>
            <linearGradient id="bg-rx" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F6F5F2" />
              <stop offset="100%" stopColor="#ECEAE4" />
            </linearGradient>
            <linearGradient id="amber-rx" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8C4312" />
              <stop offset="40%" stopColor="#C1671E" />
              <stop offset="78%" stopColor="#A65315" />
              <stop offset="100%" stopColor="#6D320C" />
            </linearGradient>
            <filter id="shadow-rx" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-rx)" />
          <ellipse cx="200" cy="242" rx="84" ry="13" fill="#1F2937" opacity="0.08" />
          <g filter="url(#shadow-rx)">
            <rect x="148" y="88" width="104" height="148" rx="14" fill="url(#amber-rx)" />
            <rect x="142" y="60" width="116" height="32" rx="6" fill="#FFFFFF" stroke="#D8D6D0" strokeWidth="1.2" />
            <rect x="148" y="122" width="104" height="84" fill="#FDFDFB" />
            <rect x="148" y="122" width="104" height="5" fill="#087D5B" />
            <text
              x="166"
              y="150"
              fill="#087D5B"
              fontFamily="Poppins, sans-serif"
              fontWeight="700"
              fontSize="20"
            >
              Rx
            </text>
            <rect x="166" y="160" width="66" height="5" rx="2.5" fill="#1F2937" opacity="0.7" />
            <rect x="166" y="172" width="54" height="4" rx="2" fill="#94A3A0" opacity="0.6" />
            <rect x="166" y="183" width="62" height="4" rx="2" fill="#F59E0B" opacity="0.75" />
            <rect x="160" y="96" width="7" height="132" rx="3.5" fill="#FFFFFF" opacity="0.18" />
          </g>
        </svg>
      );

    case 'baby-lotion':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Baby care lotion bottle illustration">
          <defs>
            <linearGradient id="bg-bb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F8F6" />
              <stop offset="100%" stopColor="#E6F1EC" />
            </linearGradient>
            <filter id="shadow-bb" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.1" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-bb)" />
          <ellipse cx="200" cy="244" rx="82" ry="13" fill="#1F2937" opacity="0.06" />
          <g filter="url(#shadow-bb)">
            <rect x="148" y="84" width="104" height="154" rx="28" fill="#FFFFFF" stroke="#DCE6E1" strokeWidth="1.3" />
            <rect x="172" y="54" width="56" height="34" rx="10" fill="#E6F6F0" stroke="#CFE3DA" strokeWidth="1" />
            <rect x="148" y="132" width="104" height="62" fill="#E6F6F0" />
            <circle cx="200" cy="155" r="11" fill="#FFFFFF" />
            <path d="M196 155 C196 151, 204 151, 204 155 C204 159, 196 159, 196 155 Z" fill="#087D5B" opacity="0.7" />
            <rect x="174" y="175" width="52" height="4" rx="2" fill="#087D5B" opacity="0.55" />
          </g>
        </svg>
      );

    case 'nasal-spray':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Saline nasal spray illustration">
          <defs>
            <linearGradient id="bg-ns" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4F6F6" />
              <stop offset="100%" stopColor="#E6ECEB" />
            </linearGradient>
            <filter id="shadow-ns" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.11" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-ns)" />
          <ellipse cx="200" cy="242" rx="68" ry="12" fill="#1F2937" opacity="0.07" />
          <g filter="url(#shadow-ns)">
            {/* Spray nozzle */}
            <path d="M188 58 L212 58 L218 96 L182 96 Z" fill="#FFFFFF" stroke="#D7E0DC" strokeWidth="1.2" />
            <rect x="170" y="96" width="60" height="14" rx="6" fill="#087D5B" />
            {/* Bottle */}
            <rect x="160" y="108" width="80" height="128" rx="18" fill="#FFFFFF" stroke="#DCE4E1" strokeWidth="1.3" />
            <rect x="160" y="146" width="80" height="58" fill="#E6F6F0" />
            <rect x="176" y="164" width="48" height="5" rx="2.5" fill="#087D5B" opacity="0.7" />
            <rect x="176" y="176" width="34" height="4" rx="2" fill="#52606D" opacity="0.4" />
          </g>
        </svg>
      );

    case 'bandage-roll':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Elastic support bandage roll illustration">
          <defs>
            <linearGradient id="bg-br" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F5F3" />
              <stop offset="100%" stopColor="#EAE9E5" />
            </linearGradient>
            <filter id="shadow-br" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.1" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-br)" />
          <ellipse cx="205" cy="222" rx="115" ry="16" fill="#1F2937" opacity="0.07" />
          <g filter="url(#shadow-br)">
            <path d="M235 190 L315 190 C322 190, 326 212, 315 212 L195 212 Z" fill="#F0EEE9" stroke="#DBD7CE" strokeWidth="1" />
            <ellipse cx="185" cy="148" rx="68" ry="68" fill="#FAF8F4" stroke="#E2DFD8" strokeWidth="1.2" />
            <ellipse cx="185" cy="148" rx="50" ry="50" fill="none" stroke="#DFDCD4" strokeWidth="2" />
            <ellipse cx="185" cy="148" rx="34" ry="34" fill="none" stroke="#DFDCD4" strokeWidth="2" />
            <ellipse cx="185" cy="148" rx="20" ry="20" fill="#D5D1C8" />
            <rect x="234" y="138" width="22" height="20" rx="4" fill="#087D5B" />
          </g>
        </svg>
      );

    case 'antiseptic-wipes':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Antiseptic wipes pouch illustration">
          <defs>
            <linearGradient id="bg-aw" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4F7F6" />
              <stop offset="100%" stopColor="#E6ECEA" />
            </linearGradient>
            <filter id="shadow-aw" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.11" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-aw)" />
          <ellipse cx="200" cy="222" rx="120" ry="15" fill="#1F2937" opacity="0.07" />
          <g filter="url(#shadow-aw)">
            <rect x="92" y="102" width="216" height="114" rx="22" fill="#FFFFFF" stroke="#D9E2DE" strokeWidth="1.3" />
            <rect x="92" y="180" width="216" height="12" fill="#087D5B" />
            <rect x="148" y="128" width="104" height="34" rx="14" fill="#E6F6F0" stroke="#B6DBCC" strokeWidth="1.2" />
            <rect x="166" y="142" width="68" height="6" rx="3" fill="#087D5B" opacity="0.7" />
          </g>
        </svg>
      );

    case 'oximeter':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Fingertip pulse oximeter illustration">
          <defs>
            <linearGradient id="bg-ox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4F6F6" />
              <stop offset="100%" stopColor="#E7EBEA" />
            </linearGradient>
            <filter id="shadow-ox" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.12" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-ox)" />
          <ellipse cx="200" cy="224" rx="92" ry="14" fill="#1F2937" opacity="0.07" />
          <g filter="url(#shadow-ox)">
            <rect x="136" y="112" width="128" height="94" rx="24" fill="#FFFFFF" stroke="#D4DCD8" strokeWidth="1.3" />
            <rect x="136" y="176" width="128" height="30" rx="14" fill="#E8ECEA" />
            <rect x="156" y="126" width="88" height="44" rx="10" fill="#1F2937" />
            <text
              x="182"
              y="153"
              textAnchor="middle"
              fill="#6EE7B7"
              fontFamily="Poppins, sans-serif"
              fontWeight="600"
              fontSize="16"
            >
              98
            </text>
            <text
              x="222"
              y="153"
              textAnchor="middle"
              fill="#FCD34D"
              fontFamily="Poppins, sans-serif"
              fontWeight="600"
              fontSize="15"
            >
              72
            </text>
            <circle cx="200" cy="191" r="7" fill="#087D5B" />
          </g>
        </svg>
      );

    case 'eye-drops':
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Healthcare dropper bottle illustration">
          <defs>
            <linearGradient id="bg-ed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7F6" />
              <stop offset="100%" stopColor="#E7EFEC" />
            </linearGradient>
            <filter id="shadow-ed" x="-20%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1F2937" floodOpacity="0.1" />
            </filter>
          </defs>
          <rect width="400" height="300" fill="url(#bg-ed)" />
          <ellipse cx="200" cy="238" rx="76" ry="12" fill="#1F2937" opacity="0.06" />
          <g filter="url(#shadow-ed)">
            <rect x="166" y="114" width="68" height="114" rx="18" fill="#FFFFFF" stroke="#D5E0DC" strokeWidth="1.2" />
            <path d="M188 74 L212 74 L216 114 L184 114 Z" fill="#E6F6F0" stroke="#C5DDD3" strokeWidth="1" />
            <rect x="193" y="54" width="14" height="22" rx="7" fill="#087D5B" />
            <rect x="166" y="148" width="68" height="48" fill="#E6F6F0" />
            <rect x="178" y="166" width="44" height="4" rx="2" fill="#087D5B" opacity="0.65" />
            <rect x="178" y="176" width="32" height="3.5" rx="1.75" fill="#52606D" opacity="0.4" />
          </g>
        </svg>
      );
  }
}

export function ProductVisual({
  product,
  className = '',
  imageClassName = '',
  zoomStyle,
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (product.imageUrl && !failed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#F3F4F2] ${className}`}>
        <img
          src={product.imageUrl}
          alt={`${product.name} — ${product.brand} demo product`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          style={zoomStyle}
          className={`w-full h-full object-cover transition-transform duration-200 ease-out ${imageClassName}`}
        />
      </div>
    );
  }

  if (product.visualVariant !== 'photo') {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#F3F4F2] ${className}`}>
        <div
          style={zoomStyle}
          className={`w-full h-full transition-transform duration-200 ease-out ${imageClassName}`}
        >
          <StudioProductIllustration variant={product.visualVariant} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F2FAF7] to-[#E6F6F0] text-[#087D5B] p-6 ${className}`}
    >
      <Package className="w-10 h-10 mb-2 opacity-70" strokeWidth={1.5} />
      <span className="text-xs font-medium text-center text-[#1F2937]">{product.name}</span>
    </div>
  );
}
