import Link from 'next/link';

const claimHistory = [
  { id: 'CLM-882026-A1', date: '01 Mei 2026', hospital: 'RS Borromeus', amount: 'Rp 2.500.000', status: 'Approved', type: 'Rawat Jalan' },
  { id: 'CLM-882026-A2', date: '15 Apr 2026', hospital: 'RS Santosa', amount: 'Rp 8.200.000', status: 'In Review (AI Triage)', type: 'Rawat Inap' },
];

export default function ClaimHistory() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center font-sans">
      <div className="w-full max-w-[400px] bg-[#F8FAFC] min-h-screen relative pb-24">
        <header className="bg-white px-6 py-5 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
          <Link href="/dashboard" className="text-slate-600 font-bold text-xl">‹</Link>
          <h1 className="text-lg font-black text-[#003366]">Riwayat Klaim</h1>
        </header>

        <main className="px-6 pt-6">
          <div className="bg-[#003366] rounded-[2rem] p-6 text-white shadow-xl mb-8">
            <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest mb-1">Total Klaim Disetujui</p>
            <h2 className="text-3xl font-black">Rp 2.500.000</h2>
          </div>

          <div className="space-y-4">
            {claimHistory.map((claim, index) => (
              <div key={index} className="bg-white p-5 rounded-[1.5rem] shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-black text-slate-800 text-sm">{claim.hospital}</h4>
                    <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">{claim.date} • {claim.type}</p>
                  </div>
                  <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-lg border ${claim.status.includes('Approved') ? 'bg-green-50 text-green-600 border-green-200' : 'bg-orange-50 text-orange-600 border-orange-200'}`}>
                    {claim.status}
                  </span>
                </div>
                <div className="flex justify-between items-end pt-3 border-t border-slate-50 mt-2">
                  <p className="text-[9px] text-slate-400 font-medium">No: <span className="font-bold text-slate-600">{claim.id}</span></p>
                  <p className="font-black text-[#003366] text-sm">{claim.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}