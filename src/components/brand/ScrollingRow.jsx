import React from "react";
import { motion } from "framer-motion";

const ScrollingRow = ({ images, from = "0%", to = "-100%", bgColor }) => {
  return (
    <div className="flex overflow-hidden w-full">
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex flex-shrink-0"
      >
        {images.map((item, index) => (
          <div
            key={`first-${index}`}
            className={`w-40 h-24 flex items-center justify-center flex-col gap-2 border border-gray-200 ${bgColor ?? "bg-white"} shrink-0`}
          >
            <img
              src={item.src}
              alt={`Logo ${index}`}
              className="h-12 object-contain"
            />
            {item.title && (
              <h3 className="text-sm text-center">
                {item.title}
              </h3>
            )}
          </div>
        ))}
      </motion.div>

      {/* Second animated row (for seamless loop) */}
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex flex-shrink-0"
      >
        {images.map((item, index) => (
          <div
            key={`second-${index}`}
            className={`w-40 h-24 flex items-center justify-center flex-col gap-2 border border-gray-200 ${bgColor ?? "bg-white"} shrink-0`}
          >
            <img
              src={item.src}
              alt={`Logo ${index}`}
              className="h-12 object-contain"
            />
            {item.title && (
              <h3 className="text-sm text-center">
                {item.title}
              </h3>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollingRow;
