import React from 'react';
import { Info, FileCode, Layers, Palette, CheckCircle, Smartphone } from 'lucide-react';

const PrintingGuide = () => {
    const guides = [
        {
            title: 'Bahan: Flexi vs Satin',
            desc: 'Flexi (Banner) tahan air & panas matahari, cocok untuk outdoor. Satin (Bendera) halus, mengkilap, & elegan untuk indoor/outdoor.',
            icon: <Layers className="text-orange-500" />
        },
        {
            title: 'Resolusi File',
            desc: 'Gunakan minimal 100-150 DPI untuk hasil cetak tajam. Pastikan gambar tidak pecah saat diperbesar.',
            icon: <FileCode className="text-orange-500" />
        },
        {
            title: 'Mode Warna CMYK',
            desc: 'Selalu gunakan mode warna CMYK, bukan RGB, agar warna hasil cetak sesuai dengan yang ada di layar.',
            icon: <Palette className="text-orange-500" />
        },
        {
            title: 'Format File',
            desc: 'Kami menyarankan file dalam format PDF, TIFF, atau CDR untuk hasil terbaik dan presisi tinggi.',
            icon: <CheckCircle className="text-orange-500" />
        }
    ];

    return (
        <section id="guide" className="py-24 bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center space-y-6 mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-orange-100 text-[10px] font-black uppercase tracking-widest text-[#FF6600]">
                        <Info size={14} /> Knowledge Base
                    </div>
                    <h2 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tight leading-none">
                        Cetak <span className="text-[#FF6600]">101</span>.
                    </h2>
                    <p className="text-gray-500 font-medium max-w-2xl mx-auto">
                        Pelajari tips dasar agar pesanan Anda memiliki kualitas terbaik dan siap diproduksi tanpa kendala teknis.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {guides.map((guide, index) => (
                        <div key={index} className="bg-white p-8 rounded-[40px] border border-orange-100 shadow-xl shadow-orange-100/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {guide.icon}
                            </div>
                            <h3 className="text-xl font-extrabold uppercase tracking-tight mb-4">{guide.title}</h3>
                            <p className="text-sm font-medium text-gray-400 leading-relaxed">{guide.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Mobile Help Banner */}
                <div className="mt-20 p-8 md:p-12 bg-[#1A1A1A] rounded-[48px] text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6600] opacity-10 blur-[80px] -mr-32 -mt-32" />
                    <div className="space-y-4 relative z-10 text-center md:text-left">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-400">Masih Bingung?</p>
                        <h4 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight leading-none">Konsultasi Gratis <br /> Via WhatsApp.</h4>
                    </div>
                    <a href="#footer" className="bg-[#FF6600] text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-orange-500/20 relative z-10 no-underline">
                        Tanya Sekarang
                    </a>
                </div>
            </div>
        </section>
    );
};

export default PrintingGuide;
