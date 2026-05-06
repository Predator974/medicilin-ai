"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// ================= DATA DUMMY UNTUK SIMULASI =================
const claimsData = [
  {
    id: 'CLM-882026-A1', name: 'Jastin Christian', policy: '88202611', hospital: 'RS Borromeus',
    treatment: 'Rawat Inap', amount: 'Rp 2.500.000', limit: 'Rp 45.000.000',
    risk: 'LOW RISK', riskColor: 'bg-green-100 text-green-700 border-green-200',
    apiMetadata: 'STATUS: 200 OK | ENGINE: Claude-3-Sonnet + OCR Vision | LATENCY: 1.2s',
    aiText: `HASIL EKSTRAKSI & ANALISIS:
• Integritas Dokumen: 100% (Tidak ada indikasi rekayasa/editan).
• Ekstraksi Data: Berhasil mencocokkan kuitansi RS Borromeus.
• Kesesuaian Medis: Diagnosis A01.0 (Tifus) sesuai dengan indikasi perawatan.
• Validasi Finansial: Biaya Rp 2.500.000 berada dalam batas wajar dan plafon tahunan mencukupi.

REKOMENDASI SISTEM: 
Tindakan: AUTO-APPROVE.
Rute Selanjutnya: Teruskan otomatis ke antrean Finance (Disbursement).`
  },
  {
    id: 'CLM-882026-B2', name: 'Sarah Wijaya', policy: '88202622', hospital: 'RS Santosa',
    treatment: 'Rawat Jalan', amount: 'Rp 8.500.000', limit: 'Rp 45.000.000',
    risk: 'MED RISK', riskColor: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    apiMetadata: 'STATUS: 200 OK | ENGINE: Claude-3-Sonnet + OCR Vision | LATENCY: 1.8s',
    aiText: `HASIL EKSTRAKSI & ANALISIS:
• Integritas Dokumen: 95% (Terdeteksi tulisan tangan tambahan pada kuitansi farmasi).
• Kesesuaian Medis: Diagnosis A90 (Demam Berdarah) sesuai, namun rincian resep obat tidak terbaca jelas.
• Validasi Finansial: Total tagihan lolos limit polis.

REKOMENDASI SISTEM: 
Tindakan: HOLD (Butuh Verifikasi).
Rute Selanjutnya: Eskalasi ke Claim Handler untuk konfirmasi rincian resep dengan TPA AdMedika.`
  },
  {
    id: 'CLM-882026-C3', name: 'Budi Santoso', policy: '88202633', hospital: 'RS Hasan Sadikin',
    treatment: 'Pembedahan', amount: 'Rp 85.000.000', limit: 'Rp 100.000.000',
    risk: 'HIGH RISK', riskColor: 'bg-red-100 text-red-700 border-red-200',
    apiMetadata: 'STATUS: 200 OK | ENGINE: Claude-3-Sonnet + Fraud Engine | LATENCY: 2.1s',
    aiText: `HASIL EKSTRAKSI & ANALISIS:
• Integritas Dokumen: 98% Valid.
• Analisis Risiko: Ditemukan riwayat penyakit kronis (Pre-existing condition) pada database tahun 2024 yang tidak di-declare saat pendaftaran awal.
• Validasi Finansial: Tagihan (Rp 85 Juta) menghabiskan 85% batas limit tahunan.

REKOMENDASI SISTEM: 
Tindakan: HARD STOP (Investigasi).
Rute Selanjutnya: Segera eskalasi ke Tim Investigasi Medis & Senior Underwriter.`
  }
];

const uwData = [
  {
    id: 'UW-GDN-2026', company: 'PT. Global Digital Niaga', industry: 'E-Commerce', employees: '150 Karyawan', 
    file: 'Batch_Enrollment_GDN.zip', docs: '150 PDF', status: 'NEW BUSINESS',
    apiMetadata: 'STATUS: 200 OK | ENGINE: Claude-3-Sonnet API (Batch Mode) | TOKENS: 145,200',
    aiText: `HASIL SCAN BATCH DOKUMEN (150 Peserta):
• Ekstraksi Formulir: 150/150 dokumen berhasil dibaca dan di-mapping.

PEMETAAN RISIKO (TRIAGE):
[GREEN] 142 Karyawan: Kriteria kesehatan standar terpenuhi.
[YELLOW] 5 Karyawan: Terdeteksi BMI > 30 dan riwayat Asma.
[RED] 3 Karyawan: Hasil lab Gula Darah Puasa (GDP) menunjukkan anomali tinggi.

INSTRUKSI SISTEM: 
1. Jalankan proses Auto-Issue untuk menerbitkan 142 polis.
2. Pisahkan 8 profil kuning & merah ke antrean Manual Underwriting.`
  }
];

