"use client";

import { motion } from "framer-motion";
import { Radio, Users, ShieldCheck } from "lucide-react";

const points = [
  { icon: Radio, title: "Easy to go live", text: "Start a live video or voice room from your phone. No extra equipment is needed." },
  { icon: Users, title: "Made for friends", text: "Rooms, chat, gifts and PK battles are built around spending time together." },
  { icon: ShieldCheck, title: "Clear rules", text: "Our Community Guidelines and Child Safety Standards are public, and reports are reviewed by people." },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Why <span className="text-gradient">Dhongi Live</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Dhongi Live is a live streaming and voice chat app where you can share your talent, join party rooms and meet new people.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {points.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-7 rounded-3xl glass-panel border border-white/10 space-y-3"
            >
              <Icon className="w-8 h-8 text-[#FF6BA0]" />
              <h3 className="text-xl font-extrabold text-white">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
