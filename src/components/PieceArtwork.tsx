import { Gem } from 'lucide-react';
import { useState } from 'react';
import { JewelryPiece } from '../types/gold';

interface PieceArtworkProps {
  piece: JewelryPiece;
  className?: string;
}

export function PieceArtwork({ piece, className = '' }: PieceArtworkProps) {
  const [imageError, setImageError] = useState(false);

  if (piece.svgIllustrationType === 'coin') {
    return (
      <div
        className={`relative w-full h-full bg-gradient-to-br from-[#F4EFE6] via-[#EFE7D6] to-[#E6DBC4] flex items-center justify-center p-6 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] drop-shadow-md"
          role="img"
          aria-label={piece.title}
        >
          <defs>
            <radialGradient id="coinGold" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F8E39A" />
              <stop offset="45%" stopColor="#D4A64A" />
              <stop offset="85%" stopColor="#A67C2E" />
              <stop offset="100%" stopColor="#855F1D" />
            </radialGradient>
            <linearGradient id="coinRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCECB2" />
              <stop offset="100%" stopColor="#926A22" />
            </linearGradient>
          </defs>
          <rect
            x="55"
            y="20"
            width="210"
            height="200"
            rx="16"
            fill="#FAF8F5"
            stroke="#D6CAB4"
            strokeWidth="1.5"
          />
          <rect
            x="63"
            y="28"
            width="194"
            height="184"
            rx="11"
            fill="none"
            stroke="#C59B41"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />
          <circle cx="160" cy="112" r="58" fill="url(#coinRim)" />
          <circle cx="160" cy="112" r="52" fill="url(#coinGold)" />
          <circle
            cx="160"
            cy="112"
            r="46"
            fill="none"
            stroke="#FFF4C8"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <circle
            cx="160"
            cy="112"
            r="38"
            fill="none"
            stroke="#7A571A"
            strokeWidth="0.75"
            strokeDasharray="2 2"
          />
          <text
            x="160"
            y="108"
            textAnchor="middle"
            fill="#4B340B"
            fontSize="13"
            fontWeight="700"
            fontFamily="Vazirmatn, sans-serif"
          >
            بهار آزادی
          </text>
          <text
            x="160"
            y="128"
            textAnchor="middle"
            fill="#4B340B"
            fontSize="10"
            fontWeight="600"
            fontFamily="Vazirmatn, sans-serif"
          >
            عیار ۹۰۰ · ۸.۱۳۳ گرم
          </text>
          <text
            x="160"
            y="196"
            textAnchor="middle"
            fill="#575046"
            fontSize="9"
            fontWeight="500"
            fontFamily="JetBrains Mono, monospace"
          >
            {piece.assayCertificate.certificateNumber}
          </text>
        </svg>
      </div>
    );
  }

  if (piece.svgIllustrationType === 'bullion') {
    return (
      <div
        className={`relative w-full h-full bg-gradient-to-br from-[#F4EFE6] via-[#EFE7D6] to-[#E6DBC4] flex items-center justify-center p-6 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full max-w-[260px] drop-shadow-md"
          role="img"
          aria-label={piece.title}
        >
          <defs>
            <linearGradient id="barGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAE8A6" />
              <stop offset="35%" stopColor="#D6A94D" />
              <stop offset="75%" stopColor="#B1832D" />
              <stop offset="100%" stopColor="#8D641C" />
            </linearGradient>
            <linearGradient id="barBevel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#7C5615" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <rect
            x="64"
            y="18"
            width="192"
            height="204"
            rx="16"
            fill="#171513"
            stroke="#C59B41"
            strokeWidth="1.5"
          />
          <rect
            x="104"
            y="38"
            width="112"
            height="148"
            rx="12"
            fill="url(#barGold)"
            stroke="url(#barBevel)"
            strokeWidth="2"
          />
          <rect
            x="112"
            y="46"
            width="96"
            height="132"
            rx="8"
            fill="none"
            stroke="#593E0E"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
          <text
            x="160"
            y="78"
            textAnchor="middle"
            fill="#4B340B"
            fontSize="12"
            fontWeight="700"
            fontFamily="Vazirmatn, sans-serif"
          >
            زرنگار
          </text>
          <text
            x="160"
            y="102"
            textAnchor="middle"
            fill="#4B340B"
            fontSize="15"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            999.9
          </text>
          <text
            x="160"
            y="122"
            textAnchor="middle"
            fill="#4B340B"
            fontSize="10"
            fontWeight="600"
            fontFamily="Vazirmatn, sans-serif"
          >
            طلای خالص ۲۴ عیار
          </text>
          <text
            x="160"
            y="148"
            textAnchor="middle"
            fill="#4B340B"
            fontSize="12"
            fontWeight="700"
            fontFamily="Vazirmatn, sans-serif"
          >
            ۱۰ گرم
          </text>
          <text
            x="160"
            y="204"
            textAnchor="middle"
            fill="#E5C983"
            fontSize="9"
            fontWeight="500"
            fontFamily="JetBrains Mono, monospace"
          >
            {piece.assayCertificate.certificateNumber}
          </text>
        </svg>
      </div>
    );
  }

  if (piece.imageSrc && !imageError) {
    return (
      <img
        src={piece.imageSrc}
        alt={piece.title}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#F3EFE8] to-[#E8E0D2] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Gem className="w-8 h-8 text-[#A67C2E] mb-2" />
      <p className="text-sm font-semibold text-[#171513]">{piece.title}</p>
      <p className="text-xs text-[#6B6257] mt-1">عیار {piece.purityCode}</p>
    </div>
  );
}
