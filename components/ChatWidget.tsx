"use client";
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation'; // <-- Tambahan untuk deteksi URL

export default function ChatWidget() {
  const pathname = usePathname(); // <-- Deteksi halaman saat ini
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Halo Jastin! Ada yang bisa MEDI bantu terkait polis Anda?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // JIKA HALAMAN ADMIN, CHATBOT OTOMATIS MENGHILANG (TIDAK DI-RENDER)
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let botReply = 'Maaf, untuk pertanyaan spesifik tersebut saya perlu memverifikasi kembali dengan tim Zurich.';
      const lowerInput = userMsg.toLowerCase();
      
      if (lowerInput.includes('limit') || lowerInput.includes('sisa')) {
        botReply = 'Berdasarkan polis Zurich Optima Care Anda, sisa limit rawat inap Anda saat ini adalah Rp 45.000.000. Limit ini berlaku hingga 12 Desember 2026.';
      } else if (lowerInput.includes('rs') || lowerInput.includes('rumah sakit') || lowerInput.includes('rekanan')) {
        botReply = 'Medicillin bekerja sama dengan jaringan AdMedika. Untuk area domisili Anda di Bandung, RS rekanan terdekat yang bisa langsung digunakan adalah RS Borromeus dan RS Santosa.';
      } else if (lowerInput.includes('gigi')) {
        botReply = 'Perawatan gigi dasar ter-cover hingga Rp 2.000.000 per tahun. Namun, perawatan estetika seperti kawat gigi tidak termasuk dalam polis.';
      } else if (lowerInput.includes('kacamata') || lowerInput.includes('optik')) {
        botReply = 'Untuk polis Anda, pertanggungan kacamata (lensa dan frame) tersedia dengan limit Rp 1.500.000 per tahun.';
      } else if (lowerInput.includes('dokumen') || lowerInput.includes('syarat') || lowerInput.includes('cara klaim')) {
        botReply = 'Sangat mudah! Anda hanya perlu memfoto: 1) Kuitansi asli, dan 2) Resume Medis dari dokter. Sistem AI OCR kami akan otomatis mengekstrak datanya.';
      } else if (lowerInput.includes('lama') || lowerInput.includes('waktu') || lowerInput.includes('proses')) {
        botReply = 'Dengan fitur AI Triage terbaru dari kami, klaim berisiko rendah bisa disetujui secara otomatis (Auto-Approve) dalam hitungan menit!';
      } else if (lowerInput.includes('halo') || lowerInput.includes('pagi') || lowerInput.includes('siang')) {
        botReply = 'Halo juga! Senang bisa membantu Anda hari ini. Ada yang ingin ditanyakan seputar limit atau cara pengajuan klaim?';
      }

      setIsTyping(false);
      setMessages(prev => [...prev, { sender: 'ai', text: botReply }]);
    }, 1500);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} className="bg-[#003366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl border-2 border-white transform transition hover:scale-110 active:scale-95">💬</button>
      )}
      {isOpen && (
        <div className="bg-white w-[320px] h-[450px] rounded-[2rem] shadow-2xl flex flex-col border border-slate-100 overflow-hidden animate-fade-in-up">
          <div className="bg-[#003366] p-4 text-white flex justify-between items-center z-10 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-black text-sm">M</div>
              <div>
                <div className="font-black text-sm tracking-wide">MEDI AI</div>
                <div className="text-[9px] text-blue-200 uppercase font-bold tracking-widest flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white font-bold text-lg transition-colors">✕</button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-4 text-xs font-medium">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed shadow-sm ${msg.sender === 'user' ? 'bg-[#003366] text-white self-end rounded-br-sm' : 'bg-white border border-slate-200 text-slate-700 self-start rounded-bl-sm'}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="bg-white border border-slate-200 text-slate-400 self-start p-3.5 rounded-2xl rounded-bl-sm shadow-sm w-fit flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-3 text-[11px] outline-none focus:border-[#2167ae] focus:bg-white transition-all placeholder:text-slate-400" placeholder="Tanya MEDI..." />
            <button onClick={handleSend} disabled={!input.trim()} className={`w-10 h-10 rounded-full flex items-center justify-center text-xs transition-all ${input.trim() ? 'bg-[#003366] text-white hover:bg-[#2167ae] shadow-md hover:-translate-y-0.5' : 'bg-slate-100 text-slate-400'}`}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}