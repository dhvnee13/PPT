"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Diamond,
    TrendingUp,
    Users,
    Target,
    Shield,
    Map,
    Calendar,
    Award,
    CheckCircle,
    Zap,
    Maximize2,
    Minimize2,
    AlertTriangle,
    Lightbulb,
    Home as HomeIcon,
    type LucideIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FinsureLogo from '../../../../components/FinsureLogo';
import Link from 'next/link';



interface Slide {
    type: string;
    title?: string;
    subtitle?: string;
    footer?: string;
    icon?: LucideIcon;
    content?: { label: string; text: string }[];
    quote?: string;
    items?: { from: string; to: string }[];
    formula?: string;
    steps?: { num: string; title: string; desc: string }[];
    upward?: string[];
    downward?: string[];
    mantra?: string;
    warning?: string;
    agenda?: { time: string; item: string }[];
    note?: string;
    points?: string[];
    checklist?: string[];
    mandate?: string;
    rule?: string;
    description?: string;
    timeline?: string;
    pillars?: { title: string; points: string[] }[];
    commitments?: { num: string; text: string }[];
    actions?: string[];
    closing?: string;
}

const slides: Slide[] = [
    // Slide 1: Title
    {
        type: 'title',
        title: 'PILLARS OF FINSURE ACADEMY',
        subtitle: 'Building Legacy Through System, Strategy & Standards',
        footer: 'Q1 Strategic Leadership Assembly | For Supreme Leaders'
    },
    // Slide 2: Opening Impact
    {
        type: 'content',
        title: 'Overview',
        icon: Diamond,
        content: [
            { label: "Today's Purpose", text: "Elevate leadership excellence across our organization" },
            { label: "Who This Is For", text: "Leaders ready to scale with integrity" },
            { label: "What We'll Cover", text: "Ownership mindset • System duplication • Expansion strategy • Ethical standards" }
        ]
    },
    // Slide 3: Leadership Shift
    {
        type: 'comparison',
        title: 'From Team Member to Business Owner',
        quote: '"Your upline was your training ground. Your downline is your empire."',
        items: [
            { from: 'Waiting for direction', to: 'Setting the direction' },
            { from: 'Following the system', to: 'Embodying the system' },
            { from: 'Building a team', to: 'Building a business' },
            { from: 'Shared responsibility', to: 'Total ownership' }
        ]
    },
    // Slide 4: Monthly Rhythm
    {
        type: 'framework',
        title: 'Week 1 = Win or Lose the Month',
        subtitle: 'The Monthly Rhythm',
        icon: Calendar,
        formula: 'Monthly Target ÷ 4 weeks ÷ 7 days = Daily Actions',
        steps: [
            { num: '1', title: 'Review', desc: 'What worked/didn\'t work last month' },
            { num: '2', title: 'Strategize', desc: 'Break down monthly goals into sprints' },
            { num: '3', title: 'Assign', desc: 'Who does what by when' },
            { num: '4', title: 'Commit', desc: 'Public accountability to targets' }
        ]
    },
    // Slide 5: Communication Code
    {
        type: 'directional',
        title: 'The Communication Code',
        subtitle: 'What Goes Up vs. What Goes Down',
        upward: ['Challenges', 'Problems', 'Strategic questions'],
        downward: ['Vision', 'Victories', 'Validation', 'Encouragement'],
        mantra: '"Culture flows downward. Protect your team\'s belief system."'
    },
    // Slide 6: Duplication
    {
        type: 'process',
        title: 'Duplication Without Distortion',
        subtitle: 'The 3-Step Mastery Model',
        icon: TrendingUp,
        steps: [
            { num: '1', title: 'LEARN IT DEEPLY', desc: 'Master every detail of the system' },
            { num: '2', title: 'LIVE IT PERSONALLY', desc: 'Apply it consistently in your business' },
            { num: '3', title: 'TEACH IT PURELY', desc: 'Pass it on without distortion' }
        ],
        warning: 'If your Silver leaders are doing it differently than you, the breakdown happened at YOUR level.'
    },
    // Slide 7: Counseling
    {
        type: 'agenda',
        title: 'Silver+ Counseling Sessions',
        subtitle: 'Every 15 Days (Non-Negotiable)',
        icon: Users,
        agenda: [
            { time: '0-10 min', item: 'Wins & Recognition' },
            { time: '10-25 min', item: 'Numbers Review (actual vs. target)' },
            { time: '25-40 min', item: 'Obstacle Identification & Solutions' },
            { time: '40-50 min', item: 'Next 15-Day Action Plan' },
            { time: '50-60 min', item: 'Training/Skill Development' }
        ],
        note: 'Small course corrections prevent major derailments.'
    },
    // Slide 8: Integrity
    {
        type: 'principle',
        title: 'Integrity is Non-Negotiable',
        subtitle: 'The Promise You Can Keep',
        icon: Shield,
        quote: '"Trust takes years to build, seconds to break, and forever to repair."',
        points: [
            'Only commit to what the system actually delivers',
            'Promise less, deliver more—always.',
            'Your reputation is your only real asset',
            'Fast money built on lies creates slow failure'
        ]
    },
    // Slide: Comfort Zone Message
    {
        type: 'content',
        title: 'Break The Comfort Zone',
        subtitle: 'The Lesson of Pompling City',
        icon: AlertTriangle,
        content: [
            { label: "The Situation", text: "A fire broke out in the jungle, 25km away from Pompling City." },
            { label: "The Ignorance", text: "People ignored the distant threat, staying comfortable in their routine." },
            { label: "The Chaos", text: "Inaction led to unavoidable disaster when the fire reached the city." },
            { label: "The Message", text: "Distant threats become immediate disasters if you stay in your comfort zone." }
        ]
    },
    // Slide 9: Expansion
    {
        type: 'challenge',
        title: 'Growth Lives Outside Your Zip Code',
        subtitle: 'Territorial Expansion',
        icon: Map,
        mandate: 'Identify 2-3 new cities for development this quarter',
        checklist: [
            'Market research completed',
            'Launch event planned: Recognize achievers and provide motivation',
            'Local leadership prospect identified',
            '90-day support calendar blocked',
            'Ensure at least one training session per month'
        ]
    },
    // Slide 10: New City Protocol
    {
        type: 'rule',
        title: 'If You Open It, You Own It',
        subtitle: 'New City Commitment Protocol',
        icon: Target,
        rule: 'The 15-Day Rule',
        description: 'Once you launch a new territory, you MUST be physically present at least every 15 days until a Silver+ leader emerges.',
        timeline: 'Plan for 3-6 months of intensive support per new city.'
    },
    // Slide 11: System Discipline
    {
        type: 'pillars',
        title: 'The System is the Boss',
        subtitle: 'Not Your Opinion',
        pillars: [
            {
                title: 'Vertical Alignment',
                points: ['Weekly check-ins minimum', 'Consult before major decisions', 'Stay updated on changes', 'Success flows through this channel']
            },
            {
                title: 'System Adherence',
                points: ['Follow the proven path', 'Use approved materials', 'Attend mandatory events', 'Compliance protects everyone']
            }
        ]
    },
    // Slide 12: Diamond Commitment
    {
        type: 'code',
        title: 'The Diamond Commitment',
        subtitle: 'What We Stand For',
        icon: Award,
        commitments: [
            { num: '1', text: 'Ownership - No excuses, only solutions' },
            { num: '2', text: 'Planning - Week 1 micro-planning is sacred' },
            { num: '3', text: 'Positivity - Culture flows from the top' },
            { num: '4', text: 'Precision - Duplication without distortion' },
            { num: '5', text: 'Presence - Show up for your leaders' },
            { num: '6', text: 'Integrity - Promise only what you can deliver' },
            { num: '7', text: 'Expansion - Comfort zones are for quitters' },
            { num: '8', text: 'Support - New cities get 15-day touchpoints' },
            { num: '9', text: 'Alignment - Stay connected to source' },
            { num: '10', text: 'Discipline - The system is non-negotiable' }
        ]
    },
    // Slide 13: Call to Action
    {
        type: 'action',
        title: 'Your Next 48 Hours',
        icon: Zap,
        actions: [
            'Schedule your Week 1 micro-planning sessions (within 7 days)',
            'Calendar your next Silver+ counseling session (15-day cycle)',
            'Identify your new city expansion target for Q1',
            'Audit your last training session—did you duplicate accurately?',
            'Connect with your active upline this week'
        ],
        closing: '"Diamonds aren\'t found at the surface. They\'re formed under pressure, deep underground, over time. You\'ve earned this rank. Now let\'s build leaders who build empires."'
    },
    // Slide 14: Thank You
    {
        type: 'thankyou',
        title: 'THANK YOU',
        quote: 'Leadership is about having a 360° vision. When you change the way you look at things, the things you look at change.'
    }
];

