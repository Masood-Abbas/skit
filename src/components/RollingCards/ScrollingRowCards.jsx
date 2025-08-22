import React from "react";
import { motion } from "framer-motion";

const ScrollingRowCards = ({ cards, from = "0%", to = "-100%" }) => {
  return (
    <div className="flex overflow-hidden relative ">
      {/* First row */}
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex"
      >
        {cards.map((item, index) => (
          <div
            key={`first-${index}`}
            className="w-70  h-90 mr-4 rounded-xl bg-white shadow p-5 flex flex-col justify-between"
          >
            <h3 className="text-[32px] font-semibold">{item.title}</h3>
            <p className="text-[19px] text-black">{item.description}</p>
          </div>
        ))}
      </motion.div>

      {/* Duplicate row for seamless loop */}
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex"
      >
        {cards.map((item, index) => (
          <div
            key={`second-${index}`}
            className="w-70  h-90 mr-4 rounded-xl bg-white shadow p-5 flex flex-col justify-between"
          >
            <h3 className="text-[32px] font-semibold">{item.title}</h3>
            <p className="text-[19px] text-black">{item.description}</p>
          </div>
        ))}
      </motion.div>

      {/* Gradient masks (left & right) */}
      <div className="pointer-events-none absolute top-0 left-0 w-30 h-full bg-gradient-to-r from-gray-100 to-transparent z-10" />
      <div className="pointer-events-none absolute top-0 right-0 w-30 h-full bg-gradient-to-l from-gray-100 to-transparent z-10" />
    </div>
  );
};

export default ScrollingRowCards;
