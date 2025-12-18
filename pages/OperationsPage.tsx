
import React, { useState } from 'react';
import { MOCK_OPS } from '../constants';
import { Plus, Filter, Database, Bird, Box, Thermometer, ShieldCheck } from 'lucide-react';

const OperationsPage: React.FC = () => {
  const [unit, setUnit] = useState<'PETERNAKAN' | 'TPST'>('PETERNAKAN');
  const [activeTab, setActiveTab] = useState<'LOG' | 'FORMS'>('LOG');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Manajemen Operasional</h2>
          <p className="text-slate-500">Pencatatan data harian sesuai standar operasional BUMDes.</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-lg hover:bg-slate-800 transition-all">
            <Plus className="w-4 h-4" /> Input Data Baru
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit border border-slate-200">
          <button 
            onClick={() => setUnit('PETERNAKAN')}
            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${unit === 'PETERNAKAN' ? 'bg-white shadow-sm text-amber-600' : 'text-slate-500'}`}
          >
            Unit Peternakan
          </button>
          <button 
            onClick={() => setUnit('TPST')}
            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${unit === 'TPST' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500'}`}
          >
            Unit Sampah (TPST)
          </button>
        </div>

        <div className="flex gap-6 border-b border-slate-200">
          <button onClick={() => setActiveTab('LOG')} className={`pb-4 px-2 text-sm font-bold transition-all ${activeTab === 'LOG' ? 'border-b-2 border-emerald-600 text-emerald-600' : 'text-slate-400'}`}>History Log</button>
          <button onClick={() => setActiveTab('FORMS')} className={`pb-4 px-2 text-sm font-bold transition-all ${activeTab === 'FORMS' ? 'border-b-2 border-emerald-600 text-emerald-600' : 'text-slate-400'}`}>Formulir Digital</button>
        </div>
      </div>

      {activeTab === 'LOG' ? (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
            <h3 className="font-black text-slate-800 flex items-center gap-2 uppercase tracking-widest text-xs">
              <Database className="w-4 h-4 text-emerald-600" /> Riwayat Aktivitas {unit}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal</th>
                  <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Aktivitas</th>
                  <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Parameter</th>
                  <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_OPS.filter(op => op.unit === unit).map((op) => (
                  <tr key={op.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-5 text-sm font-bold text-slate-500">{op.date}</td>
                    <td className="p-5 text-sm font-black text-slate-900">{op.activity}</td>
                    <td className="p-5">
                      <span className={`px-3 py-1.5 rounded-xl font-black text-xs ${unit === 'PETERNAKAN' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {op.value} {op.metric}
                      </span>
                    </td>
                    <td className="p-5 text-sm text-slate-500 italic">{op.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {unit === 'PETERNAKAN' ? (
            <>
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-lg transition-shadow">
                <Bird className="w-10 h-10 text-amber-500 mb-6" />
                <h4 className="font-black text-slate-900 mb-2 uppercase tracking-wider text-xs">Buku Harian Kandang</h4>
                <p className="text-slate-500 text-sm mb-6">Input harian kematian, suhu, dan pertumbuhan ayam.</p>
                <button className="w-full py-3 bg-amber-50 text-amber-700 rounded-xl font-bold text-sm hover:bg-amber-100 transition-colors">Buka Formulir</button>
              </div>
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-lg transition-shadow">
                <Box className="w-10 h-10 text-blue-500 mb-6" />
                <h4 className="font-black text-slate-900 mb-2 uppercase tracking-wider text-xs">Stok Pakan & Gudang</h4>
                <p className="text-slate-500 text-sm mb-6">Monitoring masuk/keluar pakan starter, grower, finisher.</p>
                <button className="w-full py-3 bg-blue-50 text-blue-700 rounded-xl font-bold text-sm hover:bg-blue-100 transition-colors">Buka Formulir</button>
              </div>
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-lg transition-shadow">
                <ShieldCheck className="w-10 h-10 text-purple-500 mb-6" />
                <h4 className="font-black text-slate-900 mb-2 uppercase tracking-wider text-xs">Medikasi & Vaksin</h4>
                <p className="text-slate-500 text-sm mb-6">Log pemberian obat, vitamin, dan jadwal vaksinasi.</p>
                <button className="w-full py-3 bg-purple-50 text-purple-700 rounded-xl font-bold text-sm hover:bg-purple-100 transition-colors">Buka Formulir</button>
              </div>
            </>
          ) : (
            <div className="col-span-full py-20 text-center text-slate-400 font-bold uppercase tracking-widest">Formulir TPST Segera Hadir</div>
          )}
        </div>
      )}

      {/* Daily SOP Section */}
      <div className="bg-slate-900 p-10 rounded-[48px] text-white">
        <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
          <Thermometer className="text-emerald-400" />
          SOP Harian Staf Kandang
        </h3>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase text-emerald-400 tracking-tighter">05.00 - 09.00</span>
            <h4 className="font-bold text-lg">Pagi</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Cek kematian, suhu, bersihkan tempat minum, dan isi air + vitamin.</p>
          </div>
          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase text-amber-400 tracking-tighter">11.00 - 14.00</span>
            <h4 className="font-bold text-lg">Siang</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Kontrol panas, aduk litter basah, tambah pakan, amati ayam sakit.</p>
          </div>
          <div className="space-y-3">
             <span className="text-[10px] font-black uppercase text-blue-400 tracking-tighter">16.00 - 18.00</span>
            <h4 className="font-bold text-lg">Sore</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Isi pakan utama, air minum, dan sampling visual pertumbuhan.</p>
          </div>
          <div className="space-y-3">
             <span className="text-[10px] font-black uppercase text-purple-400 tracking-tighter">20.00 - 22.00</span>
            <h4 className="font-bold text-lg">Malam</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Cek pemanas/ventilasi, pastikan air & pakan cukup untuk malam hari.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperationsPage;
