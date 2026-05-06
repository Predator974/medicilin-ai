"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  // Pastikan state 'polis' ada untuk menangkap input kamu
  const [polis, setPolis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      // Logika Krusial: Mengecek apakah yang diketik adalah 'admin'
      if (polis.toLowerCase() === 'admin') {
        router.push('/admin'); // Melempar ke Dashboard Operasional
      } else {
        router.push('/dashboard'); // Melempar ke Dashboard Nasabah
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#003366] flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-[380px] rounded-[3rem] p-10 shadow-2xl flex flex-col items-center animate-fade-in">
        
        <div className="w-20 h-20 bg-gradient-to-br from-[#003366] to-[#004a99] rounded-[2rem] flex items-center justify-center text-white text-4xl font-black shadow-xl mb-6">Z</div>
        <h1 className="text-3xl font-black text-[#003366] tracking-tighter">Medicillin</h1>
        <p className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] mb-10 text-center">Zurich Indonesia</p>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          <div className="w-full text-left">
            <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Nomor Polis / ID Admin</label>
            <input 
              type="text" 
              // Menghubungkan input dengan state 'polis'
              value={polis}
              onChange={(e) => setPolis(e.target.value)}
              placeholder="Ketik 'admin' atau nomor polis" 
              className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl text-xs outline-none focus:border-blue-300 transition-all shadow-inner"
              required
            />
          </div>

          <div className="w-full text-left">
            <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Kata Sandi</label>
            <input 
              type="password" 
              placeholder="........" 
              className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl text-xs outline-none focus:border-blue-300 transition-all shadow-inner"
              required
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#003366] text-white py-4 rounded-2xl font-black text-[10px] shadow-xl shadow-blue-900/20 active:scale-95 transition-all uppercase tracking-[0.1em]"
          >
            {loading ? 'MEMVERIFIKASI...' : 'MASUK'}
          </button>
        </form>

        <p className="mt-12 text-[10px] text-gray-400 font-bold">
          Belum memiliki akun? <span className="text-blue-600 cursor-pointer">Daftar Sekarang</span>
        </p>
      </div>
    </div>
  );
}