"use client";

import { ContactForm } from "@/components/sub/contact-form";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/lib/motion";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-20 relative overflow-hidden"
    >
      {/* Background Video */}
      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-20 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/encryption-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>

      <motion.div
        variants={slideInFromTop}
        initial="initial"
        animate="animate"
        className="text-center mb-8"
      >
        <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
          Contact Me
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Ready to collaborate? Let's discuss your next project and bring your ideas to life.
        </p>
      </motion.div>

      <div className="w-full max-w-4xl mx-auto px-4">
        <ContactForm />
      </div>
    </section>
  );
}; 