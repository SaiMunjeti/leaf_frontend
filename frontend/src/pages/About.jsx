import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Brain, ClipboardCheck, Wheat, Droplets, Sun, Sparkles, Phone, Shield, CheckCircle2, Volume2, ArrowRightCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProcessStep = ({ number, icon, title, desc, delay, img }) => {
    const { language } = useLanguage();

    // Pre-load voices for reliability
    useEffect(() => {
        const loadVoices = () => {
            window.speechSynthesis.getVoices();
        };
        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    const speakInstruction = () => {
        // Stop any current speech
        window.speechSynthesis.cancel();
        
        const voices = window.speechSynthesis.getVoices();
        const text = `${title}. ${desc}`;
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Find best voice for the language
        let selectedVoice = null;
        if (language === 'te') {
            // Priority: Local Telugu voice -> Any Telugu voice -> Default
            selectedVoice = voices.find(v => v.lang === 'te-IN') || 
                            voices.find(v => v.lang.startsWith('te')) ||
                            voices.find(v => v.name.toLowerCase().includes('telugu'));
            utterance.lang = selectedVoice ? selectedVoice.lang : 'te-IN';
        } else {
            selectedVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Google')) ||
                            voices.find(v => v.lang.startsWith('en'));
            utterance.lang = selectedVoice ? selectedVoice.lang : 'en-US';
        }

        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }
        
        // Choose a friendly rate and pitch
        utterance.rate = language === 'te' ? 0.8 : 0.9;
        utterance.pitch = 1.0;

        utterance.onerror = (event) => {
            console.error('SpeechSynthesisUtterance error:', event.error);
        };
        
        window.speechSynthesis.speak(utterance);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.6 }}
            className="flex flex-col items-center text-center p-6 bg-white rounded-[3rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all group overflow-hidden"
        >
            {/* Step Image */}
            <div className="w-full aspect-square mb-10 overflow-hidden rounded-[2rem] border-4 border-white shadow-inner bg-slate-100 relative">
                <img 
                    src={img} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4 w-12 h-12 bg-slate-900 border-4 border-white text-white rounded-full flex items-center justify-center font-black text-2xl shadow-xl z-20">
                    {number}
                </div>
                
                {/* Audio Voice Guide Button */}
                <button 
                    onClick={speakInstruction}
                    className="absolute bottom-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 text-primary-600 hover:bg-primary-600 hover:text-white transition-all flex items-center gap-2 font-bold text-xs ring-4 ring-white active:scale-95 group/btn"
                >
                    <Volume2 className="w-5 h-5 animate-pulse group-hover/btn:scale-125 transition-transform" /> {language === 'te' ? 'వినండి' : 'Listen'}
                </button>
            </div>

            <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl shadow-sm flex items-center justify-center border border-emerald-100 mb-6">
                    {icon}
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-3 tracking-tight">Step {number}: {title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed px-2 mb-4">{desc}</p>
            </div>
        </motion.div>
    );
};

