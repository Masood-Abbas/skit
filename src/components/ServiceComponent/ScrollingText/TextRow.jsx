import { motion } from "framer-motion";

const TextRow = ({ text, from = "0%", to = "-100%" }) => {
  return (
    <div className="flex overflow-hidden w-full py-2">
     
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="flex flex-shrink-0 whitespace-nowrap"
      >
        {text.map((item, index) => (
          <div
            key={`first-${index}`}
          >
            <span className="text-white var(--font-inter) text-[110px] md:text-[140px] 2xl:text-[200px] mr-12">{text}</span>
          </div>
        ))}
      </motion.div>
      <motion.div
        initial={{ x: from }}
        animate={{ x: to }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="flex flex-shrink-0 whitespace-nowrap"
      >
        {text.map((item, index) => (
          <div
            key={`first-${index}`}
          >
            <span className="text-white text-[110px] md:text-[140px] 2xl:text-[200px]] mr-12">{text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TextRow;
