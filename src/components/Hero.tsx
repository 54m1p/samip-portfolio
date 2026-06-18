"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  // Replace this with the video ID of your trek, singing bowl session, or mountains
  const videoId = "rfGOloT5i0Y"; 

  useEffect(() => {
    // This loads the YouTube Iframe API script dynamically
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    if (firstScriptTag && firstScriptTag.parentNode) {
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    // This global function executes automatically once the API script finishes downloading
    (window as any).onYouTubeIframeAPIReady = () => {
      new (window as any).YT.Player('bg-video-frame', {
        events: {
          onReady: (event: any) => {
            event.target.mute(); // Hard force mute to bypass all browser protections
            event.target.playVideo();
          },
          onStateChange: (event: any) => {
            // Force continuous looping manually if the playlist parameter slips up
            if (event.data === (window as any).YT.PlayerState.ENDED) {
              event.target.playVideo();
            }
          }
        }
      });
    };
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Background Video Holder */}
      <div className="absolute inset-0 pointer-events-none scale-105 select-none opacity-30 mix-blend-lighten">
        <iframe
          id="bg-video-frame"
          className="w-full h-full object-cover aspect-video absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1`}
          allow="autoplay; encrypted-media"
          title="Ambient Background Loop"
        />
      </div>

      {/* Deep Warm Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

      {/* Typography Canvas */}
      <div className="z-10 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-light tracking-wide text-warmText mb-4"
        >
          Samip Neupane
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl font-light tracking-widest text-amberAccent uppercase"
        >
          Wellness • Nature • Modern Web Design
        </motion.p>
      </div>
    </section>
  );
}