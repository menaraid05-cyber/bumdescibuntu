
import React, { useState } from 'react';
import { getKnowledgeInsight } from '../geminiService';
import { Search, Brain, Sparkles, Send } from 'lucide-react';

const KnowledgePage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [unit, setUnit] = useState('Peternakan Ayam');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    const result = await getKnowledgeInsight(prompt, unit);
    setResponse(result || 'Terjadi kesalahan.');
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-flex p-3 bg-emerald-100 rounded-2xl text-emerald-600 mb-4">
          <Brain className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">BUMDes AI Knowledge Hub</h2>
        <p className="text-slate-500 mt-2">Dapatkan jawaban cerdas untuk tantangan operasional Anda.</p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50">
        <form onSubmit={handleAsk} className="space-y-4">
          <div className="flex gap-4 mb-4">
            <select 
              value={unit} 
              onChange={(e) => setUnit(e.target.value)}
              className="px-4 py-2 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-emerald-500 text-sm font-semibold"
            >
              <option>Peternakan Ayam</option>
              <option>Pengelolaan Sampah (TPST)</option>
              <option>Umum/Manajemen</option>
            </select>
          </div>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Contoh: Bagaimana cara menangani ayam yang lemas? atau Bagaimana komposisi kompos terbaik?"
              className="w-full p-4 pr-12 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-emerald-500 min-h-[120px] resize-none"
            />
            <button 
              disabled={loading}
              className="absolute right-4 bottom-4 p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>

        {loading && (
          <div className="mt-8 flex items-center justify-center gap-3 text-emerald-600 animate-pulse">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">Gemini AI sedang berpikir...</span>
          </div>
        )}

        {response && !loading && (
          <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10">
              <Brain className="w-24 h-24" />
            </div>
            <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Solusi AI:
            </h4>
            <div className="text-slate-700 leading-relaxed whitespace-pre-wrap text-sm">
              {response}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 transition-colors cursor-pointer group">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Search className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold text-slate-800">Best Practices Peternakan</span>
          </div>
          <p className="text-xs text-slate-500">Kumpulan SOP sanitasi kandang dan pencegahan flu burung.</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 transition-colors cursor-pointer group">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <Search className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold text-slate-800">Teknik Kompos Efektif</span>
          </div>
          <p className="text-xs text-slate-500">Cara mempercepat dekomposisi sampah organik warga.</p>
        </div>
      </div>
    </div>
  );
};

export default KnowledgePage;
