"use client";

import { useState } from "react";
import TextRow from "./TextRow";

const textdata = [
  "Let's work together.",
  "Let's work together.",
  "Let's work together.",
  "Let's work together.",
  
];

const ScrollingText = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      className="relative  py-5 cursor-none my-20"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="w-[95%] mx-auto mask-x-from-80% mask-x-to-99%" >
        <TextRow text={textdata} from={0} to="-100%" />
        <TextRow text={textdata} from="-100%" to={0} />
      </div>

      {/* Custom Cursor */}
      {hovering && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            top: mousePos.y,
            left: mousePos.x,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            Let's Talk
          </div>
        </div>
      )}
    </div>
  );
};

export default ScrollingText;
