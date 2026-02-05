import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  FileText,
  Download,
  Flag,
  Image as ImageIcon,
  CheckCircle2,
  ChevronRight,
  Printer,
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
  Search,
  Maximize2,
  Zap,
  Layers,
  LayoutGrid,
  Sparkles,
  MapPin
} from 'lucide-react';
import SmartAssistant from './components/SmartAssistant';
import PriceCalculator from './components/PriceCalculator';
import ProductMockup from './components/ProductMockup';
import PrintingGuide from './components/PrintingGuide';

const App = () => {
  const [activeTab, setActiveTab] = useState('apk');
  const [showChat, setShowChat] = useState(false);
  const [showCitation, setShowCitation] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // User details
  const WA_NUMBER = "6285156329214";
  const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Grandcom! Saya tertarik untuk order. Bisa info lebih lanjut?")}`;
  const INSTAGRAM_LINK = "https://instagram.com/fahrizaafg";
  const ADDRESS = "Jl. Moch Toha, Gang Pa Iri, No. 5C, Bandung, Jawa Barat";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const chatTimer = setTimeout(() => setShowChat(true), 1000);
    const citationTimer = setTimeout(() => setShowCitation(true), 2500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(chatTimer);
      clearTimeout(citationTimer);
    };
  }, []);

  const apkProducts = [
    { id: 1, name: "Bendera Custom", desc: "Bahan Satin Premium & Peles. Tahan cuaca ekstrem.", size: "md:col-span-2 md:row-span-2", color: "bg-orange-50", icon: <Flag className="w-8 h-8" /> },
    { id: 2, name: "Spanduk", desc: "Flexi Korea 440g. Warna tajam & anti pudar.", size: "md:col-span-1 md:row-span-1", color: "bg-blue-50", icon: <ImageIcon className="w-6 h-6" /> },
    { id: 3, name: "Stiker Vinyl", desc: "Laminasi Glossy/Doff Anti Gores.", size: "md:col-span-1 md:row-span-1", color: "bg-gray-100", icon: <CheckCircle2 className="w-6 h-6" /> },
    { id: 4, name: "Baliho", desc: "Cetak Visual Raksasa Presisi.", size: "md:col-span-1 md:row-span-1", color: "bg-orange-100", icon: <Maximize2 className="w-6 h-6" /> },
    { id: 5, name: "Kaos Partai", desc: "Sablon Sublimasi kualitas tinggi.", size: "md:col-span-1 md:row-span-1", color: "bg-indigo-50", icon: <ShoppingBag className="w-6 h-6" /> },
  ];

  const umumProducts = [
    { id: 1, name: "Kartu Nama", desc: "Premium Card Spotlight.", size: "md:col-span-2 md:row-span-1", color: "bg-gray-50", icon: <FileText className="w-6 h-6" /> },
    { id: 2, name: "Profile Bisnis", desc: "Hardcover eksklusif.", size: "md:col-span-2 md:row-span-1", color: "bg-orange-50", icon: <Layers className="w-8 h-8" /> },
    { id: 3, name: "Merchandise", desc: "Mug, Tumbler, & Pin.", size: "md:col-span-1 md:row-span-1", color: "bg-orange-100", icon: <Zap className="w-6 h-6" /> },
    { id: 4, name: "Map Bisnis", desc: "Art Carton Tebal.", size: "md:col-span-1 md:row-span-1", color: "bg-blue-50", icon: <LayoutGrid className="w-6 h-6" /> },
    { id: 5, name: "Stempel", desc: "Otomatis & Flash.", size: "md:col-span-2 md:row-span-1", color: "bg-gray-100", icon: <Printer className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen text-[#1A1A1A] font-serif selection:bg-[#FF6600] selection:text-white overflow-x-hidden relative bg-[#FDFCFB]">
      {/* Dynamic Background System */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-mesh opacity-90" />
        <div className="absolute inset-0 bg-dot-pattern opacity-60" />
        <div className="absolute inset-0 bg-noise opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 via-transparent to-blue-500/5" />

        {/* Ornaments */}
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-orange-200/40 rounded-full blur-[160px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Navigation */}
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-white/90 backdrop-blur-2xl border-b border-orange-100 shadow-sm' : 'py-8 bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between font-sans">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <div className="w-12 h-12 bg-[#FF6600] rounded-2xl flex items-center justify-center text-white font-black text-2xl rotate-3 group-hover:rotate-0 transition-transform shadow-xl shadow-orange-200">G</div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl leading-none tracking-tight uppercase">Grandcom</span>
                <span className="text-[10px] font-bold text-[#FF6600] tracking-[0.2em] uppercase">Rumah Cetak</span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-12 font-bold text-[11px] tracking-[0.2em] uppercase text-inherit">
              <a href="#katalog" className="hover:text-[#FF6600] transition-colors no-underline">Catalog</a>
              <a href="#footer" className="hover:text-[#FF6600] transition-colors no-underline">Contact</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full hover:bg-[#FF6600] transition-all shadow-xl active:scale-95 no-underline">
                Start Project
              </a>
            </div>

            <button className="md:hidden text-inherit" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-44 pb-24 md:pt-60 md:pb-40 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-12 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white shadow-sm rounded-full border border-orange-50 font-sans">
                <div className="w-2 h-2 bg-[#FF6600] rounded-full animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Campaign Specialist 2026</span>
              </div>

              <h1 className="text-7xl md:text-[100px] font-extrabold leading-[0.9] tracking-tight uppercase">
                Print <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FF6600] to-orange-400">Dominance</span>.
              </h1>

              <p className="text-xl md:text-2xl text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium font-sans">
                Kami menciptakan aset visual berdampak tinggi untuk kampanye Anda. Presisi cetak untuk hasil yang dominan.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4 font-sans">
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="group relative bg-[#FF6600] text-white px-12 py-6 rounded-3xl font-black text-lg transition-all shadow-2xl shadow-orange-200 hover:-translate-y-1 no-underline">
                  <span className="relative z-10 flex items-center gap-3">
                    WhatsApp Admin <ArrowUpRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
                <a href="#katalog" className="flex items-center gap-4 text-sm font-black uppercase tracking-widest text-gray-400 hover:text-[#1A1A1A] transition-colors cursor-pointer group no-underline">
                  Digital Catalog <div className="w-12 h-[2px] bg-gray-200 group-hover:bg-[#FF6600] transition-all group-hover:w-16" />
                </a>
              </div>
            </div>

            {/* Hero Chat UI */}
            <div className="lg:col-span-5 relative">
              <div className="space-y-8 relative font-sans">
                <div className={`transition-all duration-1000 transform ${showChat ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                  <div className="flex justify-end">
                    <div className="bg-[#1A1A1A] text-white p-7 rounded-[40px] rounded-tr-none shadow-2xl max-w-[85%] font-bold text-lg text-right">
                      Boleh lihat katalog & harga APK terbaru? 🚀
                    </div>
                  </div>
                </div>

                <div className={`transition-all duration-1000 delay-500 transform ${showChat ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                  <div className="flex justify-start">
                    <div className="bg-white/90 backdrop-blur-3xl p-8 rounded-[48px] rounded-tl-none shadow-xl border border-white/50 space-y-6 w-full overflow-hidden text-left">
                      <a
                        href="/catalog-2026.txt"
                        download="Grandcom-Pricelist-2026.txt"
                        className="flex items-center gap-5 p-5 bg-orange-50 rounded-[32px] border border-orange-100 hover:bg-orange-100 transition-all cursor-pointer group/catalog active:scale-95 no-underline"
                      >
                        <div className="w-16 h-16 bg-[#FF6600] rounded-2xl flex items-center justify-center text-white shadow-xl group-hover/catalog:scale-110 transition-transform">
                          <FileText size={32} />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-black text-[#1A1A1A]">Grandcom Digital Catalog '26</p>
                          <p className="text-[10px] font-bold text-orange-400 mt-1 uppercase tracking-widest">Digital Copy • Pricelist</p>
                        </div>
                        <Download className="text-orange-300 group-hover/catalog:text-[#FF6600] group-hover/catalog:translate-y-1 transition-all" />
                      </a>

                      <div className={`transition-all duration-1000 delay-1000 transform origin-top ${showCitation ? 'max-h-[500px] opacity-100 scale-100' : 'max-h-0 opacity-0 scale-95'}`}>
                        <div className="relative p-6 bg-[#1A1A1A] rounded-[32px] text-white overflow-hidden text-left">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="w-1 h-4 bg-[#FF6600] rounded-full" />
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">💡 Penawaran Pilihan Kami</span>
                          </div>
                          <div className="space-y-3">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group/item hover:bg-white/10 transition-colors">
                              <p className="text-[10px] text-orange-400 font-bold uppercase mb-1 flex justify-between items-center">
                                Cetak Banner (High-Res)
                                <span className="bg-[#FF6600] text-white text-[8px] px-2 py-0.5 rounded-full">Populer</span>
                              </p>
                              <p className="text-2xl font-black italic">Rp15.000<span className="text-xs text-gray-500 font-normal">/meter</span></p>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group/item hover:bg-white/10 transition-colors">
                              <p className="text-[10px] text-orange-400 font-bold uppercase mb-1 flex justify-between items-center">
                                Bendera Satin (Custom)
                                <span className="bg-white/10 text-gray-400 text-[8px] px-2 py-0.5 rounded-full">Campaign Kit</span>
                              </p>
                              <p className="text-2xl font-black italic">Rp7.000<span className="text-xs text-gray-500 font-normal">/pcs</span></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Price Calculator Section */}
        <PriceCalculator />

        {/* Portfolio Showcase - Removed */}

        {/* Product Mockup Simulasi */}
        <ProductMockup />

        {/* Printing Guide Section */}
        <PrintingGuide />

        {/* Symmetrical Bento Grid Catalog Section */}
        <section id="katalog" className="py-16 bg-gradient-to-b from-transparent via-white/40 to-transparent relative overflow-hidden scroll-mt-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-end justify-between gap-10 mb-12 font-sans">
              <div className="space-y-8 max-w-3xl text-left relative">
                <div className="inline-flex items-center gap-3 px-6 py-2 bg-orange-50 rounded-full text-[#FF6600] text-[11px] font-black tracking-widest uppercase border border-orange-100 shadow-sm transition-all cursor-default">
                  <Sparkles size={14} />
                  Premium Catalog 2026
                </div>
                <div className="relative">
                  <h2 className="text-7xl md:text-[90px] font-extrabold uppercase tracking-tight leading-[0.9] mb-4">
                    Pilih <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6600] to-orange-400 relative">
                      Senjata
                      <div className="absolute -right-12 -top-8 w-16 h-16 bg-orange-100/50 rounded-full blur-2xl -z-10 animate-pulse" />
                    </span> Visual.
                  </h2>
                  <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-1 h-24 bg-gradient-to-b from-transparent via-[#FF6600] to-transparent rounded-full opacity-20 hidden lg:block" />
                </div>
                <p className="text-gray-400 font-bold uppercase tracking-[0.5em] text-[10px] flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-gray-200" />
                  High Intensity Visual Solutions for Your Growth
                </p>
              </div>

              <div className="flex p-1.5 bg-gray-100 rounded-[28px] border border-gray-200">
                {['apk', 'umum'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-12 py-4 rounded-[24px] font-black text-[10px] tracking-widest transition-all duration-500 ${activeTab === tab ? 'bg-white text-[#1A1A1A] shadow-xl' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    {tab === 'apk' ? 'CAMPAIGN KIT' : 'BUSINESS KIT'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-fr font-sans text-left">
              {(activeTab === 'apk' ? apkProducts : umumProducts).map((item) => (
                <a
                  key={item.id}
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo Admin Grandcom. Saya melihat *${item.name}* di katalog website dan tertarik untuk memesan. Boleh minta info pricelist dan detail pemesanannya?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${item.size} ${item.color} rounded-[32px] p-6 md:p-7 flex flex-col justify-between group cursor-pointer overflow-hidden relative transition-all duration-700 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] hover:-translate-y-2 border border-white/40 backdrop-blur-sm no-underline`}
                >
                  {/* Advanced Glare Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-[1200ms] ease-in-out z-20" />

                  {/* Decorative Background Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-current opacity-[0.02] rounded-full blur-2xl -mr-12 -mt-12 group-hover:opacity-[0.06] transition-opacity duration-700" />

                  <div className="relative z-10 flex flex-col flex-grow">
                    <div className={`w-12 h-12 shrink-0 rounded-[16px] flex items-center justify-center mb-5 md:mb-6 transition-all duration-700 group-hover:scale-110 group-hover:rotate-[10deg] group-hover:shadow-xl ${item.color.includes('1A1A1A') ? 'bg-[#FF6600]' : item.color.includes('FF6600') ? 'bg-white text-[#FF6600]' : 'bg-[#1A1A1A] text-white'} shadow-lg relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10 scale-110">{item.icon}</div>
                    </div>

                    <div className="flex-grow space-y-3">
                      <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight leading-none group-hover:text-[#FF6600] transition-colors duration-500 text-[#1A1A1A]">
                        {item.name}
                      </h3>
                      <p className="text-xs md:text-sm font-bold opacity-60 leading-relaxed max-w-[200px] group-hover:opacity-100 transition-opacity duration-500 tracking-tight text-[#1A1A1A]">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-between items-center mt-6 pt-5 border-t border-current/10">
                    <div className="flex gap-2 items-center">
                      <div className="relative flex h-2 w-2">
                        <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6600] opacity-75"></div>
                        <div className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6600]"></div>
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-current/80 group-hover:text-[#FF6600] transition-colors text-[#1A1A1A]">Available Now</span>
                    </div>
                    <div className="w-10 h-10 shrink-0 rounded-xl border-2 border-current/10 flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white group-hover:border-[#1A1A1A] transition-all duration-700 shadow-md hover:scale-110 active:scale-95 text-[#1A1A1A]">
                      <ArrowUpRight size={18} strokeWidth={3} />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 bg-[#1A1A1A] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500 via-transparent to-transparent blur-3xl" />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-6xl md:text-[140px] font-black uppercase italic tracking-tighter leading-none mb-16">
              Be Heard. <br /><span className="text-[#FF6600]">Be Seen.</span>
            </h2>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="group relative inline-block bg-[#FF6600] text-white px-16 py-7 rounded-[32px] font-elegant font-bold text-3xl transition-all hover:scale-105 active:scale-95 shadow-[0_30px_60px_-15px_rgba(255,102,0,0.5)] overflow-hidden no-underline border border-white/10">
              <span className="relative z-10 tracking-tight">Start Your Order</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer id="footer" className="bg-transparent py-20 px-6 border-t border-gray-100 font-sans">
          <div className="max-w-7xl mx-auto text-left">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FF6600] rounded-xl flex items-center justify-center text-white font-black text-xl">G</div>
                  <span className="font-black text-xl tracking-tighter uppercase italic">Grandcom</span>
                </div>
                <p className="max-w-xs text-gray-400 font-medium">Dominance in Every Print. Percetakan profesional untuk kebutuhan Anda.</p>
                <div className="space-y-4">
                  <p className="text-xs font-black text-gray-500 uppercase flex items-center gap-3 tracking-widest leading-relaxed">
                    <MapPin size={18} className="text-[#FF6600] shrink-0" /> {ADDRESS}
                  </p>
                  <p className="text-xs font-black text-gray-500 uppercase flex items-center gap-3 tracking-[0.2em]">
                    <MessageCircle size={18} className="text-[#FF6600] shrink-0" /> {WA_NUMBER}
                  </p>
                  <p className="text-xs font-black text-gray-500 uppercase flex items-center gap-3 tracking-[0.2em]">
                    <ImageIcon size={18} className="text-[#FF6600] shrink-0" /> Instagram: @fahrizaafg
                  </p>
                </div>
              </div>

              <div className="flex gap-16 flex-wrap">
                <div className="space-y-6">
                  <h4 className="font-black text-[10px] tracking-[0.3em] uppercase text-gray-300">Explore</h4>
                  <div className="flex flex-col gap-4 font-bold text-sm uppercase tracking-widest">
                    <a href="#katalog" className="hover:text-[#FF6600] transition-colors no-underline">Catalog</a>
                    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6600] transition-colors no-underline">WhatsApp</a>
                    <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6600] transition-colors no-underline">Instagram</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase italic">© 2026 Grandcom. Dominance in Every Print.</p>
              <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <a href="#" className="hover:text-[#FF6600] transition-colors">Instagram</a>
                <a href="#" className="hover:text-[#FF6600] transition-colors">Facebook</a>
                <a href="#" className="hover:text-[#FF6600] transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Smart Assistant (Chatbot) */}
        <SmartAssistant waLink={WA_LINK} />
      </div>
    </div >
  );
};

export default App;
