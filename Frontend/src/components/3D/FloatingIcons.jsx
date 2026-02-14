import { motion } from "framer-motion";
import { FaLeaf, FaGlobe, FaShieldAlt, FaCheckCircle } from "react-icons/fa";

const icons = [
  { Icon: FaLeaf, top: "10%", left: "15%" },
  { Icon: FaGlobe, top: "20%", right: "10%" },
  { Icon: FaShieldAlt, bottom: "20%", left: "8%" },
  { Icon: FaCheckCircle, bottom: "10%", right: "15%" },
];

const FloatingIcons = () => {
  return (
    <>
      {icons.map(({ Icon, ...style }, i) => (
        <motion.div
          key={i}
          className="absolute text-emerald-600 bg-white/70 backdrop-blur-lg p-3 rounded-full shadow-lg"
          style={style}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={22} />
        </motion.div>
      ))}
    </>
  );
};

export default FloatingIcons;
