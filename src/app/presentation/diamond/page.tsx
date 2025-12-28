"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import FinsureLogo from '../../../components/FinsureLogo';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center mb-16"
            >
                <div className="inline-block p-2 mb-6 relative">
                    <div className="absolute inset-0 bg-blue-400/30 blur-2xl rounded-full animate-pulse" />
                    <FinsureLogo size={80} className="relative z-10 drop-shadow-2xl" />
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-300 mb-6 tracking-tight">
                    Finsure Academy
                </h1>
                <p className="text-2xl text-blue-200/80 font-light tracking-wide">
                    Strategic Leadership Assembly
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl relative z-10">
                {/* English Option */}
                <Link href="/presentation/diamond/english" className="group">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="h-full bg-slate-900/40 backdrop-blur-md border border-slate-700/50 p-10 rounded-3xl hover:bg-slate-800/60 hover:border-yellow-500/30 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-blue-500/10 flex flex-col items-center text-center"
                    >
                        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all">
                            <span className="text-4xl">🇬🇧</span>
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors">English Version</h2>
                        <p className="text-slate-400 text-lg">
                            The standard global leadership presentation.
                        </p>
                    </motion.div>
                </Link>

                {/* Hindi Option */}
                <Link href="/presentation/diamond/hindi" className="group">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="h-full bg-slate-900/40 backdrop-blur-md border border-slate-700/50 p-10 rounded-3xl hover:bg-slate-800/60 hover:border-orange-500/30 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-orange-500/10 flex flex-col items-center text-center"
                    >
                        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 group-hover:from-orange-500/30 group-hover:to-yellow-500/30 transition-all">
                            <span className="text-4xl">🇮🇳</span>
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">Hindi Version</h2>
                        <p className="text-slate-400 text-lg">
                            Hinglish version for better local connection.
                        </p>
                    </motion.div>
                </Link>
            </div>

            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-8 text-slate-500 font-mono text-sm"
            >
                Select your preferred language to continue
            </motion.footer>
        </div>
    );
};

export default LandingPage;
