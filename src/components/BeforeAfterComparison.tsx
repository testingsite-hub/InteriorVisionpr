import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterComparisonProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel = "До",
  afterLabel = "После",
}) => {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setDragging(true);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#DCE9DF]/40 border border-[#33343A]/12 select-none touch-none cursor-ew-resize"
      >
        {/* After image (bottom full layer) */}
        <img
          src={afterSrc}
          alt={afterLabel}
          referrerPolicy="no-referrer"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before image (top clipped layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeLabel}
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#33343A]/80 text-[#FAF9F5] text-xs font-semibold backdrop-blur-sm">
          {beforeLabel}
        </div>
        <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#FAF9F5]/90 text-[#33343A] text-xs font-semibold backdrop-blur-sm border border-[#33343A]/10">
          {afterLabel}
        </div>

        {/* Vertical divider handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FAF9F5] shadow-md"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF9F5] border border-[#33343A]/20 shadow-md flex items-center justify-center text-[#33343A]">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Accessible range slider for keyboard & precision */}
      <div className="flex items-center gap-3 px-1">
        <span className="text-xs font-medium text-[#33343A]/65 whitespace-nowrap">
          {beforeLabel}
        </span>
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Ползунок сравнения до и после"
          className="w-full accent-[#33343A] cursor-pointer"
        />
        <span className="text-xs font-medium text-[#33343A]/65 whitespace-nowrap">
          {afterLabel}
        </span>
      </div>
    </div>
  );
};
