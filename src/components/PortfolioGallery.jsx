import React from 'react';
import { ZoomIn } from 'lucide-react';

const PortfolioGallery = () => {
    const projects = [
        { id: 1, title: 'Campaign Banner 2024', category: 'Banner', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800' },
        { id: 2, title: 'Premium Business Card', category: 'Stationery', image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&q=80&w=800' },
        { id: 3, title: 'Event Backdrop High-Res', category: 'Large Print', image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&q=80&w=800' },
        { id: 4, title: 'Vinyl Wall Sticker', category: 'Sticker', image: 'https://images.unsplash.com/photo-1572375927902-1c09893d84a7?auto=format&fit=crop&q=80&w=800' },
        { id: 5, title: 'Custom Satin Flag', category: 'Flag', image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&q=80&w=800' },
        { id: 6, title: 'Corporate Identity Kit', category: 'Branding', image: 'https://images.unsplash.com/photo-1634942537034-253176676751?auto=format&fit=crop&q=80&w=800' },
    ];

    return (
        <section id="portfolio" className="py-24 bg-transparent overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <h2 className="text-6xl md:text-80px font-black uppercase tracking-tighter italic leading-[0.85]">
                            Hasil <span className="text-[#FF6600]">Karya</span> Kami.
                        </h2>
                        <p className="text-gray-500 font-medium max-w-md">
                            Bukti nyata kualitas cetak "Dominance" untuk berbagai kebutuhan kampanye dan bisnis.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-black">200+</div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 max-w-[100px]">Proyek Selesai Tahun Ini</p>
                    </div>
                </div>
            </div>

            {/* Infinite Scroll Effect Container */}
            <div className="relative">
                <div className="flex gap-8 px-6 animate-scroll whitespace-nowrap">
                    {[...projects, ...projects].map((project, index) => (
                        <div
                            key={`${project.id}-${index}`}
                            className="inline-block w-[300px] md:w-[450px] group cursor-pointer"
                        >
                            <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden mb-6 border border-gray-100 shadow-xl group-hover:shadow-2xl transition-all duration-700">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                    <div className="flex justify-between items-center text-white">
                                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400 mb-1">{project.category}</p>
                                            <h3 className="text-2xl font-extrabold uppercase tracking-tight">{project.title}</h3>
                                        </div>
                                        <div className="w-12 h-12 bg-[#FF6600] rounded-2xl flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 shadow-xl">
                                            <ZoomIn size={24} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PortfolioGallery;
