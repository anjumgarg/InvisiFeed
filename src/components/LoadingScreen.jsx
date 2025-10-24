"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = "hidden";

    // Cleanup to re-enable scrolling after loading
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0A0A0A] flex items-center justify-center z-50">
      <div className="flex flex-col items-center space-y-4">
        {/* Modern Red/Black Loader */}
        <div className="relative">
          {/* Outer ring */}
          <motion.div
            className="w-16 h-16 border-4 border-red-500/20 rounded-full"
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          {/* Inner spinning ring */}
          <motion.div
            className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-red-500 border-r-red-500 rounded-full"
            animate={{ rotate: -360 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          {/* Center dot */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              className="w-3 h-3 bg-red-500 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
        
        {/* Loading text with animation */}
        <motion.div
          className="flex items-center space-x-1 text-red-500 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.span
            animate={{
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Loading
          </motion.span>
          <motion.div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1 h-1 bg-red-500 rounded-full"
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </motion.div>
        </motion.div>
        
        {/* Brand name */}
        <motion.div
          className="text-white/60 text-sm font-light tracking-wider"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Invoxly
        </motion.div>
      </div>
    </div>
  );
}
