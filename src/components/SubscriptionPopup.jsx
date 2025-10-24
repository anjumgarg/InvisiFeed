import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";
import LoadingScreen from "./LoadingScreen";
import Link from "next/link";

export const SubscriptionPopup = ({ isOpen, onClose }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  const handleNavigation = (route) => {
    if (route === pathname) {
      onClose()
      return; // Same route, no loading screen
    }
    setLoading(true);
    onClose();
    
  };

  useEffect(() => {
    return () => {
      setLoading(false);
    };
  }, [pathname]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center "
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-[#0A0A0A] border-red-500/40 border rounded-lg p-6 max-w-md w-full mx-4 relative text-red-500 bg-gradient-to-br hover:from-red-500/10 transition-all duration-300 hover:border-red-400/60 hover:shadow-lg hover:shadow-red-500/20"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-red-500 hover:text-red-400 transition-colors duration-300"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <Lock className="h-12 w-12 text-red-500 animate-pulse" />
              </div>

              <h3 className="text-xl font-semibold">Upgrade to Pro</h3>

              <p className="text-red-400 text-sm">
                Unlock premium features and take your experience to the next level!
              </p>

              <div className="pt-4">
                <Link href="/pricing" onClick={() => handleNavigation("/pricing")}>
                <Button
                  className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-2 rounded-full shadow-md hover:shadow-red-500/30 focus:ring-2 focus:ring-red-400 transition-all duration-300 cursor-pointer transform hover:scale-105"
                  
                >
                  View Pricing Plans
                </Button>
                </Link>
                
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