export default function AdminDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('triage');

  const [selectedClaimIdx, setSelectedClaimIdx] = useState(0);
  const [selectedUwIdx, setSelectedUwIdx] = useState(0);

  const [isGenerating, setIsGenerating] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [apiMeta, setApiMeta] = useState('');

  useEffect(() => {
    setAiOutput('');
    setApiMeta('');
    setIsGenerating(false);
  }, [selectedClaimIdx, selectedUwIdx, activeMenu]);

  const runAIEngine = () => {
    setIsGenerating(true);
    setTimeout(() => {
      if (activeMenu === 'triage') {
        setAiOutput(claimsData[selectedClaimIdx].aiText);
        setApiMeta(claimsData[selectedClaimIdx].apiMetadata);
      }
      else if (activeMenu === 'underwriting') {
        setAiOutput(uwData[selectedUwIdx].aiText);
        setApiMeta(uwData[selectedUwIdx].apiMetadata);
      }
      else if (activeMenu === 'analytics') {
        setAiOutput("SENTIMENT ANALYSIS (Data 30 Hari Terakhir):\n\n[POSITIF] 78% Nasabah puas dengan kecepatan layanan RS Borromeus (SLA Terpenuhi).\n[NEGATIF] 45% Nasabah mengeluhkan waktu tunggu AdMedika di RS Santosa (> 1 jam).\n[ANOMALI] Sistem mendeteksi pola penagihan ganda (double-billing) pada klinik gigi di area Bandung Selatan.\n\nREKOMENDASI AKSI:\n1. Jadwalkan audit layanan pada manajemen RS Santosa.\n2. Bekukan sementara jaringan klinik gigi area Bandung Selatan untuk investigasi finansial.");
        setApiMeta("STATUS: 200 OK | ENGINE: Claude-3-Sonnet (Data Mining) | TOKENS: 45,820");
      }
      setIsGenerating(false);
    }, 1500);
  };

  const claim = claimsData[selectedClaimIdx];
  const uw = uwData[selectedUwIdx];

  // Fungsi helper untuk merender menu
  const renderNavButton = (id: string, label: string, isStandard = false) => {
    const isActive = activeMenu === id;
    return (
      <button 
        onClick={() => setActiveMenu(id)} 
        className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition ${
          isActive 
            ? 'bg-blue-50 text-[#003366]' 
            : isStandard 
              ? 'text-gray-400 hover:bg-gray-50' 
              : 'text-gray-600 hover:bg-gray-50'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans text-gray-800">
      
      {/* ================= SIDEBAR NAVIGASI ================= */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0 z-10">
        <div className="p-6 border-b border-gray-100">
          <h1 className="font-black text-xl text-[#003366] tracking-tight">Zurich Core</h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Enterprise System</p>
        </div>
        <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1 px-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 my-2">Modul AI & Operasional</p>
          {renderNavButton('triage', 'Triage Klaim (AI)')}
          {renderNavButton('underwriting', 'Underwriting Batch (AI)')}
          {renderNavButton('analytics', 'MEDIRates Analytics (AI)')}
          
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mt-6 mb-2">Modul Standar Asuransi</p>
          {renderNavButton('finance', 'Finance & Disbursement', true)}
          {renderNavButton('billing', 'Billing & Collection', true)}
          {renderNavButton('provider', 'Provider Management', true)}
          {renderNavButton('policy', 'Master Policy & Product', true)}
        </div>
      </aside>

      {/* ================= AREA KERJA UTAMA ================= */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Header Dinamis */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-gray-800 font-bold text-lg">
              {activeMenu === 'triage' && 'Antrean Triage Klaim'}
              {activeMenu === 'underwriting' && 'Antrean Underwriting (Group Health)'}
              {activeMenu === 'analytics' && 'MEDIRates: Provider Performance'}
              {['finance', 'billing', 'provider', 'policy'].includes(activeMenu) && 'Modul Inti (Legacy System)'}
            </h2>
            <p className="text-xs text-gray-500 font-medium">Sistem ditenagai oleh Zurich AI Engine</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-700">Jastin Christian</p>
              <p className="text-[10px] text-[#003366] font-bold uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded inline-block">Super Admin</p>
            </div>
            <button onClick={() => router.push('/admin')} className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 transition">🚪</button>
          </div>
        </header>

        {/* Konten Dinamis */}
        <div className="p-8 overflow-y-auto bg-[#F8FAFC] flex-1">
          
          {/* ================= KONTEN: UNDER CONSTRUCTION (Modul Standar) ================= */}
          {['finance', 'billing', 'provider', 'policy'].includes(activeMenu) && (
            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in-up">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-4xl mb-4 border border-gray-200">
                🚧
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Modul Terkunci (Tahap Integrasi)</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                Sesuai dengan <i>roadmap</i> MVP, modul operasional standar ini sedang dalam tahap migrasi API dari <i>legacy system</i> Zurich ke ClaimOS. Fokus demonstrasi saat ini adalah pada kemampuan integrasi <b>Kecerdasan Buatan (AI)</b>.
              </p>
              <button 
                onClick={() => setActiveMenu('triage')}
                className="mt-6 bg-[#003366] text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-[#002244] transition"
              >
                Kembali ke Modul AI
              </button>
            </div>
          )}

          {/* ================= 1. KONTEN TRIAGE ================= */}
          {activeMenu === 'triage' && (
            <div className="flex gap-8 h-full animate-fade-in-up">
              <div className="w-[350px] bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col shrink-0">
                <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-sm text-gray-800">Antrean Masuk</span>
                  <span className="bg-[#003366] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">3 Baru</span>
                </div>
                <div className="overflow-y-auto p-2">
                  {claimsData.map((item, idx) => (
                    <div key={item.id} onClick={() => setSelectedClaimIdx(idx)} className={`p-4 rounded-xl cursor-pointer transition mb-2 border ${selectedClaimIdx === idx ? 'bg-blue-50/50 border-[#2167ae]' : 'border-transparent hover:bg-gray-50'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-sm text-[#003366]">{item.id}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border ${item.riskColor}`}>{item.risk}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-800">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.hospital}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-6 min-h-0">
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 shrink-0">
                  <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-100 pb-3">Informasi Dokumen Pengajuan</h3>
                  <div className="grid grid-cols-4 gap-6 text-sm">
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Nama Nasabah</p><p className="font-bold text-gray-800">{claim.name}</p></div>
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Nomor Polis</p><p className="font-bold text-gray-800">{claim.policy}</p></div>
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Fasilitas Medis</p><p className="font-bold text-gray-800">{claim.hospital}</p></div>
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Total Billed</p><p className="font-bold text-[#003366] text-lg">{claim.amount}</p></div>
                  </div>
                </div>

                <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col overflow-hidden min-h-0">
                  <div className="bg-[#002855] text-white px-5 py-3 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🤖</span>
                      <span className="font-bold text-sm tracking-wide">AI Processing Module</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1 bg-gray-50/50 min-h-0">
                    <button onClick={runAIEngine} disabled={isGenerating || aiOutput.length > 0} className="w-full shrink-0 bg-white hover:bg-gray-50 border border-gray-200 text-[#003366] text-sm font-bold py-3 rounded-xl transition mb-4 shadow-sm disabled:opacity-50">
                      {isGenerating ? 'Menghubungkan ke API...' : 'Mulai Ekstraksi & Analisis AI'}
                    </button>
                    
                    {/* FIXED: Added max-h and custom scroll logic to the output box */}
                    <div className="flex-1 bg-white border border-gray-200 rounded-xl p-5 text-sm font-sans text-gray-700 overflow-y-auto shadow-inner max-h-[300px]">
                      {apiMeta && (
                        <div className="text-[10px] text-gray-400 font-mono mb-4 pb-3 border-b border-gray-100 flex items-center gap-2 shrink-0">
                          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                          {apiMeta}
                        </div>
                      )}
                      {aiOutput ? (
                        <div className="animate-fade-in-up whitespace-pre-line leading-relaxed">{aiOutput}</div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-gray-400 italic text-sm">Output analisis dari model Claude Sonnet akan muncul di sini.</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= 2. KONTEN UNDERWRITING ================= */}
          {activeMenu === 'underwriting' && (
            <div className="flex gap-8 h-full animate-fade-in-up">
              <div className="w-[350px] bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col shrink-0">
                <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-sm text-gray-800">Antrean Batch (B2B)</span>
                </div>
                <div className="overflow-y-auto p-2">
                  {uwData.map((item, idx) => (
                    <div key={item.id} onClick={() => setSelectedUwIdx(idx)} className={`p-4 rounded-xl cursor-pointer transition mb-2 border ${selectedUwIdx === idx ? 'bg-blue-50/50 border-[#2167ae]' : 'border-transparent hover:bg-gray-50'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-sm text-[#003366]">{item.id}</span>
                        <span className="bg-gray-100 text-gray-600 border border-gray-200 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">{item.status}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-800 truncate">{item.company}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.employees}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-6 min-h-0">
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 shrink-0">
                  <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-100 pb-3">Profil Perusahaan Klien</h3>
                  <div className="grid grid-cols-3 gap-6 text-sm mb-2">
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Nama Klien</p><p className="font-bold text-gray-800">{uw.company}</p></div>
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Industri</p><p className="font-bold text-gray-800">{uw.industry}</p></div>
                    <div><p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Dokumen Batch</p><p className="font-bold text-[#003366]">📁 {uw.file}</p></div>
                  </div>
                </div>

                <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col overflow-hidden min-h-0">
                  <div className="bg-[#002855] text-white px-5 py-3 flex items-center gap-2 shrink-0">
                    <span className="text-lg">⚙️</span>
                    <span className="font-bold text-sm tracking-wide">NLP Underwriting Engine</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1 bg-gray-50/50 min-h-0">
                    <button onClick={runAIEngine} disabled={isGenerating || aiOutput.length > 0} className="w-full shrink-0 bg-white hover:bg-gray-50 border border-gray-200 text-[#003366] text-sm font-bold py-3 rounded-xl transition mb-4 shadow-sm disabled:opacity-50">
                      {isGenerating ? `Membaca ${uw.docs}...` : 'Jalankan Batch Scan OCR & NLP'}
                    </button>
                    
                    {/* FIXED: Added max-h and custom scroll logic to the output box */}
                    <div className="flex-1 bg-white border border-gray-200 rounded-xl p-5 text-sm font-sans text-gray-700 overflow-y-auto shadow-inner max-h-[300px]">
                      {apiMeta && (
                        <div className="text-[10px] text-gray-400 font-mono mb-4 pb-3 border-b border-gray-100 flex items-center gap-2">
                          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                          {apiMeta}
                        </div>
                      )}
                      {aiOutput ? (
                        <div className="animate-fade-in-up whitespace-pre-line leading-relaxed">{aiOutput}</div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-gray-400 italic text-sm">Menunggu instruksi pemindaian massal...</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= 3. KONTEN ANALYTICS ================= */}
          {activeMenu === 'analytics' && (
            <div className="animate-fade-in-up max-w-5xl">
              <div className="grid grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-5 border border-gray-200 rounded-2xl shadow-sm"><p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Total Klaim Bulan Ini</p><h3 className="text-3xl font-black text-[#003366]">1,284</h3></div>
                <div className="bg-white p-5 border border-gray-200 rounded-2xl shadow-sm"><p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Auto-Approve (STP)</p><h3 className="text-3xl font-black text-green-600">68.5%</h3></div>
                <div className="bg-white p-5 border border-gray-200 rounded-2xl shadow-sm"><p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Rata-rata Rating RS</p><h3 className="text-3xl font-black text-gray-800">4.2 <span className="text-xl text-yellow-400">★</span></h3></div>
                <div className="bg-white p-5 border border-gray-200 rounded-2xl shadow-sm"><p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Fraud Dicegah</p><h3 className="text-3xl font-black text-[#003366]">Rp 185M</h3></div>
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col min-h-[400px] overflow-hidden">
                <div className="bg-[#002855] text-white px-5 py-4 flex items-center gap-2">
                  <span className="text-lg">📊</span>
                  <span className="font-bold text-sm tracking-wide">Provider Sentiment Analysis (Powered by API)</span>
                </div>
                <div className="p-6 flex flex-col flex-1 bg-gray-50/50 min-h-0">
                  <button onClick={runAIEngine} disabled={isGenerating || aiOutput.length > 0} className="w-full max-w-md bg-white hover:bg-gray-50 border border-gray-200 text-[#003366] text-sm font-bold py-3 rounded-xl transition mb-6 shadow-sm disabled:opacity-50">
                    {isGenerating ? 'Mengekstrak Data Teks...' : 'Tarik Data Ulasan & Analisis'}
                  </button>
                  <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 text-sm font-sans text-gray-700 overflow-y-auto shadow-inner max-h-[300px]">
                    {apiMeta && (
                      <div className="text-[10px] text-gray-400 font-mono mb-4 pb-3 border-b border-gray-100 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                        {apiMeta}
                      </div>
                    )}
                    {aiOutput ? (
                      <div className="animate-fade-in-up whitespace-pre-line leading-relaxed">{aiOutput}</div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-400 italic text-sm">Data ulasan belum ditarik. Tekan tombol untuk mengaktifkan Data Mining.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}