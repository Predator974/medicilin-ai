"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function NewClaim() {
  const [isUploading, setIsUploading] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleSimulateAI = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsFinished(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center font-sans">
      <div className="w-full max-w-[400px] bg-[#F8FAFC] min-h-screen relative pb-24">
        <header className="bg-white px-6 py-5 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
          <Link href="/dashboard" className="text-slate-600 font-bold text-xl">‹</Link>
          <h1 className="text-lg font-black text-[#003366]">Ajukan Klaim Baru</h1>
        </header>

        <main className="px-6 pt-8">
          <div className="bg-white p-8 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center mb-8">
            <div className="text-4xl mb-4">📸</div>
            <p className="text-xs font-bold text-slate-500 mb-6">Unggah Foto Kuitansi & Resume Medis</p>
            <button 
              onClick={handleSimulateAI}
              disabled={isUploading || isFinished}
              className="bg-[#2167ae] text-white text-[10px] font-black px-6 py-3 rounded-xl shadow-lg active:scale-95 transition"
            >
              {isUploading ? 'AI SEDANG MEMPROSES...' : isFinished ? 'DOKUMEN TERUNGGAH' : 'PILIH DOKUMEN'}
            </button>
          </div>

          {isFinished && (
            <div className="bg-green-50 border border-green-100 p-5 rounded-2xl animate-fade-in-up">
              <p className="text-[10px] font-black text-green-700 uppercase tracking-widest mb-2">✨ AI OCR Result</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-700"><span>RS Terdeteksi:</span> <span>RS Borromeus</span></div>
                <div className="flex justify-between font-bold text-slate-700"><span>Total Biaya:</span> <span>Rp 2.500.000</span></div>
              </div>
              <Link href="/claims" className="block w-full mt-6 bg-[#003366] text-white text-center py-4 rounded-2xl font-black text-[10px]">KIRIM PENGAJUAN</Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}