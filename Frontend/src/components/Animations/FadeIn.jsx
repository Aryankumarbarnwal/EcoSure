import { motion } from 'framer-motion';

const FadeIn = ({ children, direction = 'up', delay = 0, className = '', duration = 0.8 }) => {
  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ 
        opacity: 0, 
        ...directions[direction],
        scale: direction === 'none' ? 0.95 : 1
      }}
      whileInView={{ 
        opacity: 1, 
        x: 0, 
        y: 0,
        scale: 1
      }}
      viewport={{ 
        once: true, 
        amount: 0.2,
        margin: "-50px"
      }}
      transition={{ 
        duration: duration,
        delay: delay,
        ease: [0.22, 1, 0.36, 1],
        scale: {
          type: "spring",
          damping: 15,
          stiffness: 100
        }
      }}
      whileHover={{
        transition: { duration: 0.2 }
      }}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;