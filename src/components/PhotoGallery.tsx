"use client";
import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const galleryPhotos = [
  { id: 1, src: "/gallery/photo1.jpg", title: "Annapurna Base Camp", tag: "Trekking" },
  { id: 2, src: "/gallery/photo2.jpg", title: "Sound Healing Session", tag: "Wellness" },
  { id: 3, src: "/gallery/photo3.jpg", title: "Kathmandu Ridge Trails", tag: "Nature" },
  { id: 4, src: "/gallery/photo4.jpg", title: "Langtang Valley View", tag: "Adventure" },
  { id: 5, src: "/gallery/photo5.jpg", title: "Yoga Alignment Workshop", tag: "Mindfulness" },
  { id: 6, src: "/gallery/photo6.jpg", title: "Pokhara Lakeside Serenity", tag: "Travel" },
  { id: 7, src: "/gallery/photo7.jpg", title: "High-Altitude Basecamp", tag: "Trekking" },
  { id: 8, src: "/gallery/photo8.jpg", title: "Singing Bowl Workshop", tag: "Therapy" },
  { id: 9, src: "/gallery/photo9.jpg", title: "Shivapuri Peak Woods", tag: "Hiking" },
  { id: 10, src: "/gallery/photo10.jpg", title: "Digital Craft Workspace", tag: "Systems" },
  { id: 11, src: "/gallery/photo11.jpg", title: "Mountain Sunrise", tag: "Nature" },
  { id: 12, src: "/gallery/photo12.jpg", title: "Mountain Sunrise", tag: "Nature" },
];

export default function PhotoGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll effect loop
  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    let frameId: number;

    const autoScroll = () => {
      if (!isHovered && slider) {
        slider.scrollLeft += 1; // Auto-scroll velocity step

        // Infinite loop wrap mechanic
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0;
        }
      }
      frameId = requestAnimationFrame(autoScroll);
    };

    frameId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(frameId);
  }, [isHovered]);

  // Click Navigation Handler
  const handleManualSlide = (direction: "left" | "right") => {
    const slider = scrollRef.current;
    if (!slider) return;

    const cardWidth = 260; 
    const gap = 24;
    const step = cardWidth + gap; // Dynamic spacing jump configuration

    const targetScroll = slider.scrollLeft + (direction === "left" ? -step : step);

    slider.scrollTo({
      left: targetScroll,
      behavior: "smooth"
    });
  };

  // Duplicate photos for smooth looping track mechanics
  const doublePhotos = [...galleryPhotos, ...galleryPhotos];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-stone-900/60 relative">
      
      {/* 🌌 Header Area */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="text-sm uppercase tracking-[0.25em] text-amberAccent font-medium font-body flex items-center gap-2 mb-2">
            <ImageIcon className="w-4 h-4 stroke-[1.5]" /> Visual Chronicles
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-normal tracking-wide text-warmText">
            Captured Moments
          </h2>
        </div>

        {/* Left & Right Click Action Triggers */}
        <div className="flex items-center gap-3 relative z-30">
          <button
            onClick={() => handleManualSlide("left")}
            className="w-11 h-11 rounded-full border border-stone-800 flex items-center justify-center bg-surface/40 backdrop-blur-sm text-stone-400 hover:text-amberAccent hover:border-amberAccent/40 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Slide Left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleManualSlide("right")}
            className="w-11 h-11 rounded-full border border-stone-800 flex items-center justify-center bg-surface/40 backdrop-blur-sm text-stone-400 hover:text-amberAccent hover:border-amberAccent/40 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Slide Right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 🚀 Photo Slider Track (pointer-events-none removed to allow clean clicking) */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full overflow-x-auto no-scrollbar flex gap-6 select-none relative z-10"
        style={{ scrollbarWidth: "none" }}
      >
        {doublePhotos.map((photo, idx) => (
          <div
            key={`${photo.id}-${idx}`}
            className="flex-shrink-0 w-[230px] h-[320px] md:w-[260px] md:h-[360px] rounded-2xl bg-surface/20 border border-stone-900/80 overflow-hidden relative"
          >
            {/* Color Image Presentation Block */}
            <div className="absolute inset-0 bg-stone-950">
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-black/10 z-10" />
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 768px) 230px, 260px"
                className="object-cover opacity-100"
                priority={idx < 4}
              />
            </div>

            {/* 📝 Content Metadata Framework (Commented out for later custom edits) */}
            {/* <div className="absolute inset-0 z-20 p-5 flex flex-col justify-end items-start">
              <span className="text-[9px] font-mono tracking-widest text-amberAccent uppercase px-2 py-0.5 bg-background/80 border border-stone-800 rounded mb-1.5 backdrop-blur-sm">
                {photo.tag}
              </span>
              <h3 className="text-base font-heading font-medium text-white shadow-sm drop-shadow-sm">
                {photo.title}
              </h3>
            </div> 
            */}
          </div>
        ))}
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}