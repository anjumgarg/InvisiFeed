"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  UserPlus,
  Upload,
  QrCode,
  Send,
  MessageSquare,
  FileText,
} from "lucide-react";

const steps = [
  {
    title: "Register your business",
    description: "Sign in with Google or create an account to get started",
    icon: UserPlus,
    delay: 0.1,
  },
  {
    title: "Create or upload invoice",
    description:
      "Create a new invoice or upload an existing one to convert it into a Smart Invoice",
    icon: Upload,
    delay: 0.2,
  },
  {
    title: "Generate Smart Invoice",
    description:
      "Our system extracts invoice number and returns a Smart Invoice with QR code/link to feedback form",
    icon: FileText,
    delay: 0.3,
  },
  {
    title: "Send to customer",
    description:
      "Send the PDF to your customer - they scan and submit feedback anonymously or non-anonymously",
    icon: Send,
    delay: 0.4,
  },
  {
    title: "View feedback",
    description:
      "Access feedback in your dashboard with full analytics and insights",
    icon: MessageSquare,
    delay: 0.5,
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-12 sm:py-24 bg-[#0A0A0A] relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0A0A0A] via-[#0A0A0A] to-[#000000] opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xl font-semibold text-red-500 mb-4 group-hover:text-red-400 transition-colors duration-300"
          >
            How Invoxly Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Simple steps to collect honest, anonymous feedback from your
            customers
          </motion.p>
        </div>

        <div className="relative">
          {/* Connection Line */}

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 sm:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: step.delay }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-red-500/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-red-500/30">
                      <Icon className="w-8 h-8 text-red-500 group-hover:animate-bounce" />
                    </div>
                    <h3 className="text-red-500 font-medium mb-2 animate-pulse">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
