import React from "react";
import { BudgetTierId, RoomTypeId, StyleMotif } from "../types/interior";

export const BrandLogoMark: React.FC<{ className?: string }> = ({
  className = "w-8 h-8",
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="10" fill="#DCE9DF" />
    <path
      d="M8 23.5V15.2C8 14.3 8.45 13.45 9.2 12.95L16.5 8.1C17.4 7.5 18.6 7.5 19.5 8.1L26.8 12.95C27.55 13.45 28 14.3 28 15.2V23.5C28 25.15 26.65 26.5 25 26.5H11C9.35 26.5 8 25.15 8 23.5Z"
      fill="#FAF9F5"
      stroke="#33343A"
      strokeWidth="1.6"
    />
    <path
      d="M14 26.5V18.5C14 16.567 15.567 15 17.5 15H18.5C20.433 15 22 16.567 22 18.5V26.5"
      fill="#EAE3F5"
      stroke="#33343A"
      strokeWidth="1.6"
    />
    <circle cx="18" cy="12" r="1.4" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.1" />
  </svg>
);

/**
 * Playful yet refined 3D-layered vector illustrations of interior objects
 * (sofas, armchairs, floor lamps, plants, arched mirrors, ceramic vases)
 */
export const HeroDecorVignette: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 220 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft organic floor shadow */}
    <ellipse cx="110" cy="105" rx="88" ry="8" fill="#DCE9DF" opacity="0.85" />
    {/* Floor lamp */}
    <path d="M40 34V100" stroke="#33343A" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="40" cy="101" rx="10" ry="3" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.5" />
    <path
      d="M27 36C27 27 32.5 20 40 20C47.5 20 53 27 53 36H27Z"
      fill="#EAE3F5"
      stroke="#33343A"
      strokeWidth="1.6"
    />
    {/* Potted Monstera / olive plant */}
    <path
      d="M168 78H190L187 101C186.8 102.5 185.5 103.5 184 103.5H174C172.5 103.5 171.2 102.5 171 101L168 78Z"
      fill="#C9B9E8"
      stroke="#33343A"
      strokeWidth="1.6"
    />
    <path
      d="M179 78C179 66 173 56 164 52C171 50 177 56 179 63C181 54 188 47 196 48C190 56 184 64 179 78Z"
      fill="#B8D6C1"
      stroke="#33343A"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M179 75C179 62 178 52 179 42C184 48 184 58 179 75Z"
      fill="#DCE9DF"
      stroke="#33343A"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Curved Pastel Sofa */}
    <rect
      x="66"
      y="56"
      width="84"
      height="34"
      rx="14"
      fill="#DCE9DF"
      stroke="#33343A"
      strokeWidth="1.7"
    />
    <rect
      x="62"
      y="70"
      width="92"
      height="24"
      rx="10"
      fill="#FAF9F5"
      stroke="#33343A"
      strokeWidth="1.7"
    />
    {/* Cushions */}
    <rect
      x="74"
      y="62"
      width="18"
      height="15"
      rx="5"
      transform="rotate(-7 74 62)"
      fill="#EAE3F5"
      stroke="#33343A"
      strokeWidth="1.4"
    />
    <rect
      x="124"
      y="60"
      width="18"
      height="15"
      rx="5"
      transform="rotate(6 124 60)"
      fill="#B8D6C1"
      stroke="#33343A"
      strokeWidth="1.4"
    />
    {/* Wooden sofa legs */}
    <path d="M74 94V102M142 94V102" stroke="#33343A" strokeWidth="2.4" strokeLinecap="round" />
    {/* Small round coffee table with ceramic vase */}
    <ellipse cx="110" cy="95" rx="22" ry="6" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.6" />
    <path d="M100 99V106M120 99V106" stroke="#33343A" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M107 85C105.5 85 105 90 106 93H114C115 90 114.5 85 113 85H107Z"
      fill="#C9B9E8"
      stroke="#33343A"
      strokeWidth="1.3"
    />
  </svg>
);

