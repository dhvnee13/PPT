"use client";

import Link from "next/link";
import { Diamond, ArrowRight, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-slate-950 overflow-hidden flex flex-col items-center justify-center text-white selection:bg-yellow-500/30">
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-[128px] delay-1000 animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="z-10 container mx-auto px-4 flex flex-col items-center text-center">
        
        {/* Animated Diamond Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", type: "spring" }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full" />
          <Diamond className="w-24 h-24 text-yellow-500 relative z-10 drop-shadow-[0_0_25px_rgba(234,179,8,0.5)]" />
        </motion.div>

        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12 space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-slate-400 bg-clip-text text-transparent">
            Diamond Leadership
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto">
            Building Legacy Through System, Strategy & Standards
          </p>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Link 
            href="/presentation/diamond"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full text-lg font-semibold tracking-wide hover:from-blue-500 hover:to-blue-600 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:-translate-y-1"
          >
            <span>Enter Presentation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 rounded-full border border-white/20" />
          </Link>
        </motion.div>

        {/* Feature Grid Mini-Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-400"
        >
          {[
            { icon: ShieldCheck, text: "Integrity Standards" },
            { icon: TrendingUp, text: "Expansion Strategy" },
            { icon: Users, text: "Leadership Duplication" }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3 group">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-yellow-500/30 transition-colors">
                <item.icon className="w-6 h-6 text-slate-500 group-hover:text-yellow-500 transition-colors" />
              </div>
              <span className="text-sm uppercase tracking-wider font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <footer className="absolute bottom-6 text-slate-600 text-sm font-light">
        © 2025 Diamond Leadership Assembly
      </footer>
    </main>
  );
}
