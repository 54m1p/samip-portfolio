"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(e.currentTarget);
    
    // 🔑 Web3Forms Free Access Key
    // This securely routes form data to queries@samipneupane.com.np
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    formData.append("access_key", accessKey || "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto border-t border-stone-900/60 text-warmText">
      <div className="text-center mb-16">
        <span className="text-sm uppercase tracking-[0.25em] text-amberAccent font-medium block mb-2">
          Get In Touch
        </span>
        <h2 className="text-3xl md:text-4xl font-heading font-normal tracking-wide">
          Let's Collaborate
        </h2>
      </div>

      <div className="bg-surface/20 border border-stone-800/40 rounded-2xl p-8 md:p-12 backdrop-blur-sm shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Name Field */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-mutedText mb-2 flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-amberAccent" /> Your Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="John Doe"
              className="w-full bg-background/50 border border-stone-800 rounded-xl px-4 py-3 text-warmText placeholder-stone-600 focus:outline-none focus:border-amberAccent/50 transition-colors duration-300"
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-mutedText mb-2 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amberAccent" /> Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="john@example.com"
              className="w-full bg-background/50 border border-stone-800 rounded-xl px-4 py-3 text-warmText placeholder-stone-600 focus:outline-none focus:border-amberAccent/50 transition-colors duration-300"
            />
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-mutedText mb-2 flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5 text-amberAccent" /> Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project..."
              className="w-full bg-background/50 border border-stone-800 rounded-xl px-4 py-3 text-warmText placeholder-stone-600 focus:outline-none focus:border-amberAccent/50 transition-colors duration-300 resize-none"
            />
          </div>

          {/* Submit Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto px-8 py-3 rounded-xl bg-amberAccent/10 border border-amberAccent/30 text-amberAccent hover:bg-amberAccent hover:text-background font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {isSubmitting ? (
                "Sending Message..."
              ) : (
                <>
                  Send Message <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Dynamic Status Notifications */}
        {submitStatus === "success" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/50 text-emerald-400 flex items-center gap-3 text-sm"
          >
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>Thank you! Your message has been sent successfully. I'll get back to you shortly.</span>
          </motion.div>
        )}

        {submitStatus === "error" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 rounded-xl bg-rose-950/30 border border-rose-900/50 text-rose-400 flex items-center gap-3 text-sm"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>Something went wrong. Please check your connection or try sending again later.</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}