"use client";
import { useState } from 'react';
import Link from 'next/link'; // <-- Kita gunakan Link bawaan Next.js

export default function AdminLogin() {
  const [staffId, setStaffId] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-[#00152b] flex items-center justify-center font-sans">
      
      <div className="w-full max-w-md bg-white rounded shadow-2xl overflow-hidden border-t-4 border-[#2167ae]">
        
        <div className="bg-gray-50 px-8 py-6 border-b border-gray-200 text-center">
          <div className="w-16 h-16 bg-[#003366] text-white text-3xl font-black rounded flex items-center justify-center mx-auto mb-4">Z</div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Zurich ClaimOS</h1>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-semibold">Secure Internal Portal</p>
        </div>

        <div className="p-8">
          <div className="space-y-5">

            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Staff ID</label>
              <input 
                type="text" 
                placeholder="Contoh: HC-01"
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#2167ae] focus:bg-white transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#2167ae] focus:bg-white transition-colors tracking-widest"
              />
            </div>

            {/* SOLUSI ULTIMATE: Menggunakan tag Link murni yang didandani seperti tombol. Dijamin pasti pindah! */}
            <Link 
              href="/admin/dashboard"
              className="block w-full text-center py-3 rounded text-sm font-bold uppercase tracking-wider transition-colors mt-4 bg-[#003366] hover:bg-[#002244] text-white shadow-md"
            >
              System Login
            </Link>
            
          </div>
        </div>
        
        <div className="bg-gray-100 px-8 py-4 text-center border-t border-gray-200">
          <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
            Sistem ini hanya untuk staf internal dan pihak berwenang. Semua aktivitas di dalam sistem ini terekam dan diawasi.
          </p>
        </div>

      </div>
    </div>
  );
}