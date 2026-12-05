import React from 'react';

interface InnerBallroomDoorsProps {
  doorLeftSrc: string;
  doorRightSrc: string;
  leftDoorRef: React.RefObject<HTMLDivElement | null>;
  rightDoorRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Inner Grand Ballroom Double Doors:
 * Tall solid deep-navy lacquered molded coffered double doors seated inside
 * the marble transitional foyer, swinging inward in 3D space.
 */
export const InnerBallroomDoors: React.FC<InnerBallroomDoorsProps> = ({
  doorLeftSrc,
  doorRightSrc,
  leftDoorRef,
  rightDoorRef,
}) => {
  return (
    <div className="relative w-full h-full flex preserve-3d pointer-events-none">
      {/* LEFT INNER BALLROOM LEAF */}
      <div
        ref={leftDoorRef}
        style={{ transformOrigin: 'left center' }}
        className="relative w-1/2 h-full preserve-3d"
      >
        <div className="absolute inset-0 backface-hidden overflow-hidden">
          <img
            src={doorLeftSrc}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-fill block pointer-events-none"
          />
        </div>

        {/* 10px 3D door stile thickness */}
        <div
          style={{
            transformOrigin: 'right center',
            transform: 'rotateY(90deg)',
          }}
          className="absolute inset-y-0 right-0 w-[10px] bg-gradient-to-b from-[#24528A] via-[#102D55] to-[#0B2142] border-y border-[#D5E1F0]/40"
          aria-hidden="true"
        />

        {/* Interior ballroom face */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="absolute inset-0 backface-hidden bg-gradient-to-br from-[#102D55] to-[#0B2142] border border-[#24528A]/50 p-2"
          aria-hidden="true"
        >
          <div className="w-full h-full border border-[#416A9E]/35" />
        </div>
      </div>

      {/* RIGHT INNER BALLROOM LEAF */}
      <div
        ref={rightDoorRef}
        style={{ transformOrigin: 'right center' }}
        className="relative w-1/2 h-full preserve-3d"
      >
        <div className="absolute inset-0 backface-hidden overflow-hidden">
          <img
            src={doorRightSrc}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-fill block pointer-events-none"
          />
        </div>

        {/* 10px 3D door stile thickness */}
        <div
          style={{
            transformOrigin: 'left center',
            transform: 'rotateY(-90deg)',
          }}
          className="absolute inset-y-0 left-0 w-[10px] bg-gradient-to-b from-[#24528A] via-[#102D55] to-[#0B2142] border-y border-[#D5E1F0]/40"
          aria-hidden="true"
        />

        {/* Interior ballroom face */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="absolute inset-0 backface-hidden bg-gradient-to-bl from-[#102D55] to-[#0B2142] border border-[#24528A]/50 p-2"
          aria-hidden="true"
        >
          <div className="w-full h-full border border-[#416A9E]/35" />
        </div>
      </div>
    </div>
  );
};
