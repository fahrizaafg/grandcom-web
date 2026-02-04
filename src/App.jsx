import { useState, useEffect } from 'react';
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
  Maximize2,
  Zap,
  Layers,
  LayoutGrid,
  Sparkles,
  MapPin,
  Phone,
  Instagram
} from 'lucide-react';
import './App.css';

// Constants
const WA_NUMBER = "6285156329214";
const WA_MESSAGE = encodeURIComponent("Halo Grandcom! Saya tertarik untuk order. Bisa info lebih lanjut?");
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;
const INSTAGRAM_LINK = "https://instagram.com/rumahcetakgrandcom";
const ADDRESS = "Jl. Moch Toha, Gang Pa Iri, No. 5C, Bandung, Jawa Barat";

function App() {
  const [activeTab, setActiveTab] = useState('apk');
  const [showChat, setShowChat] = useState(false);
  const [showCitation, setShowCitation] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    { id: 1, name: "Bendera Custom", desc: "Bahan Satin Premium & Peles. Tahan cuaca ekstrem untuk kampanye jangka panjang di luar ruangan.", size: "md:col-span-2 md:row-span-2", color: "bg-orange-50", icon: <Flag className="w-8 h-8" /> },
    { id: 2, name: "Spanduk", desc: "Flexi Korea 440g. Warna tajam, kontras tinggi & anti pudar matahari.", size: "md:col-span-2 md:row-span-1", color: "bg-blue-50", icon: <ImageIcon className="w-6 h-6" /> },
    { id: 3, name: "Stiker Vinyl", desc: "Laminasi Glossy/Doff Anti Gores.", size: "md:col-span-1 md:row-span-1", color: "bg-gray-100", icon: <CheckCircle2 className="w-6 h-6" /> },
    { id: 4, name: "Baliho", desc: "Cetak Visual Raksasa Presisi.", size: "md:col-span-1 md:row-span-1", color: "bg-orange-100", icon: <Maximize2 className="w-6 h-6" /> },
    { id: 5, name: "Kaos Partai", desc: "Produksi Massal Cepat dengan Sablon Sublimasi kualitas tinggi untuk ribuan pcs.", size: "md:col-span-2 md:row-span-1", color: "bg-[#1A1A1A] text-white", icon: <ShoppingBag className="w-6 h-6" /> },
  ];

  const umumProducts = [
    { id: 1, name: "Kartu Nama", desc: "Premium Card dengan Spot UV & Soft Touch. Memberikan kesan mewah pertama pada klien.", size: "md:col-span-2 md:row-span-1", color: "bg-gray-50", icon: <FileText className="w-6 h-6" /> },
    { id: 2, name: "Company Profile", desc: "Cetak Buku Eksklusif dengan jilid Lux Hardcover atau Spiral untuk presentasi bisnis.", size: "md:col-span-2 md:row-span-1", color: "bg-orange-50", icon: <Layers className="w-8 h-8" /> },
    { id: 3, name: "Merchandise", desc: "Mug, Tumbler, & Pin Custom untuk branding harian perusahaan.", size: "md:col-span-2 md:row-span-1", color: "bg-[#FF6600] text-white", icon: <Zap className="w-6 h-6" /> },
    { id: 4, name: "Map Bisnis", desc: "Bahan Art Carton Tebal. Organisasi dokumen profesional dengan kantong custom.", size: "md:col-span-2 md:row-span-1", color: "bg-blue-50", icon: <LayoutGrid className="w-6 h-6" /> },
    { id: 5, name: "Stempel", desc: "Otomatis & Flash. Tinta tajam, praktis, dan tahan lama untuk ribuan cap.", size: "md:col-span-4 md:row-span-1", color: "bg-gray-100", icon: <Printer className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-serif overflow-x-hidden">
      {/* Background Ornaments */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-orange-200/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[500px] h-[500px] bg-blue-100/20 rounded-full blur-[140px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-white/90 backdrop-blur-2xl border-b border-orange-100 shadow-sm' : 'py-8 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between font-sans">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-[#FF6600] rounded-2xl flex items-center justify-center text-white font-black text-2xl rotate-3 group-hover:rotate-0 transition-transform shadow-xl shadow-orange-200">G</div>
            <div className="flex flex-col">
              <span className="font-black text-2xl leading-none tracking-tighter uppercase italic">Grandcom</span>
              <span className="text-[10px] font-bold text-[#FF6600] tracking-[0.3em] uppercase italic">Rumah Cetak</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-12 font-bold text-[11px] tracking-[0.2em] uppercase">
            <a href="#katalog" className="hover:text-[#FF6600] transition-colors">Katalog</a>
            <a href="#layanan" className="hover:text-[#FF6600] transition-colors">Layanan</a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full hover:bg-[#FF6600] transition-all shadow-xl active:scale-95">
              Mulai Order
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-orange-100 shadow-xl transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="flex flex-col p-6 gap-4 font-sans">
            <a href="#katalog" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold py-3 border-b border-gray-100 hover:text-[#FF6600] transition-colors">Katalog</a>
            <a href="#layanan" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold py-3 border-b border-gray-100 hover:text-[#FF6600] transition-colors">Layanan</a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="bg-[#FF6600] text-white px-8 py-4 rounded-full text-center font-bold mt-2">
              Mulai Order via WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-44 pb-24 md:pt-60 md:pb-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-12 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white shadow-sm rounded-full border border-orange-50 font-sans">
              <div className="w-2 h-2 bg-[#FF6600] rounded-full animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Percetakan Profesional Bandung</span>
            </div>

            <h1 className="text-6xl md:text-[100px] lg:text-[110px] font-black leading-[0.85] tracking-tighter uppercase italic">
              Print <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FF6600] to-orange-400">Dominance</span>.
            </h1>

            <p className="text-xl md:text-2xl text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium font-sans">
              Kami menciptakan aset visual berdampak tinggi untuk bisnis & kampanye Anda. Presisi cetak untuk hasil yang dominan.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4 font-sans">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="group relative bg-[#FF6600] text-white px-12 py-6 rounded-3xl font-black text-lg transition-all shadow-2xl shadow-orange-200 hover:-translate-y-1 inline-flex items-center gap-3">
                <MessageCircle className="w-6 h-6" />
                WhatsApp Admin
                <ArrowUpRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#katalog" className="flex items-center gap-4 text-sm font-black uppercase tracking-widest text-gray-400 hover:text-[#1A1A1A] transition-colors cursor-pointer group">
                Lihat Katalog <div className="w-12 h-[2px] bg-gray-200 group-hover:bg-[#FF6600] transition-all group-hover:w-16" />
              </a>
            </div>
          </div>

          {/* Hero Chat UI */}
          <div className="lg:col-span-5 relative">
            <div className="space-y-8 relative font-sans">
              <div className={`transition-all duration-1000 transform ${showChat ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                <div className="flex justify-end">
                  <div className="bg-[#1A1A1A] text-white p-7 rounded-[40px] rounded-tr-none shadow-2xl max-w-[85%] font-bold text-lg">
                    Boleh lihat katalog & harga terbaru? 🚀
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-1000 delay-500 transform ${showChat ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                <div className="flex justify-start">
                  <div className="bg-white/90 backdrop-blur-3xl p-8 rounded-[48px] rounded-tl-none shadow-xl border border-white/50 space-y-6 w-full overflow-hidden">
                    <div className="flex items-center gap-5 p-5 bg-orange-50 rounded-[32px] border border-orange-100">
                      <div className="w-16 h-16 bg-[#FF6600] rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <FileText size={32} />
                      </div>
                      <div className="flex-1">
                        <p className="font-black text-[#1A1A1A]">Katalog_Grandcom_2024.pdf</p>
                        <p className="text-[10px] font-bold text-orange-400 mt-1 uppercase tracking-widest">Digital Copy • 4.2 MB</p>
                      </div>
                      <Download className="text-orange-300" />
                    </div>

                    <div className={`transition-all duration-1000 delay-1000 transform origin-top ${showCitation ? 'max-h-[500px] opacity-100 scale-100' : 'max-h-0 opacity-0 scale-95'}`}>
                      <div className="relative p-6 bg-[#1A1A1A] rounded-[32px] text-white overflow-hidden">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-1 h-4 bg-[#FF6600] rounded-full" />
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Snippet Highlight: Hal 4</span>
                        </div>
                        <div className="space-y-3">
                          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                            <p className="text-[10px] text-orange-400 font-bold uppercase mb-1">Cetak Banner High-Res</p>
                            <p className="text-2xl font-black italic">Rp15.000<span className="text-xs text-gray-500 font-normal">/m</span></p>
                          </div>
                          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                            <p className="text-[10px] text-orange-400 font-bold uppercase mb-1">Bendera Partai (Satin)</p>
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

      {/* Catalog Section */}
      <section id="katalog" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-10 mb-20 font-sans">
            <div className="space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 rounded-full text-[#FF6600] text-[10px] font-black tracking-widest uppercase">
                <Sparkles size={12} />
                Katalog Unggulan
              </div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter italic leading-[0.9]">
                Pilih <span className="text-[#FF6600]">Senjata</span> Visual.
              </h2>
              <p className="text-gray-400 font-bold uppercase tracking-[0.4em] text-xs">High Intensity Visual Solutions for Your Growth</p>
            </div>

            <div className="flex p-1.5 bg-gray-100 rounded-[28px] border border-gray-200">
              {['apk', 'umum'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 md:px-12 py-4 rounded-[24px] font-black text-[10px] tracking-widest transition-all duration-500 ${activeTab === tab ? 'bg-white text-[#1A1A1A] shadow-xl' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {tab === 'apk' ? 'CAMPAIGN KIT' : 'BUSINESS KIT'}
                </button>
              ))}
            </div>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-fr font-sans">
            {(activeTab === 'apk' ? apkProducts : umumProducts).map((item) => (
              <div
                key={item.id}
                className={`${item.size} ${item.color} rounded-[48px] p-8 md:p-12 flex flex-col justify-between group cursor-pointer overflow-hidden relative transition-all duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] hover:-translate-y-2 border border-transparent hover:border-orange-200/50`}
              >
                {/* Glass Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

                <div className="relative z-10 flex flex-col flex-grow">
                  <div className={`w-16 h-16 shrink-0 rounded-[24px] flex items-center justify-center mb-8 md:mb-10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${item.color.includes('1A1A1A') ? 'bg-[#FF6600]' : item.color.includes('FF6600') ? 'bg-white text-[#FF6600]' : 'bg-[#1A1A1A] text-white'} shadow-lg`}>
                    {item.icon}
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter italic leading-[0.85] group-hover:text-[#FF6600] transition-colors duration-500 mb-6">
                      {item.name}
                    </h3>
                    <p className="text-sm md:text-base font-bold opacity-70 leading-relaxed max-w-sm group-hover:opacity-100 transition-opacity">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex justify-between items-center mt-8 pt-6 border-t border-current/5">
                  <div className="flex gap-2 items-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="w-2 h-2 rounded-full bg-[#FF6600] animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-current">Available Now</span>
                  </div>
                  <div className="w-14 h-14 shrink-0 rounded-2xl border-2 border-current/10 flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white group-hover:border-[#1A1A1A] transition-all duration-500 shadow-sm">
                    <ArrowUpRight size={24} strokeWidth={3} />
                  </div>
                </div>

                {/* Decorative Circle */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-current opacity-[0.03] rounded-full scale-50 group-hover:scale-125 transition-transform duration-1000" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-32 bg-[#FDFCFB] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 font-sans">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 rounded-full text-[#FF6600] text-[10px] font-black tracking-widest uppercase mb-6">
              <Zap size={12} />
              Kenapa Grandcom?
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">
              Keunggulan <span className="text-[#FF6600]">Kami</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-sans">
            {[
              { icon: <Printer className="w-8 h-8" />, title: "Mesin Cetak Modern", desc: "Menggunakan mesin cetak digital & offset berkualitas tinggi untuk hasil maksimal." },
              { icon: <Zap className="w-8 h-8" />, title: "Proses Cepat", desc: "Pengerjaan kilat tanpa mengorbankan kualitas. Express service tersedia." },
              { icon: <CheckCircle2 className="w-8 h-8" />, title: "Garansi Kualitas", desc: "Setiap produk melewati quality control ketat sebelum sampai ke tangan Anda." },
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="w-20 h-20 bg-orange-50 rounded-[24px] flex items-center justify-center text-[#FF6600] mb-8 group-hover:bg-[#FF6600] group-hover:text-white transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed">{service.desc}</p>
              </div>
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
          <h2 className="text-5xl md:text-7xl lg:text-[120px] font-black uppercase italic tracking-tighter leading-none mb-16">
            Be Heard. <br /><span className="text-[#FF6600]">Be Seen.</span>
          </h2>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="group relative inline-block bg-[#FF6600] text-white px-16 md:px-20 py-8 md:py-10 rounded-[40px] font-black text-xl md:text-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_20px_60px_rgba(255,102,0,0.4)] overflow-hidden font-sans">
            <span className="relative z-10 flex items-center gap-4">
              <MessageCircle className="w-8 h-8" />
              Mulai Order Sekarang
            </span>
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FDFCFB] py-20 px-6 border-t border-gray-100 font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FF6600] rounded-2xl flex items-center justify-center text-white font-black text-2xl">G</div>
                <div>
                  <span className="font-black text-2xl tracking-tighter uppercase italic block">Grandcom</span>
                  <span className="text-[10px] font-bold text-[#FF6600] tracking-[0.3em] uppercase italic">Rumah Cetak</span>
                </div>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Percetakan profesional di Bandung dengan layanan lengkap untuk kebutuhan bisnis & kampanye Anda.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <h4 className="font-black text-lg uppercase tracking-wide">Kontak</h4>
              <div className="space-y-4">
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-500 hover:text-[#FF6600] transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>0851 5632 9214</span>
                </a>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-500 hover:text-[#FF6600] transition-colors">
                  <Instagram className="w-5 h-5" />
                  <span>@rumahcetakgrandcom</span>
                </a>
                <div className="flex items-start gap-3 text-gray-500">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{ADDRESS}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="font-black text-lg uppercase tracking-wide">Layanan</h4>
              <div className="space-y-3">
                {['Cetak Bendera', 'Spanduk & Baliho', 'Stiker Vinyl', 'Kartu Nama', 'Merchandise'].map((item) => (
                  <a key={item} href="#katalog" className="block text-gray-500 hover:text-[#FF6600] transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-100 gap-6">
            <p className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase italic">© 2024 Grandcom. Dominance in Every Print.</p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-400">
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6600] transition-colors">Instagram</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6600] transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] bg-[#FF6600] text-white w-16 h-16 md:w-20 md:h-20 rounded-[24px] md:rounded-[30px] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all rotate-3 group"
      >
        <MessageCircle size={28} strokeWidth={2.5} className="md:w-8 md:h-8" />
        <div className="absolute right-full mr-4 bg-[#1A1A1A] text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap hidden md:block">
          Chat Admin
        </div>
      </a>
    </div>
  );
}

export default App;
