import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Leaf, History, Info, Home as HomeIcon, Upload as UploadIcon } from 'lucide-react';
import Home from './pages/Home';
import UploadPage from './pages/Upload';
import ResultsPage from './pages/Result';
import About from './pages/About';

import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Languages as Globe } from 'lucide-react';

const Navbar = () => {
    const { language, toggleLanguage, t } = useLanguage();
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-primary-500/30">
                        <Leaf className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-primary-700 transition-colors">Plant<span className="text-primary-500">Scan</span> A.I.</span>
                </Link>

                <div className="flex items-center gap-3 md:gap-8 text-sm font-bold tracking-wide">
                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <NavLink to="/" isActive={isActive('/')} icon={<HomeIcon className="w-4 h-4" />}>{t.nav.home}</NavLink>
                        <NavLink to="/upload" isActive={isActive('/upload')} icon={<UploadIcon className="w-4 h-4" />}>{t.nav.scanner}</NavLink>
                        <NavLink to="/about" isActive={isActive('/about')} icon={<Info className="w-4 h-4" />}>{t.nav.about}</NavLink>
                    </div>
                    
                    {/* Always-visible Language Selector */}
                    <button 
                        onClick={toggleLanguage}
                        className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-slate-100/50 hover:bg-slate-200/50 rounded-xl transition-all border border-slate-200/50 group/lang"
                    >
                        <Globe className="w-4 h-4 text-primary-500 group-hover/lang:rotate-12 transition-transform" />
                        <span className="text-slate-700 text-xs md:text-sm">{language === 'en' ? 'తెలుగు' : 'English'}</span>
                    </button>

                    <Link to="/upload" className="hidden sm:inline-flex btn-primary py-2.5 px-6 rounded-xl hover:-translate-y-0.5 shadow-md hover:shadow-xl transition-all">{t.nav.launch}</Link>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, children, isActive, icon }) => (
    <Link
        to={to}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 relative overflow-hidden group ${isActive ? 'text-primary-700 bg-primary-50' : 'text-slate-500 hover:text-primary-600 hover:bg-slate-50'}`}
    >
        <span className={`relative z-10 flex items-center gap-2 ${isActive ? 'scale-105' : 'group-hover:scale-105'} transition-transform`}>
            {icon}
            {children}
        </span>
    </Link>
);

const Footer = () => {
    const { t } = useLanguage();
    return (
    <footer className="bg-slate-900 border-t border-slate-800 py-16 px-4 mt-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            <div>
                <div className="flex items-center gap-2 mb-6 group cursor-pointer inline-flex">
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg group-hover:shadow-primary-500/50">
                        <Leaf className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-black tracking-tight text-white">Plant<span className="text-primary-400">Scan</span> AI</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                    {t.footer.desc}
                </p>
            </div>
            <div>
                <h4 className="font-bold mb-6 text-white tracking-widest uppercase text-sm">{t.footer.quickLinks}</h4>
                <ul className="space-y-4 text-sm text-slate-400 font-medium">
                    <li><Link to="/" className="hover:text-primary-400 transition-colors flex items-center gap-2 hover:translate-x-1"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> {t.nav.home}</Link></li>
                    <li><Link to="/upload" className="hover:text-primary-400 transition-colors flex items-center gap-2 hover:translate-x-1"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> {t.nav.scanner}</Link></li>
                    <li><Link to="/about" className="hover:text-primary-400 transition-colors flex items-center gap-2 hover:translate-x-1"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> {t.nav.about}</Link></li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-16 pt-8 flex justify-center items-center text-xs text-slate-500 font-medium relative z-10">
            <div>© {t.footer.copyright}</div>
        </div>
    </footer>
    );
};

const App = () => {
    return (
        <LanguageProvider>
            <Router>
                <div className="min-h-screen flex flex-col selection:bg-primary-100 selection:text-primary-900">
                    <Navbar />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/upload" element={<UploadPage />} />
                            <Route path="/results" element={<ResultsPage />} />
                            <Route path="/about" element={<About />} />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </Router>
        </LanguageProvider>
    );
};

export default App;
