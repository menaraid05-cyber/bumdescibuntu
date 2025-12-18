
import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, PieChart } from 'lucide-react';

const PoultryCalculator: React.FC = () => {
  const [scale, setScale] = useState<1000 | 5000 | 10000>(1000);

  const calculate = () => {
    const data = {
      1000: { omzet: 34295000, biaya: 35040000, profit: -745000, color: 'text-red-500' },
      5000: { omzet: 171475000, biaya: 165000000, profit: 6475000, color: 'text-emerald-500' },
      10000: { omzet: 342950000, biaya: 325000000, profit: 17950000, color: 'text-emerald-600' }
    };
    return data[scale];
  };

  const results = calculate();

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center">
        <div className="inline-flex p-4 bg-amber-100 text-amber-600 rounded-3xl mb-6">
          <Calculator className="w-10 h-10" />
        </div>
        <h2 className="text-4xl font-black text-slate-900">Simulasi Bisnis Peternakan</h2>
        <p className="text-slate-500 mt-2">Analisis estimasi keuntungan berdasarkan skala populasi ayam.</p>
      </div>

      <div className="flex justify-center gap-4">
        {[1000, 5000, 10000].map((s) => (
          <button
            key={s}
            onClick={() => setScale(s as any)}
            className={`px-8 py-4 rounded-2xl font-black text-sm transition-all border-2 ${scale === s ? 'bg-amber-600 border-amber-600 text-white shadow-xl shadow-amber-200' : 'bg-white border-slate-100 text-slate-500 hover:border-amber-200'}`}
          >
            {s.toLocaleString()} Ekor
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Estimasi Omzet</p>
          <h3 className="text-3xl font-black text-slate-900">Rp {results.omzet.toLocaleString()}</h3>
        </div>
        <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Total Biaya Operasional</p>
          <h3 className="text-3xl font-black text-slate-900">Rp {results.biaya.toLocaleString()}</h3>
        </div>
        <div className="bg-slate-900 p-10 rounded-[48px] shadow-2xl text-center">
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Net Profit / Siklus</p>
          <h3 className={`text-3xl font-black ${results.profit > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            Rp {results.profit.toLocaleString()}
          </h3>
        </div>
      </div>

      <div className="bg-white p-12 rounded-[48px] border border-slate-100 shadow-sm">
        <h4 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <TrendingUp className="text-amber-500" /> Analisis Efisiensi
        </h4>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
             <div className="flex justify-between items-center">
               <span className="text-slate-500 font-bold">Asumsi Mortalitas</span>
               <span className="font-black text-slate-900">5.0%</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="text-slate-500 font-bold">Target FCR</span>
               <span className="font-black text-slate-900">1.6</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="text-slate-500 font-bold">Harga Jual / Kg</span>
               <span className="font-black text-slate-900">Rp 19.000</span>
             </div>
          </div>
          <div className="p-8 bg-slate-50 rounded-3xl">
             <p className="text-sm text-slate-600 leading-relaxed italic">
               "Skala besar (5.000 - 10.000) lebih efisien karena biaya tenaga kerja dan operasional terbagi rata. Pada skala 1.000 ekor, margin sangat tipis dan rentan terhadap fluktuasi harga pakan."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoultryCalculator;
