import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    CheckCircle2,
    AlertTriangle,
    AlertOctagon,
    ArrowLeft,
    RefreshCw,
    Stethoscope,
    ShieldCheck,
    Info,
    Activity,
    TrendingUp
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ResultsPage = () => {
    const { t, language } = useLanguage();
    const location = useLocation();
    const navigate = useNavigate();
    const { result, image } = location.state || {};

    useEffect(() => {
        if (!result) {
            navigate('/upload');
        } else {
            // Store result in sessionStorage for chatbot context
            sessionStorage.setItem('last_scan_result', JSON.stringify({
                plant: result.plant,
                disease: result.disease_name,
                status: result.health_status,
                description: result.description,
                confidence: result.confidence
            }));
        }
    }, [result, navigate]);

    if (!result) return null;

    const isError = result.status === 'error';
    const isHealthy = result.health_status === 'Healthy';
    const isDiseased = result.health_status === 'Diseased';
    const confidence = result.confidence ?? null;           // percentage e.g. 87.3
    const isLowConfidence = confidence !== null && confidence < 75;

    // Status colors mapping
    const statusColors = {
        healthy: {
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            text: 'text-emerald-700',
            iconBg: 'bg-emerald-100',
            icon: 'text-emerald-600',
            shadow: 'shadow-emerald-500/20'
        },
        diseased: {
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            text: 'text-amber-800',
            iconBg: 'bg-amber-100',
            icon: 'text-amber-600',
            shadow: 'shadow-amber-500/20'
        },
        error: {
            bg: 'bg-rose-50',
            border: 'border-rose-200',
            text: 'text-rose-800',
            iconBg: 'bg-rose-100',
            icon: 'text-rose-600',
            shadow: 'shadow-rose-500/20'
        }
    };

    const currentTheme = isHealthy ? statusColors.healthy : isDiseased ? statusColors.diseased : statusColors.error;

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 relative">
            {/* Background embellishments */}
            <div className={`absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl -z-10 opacity-30 ${currentTheme.iconBg}`} />
            <div className="absolute bottom-20 left-10 w-64 h-64 bg-primary-200/20 rounded-full blur-3xl -z-10" />

            <Link to="/upload" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 font-semibold mb-8 transition-colors bg-white/50 backdrop-blur px-4 py-2 rounded-full shadow-sm hover:shadow-md border border-slate-100">
                <ArrowLeft className="w-4 h-4" /> {t.results.backBtn}
            </Link>

            {/* Low confidence warning */}
            {isLowConfidence && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 flex items-start gap-3 bg-yellow-50 border border-yellow-300 text-yellow-800 px-5 py-4 rounded-2xl shadow-sm"
                >
                    <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0 text-yellow-600" />
                    <div>
                        <p className="font-bold text-sm">Low Confidence Result ({confidence}%)</p>
                        <p className="text-sm mt-0.5 text-yellow-700">
                            The AI model is not very certain about this diagnosis. Results may be inaccurate.
                            Try uploading a clearer, closer photo of the leaf for a better result.
                        </p>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Side: Image Preview */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    className="lg:col-span-5 relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/20 to-transparent -rotate-6 rounded-[2.5rem] -z-10 transform translate-y-4" />

                    <div className="card overflow-hidden rounded-[2.5rem] border-[8px] border-white shadow-2xl relative z-10 group">
                        <div className="absolute top-4 left-4 z-20">
                            {isHealthy && <span className="px-4 py-2 bg-white/90 backdrop-blur shadow-lg text-emerald-700 text-xs font-black rounded-xl tracking-widest uppercase flex items-center gap-2">
                                <Activity className="w-3 h-3" /> {t.results.healthyStatus}
                            </span>}
                            {isDiseased && <span className="px-4 py-2 bg-white/90 backdrop-blur shadow-lg text-amber-700 text-xs font-black rounded-xl tracking-widest uppercase flex items-center gap-2">
                                <AlertTriangle className="w-3 h-3" /> {t.results.diseasedStatus}
                            </span>}
                        </div>

                        <div className="aspect-[4/5] bg-slate-900 flex items-center justify-center relative overflow-hidden">
                            <img src={image} alt="Analyzed Plant" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                        </div>

                        <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-white/70 text-sm font-medium uppercase tracking-wider mb-1">{t.results.plantTypeLabel}</p>
                                    <h3 className="text-xl font-bold">{result.plant || 'Unknown'}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Results */}
                <div className="lg:col-span-7 space-y-8">
                    {/* Status Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`p-8 rounded-[2rem] border-2 shadow-xl relative overflow-hidden ${currentTheme.bg} ${currentTheme.border}`}
                    >
                        <div className={`absolute top-0 right-0 w-40 h-40 transform translate-x-12 -translate-y-12 rounded-full blur-2xl opacity-50 ${currentTheme.iconBg}`} />

                        <div className="flex items-start gap-6 relative z-10">
                            <div className={`p-5 rounded-2xl shadow-lg ring-4 ring-white/50 ${currentTheme.iconBg} ${currentTheme.icon}`}>
                                {isHealthy ? <CheckCircle2 className="w-12 h-12" /> :
                                    isDiseased ? <Stethoscope className="w-12 h-12" /> :
                                        <AlertOctagon className="w-12 h-12" />}
                            </div>
                            <div>
                                <h4 className={`text-sm font-bold uppercase tracking-widest mb-1 ${currentTheme.text} opacity-80`}>{t.results.badge}</h4>
                                <h2 className="text-3xl font-extrabold text-slate-900 mb-2 leading-tight">
                                    {isHealthy ? t.results.healthyDetected :
                                        isDiseased ? result.disease_name :
                                            t.results.errorDetected
                                    }
                                </h2>
                                <p className={`font-medium text-lg ${currentTheme.text}`}>
                                    {isHealthy ? t.results.healthyTip :
                                        isDiseased ? t.results.diseasedTip :
                                            t.results.errorTip
                                    }
                                </p>
                                {/* Confidence badge */}
                                {confidence !== null && (
                                    <div className={`mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border ${confidence >= 75
                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                            : confidence >= 50
                                                ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                                : 'bg-red-50 text-red-700 border-red-200'
                                        }`}>
                                        <TrendingUp className="w-3 h-3" />
                                        {t.results.accuracyLabel}: {confidence}%
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {/* Description */}
                        <div className="card p-8 md:col-span-2 shadow-lg border-slate-100 hover:shadow-xl transition-shadow rounded-[2rem]">
                            <h3 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-3">
                                <span className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Info className="w-5 h-5" /></span>
                                {t.results.descriptionTitle}
                            </h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                {result.description}
                            </p>
                        </div>

                        {/* Solutions / Recommendations */}
                        {result.solution && result.solution.length > 0 && (
                            <div className="card p-8 bg-slate-900 text-white md:col-span-2 shadow-2xl shadow-slate-900/20 rounded-[2rem] border-0 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl" />

                                <h3 className="text-xl font-extrabold mb-6 flex items-center gap-3 text-white relative z-10">
                                    <span className="p-2 bg-primary-500/20 text-primary-400 rounded-xl"><ShieldCheck className="w-5 h-5" /></span>
                                    {t.results.treatmentTitle}
                                </h3>

                                <div className="space-y-4 relative z-10">
                                    {result.solution.map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.4 + (idx * 0.1) }}
                                            className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center font-bold text-sm flex-shrink-0">
                                                {idx + 1}
                                            </div>
                                            <span className="text-slate-300 leading-relaxed pt-1">{item}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="pt-6"
                    >
                        <button
                            onClick={() => navigate('/upload')}
                            className="w-full btn-primary py-5 rounded-2xl flex items-center justify-center gap-3 text-xl font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                        >
                            <RefreshCw className="w-6 h-6" /> {t.results.newScanBtn}
                        </button>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ResultsPage;
