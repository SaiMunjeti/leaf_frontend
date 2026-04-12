import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
    en: {
        nav: {
            home: "Home",
            scanner: "Scanner View",
            about: "How it Works",
            launch: "Launch System"
        },
        home: {
            badge: "AI-Powered Precision Agriculture",
            heroTitle: "A Vision Transformer Framework for Plant Disease Detection",
            heroDesc: "Empowering agriculture with state-of-the-art ViT-Base models. Identify crop diseases and get expert treatment plans in seconds.",
            startBtn: "Start Scanning Now",
            howBtn: "How it Works",
            whyTitle: "Why Use PlantScan AI?",
            whyDesc: "Our cutting-edge technology ensures you get the most accurate and actionable insights for your crops.",
            accuracyTitle: "High Accuracy",
            accuracyDesc: "Using state-of-the-art Vision Transformers trained on massive plant disease datasets.",
            fastTitle: "Lightning Fast",
            fastDesc: "Get diagnostic reports and actionable treatment suggestions in under 3 seconds.",
            expertTitle: "Expert Solutions",
            expertDesc: "Receive detailed descriptions, preventive measures, and treatments for every detected disease.",
            impactTitle: "Empowering Farmers with Next-Gen AI",
            impactDesc: "Early detection is key to preventing crop loss. Our mission is to provide accessible, AI-driven diagnostics for sustainable agriculture everywhere.",
            tryBtn: "Try It Now"
        },
        about: {
            badge: "No-Reading Required Guide",
            heroTitle: "Listen. Scan. Heal Your Farm.",
            heroDesc: "Click the speaker buttons to hear what to do. It's very easy!",
            step1: "Take Photo",
            step1Desc: "Take a photo of the sick leaf with your camera phone.",
            step2: "Smart Scan",
            step2Desc: "The smart eye looks at the leaf and find out why it is sick.",
            step3: "Get Medicine",
            step3Desc: "Get the medicine name and put it on your crops right now.",
            resultTitle: "The Final Result: A Healthy Farm",
            resultDesc: "When you find the problem early and use the medicine, your crops will look big, green, and healthy again!",
            saveHarvest: "Save Your Harvest",
            noWaste: "No More Waste",
            growing: "Growing Together",
            whyTitle: "Why Use This?",
            saveMoney: "Saves Money",
            saveMoneyDesc: "Don't waste money on the wrong medicines for your plants.",
            earlyWarning: "Early Warning",
            earlyWarningDesc: "Find the problem early before the whole farm gets sick.",
            easyUse: "Easy to Use",
            easyUseDesc: "Works just like taking a normal photo on your phone.",
            guardianTitle: "Guardian of Your Farm",
            guardianDesc: '"Our A.I. never sleeps and never gets tired. It stays by your side 24/7 to watch over your crops, helping you protect your family\'s harvest and future."',
            trusted: "Trusted by Nature"
        },
        scanner: {
            badge: "Next-Gen Diagnostics",
            heroTitle: "Instant A.I. Plant Pathologist",
            heroDesc: "Upload a clear photo of an infected leaf. Our Vision Transformer model analyzes thousands of data points to identify the exact disease.",
            dropzoneTitle: "Drop your scan here",
            dropzoneDesc: "Capture a clear photo or drag it from your local storage.",
            selectBtn: "Select Image",
            removeBtn: "Remove",
            statusLabel: "A.I. Model Processing",
            uploading: "Securely Uploading...",
            analyzing: "Analyzing Deep Features...",
            processingDesc: "Our Vision Transformer is identifies cellular-level patterns and comparing against 38 unique plant-disease profiles.",
            identifyBtn: "Identify Disease",
            cancelBtn: "Cancel",
            tipsTitle: "Professional Tips",
            tip1: "Ensure the leaf is well-lit (natural light)",
            tip2: "Center the infected zone in frame",
            tip3: "Higher resolution = higher accuracy",
            tip4: "Remove hands/shadows from view",
            supportedTitle: "Supported Species"
        },
        results: {
            badge: "A.I. Diagnostic Report",
            heroTitle: "Detection Complete",
            accuracyLabel: "Confidence Score",
            descriptionTitle: "What is this?",
            preventionTitle: "How to Prevent it?",
            treatmentTitle: "Expert Treatment Plan",
            newScanBtn: "Start New Scan",
            downloadBtn: "Download Report",
            backBtn: "Back to Scanner",
            healthyStatus: "Healthy",
            diseasedStatus: "Diseased",
            plantTypeLabel: "Plant Type",
            healthyDetected: "Healthy Plant Detected",
            healthyTip: "No visible disease symptoms. Your crop looks great!",
            diseasedDetected: "Infection Detected",
            diseasedTip: "Disease symptoms identified. Treatment is recommended.",
            errorDetected: "Analysis Issue",
            errorTip: "Unable to complete analysis. Please try again with a clearer photo."
        },
        footer: {
            desc: "Advanced plant disease detection using next-generation Vision Transformers. Helping farmers protect their crops with accessible AI.",
            quickLinks: "Quick Links",
            copyright: "2026 PlantScan AI. Designed for sustainable agriculture."
        }
    },
    te: {
        nav: {
            home: "హోమ్",
            scanner: "స్కానర్ వ్యూ",
            about: "ఇది ఎలా పనిచేస్తుంది",
            launch: "సిస్టమ్‌ను ప్రారంభించండి"
        },
        home: {
            badge: "AI-ఆధారిత ఖచ్చితమైన వ్యవసాయం",
            heroTitle: "మొక్కల వ్యాధి గుర్తింపు కోసం విజన్ ట్రాన్స్ఫార్మర్ ఫ్రేమ్‌వర్క్",
            heroDesc: "అత్యాధునిక ViT-బేస్ మోడళ్లతో వ్యవసాయానికి సాధికారత. సెకన్లలో పంట వ్యాధులను గుర్తించి నిపుణుల చికిత్స ప్రణాళికలను పొందండి.",
            startBtn: "ఇప్పుడే స్కాన్ చేయడం ప్రారంభించండి",
            howBtn: "ఇది ఎలా పనిచేస్తుంది",
            whyTitle: "ప్లాంట్ స్కాన్ AIని ఎందుకు ఉపయోగించాలి?",
            whyDesc: "మా అత్యాధునిక సాంకేతికత మీ పంటలకు అత్యంత ఖచ్చితమైన మరియు చర్య తీసుకోదగిన అంతర్దృష్టులను అందజేస్తుంది.",
            accuracyTitle: "అధిక ఖచ్చితత్వం",
            accuracyDesc: "భారీ ప్లాంట్ వ్యాధి డేటాసెట్‌లపై శిక్షణ పొందిన అత్యాధునిక విజన్ ట్రాన్స్‌ఫార్మర్‌లను ఉపయోగించడం.",
            fastTitle: "మెరుపు వేగంతో",
            fastDesc: "3 సెకన్ల కంటే తక్కువ సమయంలో రోగ నిర్ధారణ నివేదికలు మరియు చర్య తీసుకోదగిన చికిత్స సూచనలను పొందండి.",
            expertTitle: "నిపుణుల పరిష్కారాలు",
            expertDesc: "గుర్తించబడిన ప్రతి వ్యాధికి వివరణాత్మక వర్ణనలు, నివారణ చర్యలు మరియు చికిత్సలను పొందండి.",
            impactTitle: "నెక్స్ట్-జెన్ AIతో రైతులకు సాధికారత",
            impactDesc: "పంట నష్టాన్ని నివారించడానికి ముందుగానే గుర్తించడం ముఖ్యం. ప్రతిచోటా స్థిరమైన వ్యవసాయం కోసం అందుబాటులో ఉన్న, AI-ఆధారిత రోగనిర్ధారణలను అందించడమే మా లక్ష్యం.",
            tryBtn: "ఇప్పుడే ప్రయత్నించండి"
        },
        about: {
            badge: "చదవాల్సిన అవసరం లేని గైడ్",
            heroTitle: "వినండి. స్కాన్ చేయండి. మీ పొలాన్ని కాపాడుకోండి.",
            heroDesc: "ఏమి చేయాలో వినడానికి స్పీకర్ బటన్లను క్లిక్ చేయండి. ఇది చాలా సులభం!",
            step1: "ఫోటో తీయండి",
            step1Desc: "మీ కెమెరా ఫోన్‌తో జబ్బుపడిన ఆకు ఫోటో తీయండి.",
            step2: "స్మార్ట్ స్కాన్",
            step2Desc: "స్మార్ట్ ఐ ఆకును చూసి అది ఎందుకు జబ్బుపడిందో తెలుసుకుంటుంది.",
            step3: "మందు పొందండి",
            step3Desc: "మందు పేరు తెలుసుకుని ఇప్పుడే మీ పంటలకు వేయండి.",
            resultTitle: "చివరి ఫలితం: ఆరోగ్యకరమైన పొలం",
            resultDesc: "మీరు సమస్యను ముందుగానే గుర్తించి మందును వాడినప్పుడు, మీ పంటలు మళ్లీ పెద్దవిగా, పచ్చగా మరియు ఆరోగ్యంగా కనిపిస్తాయి!",
            saveHarvest: "మీ పంటను రక్షించుకోండి",
            noWaste: "ఇక వృధా లేదు",
            growing: "కలిసి ఎదుగుదాం",
            whyTitle: "దీనిని ఎందుకు ఉపయోగించాలి?",
            saveMoney: "డబ్బు ఆదా అవుతుంది",
            saveMoneyDesc: "మీ మొక్కలకు తప్పుడు మందుల కోసం డబ్బును వృధా చేయకండి.",
            earlyWarning: "ముందస్తు హెచ్చరిక",
            earlyWarningDesc: "మొత్తం పొలం జబ్బు పడకముందే సమస్యను ముందుగానే గుర్తించండి.",
            easyUse: "ఉపయోగించడం సులభం",
            easyUseDesc: "మీ ఫోన్‌లో సాధారణ ఫోటో తీసినట్లే పనిచేస్తుంది.",
            guardianTitle: "మీ పొలానికి సంరక్షకుడు",
            guardianDesc: '"మా A.I. ఎప్పుడూ నిద్రపోదు మరియు ఎప్పుడూ అలసిపోదు. ఇది మీ పంటలను పర్యవేక్షించడానికి మరియు మీ కుటుంబ పంటను, భవిష్యత్తును రక్షించడంలో మీకు సహాయపడటానికి 24/7 మీ పక్కనే ఉంటుంది."',
            trusted: "ప్రకృతి ద్వారా విశ్వసించబడింది"
        },
        scanner: {
            badge: "తదుపరి తరం రోగనిర్ధారణ",
            heroTitle: "తక్షణ A.I. ప్లాంట్ పాథాలజిస్ట్",
            heroDesc: "వ్యాధి సోకిన ఆకు యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి. మా విజన్ ట్రాన్స్‌ఫార్మర్ మోడల్ ఖచ్చితమైన వ్యాధిని గుర్తించడానికి వేలాది డేటా పాయింట్లను విశ్లేషిస్తుంది.",
            dropzoneTitle: "మీ స్కాన్‌ను ఇక్కడ ఉంచండి",
            dropzoneDesc: "స్పష్టమైన ఫోటోను తీయండి లేదా మీ ఫోన్ నుండి ఎంచుకోండి.",
            selectBtn: "ఫోటోను ఎంచుకోండి",
            removeBtn: "తొలగించు",
            statusLabel: "A.I. మోడల్ ప్రాసెస్ చేస్తోంది",
            uploading: "సురక్షితంగా అప్‌లోడ్ అవుతోంది...",
            analyzing: "లోతైన లక్షణాలను విశ్లేషిస్తోంది...",
            processingDesc: "మా విజన్ ట్రాన్స్‌ఫార్మర్ సెల్యులార్-స్థాయి నమూనాలను గుర్తిస్తోంది మరియు 38 ప్రత్యేకమైన మొక్కల వ్యాధి ప్రొఫైల్‌లతో పోలుస్తోంది.",
            identifyBtn: "వ్యాధిని గుర్తించండి",
            cancelBtn: "రద్దు చేయండి",
            tipsTitle: "నిపుణుల చిట్కాలు",
            tip1: "ఆకుపై తగినంత వెలుతురు ఉండేలా చూసుకోండి",
            tip2: "వ్యాధి సోకిన భాగాన్ని మధ్యలో ఉంచండి",
            tip3: "అధిక రిజల్యూషన్ = అధిక ఖచ్చితత్వం",
            tip4: "చేతులు లేదా నీడలు లేకుండా చూసుకోండి",
            supportedTitle: "మద్దతు ఉన్న పంటలు"
        },
        results: {
            badge: "A.I. రోగనిర్ధారణ నివేదిక",
            heroTitle: "గుర్తింపు పూర్తయింది",
            accuracyLabel: "ఖచ్చితత్వం స్కోరు",
            descriptionTitle: "ఇది ఏమిటి?",
            preventionTitle: "దీనిని ఎలా నివారించాలి?",
            treatmentTitle: "నిపుణుల చికిత్స ప్రణాళిక",
            newScanBtn: "కొత్త స్కాన్ ప్రారంభించండి",
            downloadBtn: "నివేదికను డౌన్‌లోడ్ చేయండి",
            backBtn: "స్కానర్‌కి తిరిగి వెళ్లండి",
            healthyStatus: "ఆరోగ్యంగా ఉంది",
            diseasedStatus: "వ్యాధి సోకింది",
            plantTypeLabel: "మొక్క రకం",
            healthyDetected: "ఆరోగ్యకరమైన మొక్క కనుగొనబడింది",
            healthyTip: "కనిపించే వ్యాధి లక్షణాలు లేవు. మీ పంట బాగుంది!",
            diseasedDetected: "వ్యాధి గుర్తించబడింది",
            diseasedTip: "వ్యాధి లక్షణాలు కనుగొనబడ్డాయి. చికిత్స అవసరం.",
            errorDetected: "విశ్లేషణ సమస్య",
            errorTip: "విశ్లేషణ పూర్తి చేయలేకపోయాము. దయచేసి స్పష్టమైన ఫోటోతో మళ్లీ ప్రయత్నించండి."
        },
        footer: {
            desc: "తదుపరి తరానికి చెందిన విజన్ ట్రాన్స్‌ఫార్మర్‌లను ఉపయోగించి అధునాతన మొక్కల వ్యాధి గుర్తింపు. రైతులకు అందుబాటులో ఉన్న AIతో వారి పంటలను రక్షించుకోవడంలో సహాయపడటం.",
            quickLinks: "త్వరిత లింకులు",
            copyright: "2026 ప్లాంట్ స్కాన్ AI. స్థిరమైన వ్యవసాయం కోసం రూపొందించబడింది."
        }
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    const t = translations[language];

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'te' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
