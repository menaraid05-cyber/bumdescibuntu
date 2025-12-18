
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MapPin, 
  Target, 
  Award, 
  Users, 
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
  Star,
  Globe,
  Leaf,
  Bird,
  Trash2,
  Zap,
  Activity
} from 'lucide-react';

const SUCCESS_GALLERY = [
  {
    title: "BUMDes Ponggok, Klaten",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1000",
    desc: "Inspirasi wisata air nasional dengan omzet miliaran rupiah per tahun."
  },
  {
    title: "BUMDes Sekapuk, Gresik",
    image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=1000",
    desc: "Transformasi bekas tambang menjadi destinasi wisata Setigi yang mendunia."
  },
  {
    title: "BUMDes Pujon Kidul, Malang",
    image: "https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=1000",
    desc: "Pionir agrowisata yang menyejahterakan ribuan petani lokal melalui kafe sawah."
  }
];

const TESTIMONIALS = [
  {
    name: "Dr. H. Dani Ramdan, M.T.",
    role: "Pj. Bupati Bekasi",
    text: "BUMDesa Mandiri Jaya Abadi Cibuntu adalah contoh nyata bagaimana digitalisasi dapat mengakselerasi ekonomi pedesaan di Kabupaten Bekasi.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_H0-e1A3SjF9P-j_H5p-J-XN_xS-xS-xQ&s"
  },
  {
    name: "Kepala DPM Desa",
    role: "Provinsi Jawa Barat",
    text: "Semangat kemandirian Cibuntu sejalan dengan visi Jabar Juara, di mana desa menjadi ujung tombak pertumbuhan ekonomi baru Indonesia.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMxWq20HlG3W6qA8XF_F6Uu5O6_E7_E7_E7_E&s"
  },
  {
    name: "Sekretaris Jenderal",
    role: "Kementerian Desa PDTT",
    text: "Inovasi manajemen peternakan dan TPST digital ini harus direplikasi oleh desa-desa lain di seluruh nusantara demi kemandirian nasional.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7_E7_E7_E7_E7_E7_E7_E7_E7_E7_E7_E&s"
  }
];

const BUSINESS_UNITS = [
  {
    slug: 'peternakan-ayam',
    title: 'Peternakan Ayam Pedaging',
    desc: 'Pengelolaan ternak broiler modern dengan sistem biosecurity ketat dan manajemen pakan otomatis untuk hasil panen premium.',
    icon: <Bird className="w-8 h-8" />,
    stats: '10.000 Ekor / Siklus',
    color: 'emerald'
  },
  {
    slug: 'pengelolaan-sampah',
    title: 'TPST Cibuntu Bersih',
    desc: 'Pusat pengelolaan sampah terpadu yang merubah limbah menjadi berkah (pupuk organik & daur ulang) bagi lingkungan desa.',
    icon: <Trash2 className="w-8 h-8" />,
    stats: '1.2 Ton / Hari',
    color: 'emerald'
  }
];

// High-fidelity Logo Component matching the user's uploaded image
const BumdesLogo = ({ size = 'md', inverted = false }: { size?: 'sm' | 'md' | 'lg', inverted?: boolean }) => {
  const containerClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-32 h-32'
  };
  
  const circleSize = {
    sm: 'w-3 h-3',
    md: 'w-5 h-5',
    lg: 'w-10 h-10'
  };

  return (
    <div className={`relative flex items-center justify-center rounded-2xl ${inverted ? 'bg-white' : 'bg-[#006400]'} ${containerClasses[size]} shadow-sm overflow-hidden p-2`}>
      {/* Golden Sun/Circle */}
      <div className={`absolute top-[15%] left-1/2 -translate-x-1/2 rounded-full bg-[#D4AF37] ${circleSize[size]} shadow-inner`}></div>
      {/* Leaf Shape Structure */}
      <div className={`flex items-end gap-[2px] mt-4`}>
        <div className={`w-[45%] h-[60%] rounded-tr-[100%] rounded-bl-[100%] ${inverted ? 'bg-[#006400]' : 'bg-white'}`}></div>
        <div className={`w-[45%] h-[60%] rounded-tl-[100%] rounded-br-[100%] ${inverted ? 'bg-[#006400]' : 'bg-white'}`}></div>
      </div>
    </div>
  );
};

const LogoBrand = ({ theme = 'dark' }: { theme?: 'dark' | 'light' }) => (
  <div className="flex items-center gap-4">
    <BumdesLogo size="md" inverted={theme === 'light'} />
    <div className="flex flex-col">
      <span className={`text-2xl font-black leading-none tracking-tight ${theme === 'dark' ? 'text-[#006400]' : 'text-white'}`}>BUMDESA</span>
      <span className={`text-[11px] font-black uppercase tracking-[0.18em] ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#D4AF37]'}`}>MANDIRI JAYA ABADI</span>
    </div>
  </div>
);

