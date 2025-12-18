
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bird, 
  Trash2, 
  CheckCircle2, 
  Activity, 
  TrendingUp, 
  MapPin,
  MessageSquare,
  ClipboardCheck,
  Zap
} from 'lucide-react';

const UNIT_DATA: Record<string, any> = {
  'peternakan-ayam': {
    title: 'Peternakan Ayam Pedaging',
    category: 'Ketahanan Pangan',
    description: 'Unit usaha peternakan broiler dengan sistem closed cycle (±25 hari per siklus) yang mengedepankan efisiensi FCR dan biosecurity ketat.',
    icon: <Bird className="w-12 h-12" />,
    color: 'amber',
    workflow: [
      'Perencanaan & Persiapan Kandang (H-7)',
      'Brooding (Hari 1-7): Fokus Kehangatan',
      'Grower-Finisher (Hari 8-23): Fokus Pertumbuhan',
      'Panen & Penjualan (Hari 25)',
      'Evaluasi & Sanitasi Pasca-Panen'
    ],
    features: [
      'Manajemen pakan otomatis berbasis IoT',
      'Sistem sanitasi kandang standar nasional',
      'Distribusi langsung ke pasar lokal tanpa perantara',
      'Target Mortalitas <5% & FCR 1.4 - 1.7'
    ],
    stats: [
      { label: 'Kapasitas Kandang', value: '10.000 Ekor' },
      { label: 'Siklus Produksi', value: '25 Hari' },
      { label: 'Target Bobot', value: '±2.0 kg' }
    ],
    image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=1200'
  },
  'pengelolaan-sampah': {
    title: 'TPST Cibuntu Bersih',
    category: 'Lingkungan Hidup',
    description: 'Pusat pengelolaan sampah terpadu yang mengubah limbah menjadi berkah melalui proses daur ulang dan pengomposan.',
    icon: <Trash2 className="w-12 h-12" />,
    color: 'emerald',
    workflow: [
      'Penjemputan Sampah Warga',
      'Pemilahan Organik & Anorganik',
      'Proses Dekomposisi Kompos',
      'Pengepakan & Penjualan Pupuk',
      'Tabungan Bank Sampah'
    ],
    features: [
      'Produksi pupuk organik cair & padat',
      'Sistem Bank Sampah digital bagi warga',
      'Edukasi pengelolaan limbah rumah tangga',
      'Target pengolahan 1.2 Ton/Hari'
    ],
    stats: [
      { label: 'Sampah Terolah', value: '1.2 Ton/Hari' },
      { label: 'Nasabah Aktif', value: '450 KK' },
      { label: 'Profit Kompos', value: 'Rp 4jt/Bulan' }
    ],
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200'
  }
};

const UnitDetail: React.FC = () => {
  const { slug } = useParams();
  const data = slug ? UNIT_DATA[slug] : null;

  if (!data) return <div className="p-20 text-center font-bold">Unit tidak ditemukan.</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative h-[450px]">
        <img src={data.image} className="w-full h-full object-cover" alt={data.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-end pb-16">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 font-bold text-sm">
              <ArrowLeft className="w-4 h-4" /> KEMBALI KE BERANDA
            </Link>
            <div className={`inline-flex px-4 py-1 bg-${data.color}-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-4`}>
              {data.category}
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white">{data.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-16">
          <section>
            <h2 className="text-3xl font-black text-slate-900 mb-8">Sistem Kerja & Alur Produksi</h2>
            <div className="relative border-l-4 border-slate-200 ml-4 space-y-12 py-4">
              {data.workflow.map((step: string, i: number) => (
                <div key={i} className="relative pl-10">
                  <div className={`absolute left-[-22px] top-0 w-10 h-10 bg-white border-4 border-${data.color}-500 rounded-full flex items-center justify-center font-black text-slate-900 shadow-sm`}>
                    {i + 1}
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">{step}</h4>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">Prosedur standar operasional (SOP) dijalankan dengan disiplin tinggi untuk hasil maksimal.</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-12 rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/50">
            <h2 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4">
              <ClipboardCheck className={`w-8 h-8 text-${data.color}-500`} />
              Indikator Performa (KPI)
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {data.features.map((f: string, i: number) => (
                <div key={i} className="flex gap-4 p-5 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100">
                  <div className={`p-2 bg-${data.color}-100 text-${data.color}-600 rounded-xl flex-shrink-0 h-fit`}>
                    <Zap className="w-5 h-5" />
                  </div>
                  <p className="font-bold text-slate-700 leading-snug">{f}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-10 rounded-[48px] text-white shadow-2xl">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8">Data Teknis Unit</h3>
            <div className="space-y-8">
              {data.stats.map((s: any, i: number) => (
                <div key={i} className="group cursor-default">
                  <span className="block text-slate-500 text-sm font-bold uppercase mb-1">{s.label}</span>
                  <span className={`text-3xl font-black text-${data.color}-400 group-hover:text-white transition-colors`}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm text-center">
            <div className={`w-20 h-20 bg-${data.color}-50 text-${data.color}-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner`}>
              <MessageSquare className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-4">Ingin Menjadi Mitra?</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">Kami membuka peluang investasi dan kemitraan strategis untuk pengembangan skala produksi.</p>
            <button className={`w-full py-5 bg-${data.color}-500 text-white rounded-2xl font-black shadow-lg shadow-${data.color}-200 hover:scale-[1.02] transition-transform`}>
              HUBUNGI KAMI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitDetail;
