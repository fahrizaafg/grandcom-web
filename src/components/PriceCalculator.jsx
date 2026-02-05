import React, { useState, useEffect } from 'react';
import { Calculator, ChevronRight, Package, Maximize, Hash, ReceiptText, ChevronDown } from 'lucide-react';

const PriceCalculator = () => {
    const [category, setCategory] = useState('outdoor');
    const [productType, setProductType] = useState('flexi');
    const [material, setMaterial] = useState('korea-440');
    const [width, setWidth] = useState(1);
    const [height, setHeight] = useState(1);
    const [quantity, setQuantity] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);
    const [isMaterialDropdownOpen, setIsMaterialDropdownOpen] = useState(false);

    const pricingData = {
        outdoor: {
            label: "Outdoor Promotion",
            icon: <Maximize size={14} />,
            products: {
                flexi: {
                    name: 'Spanduk / Banner',
                    type: 'area', // requires width * height
                    materials: [
                        { id: 'korea-440', name: 'Flexi Korea 440g (Premium)', price: 25000 },
                        { id: 'cina-280', name: 'Flexi Cina 280g (Ekonomis)', price: 15000 },
                        { id: 'jerman-510', name: 'Flexi Jerman 510g (Super Thick)', price: 45000 },
                    ]
                },
                baliho: {
                    name: 'Baliho Besar',
                    type: 'area',
                    materials: [
                        { id: 'korea-440', name: 'Flexi Korea 440g', price: 22000 }, // slightly cheaper for bulk area usually, but keep simple
                        { id: 'satin-cloth', name: 'Cloth / Kain Satin', price: 65000 },
                    ]
                },
                umbul: {
                    name: 'Umbul-Umbul (Kain)',
                    type: 'area',
                    materials: [
                        { id: 'poly-a', name: 'Polyester Grade A', price: 20000 },
                        { id: 'satin', name: 'Satin Import', price: 35000 },
                    ]
                }
            }
        },
        indoor: {
            label: "Indoor Display",
            icon: <Package size={14} />,
            products: {
                xbanner: {
                    name: 'X-Banner (Set)',
                    type: 'fixed', // fixed size
                    materials: [
                        { id: 'std-60x160', name: '60x160cm + Stand', price: 65000 },
                        { id: 'prem-60x160', name: '60x160cm (Albatros) + Stand', price: 95000 },
                    ]
                },
                rollup: {
                    name: 'Roll Up Banner (Set)',
                    type: 'fixed',
                    materials: [
                        { id: 'alu-60x160', name: '60x160cm (Aluminum)', price: 225000 },
                        { id: 'alu-80x200', name: '80x200cm (Aluminum)', price: 275000 },
                    ]
                },
                sticker: {
                    name: 'Sticker Printing',
                    type: 'area',
                    materials: [
                        { id: 'vinyl-glossy', name: 'Vinyl Glossy + Laminasi', price: 35000 },
                        { id: 'vinyl-doff', name: 'Vinyl Doff + Laminasi', price: 35000 },
                        { id: 'transparan', name: 'Vinyl Transparan', price: 35000 },
                        { id: 'oneway', name: 'One Way Vision (Kaca)', price: 45000 },
                    ]
                }
            }
        },
        document: {
            label: "Office & Docs",
            icon: <ReceiptText size={14} />,
            products: {
                kartunama: {
                    name: 'Kartu Nama',
                    type: 'fixed',
                    unitName: 'box',
                    materials: [
                        { id: 'ac260', name: 'Art Carton 260g (1 Box)', price: 35000 },
                        { id: 'bw', name: 'BW Local (1 Box)', price: 55000 },
                        { id: 'fancy', name: 'Fancy Paper (1 Box)', price: 85000 },
                    ]
                },
                brosur: {
                    name: 'Brosur A5 (Rim)',
                    type: 'fixed',
                    unitName: 'rim', // 500 pcs
                    materials: [
                        { id: 'ap120-1s', name: 'AP120 1 Sisi (500 lbr)', price: 185000 },
                        { id: 'ap120-2s', name: 'AP120 2 Sisi (500 lbr)', price: 325000 },
                    ]
                },
                poster: {
                    name: 'Poster A3+',
                    type: 'fixed', // Per piece
                    materials: [
                        { id: 'ac260', name: 'Art Carton 260g', price: 5000 },
                        { id: 'ac260-lam', name: 'AC260 + Laminasi', price: 7500 },
                    ]
                }
            }
        },
        merchandise: {
            label: "Merch & Apparel",
            icon: <Hash size={14} />,
            products: {
                kaos: {
                    name: 'Kaos Custom (DTF)',
                    type: 'fixed',
                    materials: [
                        { id: 'cotton-single', name: 'Cotton Combed 30s + A4 Print', price: 85000 },
                        { id: 'cotton-double', name: 'Cotton Combed 30s + A3 Print', price: 105000 },
                    ]
                },
                mug: {
                    name: 'Custom Mug',
                    type: 'fixed',
                    materials: [
                        { id: 'mug-std', name: 'Standard White Mug', price: 25000 },
                        { id: 'mug-color', name: 'Two-Tone Color', price: 35000 },
                    ]
                },
                idcard: {
                    name: 'ID Card / Member',
                    type: 'fixed',
                    materials: [
                        { id: 'pvc-std', name: 'PVC Standard', price: 5000 },
                    ]
                }
            }
        }
    };

    // Reset selection when category changes
    useEffect(() => {
        const firstProd = Object.keys(pricingData[category].products)[0];
        setProductType(firstProd);
        setMaterial(pricingData[category].products[firstProd].materials[0].id);
        // Reset dims
        setWidth(1);
        setHeight(1);
    }, [category]);

    // Reset material when product changes
    useEffect(() => {
        const prod = pricingData[category].products[productType];
        if (prod) {
            setMaterial(prod.materials[0].id);
        }
    }, [productType]);

    useEffect(() => {
        const prod = pricingData[category]?.products[productType];
        if (!prod) return;

        const selectedMat = prod.materials.find(m => m.id === material);
        if (!selectedMat) return;

        let basePrice = 0;
        if (prod.type === 'area') {
            const area = Math.max(0.1, width * height); // min area to prevent 0
            basePrice = area * selectedMat.price;
        } else {
            // fixed price per unit/box/rim
            basePrice = selectedMat.price;
        }

        setTotalPrice(Math.ceil(basePrice * quantity));
    }, [category, productType, material, width, height, quantity]);

    const currentProduct = pricingData[category]?.products[productType];

    return (
        <div id="calculator" className="py-24 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="space-y-8 sticky top-32">
                        <div className="inline-flex items-center gap-3 px-6 py-2 bg-orange-50 rounded-full text-[#FF6600] text-[11px] font-black tracking-widest uppercase border border-orange-100 shadow-sm">
                            <Calculator size={14} />
                            Instant Estimator
                        </div>
                        <h2 className="text-5xl md:text-[80px] font-extrabold uppercase tracking-tight leading-[0.85] mb-4">
                            Hitung <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6600] to-orange-400">Budget</span> Cetak.
                        </h2>
                        <p className="text-gray-500 font-medium text-lg leading-relaxed max-w-md">
                            Kalkulator harga real-time. Pilih kategori, produk, dan dapatkan estimasi instan.
                        </p>

                        <div className="flex items-center gap-6 pt-4">
                            <div className="p-8 bg-white rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-100/50 flex-1 relative overflow-hidden flex items-center justify-between">
                                <div className="absolute top-1/2 -translate-y-1/2 right-4 opacity-5 pointer-events-none">
                                    <ReceiptText size={100} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Total Estimasi</p>
                                    <p className="text-5xl font-black text-[#1A1A1A] tracking-tight leading-none">
                                        <span className="text-2xl text-gray-400 align-top mr-2 font-bold">Rp</span>
                                        {totalPrice.toLocaleString('id-ID')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-orange-50 space-y-8 relative">
                        {/* Category Tabs */}
                        <div className="flex p-1.5 bg-gray-50 rounded-2xl overflow-x-auto no-scrollbar">
                            {Object.keys(pricingData).map(catKey => (
                                <button
                                    key={catKey}
                                    onClick={() => setCategory(catKey)}
                                    className={`flex-1 min-w-[100px] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${category === catKey ? 'bg-white text-[#FF6600] shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {pricingData[catKey].label}
                                </button>
                            ))}
                        </div>

                        {/* Product Type */}
                        <div className="space-y-4">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                <Package size={14} className="text-orange-500" /> Pilih Produk
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {pricingData[category] && Object.keys(pricingData[category].products).map(typeKey => (
                                    <button
                                        key={typeKey}
                                        onClick={() => setProductType(typeKey)}
                                        className={`px-4 py-4 rounded-2xl font-black text-[10px] tracking-wider uppercase transition-all border text-left leading-tight ${productType === typeKey ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-gray-500 border-gray-100 hover:border-orange-200'}`}
                                    >
                                        {pricingData[category].products[typeKey].name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Material */}
                        <div className="space-y-4 relative z-40">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                <ReceiptText size={14} className="text-orange-500" /> Spesifikasi / Bahan
                            </label>

                            <div className="relative">
                                <button
                                    onClick={() => setIsMaterialDropdownOpen(!isMaterialDropdownOpen)}
                                    className="w-full bg-gray-50 hover:bg-white border border-gray-100 hover:border-orange-200 rounded-[20px] py-5 px-6 text-sm font-bold flex items-center justify-between transition-all text-left shadow-sm group"
                                >
                                    <span className="text-[#1A1A1A]">
                                        {pricingData[category]?.products[productType]?.materials.find(m => m.id === material)?.name}
                                    </span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-black text-orange-500 bg-orange-50 px-2 py-1 rounded-lg">
                                            Rp {pricingData[category]?.products[productType]?.materials.find(m => m.id === material)?.price.toLocaleString('id-ID')}
                                        </span>
                                        <ChevronDown size={18} className={`text-gray-400 transition-transform ${isMaterialDropdownOpen ? 'rotate-180' : ''}`} />
                                    </div>
                                </button>

                                {isMaterialDropdownOpen && (
                                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-[24px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-50">
                                        {pricingData[category]?.products[productType]?.materials.map(mat => (
                                            <button
                                                key={mat.id}
                                                onClick={() => {
                                                    setMaterial(mat.id);
                                                    setIsMaterialDropdownOpen(false);
                                                }}
                                                className={`w-full p-5 flex items-center justify-between hover:bg-orange-50 transition-colors text-left border-b border-gray-50 last:border-0 group ${material === mat.id ? 'bg-orange-50/50' : ''}`}
                                            >
                                                <div className="flex flex-col gap-1">
                                                    <span className={`text-sm font-bold ${material === mat.id ? 'text-[#FF6600]' : 'text-[#1A1A1A]'}`}>{mat.name}</span>
                                                    {material === mat.id && <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">Terpilih</span>}
                                                </div>
                                                <span className="text-sm font-black text-[#1A1A1A]">Rp {mat.price.toLocaleString('id-ID')}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Conditional Dimensions */}
                        {currentProduct?.type === 'area' && (
                            <div className="grid grid-cols-2 gap-6 animate-in slide-in-from-top-4 fade-in duration-500">
                                <div className="space-y-4">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        <Maximize size={14} className="text-orange-500" /> Lebar (m)
                                    </label>
                                    <input
                                        type="number"
                                        value={width}
                                        onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-5 px-6 text-sm font-bold focus:outline-none focus:border-[#FF6600]"
                                        placeholder="1"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        <Maximize size={14} className="text-orange-500" /> Tinggi (m)
                                    </label>
                                    <input
                                        type="number"
                                        value={height}
                                        onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-5 px-6 text-sm font-bold focus:outline-none focus:border-[#FF6600]"
                                        placeholder="1"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Quantity */}
                        <div className="space-y-4">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                <Hash size={14} className="text-orange-500" /> Jumlah ({currentProduct?.unitName || (currentProduct?.type === 'area' ? 'Pcs' : 'Pcs')})
                            </label>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-16 h-16 rounded-2xl border border-gray-100 flex items-center justify-center font-black text-xl hover:bg-orange-50 transition-colors"
                                >-</button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    className="flex-1 bg-gray-50 border border-gray-100 rounded-[20px] py-5 px-6 text-center text-xl font-bold focus:outline-none focus:border-[#FF6600]"
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-16 h-16 rounded-2xl border border-gray-100 flex items-center justify-center font-black text-xl hover:bg-orange-50 transition-colors"
                                >+</button>
                            </div>
                        </div>

                        <button className="w-full py-6 bg-[#FF6600] text-white rounded-[24px] font-black text-xs uppercase tracking-[0.3em] shadow-xl shadow-orange-200 hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3">
                            Order via WhatsApp <ChevronRight size={18} />
                        </button>

                        <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            *Harga estimasi. Final price via WhatsApp.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceCalculator;
