"use client";
import { useState, useEffect } from 'react';

export default function UserDashboard() {
  const [mounted, setMounted] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [view, setView] = useState('home'); // 'home' atau 'claim'

  // State untuk Simulasi Klaim AI (Pilar #02)
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(0);

  // State untuk AI Benefit Optimizer (Pilar #04)
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showOptimizerResult, setShowOptimizerResult] = useState(false);

  // State untuk MEDI Chat Interaktif (Pilar #03)
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Halo Jastin! Saya MEDI Chat. Saya melihat Anda baru saja melakukan perawatan Tipus. Bagaimana kondisi Anda hari ini? 💙' }
  ]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Fungsi Kirim Pesan Chat
  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    const newMessages = [...messages, { role: 'user', text: inputValue }];
    setMessages(newMessages);
    const currentInput = inputValue;
    setInputValue('');

    setTimeout(() => {
      let aiResponse = "Saya mengerti. Tetap jaga istirahat ya, Jastin. Ada lagi yang bisa saya bantu?";
      if (currentInput.toLowerCase().includes("rumah sakit")) {
        aiResponse = "RS Borromeus di Bandung memiliki rating 4.9. Apakah Anda ingin saya pesankan slot pemeriksaan?";
      } else if (currentInput.toLowerCase().includes("limit")) {
        aiResponse = "Sisa limit rawat inap Anda masih Rp 42.500.000. Masih sangat mencukupi untuk kontrol berikutnya.";
      }
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    }, 1000);
  };

  // Fungsi Simulasi Proses Klaim
  const startClaimProcess = () => {
    setIsProcessing(true);
    setStep(0);
    setTimeout(() => setStep(1), 1500); // Simulasi OCR
    setTimeout(() => setStep(2), 3500); // Simulasi Triage Medis
  };

  // Fungsi Simulasi Optimizer
  const runOptimizer = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowOptimizerResult(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-gray-900 pb-32">
      
      {/* 1. HEADER UTAMA */}
      <header className="px-6 py-8 flex justify-between items-center max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#003366] text-white rounded-2xl flex items-center justify-center font-bold shadow-lg shadow-blue-900/20">Z</div>
          <span className="font-black text-xl text-[#003366] tracking-tight">Medicillin</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => window.location.href = '/'} 
            className="text-[10px] font-bold text-red-500 bg-red-50 px-3 py-1.5 rounded-full uppercase"
          >
            LOGOUT
          </button>
          <div className="w-10 h-10 bg-gray-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center font-bold text-[#003366]">JC</div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 space-y-8">
        
        {/* VIEW: BERANDA DASHBOARD */}
        {view === 'home' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* KARTU LIMIT TAHUNAN */}
            <section className="bg-gradient-to-br from-[#003366] to-[#0055aa] rounded-[2.5rem] p-8 text-white shadow-2xl shadow-blue-900/30 relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Sisa Limit Tahunan</p>
                <h3 className="text-3xl font-black mb-6 tracking-tight">Rp 42.500.000</h3>
                <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-green-400 w-[85%] shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
                </div>
                <p className="text-[10px] mt-4 font-bold opacity-70 italic text-right">Polis aktif hingga Mei 2027</p>
              </div>
              <div className="absolute -right-10 -bottom-10 text-white/5 text-[12rem] font-black italic select-none">Z</div>
            </section>

            {/* LAYANAN CEPAT (IKON) */}
            <section className="grid grid-cols-4 gap-2 text-center px-2">
              {[
                { img: '🚑', label: 'SOS' },
                { img: '🏥', label: 'Cari RS' },
                { img: '📅', label: 'Janji' },
                { img: '💳', label: 'E-Card' }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="w-14 h-14 bg-white border border-gray-100 shadow-sm rounded-2xl flex items-center justify-center text-xl mx-auto">
                    {item.img}
                  </div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{item.label}</p>
                </div>
              ))}
            </section>

            {/* KARTU FITUR AI UTAMA */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card: AI Benefit Optimizer */}
              <div className="bg-indigo-600 rounded-[2.5rem] p-7 text-white shadow-xl shadow-indigo-100 flex flex-col justify-between min-h-[180px]">
                <div>
                  <h3 className="font-bold text-sm mb-1 tracking-tight">AI Benefit Optimizer</h3>
                  <p className="text-[10px] opacity-70 leading-relaxed mb-4 italic">Optimasi otomatis manfaat asuransi Anda.</p>
                </div>
                {!showOptimizerResult ? (
                  <button 
                    onClick={runOptimizer}
                    className="w-full bg-white text-indigo-600 py-3.5 rounded-[1.5rem] text-xs font-black uppercase active:scale-95 transition-all shadow-md"
                  >
                    {isAnalyzing ? 'Menganalisis...' : 'Optimasi Sekarang'}
                  </button>
                ) : (
                  <div className="bg-white/10 p-4 rounded-[1.5rem] border border-white/20 animate-fade-in">
                    <p className="text-[10px] font-bold">Rekomendasi AI:</p>
                    <p className="text-[10px] italic mt-1 leading-relaxed text-indigo-100">
                      "Limit gigi Anda hampir habis. AI menyarankan upgrade paket Dental Plus untuk tahun depan."
                    </p>
                  </div>
                )}
              </div>

              {/* Card: Klaim Instan AI (Pilar #01) */}
              <div 
                onClick={() => setView('claim')}
                className="bg-white rounded-[2.5rem] p-7 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[180px] cursor-pointer group"
              >
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-inner">⚡</div>
                  <span className="text-[8px] font-black bg-blue-50 text-blue-500 px-3 py-1 rounded-full uppercase tracking-widest">AI FAST-TRACK</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#003366] tracking-tight">Klaim Instan AI</h3>
                  <p className="text-[10px] text-gray-400 italic">Gunakan AI Vision untuk klaim instan.</p>
                </div>
              </div>
            </div>

            {/* ARTIKEL WELLNESS (RESTORED) */}
            <section className="space-y-4">
              <h3 className="font-bold text-[#003366] text-xs uppercase tracking-widest px-2 italic">Rekomendasi Sehat</h3>
              <div className="bg-white border border-gray-100 rounded-[2.5rem] p-6 shadow-sm flex items-center gap-5">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner">🥗</div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-gray-800">Diet Pasca Tipus</h4>
                  <p className="text-[10px] text-gray-500 italic leading-relaxed">Saran AI: Fokus pada makanan lunak dan hidrasi tinggi selama pemulihan.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW: PROSES KLAIM AI (Pilar #02) */}
        {view === 'claim' && (
          <div className="space-y-8 animate-fade-in">
            <button 
              onClick={() => { setView('home'); setIsProcessing(false); setStep(0); }} 
              className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"
            >
              ← Kembali ke Beranda
            </button>
            <h2 className="text-2xl font-black text-[#003366] tracking-tight">Klaim Instan AI</h2>
            
            <section className="bg-white rounded-[2.5rem] p-10 border-2 border-dashed border-blue-100 text-center shadow-sm">
               <p className="text-[11px] font-bold text-gray-400 mb-6 italic">Verifikasi dokumen asuransi berbasis AI</p>
               <button 
                 onClick={startClaimProcess}
                 disabled={isProcessing}
                 className="bg-[#003366] text-white px-10 py-4 rounded-[1.5rem] font-black text-xs shadow-xl active:scale-95 transition-all disabled:opacity-50 uppercase tracking-widest"
               >
                 {isProcessing ? 'Sistem Menganalisis...' : 'Foto Kuitansi'}
               </button>
            </section>

            {isProcessing && (
              <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 space-y-10 animate-fade-in-up">
                  <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-4">Analisis Klaim Real-Time</h3>
                  
                  {/* Step 1: OCR */}
                  <div className={`flex items-center gap-4 transition-all duration-500 ${step >= 1 ? 'opacity-100 translate-x-0' : 'opacity-20 -translate-x-2'}`}>
                    <div className={`w-6 h-6 rounded-full border-4 border-white flex items-center justify-center text-[8px] text-white font-bold shadow-md ${step >= 1 ? 'bg-green-500 shadow-green-200' : 'bg-gray-200'}`}>
                      {step >= 1 ? '✓' : ''}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800 tracking-tight">Data Kuitansi Terbaca</p>
                      <p className="text-[9px] text-gray-400 font-medium italic">Tagihan: Rp 2.500.000</p>
                    </div>
                  </div>

                  {/* Step 2: AI Triage */}
                  <div className={`flex items-center gap-4 transition-all duration-500 ${step >= 2 ? 'opacity-100 translate-x-0' : 'opacity-20 -translate-x-2'}`}>
                    <div className={`w-6 h-6 rounded-full border-4 border-white flex items-center justify-center text-[8px] text-white font-bold shadow-md ${step >= 2 ? 'bg-green-500 shadow-green-200' : 'bg-gray-200 animate-pulse'}`}>
                      {step >= 2 ? '✓' : ''}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800 tracking-tight text-blue-600">Analisis Medis Selesai</p>
                      <p className="text-[9px] text-gray-400 italic">Klaim sesuai dengan perlindungan polis Anda.</p>
                    </div>
                  </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* MODAL CHAT INTERAKTIF (Pilar #03) */}
      {isChatOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-6 sm:items-center">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsChatOpen(false)}></div>
          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-fade-in-up flex flex-col border border-gray-100">
            <div className="bg-[#003366] p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="font-bold text-sm">MEDI Chat</p>
                  <p className="text-[10px] opacity-70 italic font-medium">Empathetic Medical AI</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white opacity-50 font-bold text-xl hover:opacity-100 transition-opacity">×</button>
            </div>
            
            {/* Messages Area */}
            <div className="p-6 h-80 overflow-y-auto bg-gray-50 flex flex-col gap-4 no-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`p-4 rounded-[1.5rem] text-[11px] leading-relaxed max-w-[85%] shadow-sm ${
                  msg.role === 'ai' ? 'bg-blue-100 text-[#003366] self-start rounded-tl-none border border-blue-200' : 'bg-[#003366] text-white self-end rounded-tr-none shadow-md'
                }`}>
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Tanyakan kesehatan Anda..." 
                className="flex-1 bg-gray-50 px-5 py-3 rounded-full text-xs outline-none border border-gray-200 focus:border-blue-400 transition-all shadow-inner" 
              />
              <button onClick={handleSendMessage} className="bg-[#003366] text-white p-3 rounded-full w-12 h-12 flex items-center justify-center shadow-lg active:scale-90 transition-transform">➤</button>
            </div>
          </div>
        </div>
      )}

      {/* TOMBOL CHAT MENGAMBANG (HANYA SATU) */}
      <div className="fixed bottom-24 right-6 z-50">
        <button 
          onClick={() => setIsChatOpen(true)}
          className="w-16 h-16 bg-[#003366] text-white rounded-[2rem] shadow-2xl flex items-center justify-center text-2xl border-4 border-white active:scale-90 transition-all hover:shadow-blue-900/40"
        >
          💬
        </button>
      </div>

      {/* NAVIGASI BAWAH (MOBILE APP STYLE) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 px-10 py-6 flex justify-between items-center z-40 rounded-t-[2.5rem] shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
        <button onClick={() => { setView('home'); setIsProcessing(false); }} className={`text-2xl transition-all ${view === 'home' ? 'text-[#003366] scale-110' : 'text-gray-200'}`}>🏠</button>
        <button className="text-2xl text-gray-200 hover:text-[#003366] transition-colors">📋</button>
        <button className="text-2xl text-gray-200 hover:text-[#003366] transition-colors">🏥</button>
        <button className="text-2xl text-gray-200 hover:text-[#003366] transition-colors">👤</button>
      </nav>

    </div>
  );
}