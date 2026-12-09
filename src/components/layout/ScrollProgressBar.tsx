'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#9B7822] via-[#EBD082] to-[#D4AF37] origin-left rtl:origin-right z-50 pointer-events-none"
      style={{ scaleX, willChange: 'transform' }}
    />
  );
}