export const BudgetIllustration: React.FC<{ tier: BudgetTierId }> = ({ tier }) => {
  if (tier === "low") {
    return (
      <svg viewBox="0 0 140 88" fill="none" className="w-full h-24" aria-hidden="true">
        <rect x="8" y="8" width="124" height="72" rx="14" fill="#FAF9F5" />
        <ellipse cx="70" cy="69" rx="46" ry="5" fill="#DCE9DF" />
        {/* Simple compact armchair + pendant */}
        <path d="M98 8V26" stroke="#33343A" strokeWidth="1.5" />
        <path d="M89 26C89 21 93 18 98 18C103 18 107 21 107 26H89Z" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
        <rect x="38" y="37" width="38" height="24" rx="8" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.6" />
        <rect x="34" y="48" width="46" height="14" rx="6" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.6" />
        <path d="M42 62V68M72 62V68" stroke="#33343A" strokeWidth="2" strokeLinecap="round" />
        <rect x="90" y="49" width="22" height="18" rx="4" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.5" />
      </svg>
    );
  }
  if (tier === "medium") {
    return (
      <svg viewBox="0 0 140 88" fill="none" className="w-full h-24" aria-hidden="true">
        <rect x="8" y="8" width="124" height="72" rx="14" fill="#FAF9F5" />
        <ellipse cx="70" cy="70" rx="52" ry="6" fill="#EAE3F5" />
        {/* Arched mirror + cozy sofa + plant */}
        <path d="M52 20C52 13.5 57.5 10 64 10C70.5 10 76 13.5 76 20V38H52V20Z" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
        <rect x="28" y="41" width="60" height="22" rx="9" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.6" />
        <rect x="24" y="51" width="68" height="14" rx="6" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.6" />
        <path d="M32 65V70M84 65V70" stroke="#33343A" strokeWidth="2" strokeLinecap="round" />
        {/* Plant */}
        <rect x="100" y="52" width="16" height="16" rx="4" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.5" />
        <path d="M108 52C108 42 101 36 96 36C101 33 106 37 108 42C110 35 116 32 120 35C116 40 112 45 108 52Z" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 88" fill="none" className="w-full h-24" aria-hidden="true">
      <rect x="8" y="8" width="124" height="72" rx="14" fill="#FAF9F5" />
      <ellipse cx="70" cy="71" rx="54" ry="6" fill="#DCE9DF" />
      {/* Sculptural chandelier */}
      <path d="M70 8V18" stroke="#33343A" strokeWidth="1.5" />
      <path d="M52 20H88" stroke="#33343A" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="52" cy="23" r="3.5" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.3" />
      <circle cx="70" cy="24" r="4" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.3" />
      <circle cx="88" cy="23" r="3.5" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.3" />
      {/* Curved designer sofa + marble plinth coffee table */}
      <path d="M24 55C24 41 36 35 58 35C80 35 92 41 92 55V64H24V55Z" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.6" />
      <rect x="20" y="52" width="76" height="14" rx="7" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.6" />
      <ellipse cx="106" cy="61" rx="16" ry="5" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
      <rect x="100" y="61" width="12" height="9" rx="2" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.4" />
      <path d="M104 51C103 51 103 56 104 58H108C109 56 109 51 108 51H104Z" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.2" />
    </svg>
  );
};

export const RoomBadgeIllustration: React.FC<{ roomId: RoomTypeId }> = ({
  roomId,
}) => {
  const common = "w-9 h-9";
  switch (roomId) {
    case "living_room":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="13" width="26" height="14" rx="5" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
          <rect x="5" y="20" width="30" height="8" rx="4" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.5" />
          <path d="M10 28V32M30 28V32" stroke="#33343A" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "bedroom":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="8" y="10" width="24" height="14" rx="4" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.5" />
          <rect x="11" y="14" width="8" height="5" rx="2" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.3" />
          <rect x="21" y="14" width="8" height="5" rx="2" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.3" />
          <rect x="6" y="20" width="28" height="9" rx="3" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.5" />
          <path d="M9 29V32M31 29V32" stroke="#33343A" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "kitchen":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="19" width="26" height="12" rx="3" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
          <path d="M7 22H33M20 22V31" stroke="#33343A" strokeWidth="1.4" />
          <path d="M14 9V14M10 14C10 11.8 11.8 10 14 10C16.2 10 18 11.8 18 14H10Z" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.4" />
          <rect x="24" y="13" width="6" height="6" rx="1.5" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.3" />
        </svg>
      );
    case "bathroom":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <path d="M7 21H33V24C33 27.866 29.866 31 26 31H14C10.134 31 7 27.866 7 24V21Z" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
          <path d="M11 21V12C11 10.343 12.343 9 14 9H15.5" stroke="#33343A" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="23" cy="14" r="3" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.3" />
        </svg>
      );
    case "kids_room":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <path d="M20 8L29 29H11L20 8Z" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M20 17L24 29H16L20 17Z" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="30" cy="13" r="3" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.3" />
        </svg>
      );
    case "home_office":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="21" width="26" height="4" rx="2" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
          <path d="M10 25V32M30 25V32" stroke="#33343A" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="14" y="11" width="12" height="8" rx="2" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.4" />
          <path d="M20 19V21" stroke="#33343A" strokeWidth="1.5" />
        </svg>
      );
    case "hallway":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <path d="M14 14C14 10.686 16.686 8 20 8C23.314 8 26 10.686 26 14V25H14V14Z" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.5" />
          <rect x="9" y="27" width="22" height="5" rx="2" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.5" />
        </svg>
      );
    case "dining_room":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="8" y="19" width="24" height="4" rx="2" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
          <path d="M13 23V31M27 23V31" stroke="#33343A" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="20" cy="11" r="4" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.4" />
          <path d="M20 7V15" stroke="#33343A" strokeWidth="1.2" />
        </svg>
      );
    case "wardrobe":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="9" y="8" width="22" height="24" rx="3" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.5" />
          <path d="M20 8V32M17 19V21M23 19V21" stroke="#33343A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "studio":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="7" y="9" width="26" height="22" rx="4" fill="#FAF9F5" stroke="#33343A" strokeWidth="1.5" />
          <path d="M7 20H18M24 9V20" stroke="#33343A" strokeWidth="1.4" strokeDasharray="2 2" />
          <rect x="10" y="23" width="12" height="5" rx="2" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.3" />
          <circle cx="28" cy="25" r="3" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.3" />
        </svg>
      );
    case "balcony":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <path d="M8 22H32V31H8V22Z" fill="#DCE9DF" stroke="#33343A" strokeWidth="1.5" />
          <path d="M14 22V31M20 22V31M26 22V31" stroke="#33343A" strokeWidth="1.4" />
          <circle cx="28" cy="14" r="4" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.4" />
          <circle cx="14" cy="15" r="3.5" fill="#C9B9E8" stroke="#33343A" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" fill="none" className={common} aria-hidden="true">
          <rect x="9" y="9" width="22" height="22" rx="6" fill="#EAE3F5" stroke="#33343A" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="5" fill="#B8D6C1" stroke="#33343A" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const StyleMoodboardIllustration: React.FC<{
  motif: StyleMotif;
  palette: [string, string, string, string];
  className?: string;
}> = ({ motif, palette, className = "w-full h-36" }) => {
  const [bg, accent1, accent2, ink] = palette;

  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Room backdrop */}
      <rect width="240" height="140" fill={bg} />
      {/* Subtle floor band */}
      <rect y="102" width="240" height="38" fill={accent1} opacity="0.32" />
      <line x1="0" y1="102" x2="240" y2="102" stroke={ink} strokeOpacity="0.16" strokeWidth="1" />

      {motif === "sleek-sofa" && (
        <>
          <rect x="44" y="22" width="54" height="36" rx="4" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <circle cx="71" cy="40" r="10" fill={accent2} opacity="0.8" />
          <rect x="42" y="68" width="116" height="30" rx="8" fill={accent1} stroke={ink} strokeWidth="1.6" />
          <rect x="36" y="82" width="128" height="18" rx="6" fill="#FAF9F5" stroke={ink} strokeWidth="1.6" />
          <path d="M50 100V110M150 100V110" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M188 38V108" stroke={ink} strokeWidth="1.8" />
          <path d="M174 38C174 28 180 22 188 22C196 22 202 28 202 38H174Z" fill={accent2} stroke={ink} strokeWidth="1.5" />
        </>
      )}

      {motif === "arch-mirror" && (
        <>
          <path d="M88 22C88 12 96 8 106 8C116 8 124 12 124 22V68H88V22Z" fill={accent2} opacity="0.65" stroke={ink} strokeWidth="1.5" />
          <path d="M52 72C52 58 64 52 106 52C148 52 160 58 160 72V98H52V72Z" fill="#FAF9F5" stroke={ink} strokeWidth="1.6" />
          <ellipse cx="106" cy="108" rx="34" ry="7" fill={accent1} stroke={ink} strokeWidth="1.4" />
          <rect x="176" y="76" width="22" height="26" rx="5" fill={accent1} stroke={ink} strokeWidth="1.5" />
          <path d="M187 76C187 60 176 50 168 48C176 44 185 52 187 62C190 48 200 42 206 46C198 54 192 64 187 76Z" fill={accent2} stroke={ink} strokeWidth="1.4" />
        </>
      )}

      {motif === "wood-tea" && (
        <>
          <rect x="30" y="18" width="60" height="72" rx="4" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <path d="M30 42H90M30 66H90M60 18V90" stroke={ink} strokeWidth="1" strokeOpacity="0.45" />
          <rect x="108" y="84" width="76" height="10" rx="3" fill={accent1} stroke={ink} strokeWidth="1.5" />
          <path d="M122 94V108M170 94V108" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M138 72C136 72 135 79 137 84H155C157 79 156 72 154 72H138Z" fill={accent2} stroke={ink} strokeWidth="1.4" />
          <ellipse cx="188" cy="36" rx="16" ry="12" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <line x1="188" y1="0" x2="188" y2="24" stroke={ink} strokeWidth="1.4" />
        </>
      )}

      {motif === "classic-molding" && (
        <>
          <rect x="24" y="16" width="84" height="66" rx="2" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1.4" />
          <rect x="132" y="16" width="84" height="66" rx="2" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M120 0V18" stroke={ink} strokeWidth="1.5" />
          <path d="M98 20H142" stroke={ink} strokeWidth="1.5" />
          <circle cx="102" cy="24" r="4" fill={accent2} stroke={ink} strokeWidth="1.3" />
          <circle cx="120" cy="26" r="4.5" fill={accent1} stroke={ink} strokeWidth="1.3" />
          <circle cx="138" cy="24" r="4" fill={accent2} stroke={ink} strokeWidth="1.3" />
          <rect x="52" y="64" width="136" height="34" rx="10" fill={accent1} stroke={ink} strokeWidth="1.6" />
          <rect x="64" y="78" width="112" height="18" rx="6" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
        </>
      )}

      {motif === "loft-brick" && (
        <>
          <rect x="28" y="16" width="78" height="78" fill="#FAF9F5" stroke={ink} strokeWidth="2" />
          <path d="M28 42H106M28 68H106M67 16V94" stroke={ink} strokeWidth="1.5" />
          <rect x="122" y="24" width="88" height="14" rx="2" fill="none" />
          <rect x="134" y="30" width="22" height="8" fill={accent1} opacity="0.55" />
          <rect x="162" y="30" width="22" height="8" fill={accent1} opacity="0.55" />
          <rect x="148" y="42" width="22" height="8" fill={accent2} opacity="0.55" />
          <rect x="116" y="68" width="94" height="32" rx="6" fill={accent2} stroke={ink} strokeWidth="1.6" />
          <path d="M124 100V110M202 100V110" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {motif === "boho-rattan" && (
        <>
          <circle cx="88" cy="54" r="28" fill={accent1} opacity="0.7" stroke={ink} strokeWidth="1.5" />
          <circle cx="88" cy="54" r="18" fill="#FAF9F5" stroke={ink} strokeWidth="1.3" strokeDasharray="3 2" />
          <rect x="50" y="66" width="96" height="30" rx="12" fill="#FAF9F5" stroke={ink} strokeWidth="1.6" />
          <rect x="62" y="60" width="22" height="18" rx="6" fill={accent2} stroke={ink} strokeWidth="1.4" />
          <rect x="166" y="72" width="24" height="30" rx="6" fill={accent2} stroke={ink} strokeWidth="1.5" />
          <path d="M178 72C174 52 162 42 154 44C162 50 170 60 178 72Z" fill={accent1} stroke={ink} strokeWidth="1.4" />
          <path d="M178 72C184 52 198 44 206 46C198 54 186 62 178 72Z" fill={accent1} stroke={ink} strokeWidth="1.4" />
        </>
      )}

      {motif === "art-deco" && (
        <>
          <path d="M90 14L120 44L90 74L60 44L90 14Z" fill={accent1} opacity="0.6" stroke={ink} strokeWidth="1.5" />
          <circle cx="90" cy="44" r="16" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <path d="M46 84C46 66 58 60 90 60C122 60 134 66 134 84V100H46V84Z" fill={accent2} stroke={ink} strokeWidth="1.6" />
          <rect x="154" y="70" width="44" height="32" rx="4" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <path d="M176 70V102M154 86H198" stroke={ink} strokeWidth="1.2" />
        </>
      )}

      {motif === "coastal-breeze" && (
        <>
          <path d="M46 22C46 14 54 10 64 10C74 10 82 14 82 22V86H46V22Z" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <rect x="102" y="64" width="96" height="34" rx="12" fill="#FAF9F5" stroke={ink} strokeWidth="1.6" />
          <rect x="114" y="56" width="24" height="18" rx="6" fill={accent1} stroke={ink} strokeWidth="1.4" />
          <rect x="148" y="56" width="24" height="18" rx="6" fill={accent2} stroke={ink} strokeWidth="1.4" />
        </>
      )}

      {motif === "futuristic-curve" && (
        <>
          <rect x="38" y="24" width="164" height="6" rx="3" fill={accent2} opacity="0.85" />
          <path d="M48 84C48 64 72 56 120 56C168 56 192 64 192 84C192 96 176 102 120 102C64 102 48 96 48 84Z" fill="#FAF9F5" stroke={ink} strokeWidth="1.6" />
          <ellipse cx="120" cy="80" rx="44" ry="12" fill={accent1} stroke={ink} strokeWidth="1.4" />
        </>
      )}

      {motif === "maximal-art" && (
        <>
          <rect x="34" y="16" width="38" height="44" rx="4" fill={accent2} stroke={ink} strokeWidth="1.5" />
          <rect x="82" y="14" width="46" height="34" rx="4" fill={accent1} stroke={ink} strokeWidth="1.5" />
          <circle cx="152" cy="34" r="18" fill="#FAF9F5" stroke={ink} strokeWidth="1.5" />
          <rect x="44" y="68" width="128" height="32" rx="10" fill={accent1} stroke={ink} strokeWidth="1.6" />
          <rect x="64" y="62" width="22" height="16" rx="5" fill={accent2} stroke={ink} strokeWidth="1.4" />
          <rect x="116" y="62" width="22" height="16" rx="5" fill="#FAF9F5" stroke={ink} strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
};
