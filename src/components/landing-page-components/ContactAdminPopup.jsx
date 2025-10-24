"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";


export default function ContactAdminPopup({ open, onOpenChange }) {


  const handleSubmit = () => {
    window.open("mailto:invoxly@gmail.com", "_blank");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] bg-[#0A0A0A] border hover:border-red-400 border-red-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20">
        <DialogHeader>
          <DialogTitle className="text-white">Stay in touch</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <p className="text-sm text-gray-400">
              Contact our admin for any updates or queries regarding paid plans.
            </p>
          </div>

          <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/30" onClick={handleSubmit}>Contact Admin</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
