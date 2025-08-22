"use client";
import { motion } from "framer-motion";

const Dot=({ firstdot, secenddot })=> {
  return (
    <div className="relative w-3 h-10 flex justify-center items-center overflow-hidden">
      {/* First Dot */}
      <motion.div
        className={`absolute w-1.5 h-1.5 ${firstdot ?? "bg-blue-500"} rounded-full`}
        style={{ top: "25%" }}
        animate={{ y: [0, 4, 0] }} 
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* Second Dot */}
      <motion.div
        className={`absolute w-1.5 h-1.5 ${secenddot ?? "bg-[#9cc5ff]"} rounded-full`}
        style={{ bottom: "25%" }}
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
    </div>
  );
}
export default Dot