"use client";
import Image from "next/image";
import { ReactNode } from "react";

interface YinYangLayoutProps {
  children: ReactNode;
}

export default function YinYangLayout({ children }: YinYangLayoutProps) {
  return (
    <div className="relative w-full bg-[#141312] text-warmText overflow-hidden">
      
      {/* 🌌 Atmospheric Artwork Canvas */}
      <div className="absolute inset-0 pointer-events-none z-0 min-h-screen">
        <div className="sticky top-0 w-full h-screen overflow-hidden">
          <Image
            src="/yantra.jpg" 
            alt="Yin Yang Spiritual Canvas"
            fill
            priority
            className="object-cover object-center opacity-20 mix-blend-luminosity scale-105"
          />
          
          {/* 🎨 Master Scrim Overlays to Blend with the Theme */}
          {/* Radial Vignette: Focuses light on the center features and blends edges seamlessly into your dark theme */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#141312_80%)]" />
          
          {/* Top and Bottom Fade: Seamless transitions between scrolling content */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#141312] via-transparent to-[#141312]" />
        </div>
      </div>

      {/* 🎭 Section Content Layer */}
      <div className="relative z-10 w-full">
        {children}
      </div>
      
    </div>
  );
}