const DiamondPresentation = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [slideDirection, setSlideDirection] = useState(0); // 1 for right, -1 for left

    const toggleFullScreen = useCallback(() => {
        if (!document.fullscreenElement) {
            void document.documentElement.requestFullscreen().catch((err: unknown) => {
                const message = err instanceof Error ? err.message : 'Unknown error';
                console.error(`Error attempting to enable fullscreen: ${message}`);
            });
            setIsFullScreen(true);
        } else {
            if (document.exitFullscreen) {
                void document.exitFullscreen();
                setIsFullScreen(false);
            }
        }
    }, []);

    const nextSlide = useCallback(() => {
        if (currentSlide < slides.length - 1) {
            setSlideDirection(1);
            setCurrentSlide((prev) => prev + 1);
        }
    }, [currentSlide]);

    const prevSlide = useCallback(() => {
        if (currentSlide > 0) {
            setSlideDirection(-1);
            setCurrentSlide((prev) => prev - 1);
        }
    }, [currentSlide]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'f') toggleFullScreen();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlide, nextSlide, prevSlide, toggleFullScreen]);

    // Shared Header Component
    const Header = ({ title, subtitle, icon: Icon }: { title?: string, subtitle?: string, icon?: LucideIcon }) => (
        <div className="flex items-center gap-6 mb-8 pb-6 border-b border-slate-700/50">
            {Icon && (
                <div className="p-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl shadow-lg shadow-yellow-500/20">
                    <Icon className="w-8 h-8 text-slate-900" />
                </div>
            )}
            <div>
                {title && <h2 className="text-4xl font-bold text-white tracking-tight">{title}</h2>}
                {subtitle && <p className="text-xl text-blue-200 mt-1 font-light">{subtitle}</p>}
            </div>
        </div>
    );

    const renderSlide = (slide: Slide) => {
        switch (slide.type) {
            case 'title':
                return (
                    <div className="h-full flex flex-col items-center justify-center text-center px-12 relative overflow-hidden">
                        {/* Ambient Background Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px]" />

                        <div className="relative z-10">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="inline-block mb-12 relative"
                            >
                                <div className="absolute inset-0 bg-blue-400/30 blur-2xl rounded-full animate-pulse" />
                                <FinsureLogo size={160} className="relative z-10 drop-shadow-2xl" />
                            </motion.div>

                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-300 mb-6 tracking-tight drop-shadow-sm"
                            >
                                {slide.title}
                            </motion.h1>

                            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-8" />

                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-2xl md:text-3xl text-blue-200 font-light mb-16 max-w-4xl mx-auto leading-relaxed"
                            >
                                {slide.subtitle}
                            </motion.p>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="inline-block px-8 py-3 bg-slate-800/50 backdrop-blur-md rounded-full border border-slate-600/50 text-yellow-400 font-medium tracking-wide text-sm uppercase"
                            >
                                {slide.footer}
                            </motion.div>
                        </div>
                    </div>
                );

            case 'content':
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} icon={slide.icon} />
                        <div className="grid gap-6">
                            {slide.content?.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-yellow-500/50 hover:bg-slate-800/60 transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    <h3 className="text-xl font-bold text-yellow-400 mb-2 uppercase tracking-wider text-sm">{item.label}</h3>
                                    <p className="text-2xl text-slate-100 font-light leading-relaxed">{item.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );

            case 'comparison':
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} subtitle={slide.quote} />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                            {/* LEFT SIDE: FROM (Team Member) */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-red-950/20 border border-red-900/30 rounded-2xl p-8 flex flex-col"
                            >
                                <div className="flex items-center gap-4 mb-8 border-b border-red-900/50 pb-4">
                                    <div className="p-3 bg-red-900/30 rounded-full text-red-500">
                                        <AlertTriangle className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-red-400">TEAM MEMBER</h3>
                                        <p className="text-red-300/60 text-sm uppercase tracking-wider">Stop Thinking Like This</p>
                                    </div>
                                </div>

                                <div className="space-y-6 flex-1">
                                    {slide.items?.map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-4 opacity-70 group hover:opacity-100 transition-opacity">
                                            <div className="mt-1">
                                                <div className="w-6 h-6 rounded-full border border-red-500/50 flex items-center justify-center text-red-500">
                                                    <span className="text-xs font-bold">✕</span>
                                                </div>
                                            </div>
                                            <p className="text-xl text-red-100 font-light line-through decoration-red-500/50 decoration-2">{item.from}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* RIGHT SIDE: TO (Business Owner) */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="bg-green-950/20 border border-green-900/30 rounded-2xl p-8 flex flex-col relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

                                <div className="flex items-center gap-4 mb-8 border-b border-green-900/50 pb-4 relative z-10">
                                    <div className="p-3 bg-green-900/30 rounded-full text-green-500">
                                        <Diamond className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-green-400">BUSINESS OWNER</h3>
                                        <p className="text-green-300/60 text-sm uppercase tracking-wider">Start Thinking Like This</p>
                                    </div>
                                </div>

                                <div className="space-y-6 flex-1 relative z-10">
                                    {slide.items?.map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-4">
                                            <div className="mt-1">
                                                <CheckCircle className="w-6 h-6 text-green-500 shadow-lg shadow-green-500/20" />
                                            </div>
                                            <p className="text-xl text-white font-medium">{item.to}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                );

            case 'framework':
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} subtitle={slide.subtitle} icon={slide.icon} />

                        <div className="bg-gradient-to-r from-yellow-900/20 to-transparent border-l-4 border-yellow-500 p-6 rounded-r-xl mb-12">
                            <p className="text-2xl font-mono text-yellow-200">{slide.formula}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {slide.steps?.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex gap-5 hover:bg-slate-800 transition-colors"
                                >
                                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-blue-900/50 flex-shrink-0">
                                        {step.num}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                        <p className="text-slate-400">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );

            case 'directional':
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} subtitle={slide.subtitle} />

                        <div className="grid grid-cols-2 gap-16 mb-12">
                            {/* Upward */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-red-500/5 blur-3xl rounded-full" />
                                <div className="relative border border-red-900/50 bg-gradient-to-b from-red-950/20 to-transparent rounded-2xl p-8 h-full">
                                    <div className="flex items-center gap-4 mb-6 text-red-400">
                                        <div className="p-2 bg-red-900/30 rounded-lg"><TrendingUp className="w-6 h-6 rotate-180" /></div>
                                        <h3 className="text-2xl font-bold tracking-wider">UPWARD</h3>
                                    </div>
                                    <ul className="space-y-4">
                                        {slide.upward?.map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-red-200/80">
                                                <AlertTriangle className="w-4 h-4" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Downward */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-green-500/5 blur-3xl rounded-full" />
                                <div className="relative border border-green-900/50 bg-gradient-to-b from-green-950/20 to-transparent rounded-2xl p-8 h-full">
                                    <div className="flex items-center gap-4 mb-6 text-green-400">
                                        <div className="p-2 bg-green-900/30 rounded-lg"><TrendingUp className="w-6 h-6" /></div>
                                        <h3 className="text-2xl font-bold tracking-wider">DOWNWARD</h3>
                                    </div>
                                    <ul className="space-y-4">
                                        {slide.downward?.map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-green-200/80">
                                                <CheckCircle className="w-4 h-4" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <p className="text-center text-xl italic text-yellow-400/90 font-serif">
                            {slide.mantra}
                        </p>
                    </div>
                );

            case 'process':
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} subtitle={slide.subtitle} icon={slide.icon} />

                        <div className="flex items-stretch justify-between gap-4 mb-16 relative">
                            {/* Connecting Line */}
                            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-700 -z-10 -translate-y-1/2" />

                            {slide.steps?.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.2 }}
                                    className="flex-1 bg-slate-900 border border-slate-600 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300"
                                >
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 mx-auto shadow-lg shadow-blue-900/50 ring-4 ring-slate-900">
                                        {step.num}
                                    </div>
                                    <h3 className="text-xl font-bold text-center text-white mb-3">{step.title}</h3>
                                    <p className="text-center text-slate-400 leading-relaxed">{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl flex items-start gap-4">
                            <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                            <p className="text-lg text-red-200">{slide.warning}</p>
                        </div>
                    </div>
                );

            case 'agenda':
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-6xl mx-auto">
                        <Header title={slide.title} subtitle={slide.subtitle} icon={slide.icon} />

                        <div className="space-y-2 mb-10">
                            {slide.agenda?.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-6 p-4 rounded-lg hover:bg-white/5 transition-colors border-b border-slate-800"
                                >
                                    <div className="w-32 font-mono text-yellow-400 font-bold text-lg text-right">{item.time}</div>
                                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                                    <div className="text-xl text-slate-100">{item.item}</div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="bg-gradient-to-r from-yellow-500/10 to-transparent border-l-4 border-yellow-500 p-6 rounded-r-lg">
                            <div className="flex items-center gap-3 text-yellow-200">
                                <Lightbulb className="w-5 h-5" />
                                <p className="text-lg italic">{slide.note}</p>
                            </div>
                        </div>
                    </div>
                );

            case 'code': // Used for slide 12
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} subtitle={slide.subtitle} icon={slide.icon} />

                        <div className="grid grid-cols-2 gap-4">
                            {slide.commitments?.map((commitment, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="flex items-center gap-4 bg-slate-800/40 p-4 rounded-lg border border-slate-700/50 hover:bg-slate-800/80 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 flex items-center justify-center font-bold text-sm flex-shrink-0">
                                        {commitment.num}
                                    </div>
                                    <p className="text-slate-200 font-medium">{commitment.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );

            default: // Handles principle, challenge, rule, pillars, action
                return (
                    <div className="h-full px-12 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                        <Header title={slide.title} subtitle={slide.subtitle} icon={slide.icon} />

                        {/* Context-aware Sub-layout */}
                        {slide.quote && (
                            <div className="mb-10 text-center relative p-8">
                                <span className="absolute top-0 left-0 text-6xl text-slate-700 font-serif">&quot;</span>
                                <p className="text-3xl text-white font-light font-serif relative z-10">{slide.quote}</p>
                                <span className="absolute bottom-0 right-0 text-6xl text-slate-700 font-serif">&quot;</span>
                            </div>
                        )}

                        {slide.mandate && (
                            <div className="bg-yellow-500 text-slate-900 p-6 rounded-xl mb-8 text-center font-bold text-2xl shadow-lg shadow-yellow-500/20">
                                {slide.mandate}
                            </div>
                        )}

                        {slide.rule && (
                            <div className="bg-blue-600 p-8 rounded-2xl mb-8 text-center shadow-2xl shadow-blue-900/50">
                                <h3 className="text-3xl font-bold text-white mb-2">{slide.rule}</h3>
                                <p className="text-xl text-blue-100">{slide.description}</p>
                            </div>
                        )}

                        {/* Dynamic Lists/Grids based on content */}
                        <div className={`grid gap-6 ${slide.pillars ? 'grid-cols-2' : slide.points ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>

                            {/* Generic Points */}
                            {slide.points?.map((point, idx) => (
                                <motion.div key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.1 }} className="bg-slate-800/50 p-6 rounded-xl flex items-start gap-4 border border-slate-700">
                                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                    <p className="text-lg text-slate-200">{point}</p>
                                </motion.div>
                            ))}

                            {/* Checklists */}
                            {slide.checklist?.map((item, idx) => (
                                <motion.div key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.1 }} className="flex items-center gap-4 bg-slate-800/30 p-4 rounded-lg border-b border-slate-700">
                                    <div className="w-6 h-6 rounded border-2 border-slate-500 flex items-center justify-center">
                                        <div className="w-3 h-3 bg-yellow-500 rounded-sm" />
                                    </div>
                                    <p className="text-xl text-slate-200">{item}</p>
                                </motion.div>
                            ))}

                            {/* Pillars/Columns */}
                            {slide.pillars?.map((pillar, idx) => (
                                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.2 }} className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700">
                                    <h3 className="text-2xl font-bold text-yellow-400 mb-6 border-b border-slate-700 pb-2">{pillar.title}</h3>
                                    <ul className="space-y-4">
                                        {pillar.points.map((p, i) => (
                                            <li key={i} className="flex items-start gap-3 text-slate-300">
                                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2.5" />
                                                <span className="flex-1">{p}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}

                            {/* Action Items */}
                            {slide.actions && (
                                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-700 space-y-6">
                                    {slide.actions?.map((action, idx) => (
                                        <div key={idx} className="flex items-start gap-4 group">
                                            <div className="w-8 h-8 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500 group-hover:text-white transition-colors">
                                                <CheckCircle className="w-5 h-5" />
                                            </div>
                                            <p className="text-xl text-white group-hover:text-green-300 transition-colors">{action}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {slide.closing && (
                            <div className="mt-12 text-center p-8 bg-gradient-to-r from-transparent via-slate-800 to-transparent">
                                <p className="text-2xl italic text-yellow-100 font-serif leading-relaxed">{slide.closing}</p>
                            </div>
                        )}

                        {slide.timeline && (
                            <div className="mt-8 flex items-center justify-center gap-3 text-yellow-400 bg-yellow-400/10 py-3 rounded-lg border border-yellow-400/20">
                                <Calendar className="w-5 h-5" />
                                <span className="font-mono font-bold uppercase">{slide.timeline}</span>
                            </div>
                        )}
                    </div>
                );
            case 'thankyou':
                return (
                    <div className="h-full flex flex-col items-center justify-center text-center px-12 relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px]" />
                        <div className="relative z-10 max-w-5xl mx-auto">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="mb-12"
                            >
                                <h1 className="text-7xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-500 drop-shadow-2xl tracking-tight">
                                    {slide.title}
                                </h1>
                            </motion.div>

                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="relative"
                            >
                                <span className="text-6xl text-blue-500/30 absolute -top-10 -left-10 font-serif">"</span>
                                <p className="text-3xl md:text-5xl font-light text-slate-100 leading-tight font-serif italic">
                                    {slide.quote}
                                </p>
                                <span className="text-6xl text-blue-500/30 absolute -bottom-10 -right-10 font-serif">"</span>
                            </motion.div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className={`w-full bg-slate-950 font-sans text-slate-200 overflow-hidden relative flex flex-col ${isFullScreen ? 'fixed inset-0 z-50 h-screen' : 'h-screen'}`}>

            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-overlay" />

            {/* Persistent Corner Logo (not on title slide) */}
            {currentSlide !== 0 && (
                <div className="absolute top-6 right-6 z-40 opacity-80 hover:opacity-100 transition-opacity">
                    <FinsureLogo size={48} />
                </div>
            )}

            {/* Main Slide Stage */}
            <div className="flex-1 relative z-10 overflow-y-auto overflow-x-hidden">
                <AnimatePresence mode="popLayout" initial={false} custom={slideDirection}>
                    <motion.div
                        key={currentSlide}
                        custom={slideDirection}
                        initial={{ opacity: 0, x: slideDirection > 0 ? 100 : -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: slideDirection > 0 ? -100 : 100, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="h-full w-full"
                    >
                        {renderSlide(slides[currentSlide]!)}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Control Bar */}
            <div className={`h-20 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex items-center justify-between px-6 z-20 ${isFullScreen ? 'absolute bottom-0 left-0 right-0' : ''}`}>

                {/* Progress Bar (Bottom Edge) */}
                <div className="absolute top-0 left-0 h-1 bg-slate-800 w-full">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 to-yellow-500 transition-all duration-500 ease-out"
                        style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                    />
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-500 font-mono">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                        <HomeIcon className="w-5 h-5" />
                    </Link>
                    <span className="hidden sm:inline text-slate-600">|</span>
                    <span>{currentSlide + 1} / {slides.length}</span>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleFullScreen}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors hidden md:block"
                        title="Toggle Fullscreen"
                    >
                        {isFullScreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                    </button>

                    <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-lg border border-slate-700">
                        <button
                            onClick={prevSlide}
                            disabled={currentSlide === 0}
                            className="p-2 text-slate-300 hover:bg-slate-700 hover:text-white rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextSlide}
                            disabled={currentSlide === slides.length - 1}
                            className="p-2 text-slate-300 hover:bg-blue-600 hover:text-white rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DiamondPresentation;
