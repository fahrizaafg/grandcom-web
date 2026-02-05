import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, ArrowRight, Phone } from 'lucide-react';

const SmartAssistant = ({ waLink }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Halo! Saya asisten virtual Grandcom. Ada yang bisa saya bantu hari ini?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const knowledgeBase = [
        { keywords: ['harga', 'biaya', 'price', 'berapa'], response: 'Harga kami sangat kompetitif! Contoh: Banner High-Res mulai Rp15.000/m, Bendera Satin mulai Rp7.000/pcs. Untuk detail lengkap, Anda bisa cek fitur Kalkulator Harga di bawah atau tanya langsung ke Admin via WhatsApp.' },
        { keywords: ['lokasi', 'alamat', 'dimana', 'bandung'], response: 'Kami berlokasi di Jl. Moch Toha, Gang Pa Iri, No. 5C, Bandung. Anda bisa cari "Grandcom Bandung" di Google Maps!' },
        { keywords: ['jam', 'buka', 'tutup', 'operasional'], response: 'Kami buka Senin - Sabtu, jam 09.00 - 18.00 WIB. Hari Minggu dan tanggal merah kami libur.' },
        { keywords: ['bahan', 'material', 'vinyl', 'satin', 'flexi'], response: 'Kami menggunakan bahan premium seperti Flexi Korea 440g untuk spanduk dan Satin Premium untuk bendera. Tahan cuaca dan warna tajam!' },
        { keywords: ['cepat', 'lama', 'deadline', 'berapa hari'], response: 'Waktu pengerjaan bergantung jumlah order, biasanya 1-3 hari kerja. Kami juga melayani pesanan kilat jika memungkinkan!' },
        { keywords: ['order', 'pesan', 'bayar', 'cara'], response: 'Cara terbaik untuk order adalah klik tombol "Hubungi Admin" di bawah. Kami akan memandu Anda dari pengiriman file sampai pembayaran.' }
    ];

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage = { id: Date.now(), type: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            let botResponse = 'Maaf, saya kurang mengerti pertanyaan itu. Bisa hubungi Admin kami langsung untuk jawaban lebih detail?';

            const lowerInput = inputValue.toLowerCase();
            for (const item of knowledgeBase) {
                if (item.keywords.some(k => lowerInput.includes(k))) {
                    botResponse = item.response;
                    break;
                }
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: botResponse }]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-10 right-10 z-[70] bg-[#FF6600] text-white w-20 h-20 rounded-[30px] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all rotate-3 group ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
            >
                <MessageCircle size={32} strokeWidth={2.5} />
                <div className="absolute right-full mr-4 bg-[#1A1A1A] text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
                    Tanya Asisten
                </div>
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-6 right-6 z-[80] w-[90vw] md:w-[400px] h-[600px] bg-white rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden border border-orange-100 transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
                {/* Header */}
                <div className="bg-[#1A1A1A] p-6 text-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FF6600] rounded-xl flex items-center justify-center">
                            <Bot size={24} />
                        </div>
                        <div>
                            <p className="font-black text-xs uppercase tracking-widest">Grandcom AI</p>
                            <p className="text-[10px] text-orange-400 font-bold opacity-80 uppercase tracking-tight">Online • Smart Assistant</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-orange-50/30">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-5 rounded-[24px] ${msg.type === 'user' ? 'bg-[#FF6600] text-white rounded-tr-none' : 'bg-white text-[#1A1A1A] shadow-sm border border-orange-100 rounded-tl-none'} text-sm font-medium leading-relaxed`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white p-4 rounded-[24px] rounded-tl-none shadow-sm border border-orange-100 flex gap-1">
                                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" />
                                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Input */}
                <div className="p-6 bg-white border-t border-orange-50">
                    <div className="relative flex items-center">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ketik pertanyaan..."
                            className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-6 pr-14 text-sm font-medium focus:outline-none focus:border-[#FF6600] transition-colors"
                        />
                        <button
                            onClick={handleSend}
                            className="absolute right-2 w-10 h-10 bg-[#FF6600] text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {['Cek Harga', 'Lokasi Toko', 'Cara Order'].map(btn => (
                            <button
                                key={btn}
                                onClick={() => {
                                    setInputValue(btn);
                                    // Trigger send slightly after to show the input filling
                                    setTimeout(handleSend, 100);
                                }}
                                className="whitespace-nowrap px-4 py-2 bg-white border border-orange-100 rounded-full text-[10px] font-black uppercase tracking-widest text-orange-600 hover:bg-orange-50 transition-colors"
                            >
                                {btn}
                            </button>
                        ))}
                    </div>
                    <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center justify-center gap-2 w-full py-4 bg-[#1A1A1A] text-white rounded-[20px] font-black text-xs uppercase tracking-[0.2em] hover:bg-[#FF6600] transition-all no-underline"
                    >
                        <Phone size={14} /> Hubungi Admin WhatsApp
                    </a>
                </div>
            </div>
        </>
    );
};

export default SmartAssistant;
