import React, { useState } from 'react';
import { Upload, Trash2, ChevronDown, Check, Layout, Sparkles, Image as ImageIcon, Camera } from 'lucide-react';

const ProductMockup = () => {
    const [logo, setLogo] = useState(null);
    const [position, setPosition] = useState({ x: 50, y: 50 });
    const [scale, setScale] = useState(1);
    const [mockupType, setMockupType] = useState('banner');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const mockupOptions = [
        { id: 'banner', name: 'Spanduk Outdoor', ratio: 'aspect-[3/1]', desc: 'Flexi Korea 440g', type: 'fabric' },
        { id: 'baliho', name: 'Baliho Campaign', ratio: 'aspect-[2/3]', desc: 'Hi-Res Large Format', type: 'fabric' },
        { id: 'card', name: 'Kartu Nama', ratio: 'aspect-[1.6/1]', desc: 'Art Carton 260g', type: 'paper' },
        { id: 'ig-story', name: 'Social Media Story', ratio: 'aspect-[9/16]', desc: 'Digital Asset', type: 'screen' },
    ];

    const currentMockup = mockupOptions.find(m => m.id === mockupType);

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (readerEvent) => {
                setLogo(readerEvent.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const resetMockup = () => {
        setLogo(null);
        setPosition({ x: 50, y: 50 });
        setScale(1);
    };

    return (
        <section id="mockup" className="py-24 bg-[#111] text-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF6600] rounded-full blur-[250px] opacity-20" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[250px] opacity-10" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Controls Section */}
                    <div className="lg:col-span-4 space-y-10 sticky top-32">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-2">
                                <Camera size={12} className="text-[#FF6600]" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Photorealistic 3D</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-[0.9]">
                                Simulasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6600] to-orange-400">Visual</span>.
                            </h2>
                            <p className="text-gray-400 font-medium text-sm leading-relaxed">
                                Preview desain pada material asli dengan simulasi pencahayaan dan tekstur 3D.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {/* Premium Dropdown */}
                            <div className="relative z-50">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Pilih Media</label>
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF6600]/50 rounded-2xl p-4 flex items-center justify-between transition-all group shadow-lg"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF6600] to-orange-700 flex items-center justify-center text-white shadow-lg shadow-orange-900/20">
                                            <Layout size={18} />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-sm block group-hover:text-[#FF6600] transition-colors">{currentMockup.name}</p>
                                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">{currentMockup.desc}</p>
                                        </div>
                                    </div>
                                    <ChevronDown size={18} className={`text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isDropdownOpen && (
                                    <div className="absolute top-full left-0 right-0 mt-2 bg-[#1A1A1A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                        {mockupOptions.map((opt) => (
                                            <button
                                                key={opt.id}
                                                onClick={() => {
                                                    setMockupType(opt.id);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className={`w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors text-left border-b border-white/5 last:border-0 ${mockupType === opt.id ? 'bg-white/5' : ''}`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className={`w-2 h-2 rounded-full ${mockupType === opt.id ? 'bg-[#FF6600]' : 'bg-gray-600'}`} />
                                                    <span className={`text-sm font-bold ${mockupType === opt.id ? 'text-white' : 'text-gray-400'}`}>{opt.name}</span>
                                                </div>
                                                {mockupType === opt.id && <Check size={14} className="text-[#FF6600]" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Upload Control */}
                            {!logo ? (
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500">File Desain</label>
                                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/10 rounded-[24px] cursor-pointer hover:border-[#FF6600] hover:bg-white/5 transition-all group">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                                <Upload size={20} className="text-gray-400 group-hover:text-[#FF6600] transition-colors" />
                                            </div>
                                            <p className="text-xs font-bold text-gray-300">Upload Desain</p>
                                            <p className="text-[10px] text-gray-500 mt-1">PNG, JPG (Max 5MB)</p>
                                        </div>
                                        <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                                    </label>
                                </div>
                            ) : (
                                <div className="bg-white/5 p-6 rounded-[24px] border border-white/10 space-y-6 animate-in slide-in-from-bottom-4">
                                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-white/10 overflow-hidden">
                                                <img src={logo} className="w-full h-full object-cover" />
                                            </div>
                                            <span className="text-xs font-bold text-gray-300">File Uploaded</span>
                                        </div>
                                        <button onClick={resetMockup} className="p-2 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded-lg transition-all">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between text-[10px] uppercase font-black text-gray-500 tracking-widest">
                                            <span>Scale</span>
                                            <span>{Math.round(scale * 100)}%</span>
                                        </div>
                                        <input
                                            type="range" min="0.1" max="2" step="0.01" value={scale}
                                            onChange={(e) => setScale(parseFloat(e.target.value))}
                                            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#FF6600]"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="text-[10px] font-bold text-gray-500 uppercase col-span-2 tracking-widest">Position</div>
                                        <button onClick={() => setPosition(p => ({ ...p, x: 50, y: 50 }))} className="col-span-2 py-2 bg-white/5 rounded-lg text-xs font-bold hover:bg-white/10">Center</button>
                                        <button onClick={() => setPosition(p => ({ ...p, x: Math.max(0, p.x - 5) }))} className="py-3 bg-white/5 rounded-xl hover:bg-white/10">←</button>
                                        <button onClick={() => setPosition(p => ({ ...p, x: Math.min(100, p.x + 5) }))} className="py-3 bg-white/5 rounded-xl hover:bg-white/10">→</button>
                                        <button onClick={() => setPosition(p => ({ ...p, y: Math.max(0, p.y - 5) }))} className="py-3 bg-white/5 rounded-xl hover:bg-white/10">↑</button>
                                        <button onClick={() => setPosition(p => ({ ...p, y: Math.min(100, p.y + 5) }))} className="py-3 bg-white/5 rounded-xl hover:bg-white/10">↓</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Stage Section - The 3D Mockup */}
                    <div className="lg:col-span-8 flex items-center justify-center min-h-[600px] relative perspective-1000">
                        {/* 3D Container with perspective */}
                        <div
                            className={`relative transition-all duration-700 w-full ${currentMockup.ratio} group`}
                            style={{
                                perspective: '1500px',
                                transformStyle: 'preserve-3d'
                            }}
                        >
                            {/* The Actual Product Surface */}
                            <div
                                className={`
                                    relative w-full h-full bg-white shadow-2xl overflow-hidden
                                    ${mockupType === 'card' ? 'rotate-y-12 rotate-x-6 rounded-lg' :
                                        mockupType === 'banner' ? 'rounded-none rotate-x-2' : 'rounded-lg'}
                                    transition-all duration-700
                                `}
                                style={{
                                    transform: mockupType === 'card'
                                        ? 'rotateY(-5deg) rotateX(2deg)'
                                        : 'rotateX(0deg)',
                                    boxShadow: mockupType === 'card'
                                        ? '20px 20px 50px rgba(0,0,0,0.5), -1px -1px 0px rgba(255,255,255,0.1)'
                                        : '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                                }}
                            >

                                {/* 1. The Material Texture (Base) */}
                                <div className="absolute inset-0 pointer-events-none z-10"
                                    style={{
                                        backgroundImage: currentMockup.type === 'fabric'
                                            ? `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")`
                                            : `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`,
                                        opacity: 0.6,
                                        mixBlendMode: 'multiply'
                                    }}
                                />

                                {/* 2. Grid Pattern (Canvas/Empty State) */}
                                <div className="absolute inset-0 bg-[#f0f0f0]"
                                    style={{
                                        backgroundImage: 'linear-gradient(45deg, #e5e5e5 25%, transparent 25%), linear-gradient(-45deg, #e5e5e5 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e5e5 75%), linear-gradient(-45deg, transparent 75%, #e5e5e5 75%)',
                                        backgroundSize: '20px 20px',
                                        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                                    }}
                                />

                                {/* 3. User Content Layer (Blended!) */}
                                <div className="absolute inset-0 overflow-hidden mix-blend-multiply transition-opacity duration-300">
                                    {logo ? (
                                        <div
                                            className="absolute transition-all duration-100 cursor-move"
                                            style={{
                                                left: `${position.x}%`,
                                                top: `${position.y}%`,
                                                transform: `translate(-50%, -50%) scale(${scale})`,
                                            }}
                                        >
                                            <img src={logo} alt="Mockup Content" className="max-w-[400px] object-contain" />
                                        </div>
                                    ) : (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10">
                                            <div className="border-4 border-black/20 p-8 rounded-full">
                                                <Upload size={48} className="text-black" strokeWidth={1.5} />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* 4. Lighting & Highlights (Top Layer) */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/30 z-20 pointer-events-none mix-blend-overlay" />
                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 z-20 pointer-events-none mix-blend-multiply" />

                                {/* Banner Special: Details like Grommets */}
                                {currentMockup.id.includes('banner') && (
                                    <>
                                        {/* Grommets (Mata Ayam) */}
                                        <div className="absolute top-2 left-2 w-4 h-4 rounded-full border-2 border-gray-400 bg-transparent shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] z-30" />
                                        <div className="absolute top-2 right-2 w-4 h-4 rounded-full border-2 border-gray-400 bg-transparent shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] z-30" />
                                        <div className="absolute bottom-2 left-2 w-4 h-4 rounded-full border-2 border-gray-400 bg-transparent shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] z-30" />
                                        <div className="absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-gray-400 bg-transparent shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] z-30" />

                                        {/* Fold Creases */}
                                        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.02)_20%,rgba(255,255,255,0.05)_25%,transparent_40%,rgba(0,0,0,0.03)_60%,transparent_100%)] z-20 pointer-events-none mix-blend-multiply" />
                                    </>
                                )}
                            </div>

                            {/* Drop Shadow for Floating Effect (Cards) */}
                            {mockupType === 'card' && (
                                <div className="absolute -bottom-8 left-4 right-4 h-4 bg-black/40 blur-xl rounded-[100%] transform rotate-y-12 rotate-x-6 z-[-1]" />
                            )}
                        </div>

                        {/* Back-glow decor */}
                        <div className="absolute -z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/5 blur-3xl rounded-full opacity-0 lg:opacity-50" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductMockup;
