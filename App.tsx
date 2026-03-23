/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  House, 
  Zap, 
  LayoutGrid, 
  Wrench, 
  MoreHorizontal, 
  Globe, 
  Crown, 
  ChevronRight, 
  Copy, 
  ArrowLeft, 
  Download,
  CheckCircle2,
  AlertCircle,
  History as HistoryIcon,
  Share2,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CONFIG, 
  TRANSLATIONS, 
  CAPTION_TEMPLATES, 
  SCRIPT_TEMPLATES, 
  HASHTAGS, 
  PRODUCT_NICHES, 
  AUDIENCE_PROFILES 
} from './lib/marketpulse';

type Screen = 'home' | 'create' | 'templates' | 'tools' | 'more' | 'hashtags' | 'audience' | 'products' | 'tips' | 'calendar' | 'trends' | 'history';

export default function App() {
  // --- STATE ---
  const [activeScreen, setActiveScreen] = useState<Screen>('home');
  const [country, setCountry] = useState(CONFIG.countries[0]);
  const [language, setLanguage] = useState(CONFIG.languages[0]);
  const [isPremium, setIsPremium] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [toasts, setToasts] = useState<{id: number, message: string, type: string}[]>([]);
  
  // Tool States
  const [productDesc, setProductDesc] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
  const [selectedTone, setSelectedTone] = useState('Professional');
  const [results, setResults] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // --- INITIALIZATION ---
  useEffect(() => {
    // Load from LocalStorage
    const savedPremium = localStorage.getItem(CONFIG.premiumKey);
    if (savedPremium === 'true') setIsPremium(true);

    const savedCountry = localStorage.getItem(CONFIG.countryKey);
    if (savedCountry) {
      const found = CONFIG.countries.find(c => c.code === savedCountry);
      if (found) setCountry(found);
    }

    const savedLang = localStorage.getItem(CONFIG.languageKey);
    if (savedLang) {
      const found = CONFIG.languages.find(l => l.code === savedLang);
      if (found) setLanguage(found);
    }

    const savedHistory = localStorage.getItem(CONFIG.historyKey);
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    // Check URL for premium activation
    const params = new URLSearchParams(window.location.search);
    if (params.get('premium') === 'true') {
      setIsPremium(true);
      localStorage.setItem(CONFIG.premiumKey, 'true');
      showToast(t('premiumActive'), 'gold');
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  // --- HELPERS ---
  const t = (key: string) => TRANSLATIONS[language.code]?.[key] || TRANSLATIONS['en'][key] || key;

  const showToast = (message: string, type: string = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast(t('copied'), 'success');
  };

  const saveToHistory = (type: string, input: string, output: string) => {
    const newItem = {
      id: Date.now(),
      type,
      input,
      output,
      language: language.code,
      country: country.code,
      timestamp: new Date().toISOString()
    };
    const maxItems = isPremium ? 100 : 10;
    const updatedHistory = [newItem, ...history].slice(0, maxItems);
    setHistory(updatedHistory);
    localStorage.setItem(CONFIG.historyKey, JSON.stringify(updatedHistory));
  };

  // --- GENERATORS ---
  const handleGenerateCaptions = () => {
    if (!productDesc) return showToast("Please describe your product", "error");
    setIsGenerating(true);
    
    // Simulate AI generation with templates
    setTimeout(() => {
      const platformTemplates = CAPTION_TEMPLATES['en']?.[selectedPlatform]?.[selectedTone] || CAPTION_TEMPLATES['en']?.['Instagram']?.['Professional'];
      const generated = platformTemplates.map((tpl: string) => {
        return tpl
          .replace(/{product}/g, productDesc)
          .replace(/{benefit1}/g, "incredible results")
          .replace(/{benefit2}/g, "easy to use")
          .replace(/{brand}/g, "MarketPulse")
          .replace(/{cta}/g, "Link in bio")
          .replace(/{emoji1}/g, "⚡")
          .replace(/{emoji2}/g, "✨");
      });
      
      setResults(generated);
      saveToHistory('caption', productDesc, generated[0]);
      setIsGenerating(false);
      window.scrollTo({ top: 500, behavior: 'smooth' });
    }, 1500);
  };

  // --- UI COMPONENTS ---
  const Header = () => (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md border-b border-border z-50 flex items-center justify-between px-4 max-w-[480px] mx-auto">
      <div className="flex items-center gap-2" onClick={() => setActiveScreen('home')}>
        <Zap className="text-purple fill-purple" size={24} />
        <span className="text-xl font-bold gradient-text">MarketPulse</span>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setShowCountryModal(true)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <span className="text-xl">{country.flag}</span>
        </button>
        <button 
          onClick={() => setActiveScreen('more')} 
          className={`p-2 rounded-full transition-colors ${isPremium ? 'text-gold' : 'text-muted hover:bg-white/5'}`}
        >
          <Crown size={22} fill={isPremium ? "currentColor" : "none"} />
        </button>
      </div>
    </header>
  );

  const BottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-surface/80 backdrop-blur-md border-t border-border z-50 flex items-center justify-around px-2 pb-4 max-w-[480px] mx-auto">
      <NavTab icon={<House size={20} />} label={t('home')} screen="home" />
      <NavTab icon={<Zap size={20} />} label={t('create')} screen="create" />
      <NavTab icon={<LayoutGrid size={20} />} label={t('templates')} screen="templates" />
      <NavTab icon={<Wrench size={20} />} label={t('tools')} screen="tools" />
      <NavTab icon={<MoreHorizontal size={20} />} label={t('more')} screen="more" />
    </nav>
  );

  const NavTab = ({ icon, label, screen }: { icon: React.ReactNode, label: string, screen: Screen }) => (
    <button 
      onClick={() => setActiveScreen(screen)}
      className={`nav-tab flex-1 ${activeScreen === screen ? 'active' : ''}`}
    >
      {icon}
      <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
    </button>
  );

  const ToolCard = ({ icon, name, desc, color, screen, locked = false }: any) => (
    <div 
      onClick={() => !locked && setActiveScreen(screen)}
      className={`glass p-4 flex flex-col gap-3 relative cursor-pointer group transition-all hover:-translate-y-1 ${locked ? 'opacity-60' : ''}`}
    >
      <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white ${color} shadow-lg`}>
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-bold text-white">{name}</h3>
        <p className="text-[11px] text-muted line-clamp-2">{desc}</p>
      </div>
      {locked && (
        <div className="absolute top-2 right-2 text-gold">
          <Crown size={14} fill="currentColor" />
        </div>
      )}
    </div>
  );

  // --- SCREENS ---
  const HomeScreen = () => (
    <div className="flex flex-col gap-4">
      <div className="bg-gradient-to-br from-purple to-pink p-6 rounded-2xl shadow-glow-purple">
        <h1 className="text-2xl font-bold text-white mb-1">{t('welcome')}</h1>
        <p className="text-sm text-white/80 mb-4">{t('tagline')}</p>
        <div className="flex gap-2">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
            {country.flag} {country.name}
          </span>
          <span 
            className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm cursor-pointer"
            onClick={() => setShowLanguageModal(true)}
          >
            {language.flag} {language.name}
          </span>
        </div>
      </div>

      {!isPremium ? (
        <div 
          onClick={() => setActiveScreen('more')}
          className="bg-gradient-to-r from-gold/20 to-gold-dark/20 border border-gold/30 p-4 rounded-2xl flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-black shadow-glow-gold">
              <Crown size={20} fill="currentColor" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gold">{t('goPremium')}</h4>
              <p className="text-[11px] text-gold/70">Unlock video scripts, ad copy & more</p>
            </div>
          </div>
          <ChevronRight className="text-gold" size={20} />
        </div>
      ) : (
        <div className="bg-green/10 border border-green/30 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 bg-green rounded-full flex items-center justify-center text-black">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-green">{t('premiumActive')}</h4>
            <p className="text-[11px] text-green/70">Enjoy full access to all marketing tools</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <ToolCard 
          icon={<Zap size={20} />} 
          name={t('captionGen')} 
          desc="AI captions for all platforms" 
          color="bg-purple" 
          screen="create" 
        />
        <ToolCard 
          icon={<LayoutGrid size={20} />} 
          name={t('postTemplates')} 
          desc="Beautiful visual templates" 
          color="bg-blue" 
          screen="templates" 
        />
        <ToolCard 
          icon={<Wrench size={20} />} 
          name={t('hashtagFinder')} 
          desc="Best tags for any niche" 
          color="bg-green" 
          screen="hashtags" 
        />
        <ToolCard 
          icon={<Globe size={20} />} 
          name={t('productRecommender')} 
          desc="Top products to promote" 
          color="bg-gold" 
          screen="products" 
        />
        <ToolCard 
          icon={<Zap size={20} />} 
          name={t('videoScript')} 
          desc="Viral scripts for TikTok/Reels" 
          color="bg-pink" 
          screen="create" 
          locked={!isPremium}
        />
        <ToolCard 
          icon={<Zap size={20} />} 
          name={t('adCopy')} 
          desc="High-converting ad copy" 
          color="bg-orange" 
          screen="create" 
          locked={!isPremium}
        />
      </div>

      <div className="flex items-center justify-between mt-4">
        <h3 className="text-lg font-bold text-white">Recent History</h3>
        <button onClick={() => setActiveScreen('history')} className="text-purple text-xs font-bold uppercase tracking-wider">View All</button>
      </div>

      <div className="flex flex-col gap-2">
        {history.length > 0 ? history.slice(0, 3).map(item => (
          <div key={item.id} className="glass p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-surface2 rounded-lg flex items-center justify-center text-purple">
                <Zap size={16} />
              </div>
              <div>
                <h5 className="text-xs font-bold text-white capitalize">{item.type}</h5>
                <p className="text-[10px] text-muted truncate w-40">{item.input}</p>
              </div>
            </div>
            <button onClick={() => copyToClipboard(item.output)} className="p-2 text-muted hover:text-purple">
              <Copy size={16} />
            </button>
          </div>
        )) : (
          <div className="glass p-8 flex flex-col items-center justify-center text-center opacity-50">
            <HistoryIcon size={32} className="mb-2" />
            <p className="text-xs">No history yet. Start creating!</p>
          </div>
        )}
      </div>
    </div>
  );

  const CreateScreen = () => (
    <div className="flex flex-col gap-6">
      <div className="flex overflow-x-auto gap-2 no-scrollbar pb-2">
        {['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'WhatsApp'].map(p => (
          <button 
            key={p}
            onClick={() => setSelectedPlatform(p)}
            className={`platform-pill ${selectedPlatform === p ? 'active' : ''}`}
          >
            {p}
          </button>
        ))}
      </div>

      {selectedPlatform === 'WhatsApp' ? (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase text-muted font-bold tracking-widest pl-1">Message Content</label>
            <textarea 
              value={productDesc}
              onChange={(e) => setProductDesc(e.target.value)}
              className="input-field min-h-[120px]"
              placeholder="e.g. Flash sale! 50% off all coffee beans today only..."
            />
          </div>
          <button onClick={() => {
            setIsGenerating(true);
            setTimeout(() => {
              const msg = `🚀 *${productDesc.toUpperCase()}* 🚀\n\nDon't miss out on this amazing offer! Click here to shop now: ${CONFIG.appUrl}\n\nReply STOP to unsubscribe.`;
              setResults([msg]);
              saveToHistory('whatsapp', productDesc, msg);
              setIsGenerating(false);
            }, 1000);
          }} className="btn-green w-full">GENERATE WHATSAPP MESSAGE ⚡</button>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase text-muted font-bold tracking-widest pl-1">{t('describeProduct')}</label>
            <textarea 
              value={productDesc}
              onChange={(e) => setProductDesc(e.target.value)}
              className="input-field min-h-[120px]"
              placeholder="e.g. A luxury organic coffee brand from Ethiopia..."
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase text-muted font-bold tracking-widest pl-1">Select Tone</label>
            <div className="flex flex-wrap gap-2">
              {[t('professional'), t('casual'), t('funny'), t('urgent'), t('inspirational')].map(tone => (
                <button 
                  key={tone}
                  onClick={() => setSelectedTone(tone)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${selectedTone === tone ? 'bg-purple text-white shadow-glow-purple' : 'bg-surface2 text-muted border border-border'}`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerateCaptions}
            disabled={isGenerating}
            className="btn-primary w-full"
          >
            {isGenerating ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>{t('generate')} {t('captionGen').toUpperCase()}</>
            )}
          </button>
        </>
      )}

      {results.length > 0 && (
        <div className="flex flex-col gap-4 mt-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="text-green" size={20} />
            Generated Results
          </h3>
          {results.map((res, i) => (
            <div key={i} className="result-card">
              <div className="flex justify-between items-center mb-3">
                <span className="bg-purple/20 text-purple text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{selectedPlatform}</span>
                <button onClick={() => copyToClipboard(res)} className="flex items-center gap-1 text-purple text-[10px] font-bold uppercase">
                  <Copy size={12} /> {t('copy')}
                </button>
              </div>
              <p className="text-sm text-white/90 leading-relaxed whitespace-pre-wrap">{res}</p>
            </div>
          ))}
        </div>
      )}

      {!isPremium && <div className="ad-banner mt-4">Advertisement</div>}
    </div>
  );

  const ToolsScreen = () => (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-white mb-2">{t('tools')}</h2>
      
      <div className="flex flex-col gap-3">
        <div onClick={() => setActiveScreen('hashtags')} className="glass p-4 flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green/20 text-green rounded-xl flex items-center justify-center">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white">{t('hashtagFinder')}</h4>
              <p className="text-xs text-muted">Find trending tags for any niche</p>
            </div>
          </div>
          <ChevronRight className="text-muted" size={20} />
        </div>

        <div onClick={() => setActiveScreen('audience')} className="glass p-4 flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange/20 text-orange rounded-xl flex items-center justify-center">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white">{t('audienceFinder')}</h4>
              <p className="text-xs text-muted">Who should you target?</p>
            </div>
          </div>
          <ChevronRight className="text-muted" size={20} />
        </div>

        <div onClick={() => setActiveScreen('products')} className="glass p-4 flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gold/20 text-gold rounded-xl flex items-center justify-center">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white">{t('productRecommender')}</h4>
              <p className="text-xs text-muted">Top converting affiliate niches</p>
            </div>
          </div>
          <ChevronRight className="text-muted" size={20} />
        </div>

        <div onClick={() => isPremium ? setActiveScreen('calendar') : setActiveScreen('more')} className={`glass p-4 flex items-center justify-between cursor-pointer ${!isPremium ? 'opacity-60' : ''}`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue/20 text-blue rounded-xl flex items-center justify-center">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white">{t('contentCalendar')}</h4>
              <p className="text-xs text-muted">7-day posting plan</p>
            </div>
          </div>
          {!isPremium ? <Crown className="text-gold" size={20} fill="currentColor" /> : <ChevronRight className="text-muted" size={20} />}
        </div>
      </div>
    </div>
  );

  const MoreScreen = () => (
    <div className="flex flex-col gap-6">
      <div className={`p-6 rounded-2xl flex flex-col gap-4 ${isPremium ? 'bg-green/10 border border-green/30' : 'bg-gradient-to-br from-gold/20 to-gold-dark/20 border border-gold/30 shadow-glow-gold'}`}>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-full flex items-center justify-center ${isPremium ? 'bg-green text-black' : 'bg-gold text-black shadow-glow-gold'}`}>
            <Crown size={32} fill="currentColor" />
          </div>
          <div>
            <h3 className={`text-xl font-bold ${isPremium ? 'text-green' : 'text-gold'}`}>
              {isPremium ? 'Premium Active' : 'MarketPulse Premium'}
            </h3>
            <p className="text-xs opacity-70">
              {isPremium ? 'All features unlocked' : `Only ${CONFIG.pricing[country.currency as keyof typeof CONFIG.pricing] || '$9.99'}/month`}
            </p>
          </div>
        </div>
        
        {!isPremium && (
          <>
            <div className="grid grid-cols-1 gap-2">
              {['Video Scripts', 'Ad Copy Generator', 'Content Calendar', 'Unlimited Templates', 'No Ads', 'Global Trends', 'Save Unlimited History'].map(benefit => (
                <div key={benefit} className="flex items-center gap-2 text-xs text-white/80">
                  <CheckCircle2 size={14} className="text-gold" /> {benefit}
                </div>
              ))}
            </div>
            <button 
              onClick={() => window.location.href = `${CONFIG.paypalLink}?amount=9.99&currency=${country.currency}`}
              className="btn-gold w-full"
            >
              UPGRADE NOW
            </button>
          </>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-[11px] uppercase text-muted font-bold tracking-widest pl-1">Settings</h4>
        <div className="glass overflow-hidden">
          <div onClick={() => setShowCountryModal(true)} className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer hover:bg-white/5">
            <div className="flex items-center gap-3">
              <Globe size={18} className="text-purple" />
              <span className="text-sm">Country</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">{country.name}</span>
              <ChevronRight size={16} className="text-muted" />
            </div>
          </div>
          <div onClick={() => setShowLanguageModal(true)} className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer hover:bg-white/5">
            <div className="flex items-center gap-3">
              <Globe size={18} className="text-purple" />
              <span className="text-sm">Language</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">{language.name}</span>
              <ChevronRight size={16} className="text-muted" />
            </div>
          </div>
          <div onClick={() => {
            if (confirm('Clear all history?')) {
              setHistory([]);
              localStorage.removeItem(CONFIG.historyKey);
              showToast('History cleared', 'info');
            }
          }} className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5">
            <div className="flex items-center gap-3">
              <Trash2 size={18} className="text-pink" />
              <span className="text-sm">Clear History</span>
            </div>
            <ChevronRight size={16} className="text-muted" />
          </div>
        </div>
      </div>

      <div className="glass p-6 flex flex-col items-center gap-4 text-center">
        <Share2 size={32} className="text-purple" />
        <div>
          <h4 className="font-bold">Share MarketPulse</h4>
          <p className="text-xs text-muted mt-1">Help your network grow their social media presence!</p>
        </div>
        <button 
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'MarketPulse',
                text: 'I use MarketPulse to create all my social media content. Try it free!',
                url: window.location.href
              });
            } else {
              copyToClipboard(window.location.href);
            }
          }}
          className="btn-outline w-full"
        >
          SHARE APP
        </button>
      </div>
    </div>
  );

  // --- MODALS ---
  const CountryModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowCountryModal(false)} />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass w-full max-w-sm p-6 relative z-10 max-h-[80vh] overflow-y-auto"
      >
        <h3 className="text-xl font-bold mb-6 text-center">{t('selectCountry')}</h3>
        <div className="grid grid-cols-1 gap-2">
          {CONFIG.countries.map(c => (
            <button 
              key={c.code}
              onClick={() => {
                setCountry(c);
                localStorage.setItem(CONFIG.countryKey, c.code);
                setShowCountryModal(false);
                showToast(`Country set to ${c.name}`, 'success');
              }}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${country.code === c.code ? 'bg-purple/10 border-purple shadow-glow-purple' : 'bg-surface2 border-border'}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{c.flag}</span>
                <span className="text-sm font-bold">{c.name}</span>
              </div>
              <span className="text-xs text-muted">{c.currency}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const LanguageModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowLanguageModal(false)} />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass w-full max-w-sm p-6 relative z-10"
      >
        <h3 className="text-xl font-bold mb-6 text-center">{t('selectLanguage')}</h3>
        <div className="grid grid-cols-1 gap-2">
          {CONFIG.languages.map(l => (
            <button 
              key={l.code}
              onClick={() => {
                setLanguage(l);
                localStorage.setItem(CONFIG.languageKey, l.code);
                setShowLanguageModal(false);
                showToast(`Language set to ${l.name}`, 'success');
              }}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${language.code === l.code ? 'bg-purple/10 border-purple shadow-glow-purple' : 'bg-surface2 border-border'}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{l.flag}</span>
                <span className="text-sm font-bold">{l.name}</span>
              </div>
              {language.code === l.code && <CheckCircle2 size={18} className="text-purple" />}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg text-white pb-32">
      <Header />
      
      <main className="pt-20 px-4 max-w-[480px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeScreen === 'home' && <HomeScreen />}
            {activeScreen === 'create' && <CreateScreen />}
            {activeScreen === 'tools' && <ToolsScreen />}
            {activeScreen === 'more' && <MoreScreen />}
            {activeScreen === 'history' && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setActiveScreen('home')} className="p-2 bg-surface2 rounded-full"><ArrowLeft size={20} /></button>
                  <h2 className="text-2xl font-bold">History</h2>
                </div>
                <div className="flex flex-col gap-3">
                  {history.map(item => (
                    <div key={item.id} className="glass p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">{item.type}</span>
                        <span className="text-[10px] text-muted">{new Date(item.timestamp).toLocaleDateString()}</span>
                      </div>
                      <p className="text-xs text-muted mb-3 italic">"{item.input}"</p>
                      <p className="text-sm text-white/90 leading-relaxed mb-4">{item.output}</p>
                      <div className="flex gap-2">
                        <button onClick={() => copyToClipboard(item.output)} className="btn-primary btn-sm flex-1"><Copy size={14} /> Copy</button>
                        <button 
                          onClick={() => {
                            const updated = history.filter(h => h.id !== item.id);
                            setHistory(updated);
                            localStorage.setItem(CONFIG.historyKey, JSON.stringify(updated));
                          }}
                          className="bg-surface2 text-pink p-2 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeScreen === 'products' && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setActiveScreen('tools')} className="p-2 bg-surface2 rounded-full"><ArrowLeft size={20} /></button>
                  <h2 className="text-2xl font-bold">{t('productRecommender')}</h2>
                </div>
                <div className="flex flex-col gap-3">
                  {PRODUCT_NICHES.map((niche, i) => (
                    <div key={i} className="glass p-4 flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{niche.emoji}</span>
                          <h4 className="font-bold text-white">{niche.name}</h4>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                          niche.difficulty === 'Easy' ? 'bg-green/20 text-green' : 
                          niche.difficulty === 'Medium' ? 'bg-gold/20 text-gold' : 'bg-pink/20 text-pink'
                        }`}>
                          {niche.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-muted">{niche.reason}</p>
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div className="bg-surface2 p-2 rounded">
                          <span className="text-muted block uppercase mb-1">Commission</span>
                          <span className="text-white font-bold">{niche.commission}</span>
                        </div>
                        <div className="bg-surface2 p-2 rounded">
                          <span className="text-muted block uppercase mb-1">Best Platform</span>
                          <span className="text-white font-bold">{niche.platform}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(`I want to promote ${niche.name} products on ${niche.platform}. Give me a strategy.`)}
                        className="btn-primary btn-sm w-full"
                      >
                        PROMOTE THIS →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeScreen === 'audience' && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setActiveScreen('tools')} className="p-2 bg-surface2 rounded-full"><ArrowLeft size={20} /></button>
                  <h2 className="text-2xl font-bold">{t('audienceFinder')}</h2>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] uppercase text-muted font-bold tracking-widest pl-1">Product/Niche</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="e.g. Digital Marketing Tools"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          showToast('Analyzing audience...', 'info');
                          // Logic to show results
                        }
                      }}
                    />
                  </div>
                  <button onClick={() => showToast('Analyzing audience...', 'info')} className="btn-primary w-full">FIND MY AUDIENCE ⚡</button>
                  
                  <div className="glass p-5 flex flex-col gap-4">
                    <div className="border-b border-white/5 pb-4">
                      <h4 className="text-xs font-bold text-purple uppercase tracking-wider mb-2">👤 Primary Audience</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] text-muted block">Age Range</span>
                          <span className="text-sm font-bold">25 - 45</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-muted block">Gender</span>
                          <span className="text-sm font-bold">Mixed</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-purple uppercase tracking-wider mb-2">🎯 Interests to Target</h4>
                      <div className="flex flex-wrap gap-2">
                        {AUDIENCE_PROFILES.marketing.interests.slice(0, 6).map((interest: string) => (
                          <span key={interest} className="bg-surface2 px-3 py-1 rounded-full text-[10px] text-white/80 border border-border">{interest}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeScreen === 'hashtags' && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setActiveScreen('tools')} className="p-2 bg-surface2 rounded-full"><ArrowLeft size={20} /></button>
                  <h2 className="text-2xl font-bold">{t('hashtagFinder')}</h2>
                </div>
                <div className="flex flex-col gap-4">
                  <input type="text" className="input-field" placeholder="Enter niche (e.g. fitness, marketing)" />
                  <button onClick={() => showToast('Finding hashtags...', 'info')} className="btn-primary w-full">FIND HASHTAGS ⚡</button>
                  
                  <div className="flex flex-col gap-4">
                    <div className="glass p-4">
                      <h4 className="text-xs font-bold text-green uppercase tracking-wider mb-3">🔥 High Volume</h4>
                      <div className="flex flex-wrap gap-2">
                        {HASHTAGS.marketing.high.map((tag: string) => (
                          <button key={tag} onClick={() => copyToClipboard(tag)} className="bg-surface2 px-2 py-1 rounded text-[10px] hover:bg-purple/20 transition-colors">{tag}</button>
                        ))}
                      </div>
                    </div>
                    <button onClick={() => copyToClipboard(HASHTAGS.marketing.high.join(' '))} className="btn-outline btn-sm w-full">Copy All High Volume</button>
                  </div>
                </div>
              </div>
            )}
            {activeScreen === 'templates' && (
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-white mb-2">{t('postTemplates')}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: 'Product Showcase', platform: 'Instagram', free: true },
                    { name: 'Flash Sale', platform: 'Facebook', free: true },
                    { name: 'Quote Post', platform: 'Instagram', free: true },
                    { name: 'New Arrival', platform: 'TikTok', free: true },
                    { name: 'Before/After', platform: 'Instagram', free: false },
                    { name: 'Giveaway', platform: 'Facebook', free: false }
                  ].map((tpl, i) => (
                    <div key={i} className={`glass p-3 flex flex-col gap-2 relative ${!tpl.free && !isPremium ? 'opacity-60' : ''}`}>
                      <div className="aspect-square bg-surface2 rounded-lg flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-purple/20 to-pink/20 flex items-center justify-center text-[10px] text-center p-2 font-bold uppercase">
                          {tpl.name} Preview
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-white">{tpl.name}</span>
                        <span className="text-[8px] bg-white/10 px-1.5 py-0.5 rounded text-muted uppercase">{tpl.platform}</span>
                      </div>
                      <button 
                        onClick={() => (!tpl.free && !isPremium) ? setActiveScreen('more') : showToast('Opening editor...', 'info')}
                        className="btn-primary btn-sm w-full mt-1"
                      >
                        USE
                      </button>
                      {!tpl.free && !isPremium && <Crown size={12} className="absolute top-2 right-2 text-gold" fill="currentColor" />}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {['tips', 'calendar', 'trends'].includes(activeScreen) && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setActiveScreen('tools')} className="p-2 bg-surface2 rounded-full"><ArrowLeft size={20} /></button>
                  <h2 className="text-2xl font-bold capitalize">{activeScreen.replace('-', ' ')}</h2>
                </div>
                <div className="glass p-8 flex flex-col items-center justify-center text-center gap-4">
                  <Wrench size={48} className="text-purple opacity-20" />
                  <div>
                    <h3 className="font-bold">Coming Soon</h3>
                    <p className="text-xs text-muted mt-1">This tool is being optimized for your region.</p>
                  </div>
                  <button onClick={() => setActiveScreen('home')} className="btn-primary btn-sm">Go Home</button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />

      {/* Ad Banner */}
      {!isPremium && (
        <div className="fixed bottom-20 left-0 right-0 h-[60px] bg-surface2/80 backdrop-blur-md border-t border-border flex items-center justify-center text-[10px] text-muted uppercase tracking-widest z-40 max-w-[480px] mx-auto">
          Advertisement
        </div>
      )}

      {/* Modals */}
      {showCountryModal && <CountryModal />}
      {showLanguageModal && <LanguageModal />}

      {/* Toasts */}
      <div className="fixed bottom-32 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none z-[200] px-4 max-w-[480px] mx-auto">
        {toasts.map(t => (
          <div 
            key={t.id} 
            className={`toast glass px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl border-l-4 ${
              t.type === 'success' ? 'border-l-green' : 
              t.type === 'error' ? 'border-l-pink' : 
              t.type === 'gold' ? 'border-l-gold' : 'border-l-purple'
            }`}
          >
            {t.type === 'success' && <CheckCircle2 size={16} className="text-green" />}
            {t.type === 'error' && <AlertCircle size={16} className="text-pink" />}
            {t.type === 'gold' && <Crown size={16} className="text-gold" />}
            <span className="text-sm font-bold">{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
