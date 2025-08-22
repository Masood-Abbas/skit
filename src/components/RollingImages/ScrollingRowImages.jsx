import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ScrollingRowImages = ({ images, from = "0%", to = "-100%", bgColor }) => {
  console.log(images)
  return (
    <div className="flex overflow-hidden w-full">
      {/* First row */}
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex"
      >
        {images.map((item, index) => (
          <div
            key={`first-${index}`}
            className="relative w-64 h-72 mr-4 rounded-xl overflow-hidden"
          >
            <Image
              src={item.src}
              alt={`Image ${index}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </motion.div>

      {/* Duplicate row for seamless loop */}
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex"
      >
        {images.map((item, index) => (
          <div
            key={`second-${index}`}
            className="relative w-64 h-72 mr-4 rounded-xl overflow-hidden"
          >
            <Image
              src={item.src}
              alt={`Image ${index}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollingRowImages;
