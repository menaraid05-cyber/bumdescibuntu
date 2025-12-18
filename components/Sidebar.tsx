
import React from 'react';
import { NavLink } from 'react-router-dom';
import { MANAGEMENT_NAV } from '../constants';
import { LogOut, Leaf } from 'lucide-react';

interface SidebarProps {
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen fixed left-0 top-0 z-40 hidden md:flex flex-col">
      <div className="p-8 border-b border-slate-50">
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 bg-[#006400] rounded-xl flex items-center justify-center shrink-0 shadow-xl shadow-emerald-100 overflow-hidden p-1.5">
             <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#D4AF37] rounded-full z-10 border border-[#006400]"></div>
             <div className="flex items-end gap-[1px] mt-2">
               <div className="w-3 h-4 bg-white rounded-tr-full rounded-bl-full"></div>
               <div className="w-3 h-4 bg-white rounded-tl-full rounded-br-full"></div>
             </div>
          </div>
          <div>
            <h1 className="text-md font-black text-[#006400] uppercase leading-none tracking-tight">BUMDESA</h1>
            <p className="text-[8px] text-[#D4AF37] font-black uppercase tracking-widest mt-1">MANDIRI JAYA ABADI</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-10 space-y-2 overflow-y-auto">
        {MANAGEMENT_NAV.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `group flex items-center gap-4 px-5 py-4 rounded-[20px] transition-all duration-500 ${
                isActive 
                  ? 'bg-[#006400] text-white shadow-2xl shadow-emerald-200 font-bold' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`transition-all duration-500 ${isActive ? 'text-[#D4AF37] scale-110' : 'text-slate-400 group-hover:text-[#006400]'}`}>{item.icon}</span>
                <span className="text-[10px] uppercase font-black tracking-[0.2em]">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-100">
        <button 
          onClick={onLogout}
          className="flex items-center gap-4 w-full px-5 py-4 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-[20px] transition-all text-[10px] font-black uppercase tracking-widest"
        >
          <LogOut className="w-5 h-5" />
          <span>KELUAR SISTEM</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
