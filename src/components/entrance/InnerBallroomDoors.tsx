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
    <div
      data-testid="inner-ballroom-doors"
      className="relative w-full h-full flex preserve-3d pointer-events-none"
    >
      {/* LEFT INNER BALLROOM LEAF */}
      <div
        ref={leftDoorRef}
        style={{ transformOrigin: 'left center' }}
        className="relative w-1/2 h-full preserve-3d"
      >
        <div className="absolute inset-0 backface-hidden overflow-hidden border-r border-[#071731]">
          <img
            src={doorLeftSrc}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-fill block pointer-events-none"
          />
        </div>

        {/* Interior ballroom face (visible only once rotated past 90deg) */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="absolute inset-0 backface-hidden bg-gradient-to-br from-[#102D55] to-[#0B2142] border border-[#24528A]/45"
          aria-hidden="true"
        />
      </div>

      {/* RIGHT INNER BALLROOM LEAF */}
      <div
        ref={rightDoorRef}
        style={{ transformOrigin: 'right center' }}
        className="relative w-1/2 h-full preserve-3d"
      >
        <div className="absolute inset-0 backface-hidden overflow-hidden border-l border-[#071731]">
          <img
            src={doorRightSrc}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-fill block pointer-events-none"
          />
        </div>

        {/* Interior ballroom face (visible only once rotated past 90deg) */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="absolute inset-0 backface-hidden bg-gradient-to-bl from-[#102D55] to-[#0B2142] border border-[#24528A]/45"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
