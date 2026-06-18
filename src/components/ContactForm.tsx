"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    
    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData)),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <section className="py-24 px-6 max-w-xl mx-auto bg-background text-warmText">
      <h2 className="text-3xl font-light tracking-wide mb-8 text-center">Begin a Conversation</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs uppercase tracking-widest text-mutedText mb-2">Your Name</label>
          <input required type="text" name="name" className="w-full bg-surface border-b border-stone-800 focus:border-amberAccent outline-none py-3 px-2 text-warmText transition-colors duration-300" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-mutedText mb-2">Email Address</label>
          <input required type="email" name="email" className="w-full bg-surface border-b border-stone-800 focus:border-amberAccent outline-none py-3 px-2 text-warmText transition-colors duration-300" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-mutedText mb-2">Your Query/ Message</label>
          <textarea required name="message" rows={4} className="w-full bg-surface border-b border-stone-800 focus:border-amberAccent outline-none py-3 px-2 text-warmText transition-colors duration-300 resize-none" />
        </div>
        <button type="submit" className="w-full py-4 border border-amberAccent/40 hover:border-amberAccent bg-surface/50 text-amberAccent text-sm uppercase tracking-widest transition-all duration-300">
          {status === "sending" ? "Sending..." : status === "success" ? "Message Sent Smoothly" : "Send Message"}
        </button>
      </form>
    </section>
  );
}