import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, ImageIcon, AlertCircle, Loader2, Sparkles, CheckCircle2, Zap, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { predictDisease } from '../services/api';

const SUPPORTED_CROPS = [
    { name: 'Tomato', icon: '🍅' },
    { name: 'Potato', icon: '🥔' },
    { name: 'Corn', icon: '🌽' },
    { name: 'Apple', icon: '🍎' },
    { name: 'Grape', icon: '🍇' },
    { name: 'Pepper', icon: '🫑' },
    { name: 'Cherry', icon: '🍒' },
    { name: 'Peach', icon: '🍑' }
];

const UploadPage = () => {
    const { t } = useLanguage();
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState(null);
    const [isHovered, setIsHovered] = useState(false);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    window.onUploadProgress = (progress) => {
        setUploadProgress(progress);
    };

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) {
                setError('File size too large. Max 10MB.');
                return;
            }
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setError(null);
        }
    };

    const clearSelection = () => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setError(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleUpload = async () => {
        if (!selectedImage) return;
        setIsUploading(true);
        setError(null);
        setUploadProgress(0);

        try {
            const result = await predictDisease(selectedImage);
            navigate('/results', { state: { result, image: previewUrl } });
        } catch (err) {
            setError(err.message || 'An error occurred during prediction.');
            setIsUploading(false);
        }
    };

    return (
        <div className="relative min-h-[90vh] overflow-hidden bg-slate-50/50 py-12 px-4">
            {/* Animated Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-primary-200/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] bg-emerald-200/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 font-bold text-xs uppercase tracking-widest mb-6 shadow-sm">
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        {t.scanner.badge}
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        {t.scanner.heroTitle}
                    </h2>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
                        {t.scanner.heroDesc}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left Column: Upload Area */}
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`relative group p-8 rounded-[2.5rem] transition-all duration-500 overflow-hidden ${
                                isHovered ? 'shadow-2xl' : 'shadow-xl'
                            } bg-white/70 backdrop-blur-2xl border border-white`}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            {/* Decorative Corner Gradient */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-transparent rounded-bl-[100px]" />

                            <AnimatePresence mode="wait">
                                {!previewUrl ? (
                                    <motion.div
                                        key="dropzone"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onClick={() => fileInputRef.current?.click()}
                                        className="relative flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[2rem] p-16 text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-all group/zone"
                                    >
                                        <div className="w-24 h-24 bg-gradient-to-br from-primary-50 to-white rounded-3xl flex items-center justify-center mb-8 shadow-sm group-hover/zone:scale-110 group-hover/zone:shadow-xl transition-all duration-500">
                                            <Upload className="w-12 h-12 text-primary-600" />
                                        </div>
                                        <h3 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">{t.scanner.dropzoneTitle}</h3>
                                        <p className="text-lg text-slate-500 mb-8 max-w-xs font-medium">{t.scanner.dropzoneDesc}</p>
                                        
                                        <button className="flex items-center gap-2 px-10 py-4 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-500/30 transition-all active:scale-95">
                                            <ImageIcon className="w-5 h-5" /> {t.scanner.selectBtn}
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="preview"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="space-y-8"
                                    >
                                        <div className="relative rounded-[2rem] overflow-hidden bg-slate-900 shadow-inner group/img">
                                            <img src={previewUrl} alt="Preview" className="w-full max-h-[400px] object-contain mx-auto" />
                                            {!isUploading && (
                                                <button
                                                    onClick={clearSelection}
                                                    className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl hover:bg-red-500 hover:text-white text-slate-900 transition-all font-bold flex items-center gap-2"
                                                >
                                                    <X className="w-5 h-5" /> {t.scanner.removeBtn}
                                                </button>
                                            )}
                                        </div>

                                        {isUploading ? (
                                            <div className="p-8 bg-slate-900 rounded-[2rem] space-y-6">
                                                <div className="flex justify-between items-end">
                                                    <div className="space-y-1">
                                                        <p className="text-primary-400 text-xs font-bold uppercase tracking-widest">{t.scanner.statusLabel}</p>
                                                        <h4 className="text-white text-xl font-bold">
                                                            {uploadProgress < 100 ? t.scanner.uploading : t.scanner.analyzing}
                                                        </h4>
                                                    </div>
                                                    <span className="text-3xl font-black text-white">{uploadProgress}%</span>
                                                </div>
                                                <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden p-1 shadow-inner">
                                                    <motion.div
                                                        className="h-full bg-gradient-to-r from-primary-500 to-emerald-400 rounded-full"
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${uploadProgress}%` }}
                                                    />
                                                </div>
                                                <div className="flex items-center gap-3 text-slate-400 bg-white/5 p-4 rounded-xl border border-white/10">
                                                    <Sparkles className="w-5 h-5 text-primary-400" />
                                                    <span className="text-xs font-semibold leading-relaxed tracking-wide">
                                                        {t.scanner.processingDesc}
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col sm:flex-row gap-4">
                                                <button
                                                    onClick={handleUpload}
                                                    className="relative overflow-hidden group/btn flex-1 py-5 bg-gradient-to-r from-primary-600 to-emerald-600 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-primary-500/30 transition-all hover:scale-[1.02]"
                                                >
                                                    <Sparkles className="w-6 h-6 animate-pulse" /> {t.scanner.identifyBtn}
                                                    <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-500" />
                                                </button>
                                                <button
                                                    onClick={clearSelection}
                                                    className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all"
                                                >
                                                    {t.scanner.cancelBtn}
                                                </button>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-6 p-5 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 text-red-700 shadow-sm"
                                >
                                    <div className="p-2 bg-red-100 rounded-lg">
                                        <AlertCircle className="w-5 h-5" />
                                    </div>
                                    <p className="font-bold">{error}</p>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>

                    {/* Right Column: Guidance & Info */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Tips Card */}
                        <div className="p-8 bg-slate-900 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
                            <h4 className="text-xl font-black mb-6 flex items-center gap-2">
                                <Info className="w-6 h-6 text-primary-400" /> {t.scanner.tipsTitle}
                            </h4>
                            <ul className="space-y-4">
                                {[
                                    t.scanner.tip1,
                                    t.scanner.tip2,
                                    t.scanner.tip3,
                                    t.scanner.tip4
                                ].map((tip, i) => (
                                    <li key={i} className="flex items-start gap-4 text-sm font-medium text-slate-300">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Supported Species Card */}
                        <div className="p-8 bg-white rounded-[2.5rem] shadow-xl border border-slate-100">
                            <h4 className="text-xl font-black text-slate-800 mb-6">{t.scanner.supportedTitle}</h4>
                            <div className="grid grid-cols-4 gap-4">
                                {SUPPORTED_CROPS.map((crop) => (
                                    <div key={crop.name} className="flex flex-col items-center group/crop">
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl mb-2 group-hover/crop:bg-primary-50 group-hover/crop:scale-110 transition-all group-hover/crop:shadow-md border border-slate-100">
                                            {crop.icon}
                                        </div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{crop.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageSelect}
                    accept="image/*"
                    className="hidden"
                />
            </div>
        </div>
    );
};

export default UploadPage;
