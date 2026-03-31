import React, { useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface LoaderProps {
  isLoading: boolean;
  onComplete: () => void;
}
export const Loader = memo(({ isLoading, onComplete }: LoaderProps) => {
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      onComplete();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading, onComplete]);
  return (
    <AnimatePresence>
      {isLoading &&
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]"
        exit={{
          y: '-100%'
        }}
        transition={{
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1]
        }}>
        
          <motion.div
          className="font-heading text-4xl md:text-6xl font-bold text-[#f0f0f0]"
          animate={{
            x: [0, -4, 4, -2, 2, 0],
            color: ['#f0f0f0', '#1d9e75', '#378add', '#f0f0f0']
          }}
          transition={{
            duration: 0.6,
            delay: 0.3
          }}>
          
            Alan Donald
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

});