const PublicDashboard: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SUCCESS_GALLERY.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <LogoBrand theme="dark" />
        <div className="hidden md:flex items-center gap-10 text-[12px] font-black uppercase tracking-widest text-slate-500">
          <a href="#profil" className="hover:text-[#006400] transition-colors border-b-2 border-transparent hover:border-[#D4AF37] pb-1">Profil</a>
          <a href="#unit" className="hover:text-[#006400] transition-colors border-b-2 border-transparent hover:border-[#D4AF37] pb-1">Unit Usaha</a>
          <a href="#galeri" className="hover:text-[#006400] transition-colors border-b-2 border-transparent hover:border-[#D4AF37] pb-1">Inspirasi</a>
          <a href="#testimoni" className="hover:text-[#006400] transition-colors border-b-2 border-transparent hover:border-[#D4AF37] pb-1">Testimoni</a>
          <a href="#kontak" className="hover:text-[#006400] transition-colors border-b-2 border-transparent hover:border-[#D4AF37] pb-1">Kontak</a>
        </div>
        <Link to="/login" className="px-8 py-3 bg-[#006400] text-white rounded-full font-black hover:bg-[#004d00] transition-all text-[11px] shadow-xl shadow-emerald-200 uppercase tracking-widest border-2 border-white">
          PORTAL INTERNAL
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-36 px-6 overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-[#006400]/5 text-[#006400] rounded-full text-[11px] font-black mb-10 border border-[#006400]/10 uppercase tracking-[0.25em]">
              <Leaf className="w-4 h-4 text-[#D4AF37]" /> Desa Cibuntu • Bekasi
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-[#006400] leading-[0.95] mb-10">
              Mandiri <br />
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent italic">Jaya Abadi</span> <br />
              Cibuntu.
            </h1>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-xl font-medium">
              Transformasi ekonomi desa melalui tata kelola BUMDesa yang modern, transparan, dan berorientasi pada kesejahteraan seluruh warga Cibuntu.
            </p>
            <div className="flex flex-wrap gap-5">
              <a href="#unit" className="px-10 py-6 bg-[#006400] text-white rounded-3xl font-black hover:bg-[#004d00] transition-all shadow-2xl shadow-emerald-200 flex items-center gap-4 text-sm uppercase tracking-widest">
                Eksplorasi Unit Usaha <ArrowRight className="w-5 h-5 text-[#D4AF37]" />
              </a>
            </div>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-[#D4AF37]/30 rounded-[80px] blur-[100px] -z-10 animate-pulse"></div>
             <div className="relative rounded-[80px] overflow-hidden shadow-2xl border-[12px] border-white transform hover:rotate-1 transition-transform duration-700">
                <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover aspect-[4/5] md:aspect-square hover:scale-110 transition-transform duration-1000" alt="BUMDes Mandiri Jaya Abadi" />
                <div className="absolute bottom-12 left-12 bg-white/95 backdrop-blur-md p-8 rounded-[40px] shadow-2xl border border-[#D4AF37]/20">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-3 h-3 bg-[#006400] rounded-full animate-ping"></div>
                    <span className="text-[10px] font-black text-[#006400] uppercase tracking-widest">Status Aktif</span>
                  </div>
                  <div className="text-[#006400] font-black text-4xl leading-tight">Membangun <br /><span className="text-[#D4AF37]">Masa Depan</span></div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="profil" className="py-40 px-6 bg-[#006400] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-12">
               <BumdesLogo size="lg" inverted />
               <div className="space-y-6">
                 <h2 className="text-[#D4AF37] text-xl font-black uppercase tracking-[0.4em]">Profil Utama</h2>
                 <h3 className="text-5xl md:text-7xl font-black text-white leading-tight">BUMDesa <br />Mandiri Jaya Abadi</h3>
                 <p className="text-emerald-100/70 text-xl leading-relaxed max-w-xl font-medium">
                   Diresmikan sebagai wadah ekonomi kolektif warga Desa Cibuntu, kami beroperasi dengan filosofi kemandirian yang mengakar pada budaya lokal dan teknologi masa kini.
                 </p>
               </div>
               <div className="flex flex-wrap justify-center lg:justify-start gap-12 pt-8">
                 <div className="text-center">
                   <div className="text-4xl font-black text-[#D4AF37] mb-2">10+</div>
                   <div className="text-xs font-bold text-white uppercase tracking-widest">Tahun Berbakti</div>
                 </div>
                 <div className="text-center">
                   <div className="text-4xl font-black text-[#D4AF37] mb-2">100%</div>
                   <div className="text-xs font-bold text-white uppercase tracking-widest">Lokal Cibuntu</div>
                 </div>
                 <div className="text-center">
                   <div className="text-4xl font-black text-[#D4AF37] mb-2">24/7</div>
                   <div className="text-xs font-bold text-white uppercase tracking-widest">Dedikasi Warga</div>
                 </div>
               </div>
            </div>

            <div className="bg-white p-16 rounded-[100px] shadow-3xl border-b-8 border-[#D4AF37]">
               <h4 className="text-2xl font-black text-[#006400] mb-12 flex items-center gap-4">
                 <Award className="text-[#D4AF37] w-8 h-8" /> Nilai-Nilai Inti
               </h4>
               <div className="grid gap-10">
                 <div className="flex gap-8 group">
                   <div className="w-16 h-16 bg-[#006400]/5 text-[#006400] rounded-[30px] flex items-center justify-center font-black text-2xl shrink-0 group-hover:bg-[#006400] group-hover:text-white transition-all duration-500">M</div>
                   <div>
                     <h5 className="font-black text-lg text-slate-900 mb-2 uppercase tracking-tight">Mandiri</h5>
                     <p className="text-sm text-slate-500 leading-relaxed">Ketangguhan ekonomi yang bersumber dari pengelolaan aset desa secara berdaulat.</p>
                   </div>
                 </div>
                 <div className="flex gap-8 group">
                   <div className="w-16 h-16 bg-[#006400]/5 text-[#006400] rounded-[30px] flex items-center justify-center font-black text-2xl shrink-0 group-hover:bg-[#006400] group-hover:text-white transition-all duration-500">J</div>
                   <div>
                     <h5 className="font-black text-lg text-slate-900 mb-2 uppercase tracking-tight">Jaya</h5>
                     <p className="text-sm text-slate-500 leading-relaxed">Kualitas produk dan layanan yang kompetitif di pasar regional maupun nasional.</p>
                   </div>
                 </div>
                 <div className="flex gap-8 group">
                   <div className="w-16 h-16 bg-[#006400]/5 text-[#006400] rounded-[30px] flex items-center justify-center font-black text-2xl shrink-0 group-hover:bg-[#006400] group-hover:text-white transition-all duration-500">A</div>
                   <div>
                     <h5 className="font-black text-lg text-slate-900 mb-2 uppercase tracking-tight">Abadi</h5>
                     <p className="text-sm text-slate-500 leading-relaxed">Warisan manfaat ekonomi yang berkelanjutan untuk kesejahteraan anak cucu warga Cibuntu.</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Units Section */}
      <section id="unit" className="py-40 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-[#D4AF37] text-sm font-black uppercase tracking-[0.5em] mb-6">Sektor Strategis</h2>
            <h3 className="text-5xl font-black text-[#006400]">Unit Usaha BUMDesa</h3>
            <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-lg">Pilar ekonomi Desa Cibuntu yang dikelola secara profesional untuk kemaslahatan bersama.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {BUSINESS_UNITS.map((unit, idx) => (
              <Link 
                key={idx} 
                to={`/unit/${unit.slug}`}
                className="group relative bg-white p-16 rounded-[80px] shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:scale-110 group-hover:opacity-[0.05] transition-all">
                  {unit.icon}
                </div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-[#006400]/5 text-[#006400] rounded-3xl flex items-center justify-center mb-10 group-hover:bg-[#006400] group-hover:text-white transition-all duration-500">
                    {unit.icon}
                  </div>
                  <h4 className="text-3xl font-black text-slate-900 mb-6 group-hover:text-[#006400] transition-colors">{unit.title}</h4>
                  <p className="text-slate-500 text-lg leading-relaxed mb-10">{unit.desc}</p>
                  
                  <div className="flex items-center justify-between border-t border-slate-50 pt-10">
                    <div>
                      <div className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-1">Kapasitas / Output</div>
                      <div className="text-xl font-black text-slate-900">{unit.stats}</div>
                    </div>
                    <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center group-hover:bg-[#D4AF37] transition-all">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Success Gallery Slider */}
      <section id="galeri" className="py-32 bg-slate-950 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-[#D4AF37] text-sm font-black uppercase tracking-[0.5em] mb-6">Wawasan Inspiratif</h2>
            <h3 className="text-5xl font-black text-white">BUMDesa Teladan Nasional</h3>
          </div>
          
          <div className="relative h-[650px] rounded-[100px] overflow-hidden group border border-white/10 shadow-3xl">
            {SUCCESS_GALLERY.map((item, idx) => (
              <div 
                key={idx} 
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
              >
                <img src={item.image} className="w-full h-full object-cover" alt={item.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                <div className="absolute bottom-20 left-20 right-20 max-w-3xl">
                  <div className="w-20 h-2 bg-[#D4AF37] mb-8 rounded-full"></div>
                  <h4 className="text-5xl font-black text-white mb-6 leading-tight">{item.title}</h4>
                  <p className="text-slate-300 text-2xl leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
            
            <div className="absolute bottom-16 right-20 flex gap-5">
              {SUCCESS_GALLERY.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-700 ${idx === currentSlide ? 'w-24 bg-[#D4AF37]' : 'w-8 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimoni" className="py-40 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-[#D4AF37] text-sm font-black uppercase tracking-[0.5em] mb-6">Dukungan & Sinergi</h2>
            <h3 className="text-5xl font-black text-[#006400]">Aspirasi Pemimpin Negeri</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-16 rounded-[60px] shadow-sm border border-slate-100 relative hover:shadow-2xl hover:-translate-y-4 transition-all duration-700">
                <Quote className="absolute top-12 right-12 w-16 h-16 text-[#D4AF37]/10" />
                <p className="text-slate-600 italic mb-12 leading-relaxed relative z-10 text-lg font-medium">"{t.text}"</p>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-slate-100 rounded-[30px] overflow-hidden border-4 border-[#D4AF37]/30 p-1.5 shadow-lg">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover rounded-[20px]" />
                  </div>
                  <div>
                    <h5 className="font-black text-slate-900 text-lg mb-1">{t.name}</h5>
                    <p className="text-[11px] font-black text-[#D4AF37] uppercase tracking-widest leading-none">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-[#006400] text-white py-32 px-6 rounded-t-[120px] border-t-[12px] border-[#D4AF37]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-24">
            <div className="col-span-1 lg:col-span-2 space-y-12">
              <LogoBrand theme="light" />
              <p className="text-emerald-100/70 text-xl leading-relaxed max-w-lg font-medium">
                Kami berkomitmen membangun ekosistem digital pedesaan yang menempatkan warga sebagai subjek pembangunan ekonomi Desa Cibuntu.
              </p>
              <div className="flex gap-6">
                <div className="w-16 h-16 bg-white/5 rounded-[30px] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#006400] transition-all cursor-pointer border border-white/10">
                  <Globe className="w-8 h-8" />
                </div>
                <div className="w-16 h-16 bg-white/5 rounded-[30px] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#006400] transition-all cursor-pointer border border-white/10">
                  <MapPin className="w-8 h-8" />
                </div>
              </div>
            </div>
            
            <div className="space-y-10">
              <h4 className="text-[#D4AF37] font-black uppercase text-xs tracking-[0.3em]">Hubungi Kami</h4>
              <ul className="space-y-6 text-emerald-100/80 text-lg font-bold">
                <li className="flex gap-5">
                  <MapPin className="w-7 h-7 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-base">Kantor BUMDesa, <br />Kawasan Bisnis Cibuntu No. 12, <br />Kabupaten Bekasi.</span>
                </li>
                <li className="text-base font-medium">WhatsApp: +62 812-9900-8800</li>
                <li className="text-base font-medium">Email: info@mandirijayaabadi.id</li>
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="text-[#D4AF37] font-black uppercase text-xs tracking-[0.3em]">Berlangganan</h4>
              <p className="text-sm text-emerald-100/50 font-medium">Ikuti warta perkembangan ekonomi Desa Cibuntu Digital setiap bulannya.</p>
              <div className="flex flex-col gap-4 p-2 bg-white/5 rounded-3xl border border-white/10">
                <input type="email" placeholder="Alamat Email" className="bg-transparent border-none text-white text-sm px-6 py-4 focus:outline-none" />
                <button className="bg-[#D4AF37] text-[#006400] font-black px-6 py-5 rounded-2xl text-[11px] uppercase tracking-[0.2em] hover:scale-[1.02] transition-transform shadow-xl">Konfirmasi</button>
              </div>
            </div>
          </div>
          
          <div className="mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-[11px] font-black uppercase tracking-[0.4em] text-emerald-100/30">
            <p>© 2024 BUMDESA MANDIRI JAYA ABADI CIBUNTU. SELURUH HAK CIPTA DILINDUNGI.</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Syarat</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Privasi</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Peta Situs</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicDashboard;
