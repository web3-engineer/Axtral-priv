"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import HyperLogo from "src/components/ui/hyper-text";

export default function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogoComplete = () => {
    setExiting(true);
    setTimeout(() => {
      onComplete();
    }, 500); // tempo do fade out
  };

  if (!mounted) return <div className="fixed inset-0 z-[99999] bg-white dark:bg-[#030014]" />;

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white dark:bg-[#030014] overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      <div className="relative flex flex-col items-center justify-center w-full">
        <AnimatePresence mode="wait">
          {!exiting && (
            <motion.div
              key="logo-phase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ 
                opacity: 0, 
                scale: 0.9, 
                filter: "blur(10px)",
                transition: { duration: 0.5 } 
              }}
              className="flex items-center justify-center"
            >
              <HyperLogo 
                duration={3000} 
                logoWidth={180} 
                logoHeight={60}
                onComplete={handleLogoComplete} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}