"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Layout, Smartphone, Compass, Trees } from "lucide-react";
import Image from "next/image";

const LotusIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="w-6 h-6 text-amberAccent"
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" className="opacity-10" />
    <path d="M12 6c-1.5 2.5-3 4-4.5 6 1.5 1.5 3 2 4.5 4 1.5-2 3-2.5 4.5-4-1.5-2-3-3.5-4.5-6z" />
    <path d="M12 12c-2-1.5-4-1.5-5.5-.5 1 2 2.5 3.5 5.5 4.5 3-1 4.5-2.5 5.5-4.5-1.5-1-3.5-1-5.5.5z" />
    <path d="M12 16c-3-1-5.5.5-6.5 2 2 .5 4.5 0 6.5-2zm0 0c3-1 5.5.5 6.5 2-2 .5-4.5 0-6.5-2z" />
  </svg>
);

function InstagramCard({ reelId }: { reelId: string }) {
  useEffect(() => {
    if ((window as any).instgrm) {
      (window as any).instgrm.Embeds.process();
    }
  }, [reelId]);

  return (
    <div className="w-full max-w-sm mx-auto bg-surface/60 backdrop-blur-md border border-stone-900 rounded-xl p-3 flex flex-col items-center h-full justify-center min-h-[440px] shadow-[0_0_50px_-12px_rgba(217,119,6,0.15)]">
      <blockquote
        className="instagram-media w-full"
        data-instgrm-permalink={`https://www.instagram.com/reel/${reelId}/`}
        data-instgrm-version="14"
        style={{ background: "#141312", width: "100%", margin: "0", padding: "0" }}
      />
      <Script src="//www.instagram.com/embed.js" strategy="lazyOnload" />
    </div>
  );
}

function TechDummyCanvas() {
  return (
    <div className="w-full max-w-sm mx-auto bg-surface/40 backdrop-blur-md border border-stone-900 rounded-xl p-6 flex flex-col items-center h-full justify-center min-h-[440px] shadow-[0_0_50px_-12px_rgba(217,119,6,0.08)] relative overflow-hidden group">
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.03),transparent_60%)]" />
      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        <div className="w-12 h-12 rounded-full border border-stone-800/80 flex items-center justify-center bg-background/40 text-stone-500">
          <Code className="w-5 h-5 stroke-[1.25]" />
        </div>
        <span className="text-xs uppercase tracking-[0.3em] text-stone-500 font-mono max-w-[240px] leading-relaxed">
          // Hover architecture options to parse specifications
        </span>
      </div>
    </div>
  );
}

const mindfulServices = [
  {
    icon: <LotusIcon />, 
    title: "Sound Healing & Yoga Sessions",
    desc: "Book private or corporate group sessions combining singing bowl sound therapy and structured yoga.",
    bgImage: "/yoga.jpg", 
    details: "Using specialized Himalayan singing bowls to emit therapeutic acoustic frequencies that reduce neurological stress, paired with structural body alignment yoga sessions."
  },
  {
    icon: <Trees className="w-6 h-6 text-amberAccent" />,
    title: "Guided Kathmandu Hikes",
    desc: "Curated single-day hiking itineraries along the valley’s premium ridge lines.",
    bgImage: "/kathmandu.jpg",
    details: "Escape the city hustle with fully coordinated logistics, private transport, and expert navigation through scenic viewpoint routes like Champadevi or Shivapuri."
  },
  {
    icon: <Compass className="w-6 h-6 text-amberAccent" />,
    title: "Tours and Trekking",
    desc: "Complete end-to-end organization and professional guiding services for multi-day treks.",
    bgImage: "/trekking.jpg",
    details: "Immersive high-altitude trail coordination, custom risk management profiles, safety protocols, and deep local tea-house partnerships across Nepal's iconic routes."
  }
];

