
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
  BarChart, Bar, Legend
} from 'recharts';
import { TrendingUp, Users, ShoppingBag, Activity } from 'lucide-react';

const data = [
  { name: 'Sen', ayam: 4000, sampah: 2400 },
  { name: 'Sel', ayam: 3000, sampah: 1398 },
  { name: 'Rab', ayam: 2000, sampah: 9800 },
  { name: 'Kam', ayam: 2780, sampah: 3908 },
  { name: 'Jum', ayam: 1890, sampah: 4800 },
  { name: 'Sab', ayam: 2390, sampah: 3800 },
  { name: 'Min', ayam: 3490, sampah: 4300 },
];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl bg-${color}-50 text-${color}-600`}>
        <Icon className="w-6 h-6" />
      </div>
      <span className={`text-xs font-bold ${change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
        {change}
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
  </div>
);

const ManagementDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Overview Kinerja</h2>
        <p className="text-slate-500">Pantau performa unit usaha dalam satu tampilan.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Pendapatan" value="Rp 24.500.000" change="+12.5%" icon={TrendingUp} color="emerald" />
        <StatCard title="Karyawan Aktif" value="18 Orang" change="0%" icon={Users} color="blue" />
        <StatCard title="Panen Minggu Ini" value="1.200 Ekor" change="+5.2%" icon={ShoppingBag} color="amber" />
        <StatCard title="Sampah Terolah" value="4.5 Ton" change="+8.1%" icon={Activity} color="purple" />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Produksi vs Limbah (Minggu Terakhir)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAyam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSampah" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="ayam" stroke="#f59e0b" fillOpacity={1} fill="url(#colorAyam)" name="Unit Ayam" />
                <Area type="monotone" dataKey="sampah" stroke="#10b981" fillOpacity={1} fill="url(#colorSampah)" name="Unit TPST" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Alokasi Dana Operasional</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="ayam" fill="#fbbf24" radius={[4, 4, 0, 0]} name="Pakan & Obat" />
                <Bar dataKey="sampah" fill="#34d399" radius={[4, 4, 0, 0]} name="Alat & Logistik" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagementDashboard;