const About = () => {
    const { t } = useLanguage();
    return (
        <div className="max-w-7xl mx-auto py-16 px-4 relative overflow-hidden">
            {/* Soft Background Colors */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-100/30 rounded-full blur-[100px] -z-10" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mb-24"
            >
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-sm mb-6 shadow-sm border border-emerald-200 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" /> {t.about.badge}
                </div>
                <h1 className="text-2xl md:text-4xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
                    {t.about.heroTitle}
                </h1>
                <p className="text-sm text-slate-600 max-w-2xl mx-auto font-bold leading-relaxed">
                    {t.about.heroDesc}
                </p>
            </motion.div>

            {/* Simple 3-Step Process with Images & Audio cues */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32 relative">
                <ProcessStep 
                    number="1"
                    img="/images/step_1.png"
                    icon={<Camera className="w-8 h-8" />}
                    title={t.about.step1}
                    desc={t.about.step1Desc}
                    delay={0.1}
                />
                <ProcessStep 
                    number="2"
                    img="/images/step_2.png"
                    icon={<Brain className="w-8 h-8" />}
                    title={t.about.step2}
                    desc={t.about.step2Desc}
                    delay={0.2}
                />
                <ProcessStep 
                    number="3"
                    img="/images/step_3.png"
                    icon={<ClipboardCheck className="w-8 h-8" />}
                    title={t.about.step3}
                    desc={t.about.step3Desc}
                    delay={0.3}
                />
            </div>

            {/* Visual Conclusion Section */}
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-32 relative rounded-[4rem] overflow-hidden shadow-2xl bg-gradient-to-r from-emerald-900 to-slate-900 p-1 lg:p-4 border-8 border-white"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="p-8 lg:p-16 text-white space-y-8">
                        <ArrowRightCircle className="w-16 h-16 text-emerald-400" />
                        <h2 className="text-2xl font-black tracking-tight leading-tight">{t.about.resultTitle}</h2>
                        <p className="text-base text-emerald-100/70 font-medium">{t.about.resultDesc}</p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-base font-bold"><CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t.about.saveHarvest}</li>
                            <li className="flex items-center gap-3 text-base font-bold"><CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t.about.noWaste}</li>
                            <li className="flex items-center gap-3 text-base font-bold"><CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t.about.growing}</li>
                        </ul>
                    </div>
                    <div className="relative h-[400px] lg:h-[600px] rounded-[3.5rem] overflow-hidden border-4 border-white shadow-2xl">
                        <img 
                            src="/images/hero_image.png" 
                            alt="Healthy Farm Results" 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                </div>
            </motion.div>

            {/* Key Benefits Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-12 bg-white rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Wheat className="w-40 h-40 text-emerald-600" />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">{t.about.whyTitle}</h2>
                    <div className="space-y-6">
                        <BenefitItem 
                            icon={<Droplets className="text-emerald-500" />} 
                            title={t.about.saveMoney} 
                            text={t.about.saveMoneyDesc}
                        />
                        <BenefitItem 
                            icon={<Sun className="text-amber-500" />} 
                            title={t.about.earlyWarning} 
                            text={t.about.earlyWarningDesc}
                        />
                        <BenefitItem 
                            icon={<Phone className="text-primary-500" />} 
                            title={t.about.easyUse} 
                            text={t.about.easyUseDesc}
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="p-10 bg-gradient-to-br from-emerald-900 via-slate-900 to-primary-900 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden group">
                        {/* Decorative glow */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-3xl group-hover:bg-emerald-400/20 transition-all duration-700" />
                        
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/20 backdrop-blur-sm">
                            <Shield className="w-8 h-8 text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-black mb-4 tracking-tight leading-tight">{t.about.guardianTitle}</h3>
                        <p className="text-emerald-50/80 text-sm leading-relaxed font-medium mb-6">
                            {t.about.guardianDesc}
                        </p>
                        <div className="flex items-center gap-3 text-emerald-400 text-sm font-black uppercase tracking-widest">
                            <CheckCircle2 className="w-5 h-5" /> {t.about.trusted}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Subtle Tech Section at Bottom */}
            <div className="text-center opacity-40 hover:opacity-100 transition-opacity">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">A Note for Technical Experts</p>
                <p className="text-xs text-slate-500 max-w-xl mx-auto">
                    PlantScan uses a Vision Transformer (ViT) architecture trained on 50,000+ images. 
                    The backend is powered by FastAPI and the model is based on Microsoft's ViT-Base research.
                </p>
            </div>
        </div>
    );
};



const BenefitItem = ({ icon, title, text }) => (
    <div className="flex gap-6 items-start">
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100">
            {React.cloneElement(icon, { size: 24 })}
        </div>
        <div>
            <h4 className="font-black text-base text-slate-900 mb-1">{title}</h4>
            <p className="text-xs text-slate-500 font-medium">{text}</p>
        </div>
    </div>
);

export default About;
