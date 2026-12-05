import React from 'react';

interface OuterEntranceDoorsProps {
  leftDoorRef: React.RefObject<HTMLDivElement | null>;
  rightDoorRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Outer Luxury Banquet Hall Entrance Double Doors:
 * Substantial architectural deep-navy paneled double doors featuring recessed lower dado
 * coffered moldings, crystal-clear upper vision panels with subtle beveled architectural
 * glass trims, and vertical silver-and-navy pull handles hinged at the exterior jambs.
 */
export const OuterEntranceDoors: React.FC<OuterEntranceDoorsProps> = ({
  leftDoorRef,
  rightDoorRef,
}) => {
  return (
    <div className="relative w-full h-full flex preserve-3d pointer-events-none">
      {/* LEFT OUTER ENTRANCE LEAF */}
      <div
        ref={leftDoorRef}
        style={{ transformOrigin: 'left center' }}
        className="relative w-1/2 h-full preserve-3d"
      >
        {/* Front Face: Deep-Navy Banquet Door + Clear Glass Vision Panel + Coffered Dado */}
        <div className="absolute inset-0 backface-hidden flex flex-col border-r border-[#0B2142] shadow-[inset_0_0_0_1px_rgba(213,225,240,0.22)]">
          {/* Top molded transom rail */}
          <div className="h-[7.5%] w-full bg-gradient-to-b from-[#0B2142] to-[#102D55] border-b border-[#416A9E]/55 shrink-0" />

          {/* Upper glass vision bay + stiles */}
          <div className="relative flex-1 flex min-h-0">
            {/* Outer hinge stile */}
            <div className="w-[14%] h-full bg-gradient-to-r from-[#0B2142] to-[#102D55] border-r border-[#416A9E]/45 shrink-0" />

            {/* Clear architectural beveled vision glass panel */}
            <div className="relative flex-1 h-full bg-[#EAF0F8]/[0.06] border border-[#D5E1F0]/45 overflow-hidden">
              <div
                style={{
                  background:
                    'linear-gradient(124deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.22) 19%, rgba(255,255,255,0.04) 29%, rgba(234,240,248,0.12) 55%, rgba(255,255,255,0.02) 70%, rgba(255,255,255,0.18) 88%, rgba(255,255,255,0.03) 100%)',
                }}
                className="absolute inset-0"
              />
              {/* Fine inner architectural glass molding frame */}
              <div className="absolute inset-[6%] border border-[#D5E1F0]/35 pointer-events-none" />
              {/* Refined brushed silver architectural pull handle near meeting stile */}
              <div
                className="absolute right-[10%] top-[46%] h-[28%] w-[4.5px] sm:w-[5.5px] rounded-full bg-gradient-to-r from-[#D5E1F0] via-white to-[#416A9E] shadow-[0_2px_6px_rgba(11,33,66,0.5)]"
                aria-hidden="true"
              />
            </div>

            {/* Inner meeting stile */}
            <div className="w-[11%] h-full bg-gradient-to-l from-[#0B2142] to-[#102D55] border-l border-[#416A9E]/45 shrink-0" />
          </div>

          {/* Lock rail */}
          <div className="h-[5.5%] w-full bg-gradient-to-b from-[#102D55] to-[#0B2142] border-y border-[#416A9E]/45 shrink-0" />

          {/* Lower carved coffered banquet dado panel */}
          <div className="h-[22%] w-full bg-[#0B2142] px-[12%] py-[8%] flex items-center justify-center shrink-0">
            <div className="w-full h-full border border-[#416A9E]/55 bg-gradient-to-b from-[#102D55] to-[#0B2142] p-[8%] shadow-inner">
              <div className="w-full h-full border border-[#D5E1F0]/25 bg-[#0B2142]/65" />
            </div>
          </div>

          {/* Bottom threshold plinth rail */}
          <div className="h-[4.5%] w-full bg-[#0B2142] border-t border-[#24528A]/55 shrink-0" />
        </div>

        {/* Solid 10px 3D Door Edge Thickness */}
        <div
          style={{
            transformOrigin: 'right center',
            transform: 'rotateY(90deg)',
          }}
          className="absolute inset-y-0 right-0 w-[10px] bg-gradient-to-b from-[#24528A] via-[#102D55] to-[#0B2142] border-y border-[#D5E1F0]/45"
        />

        {/* Back Face (when rotated past 90deg) */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="absolute inset-0 backface-hidden flex flex-col border-l border-[#0B2142]"
        >
          <div className="h-[7.5%] w-full bg-[#102D55]" />
          <div className="flex-1 flex">
            <div className="w-[11%] h-full bg-[#102D55]" />
            <div className="flex-1 h-full bg-[#EAF0F8]/10 border border-white/25" />
            <div className="w-[14%] h-full bg-[#102D55]" />
          </div>
          <div className="h-[32%] w-full bg-[#0B2142] border-t border-[#24528A]/40" />
        </div>
      </div>

      {/* RIGHT OUTER ENTRANCE LEAF */}
      <div
        ref={rightDoorRef}
        style={{ transformOrigin: 'right center' }}
        className="relative w-1/2 h-full preserve-3d"
      >
        {/* Front Face: Deep-Navy Banquet Door + Clear Glass Vision Panel + Coffered Dado */}
        <div className="absolute inset-0 backface-hidden flex flex-col border-l border-[#0B2142] shadow-[inset_0_0_0_1px_rgba(213,225,240,0.22)]">
          {/* Top molded transom rail */}
          <div className="h-[7.5%] w-full bg-gradient-to-b from-[#0B2142] to-[#102D55] border-b border-[#416A9E]/55 shrink-0" />

          {/* Upper glass vision bay + stiles */}
          <div className="relative flex-1 flex min-h-0">
            {/* Inner meeting stile */}
            <div className="w-[11%] h-full bg-gradient-to-r from-[#0B2142] to-[#102D55] border-r border-[#416A9E]/45 shrink-0" />

            {/* Clear architectural beveled vision glass panel */}
            <div className="relative flex-1 h-full bg-[#EAF0F8]/[0.06] border border-[#D5E1F0]/45 overflow-hidden">
              <div
                style={{
                  background:
                    'linear-gradient(124deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.18) 15%, rgba(234,240,248,0.11) 42%, rgba(255,255,255,0.03) 56%, rgba(255,255,255,0.22) 78%, rgba(255,255,255,0.04) 100%)',
                }}
                className="absolute inset-0"
              />
              <div className="absolute inset-[6%] border border-[#D5E1F0]/35 pointer-events-none" />
              {/* Refined brushed silver architectural pull handle near meeting stile */}
              <div
                className="absolute left-[10%] top-[46%] h-[28%] w-[4.5px] sm:w-[5.5px] rounded-full bg-gradient-to-l from-[#D5E1F0] via-white to-[#416A9E] shadow-[0_2px_6px_rgba(11,33,66,0.5)]"
                aria-hidden="true"
              />
            </div>

            {/* Outer hinge stile */}
            <div className="w-[14%] h-full bg-gradient-to-l from-[#0B2142] to-[#102D55] border-l border-[#416A9E]/45 shrink-0" />
          </div>

          {/* Lock rail */}
          <div className="h-[5.5%] w-full bg-gradient-to-b from-[#102D55] to-[#0B2142] border-y border-[#416A9E]/45 shrink-0" />

          {/* Lower carved coffered banquet dado panel */}
          <div className="h-[22%] w-full bg-[#0B2142] px-[12%] py-[8%] flex items-center justify-center shrink-0">
            <div className="w-full h-full border border-[#416A9E]/55 bg-gradient-to-b from-[#102D55] to-[#0B2142] p-[8%] shadow-inner">
              <div className="w-full h-full border border-[#D5E1F0]/25 bg-[#0B2142]/65" />
            </div>
          </div>

          {/* Bottom threshold plinth rail */}
          <div className="h-[4.5%] w-full bg-[#0B2142] border-t border-[#24528A]/55 shrink-0" />
        </div>

        {/* Solid 10px 3D Door Edge Thickness */}
        <div
          style={{
            transformOrigin: 'left center',
            transform: 'rotateY(-90deg)',
          }}
          className="absolute inset-y-0 left-0 w-[10px] bg-gradient-to-b from-[#24528A] via-[#102D55] to-[#0B2142] border-y border-[#D5E1F0]/45"
        />

        {/* Back Face */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="absolute inset-0 backface-hidden flex flex-col border-r border-[#0B2142]"
        >
          <div className="h-[7.5%] w-full bg-[#102D55]" />
          <div className="flex-1 flex">
            <div className="w-[14%] h-full bg-[#102D55]" />
            <div className="flex-1 h-full bg-[#EAF0F8]/10 border border-white/25" />
            <div className="w-[11%] h-full bg-[#102D55]" />
          </div>
          <div className="h-[32%] w-full bg-[#0B2142] border-t border-[#24528A]/40" />
        </div>
      </div>
    </div>
  );
};
