import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, ShieldCheck, Zap, BarChart3, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const HERO_IMAGES = [
    '/images/hero_image.png',
    '/images/hero_slide_2.png',
    '/images/hero_slide_3.png'
];

const Home = () => {
    const { t } = useLanguage();
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);
    return (
        <div className="flex flex-col items-center relative overflow-hidden bg-slate-50/30">
            {/* Modern Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-20" />

            {/* Animated Glowing Orbs */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-primary-100/40 via-transparent to-transparent -z-10 blur-3xl" />
            <div className="absolute top-20 right-[5%] w-[35rem] h-[35rem] bg-primary-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" />
            <div className="absolute top-40 left-[5%] w-[30rem] h-[30rem] bg-emerald-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />

            {/* Hero Section */}
            <section className="w-full min-h-[60vh] flex items-center pt-12 pb-16 md:pt-16 md:pb-24 lg:pt-20 lg:pb-12 px-4 relative z-10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex flex-col items-center lg:items-start text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="inline-flex items-center gap-2 p-2 px-5 rounded-full bg-white/80 backdrop-blur-sm border border-primary-100 text-primary-700 font-semibold text-sm mb-8 shadow-sm hover:shadow transition-all"
                        >
                            <Sparkles className="w-4 h-4 text-primary-500 animate-pulse" />
                            {t.home.badge}
                        </motion.div>

                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                            {t.home.heroTitle}
                        </h1>

                        <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-xl font-light leading-relaxed">
                            {t.home.heroDesc}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 mt-4 w-full sm:w-auto">
                            <Link to="/upload" className="group relative inline-flex items-center justify-center gap-2 px-8 py-5 font-bold text-white transition-all duration-300 bg-gradient-to-r from-primary-600 to-emerald-500 rounded-2xl hover:from-primary-50 hover:to-emerald-400 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary-500/25 focus:outline-none focus:ring-4 focus:ring-primary-500/50">
                                {t.home.startBtn}
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/about" className="inline-flex items-center justify-center px-8 py-5 font-bold transition-all duration-300 bg-white border border-slate-200 rounded-2xl text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-slate-100 shadow-sm">
                                {t.home.howBtn}
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="relative hidden lg:block"
                    >
                        {/* Image Backdrop Decorations */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100/50 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-100/50 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
                        
                        <div className="relative z-10 p-4 bg-white/40 backdrop-blur-md border border-white/60 rounded-[3rem] shadow-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            <AnimatePresence mode="wait">
                                <motion.img 
                                    key={currentSlide}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.8 }}
                                    src={HERO_IMAGES[currentSlide]} 
                                    alt="Plant Disease AI Scan" 
                                    className="w-full h-auto rounded-[2.5rem] shadow-sm transform group-hover:scale-[1.02] transition-transform duration-700 ease-out object-cover aspect-[4/3.5]"
                                />
                            </AnimatePresence>

                            {/* Slide Indicators */}
                            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-30">
                                {HERO_IMAGES.map((_, i) => (
                                    <button 
                                        key={i}
                                        onClick={() => setCurrentSlide(i)}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                            i === currentSlide ? 'bg-primary-500 w-6' : 'bg-white/50 border border-white/20 hover:bg-white/80'
                                        }`}
                                    />
                                ))}
                            </div>
                            
                            {/* Floating UI elements for 'WOW' factor */}
                            <motion.div 
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-12 -left-4 bg-white/90 backdrop-blur shadow-xl border border-slate-100 p-4 rounded-2xl flex items-center gap-3 z-20"
                            >
                                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <ShieldCheck className="w-6 h-6 text-emerald-600" />
                                </div>
                                <div className="pr-4">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Detection Status</p>
                                    <p className="text-sm font-bold text-slate-800">99.4% Accurate</p>
                                </div>
                            </motion.div>

                            <motion.div 
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-12 -right-4 bg-white/90 backdrop-blur shadow-xl border border-slate-100 p-4 rounded-2xl flex items-center gap-3 z-20"
                            >
                                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-primary-600" />
                                </div>
                                <div className="pr-4">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inference Speed</p>
                                    <p className="text-sm font-bold text-slate-800">&lt; 150ms</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="w-full py-16 bg-white/60 backdrop-blur-3xl px-4 border-t border-white/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent pointer-events-none -z-10" />
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">{t.home.whyTitle}</h2>
                        <p className="text-slate-500 text-base max-w-2xl mx-auto">{t.home.whyDesc}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                        <FeatureCard
                            icon={<ShieldCheck className="w-8 h-8 text-primary-600" />}
                            title={t.home.accuracyTitle}
                            description={t.home.accuracyDesc}
                            delay={0.1}
                        />
                        <FeatureCard
                            icon={<Zap className="w-8 h-8 text-emerald-600" />}
                            title={t.home.fastTitle}
                            description={t.home.fastDesc}
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={<BarChart3 className="w-8 h-8 text-blue-600" />}
                            title={t.home.expertTitle}
                            description={t.home.expertDesc}
                            delay={0.3}
                        />
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section className="w-full py-28 bg-gradient-to-br from-slate-900 via-primary-900 to-emerald-900 text-white px-4 rounded-[3.5rem] my-16 max-w-[96%] shadow-2xl overflow-hidden relative border border-white/10">
                {/* Decorative background for impact section */}
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-emerald-400 opacity-10 rounded-full blur-3xl"></div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20"
                    >
                        <Leaf className="w-12 h-12 text-emerald-400" />
                    </motion.div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight text-white">{t.home.impactTitle}</h2>
                    <p className="text-primary-100/90 text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        {t.home.impactDesc}
                    </p>
                    <Link to="/upload" className="inline-flex items-center gap-2 bg-white text-primary-900 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 hover:scale-105 transition-all shadow-lg">
                        {t.home.tryBtn} <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay, duration: 0.5 }}
        whileHover={{ y: -8, scale: 1.02 }}
        className="p-8 rounded-[2.5rem] border border-slate-200/50 bg-white/80 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:border-primary-200/50 transition-all duration-500 text-center group relative overflow-hidden"
    >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
            <div className="w-20 h-20 bg-gradient-to-br from-white to-slate-50 group-hover:from-primary-50 group-hover:to-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 transition-colors duration-500 shadow-sm border border-slate-100 group-hover:border-primary-100/50">
                {icon}
            </div>
            <h3 className="text-xl font-extrabold mb-4 text-slate-800 group-hover:text-primary-900 transition-colors">{title}</h3>
            <p className="text-slate-600 leading-relaxed text-base">{description}</p>
        </div>
    </motion.div>
);

export default Home;