const devServices = [
  {
    icon: <Code className="w-6 h-6 text-amberAccent" />,
    title: "Full-Stack Software Development",
    desc: "Custom engineering solutions building high-performance, robust web platforms.",
    bgImage: "/tech-code-bg.jpg", 
    details: "Architecting incredibly fast systems with React, Next.js App Router, Node.js API layers, and highly reliable data persistence structures optimized for scalability."
  },
  {
    icon: <Layout className="w-6 h-6 text-amberAccent" />,
    title: "Premium UI/UX Web Design",
    desc: "Designing intentional, high-converting layouts, modern typography, and clean minimalist user experiences.",
    bgImage: "/tech-design-bg.jpg",
    details: "Crafting beautiful interactive components, premium typography hierarchies, spatial balancing, and smooth micro-interactions that captivate your user base."
  },
  {
    icon: <Smartphone className="w-6 h-6 text-amberAccent" />,
    title: "Technical Systems Optimization",
    desc: "Auditing legacy systems, fixing performance bottlenecks, and securing digital infrastructure.",
    bgImage: "/tech-audit-bg.jpg",
    details: "Comprehensive audits of code execution speed, optimizing Core Web Vitals to hit 100% scores, improving SEO crawling paths, and ensuring system dependency security."
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState<"yin" | "yang">("yin");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const myFeaturedReelId = "DZkgylDsGzp";

  useEffect(() => {
    setHoveredIndex(null);
  }, [activeTab]);

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto relative overflow-hidden min-h-[850px]">
      
      {/* 🔮 Central Tab Switcher Container */}
      <div className="flex flex-col items-center mb-16 space-y-4">
        <span className="text-sm uppercase tracking-[0.25em] text-amberAccent font-medium font-body">
          Explore My Dual Offerings
        </span>
        <h2 className="text-4xl md:text-5xl font-heading font-normal tracking-wide mt-1 text-warmText">
          The Yin & The Yang
        </h2>
        
        <div className="relative p-1.5 bg-surface/40 backdrop-blur-md border border-stone-900 rounded-full flex items-center space-x-1 z-30 shadow-2xl mt-4">
          <button
            onClick={() => setActiveTab("yin")}
            className="relative px-8 py-2.5 text-sm font-medium tracking-wide rounded-full transition-colors duration-300"
          >
            {activeTab === "yin" && (
              <motion.div
                layoutId="activeGlowCapsule"
                className="absolute inset-0 bg-stone-900 border border-amberAccent/40 rounded-full shadow-[0_0_20px_rgba(217,119,6,0.2)]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 transition-colors duration-300 ${
              activeTab === "yin" ? "text-white font-semibold" : "text-mutedText hover:text-warmText"
            }`}>
              The Yin (Wellness)
            </span>
          </button>

          <button
            onClick={() => setActiveTab("yang")}
            className="relative px-8 py-2.5 text-sm font-medium tracking-wide rounded-full transition-colors duration-300"
          >
            {activeTab === "yang" && (
              <motion.div
                layoutId="activeGlowCapsule"
                className="absolute inset-0 bg-stone-900 border border-amberAccent/40 rounded-full shadow-[0_0_20px_rgba(217,119,6,0.2)]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 transition-colors duration-300 ${
              activeTab === "yang" ? "text-white font-semibold" : "text-mutedText hover:text-warmText"
            }`}>
              The Yang (Digital)
            </span>
          </button>
        </div>
      </div>

      {/* 🎭 Dynamic Content Stage */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          {activeTab === "yin" ? (
            <motion.div
              key="yin-content"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid lg:grid-cols-12 gap-12 items-stretch relative"
            >
              {/* LEFT COLUMN */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                {mindfulServices.map((service, i) => (
                  <div 
                    key={i}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`p-6 border rounded-xl backdrop-blur-sm transition-all duration-300 cursor-pointer flex items-center justify-between h-full ${
                      hoveredIndex === i 
                        ? "bg-surface/90 border-amberAccent/40 shadow-xl scale-[1.01]" 
                        : "bg-surface/30 border-stone-900/60"
                    }`}
                  >
                    <div className="flex gap-6 items-center w-full">
                      <div className="flex-shrink-0">
                        <div className={`p-4 bg-background border rounded-xl transition-colors duration-300 ${hoveredIndex === i ? 'border-amberAccent/40' : 'border-stone-800'}`}>
                          {service.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-heading font-medium text-warmText mb-1">{service.title}</h3>
                        <p className="text-sm text-mutedText font-body font-light leading-relaxed">{service.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* RIGHT COLUMN */}
              <div className="lg:col-span-6 w-full flex items-center justify-center min-h-[460px] relative">
                <AnimatePresence mode="wait">
                  {hoveredIndex === null ? (
                    <motion.div
                      key="yin-reel"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      className="w-full flex justify-center"
                    >
                      <InstagramCard reelId={myFeaturedReelId} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`yin-card-${hoveredIndex}`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="w-full h-full min-h-[440px] border border-stone-900 rounded-xl flex flex-col overflow-hidden shadow-2xl bg-background"
                    >
                      {/* Top Half: Vibrant Image Display */}
                      <div className="relative w-full h-48 bg-stone-950 overflow-hidden">
                        <div 
                          style={{ backgroundImage: `url(${mindfulServices[hoveredIndex].bgImage})` }}
                          className="absolute inset-0 bg-cover bg-center opacity-90 transition-transform duration-500 scale-100 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                      </div>
                      
                      {/* Bottom Half: Content Details */}
                      <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <h4 className="text-2xl font-heading font-medium text-warmText">
                            {mindfulServices[hoveredIndex].title}
                          </h4>
                          <p className="text-sm text-mutedText leading-relaxed font-body font-light">
                            {mindfulServices[hoveredIndex].details}
                          </p>
                        </div>
                        <div className="pt-2">
                          <button className="px-5 py-2 border border-amberAccent text-amberAccent text-xs tracking-widest font-medium rounded-full uppercase bg-amberAccent/5 hover:bg-amberAccent hover:text-background transition-all duration-300">
                            Book Session
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="yang-content"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid lg:grid-cols-12 gap-12 items-stretch relative"
            >
              {/* LEFT COLUMN */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                {devServices.map((service, i) => (
                  <div 
                    key={i}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`p-6 border rounded-xl backdrop-blur-sm transition-all duration-300 cursor-pointer flex items-center justify-between h-full ${
                      hoveredIndex === i 
                        ? "bg-surface/90 border-amberAccent/40 shadow-xl scale-[1.01]" 
                        : "bg-surface/30 border-stone-900/60"
                    }`}
                  >
                    <div className="flex gap-6 items-center w-full">
                      <div className="flex-shrink-0">
                        <div className={`p-4 bg-background border rounded-xl transition-colors duration-300 ${hoveredIndex === i ? 'border-amberAccent/40' : 'border-stone-800'}`}>
                          {service.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-heading font-medium text-warmText mb-1">{service.title}</h3>
                        <p className="text-sm text-mutedText font-body font-light leading-relaxed">{service.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* RIGHT COLUMN */}
              <div className="lg:col-span-6 w-full flex items-center justify-center min-h-[460px] relative">
                <AnimatePresence mode="wait">
                  {hoveredIndex === null ? (
                    <motion.div
                      key="yang-placeholder"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      className="w-full flex justify-center"
                    >
                      <TechDummyCanvas />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`yang-card-${hoveredIndex}`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="w-full h-full min-h-[440px] border border-stone-900 rounded-xl flex flex-col overflow-hidden shadow-2xl bg-background"
                    >
                      {/* Top Half Image Display (Fix from image_a000a1.jpg black block) */}
                      <div className="relative w-full h-48 bg-stone-950 overflow-hidden">
                        <div 
                          style={{ backgroundImage: `url(${devServices[hoveredIndex].bgImage})` }}
                          className="absolute inset-0 bg-cover bg-center opacity-90 transition-transform duration-500 scale-100 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                      </div>
                      
                      {/* Bottom Half: Content Details */}
                      <div className="p-6 space-y-4 w-full flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between border-b border-stone-900/60 pb-2 mb-1">
                            <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase">
                              SYSTEM MODULE // 0{hoveredIndex + 1}
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-amberAccent animate-pulse" />
                          </div>
                          <h4 className="text-2xl font-heading font-medium text-warmText">
                            {devServices[hoveredIndex].title}
                          </h4>
                          <p className="text-sm text-mutedText leading-relaxed font-body font-light">
                            {devServices[hoveredIndex].details}
                          </p>
                        </div>
                        <div className="pt-2 flex items-center justify-between">
                          <span className="text-[11px] font-mono tracking-wide text-stone-500">
                            STACK READY // PRODUCTION
                          </span>
                          <button className="text-xs font-heading tracking-widest text-amberAccent font-medium underline underline-offset-4 hover:text-warmText transition-colors duration-200 uppercase">
                            Request Architecture →
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </section>
  );
}