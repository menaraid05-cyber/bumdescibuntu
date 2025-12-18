
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  TrendingUp, 
  Settings, 
  Heart, 
  BookOpen, 
  Wallet, 
  Box,
  Truck,
  Calculator,
  ClipboardList
} from 'lucide-react';

export const MANAGEMENT_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/mgmt/dashboard' },
  { id: 'operations', label: 'Log Operasional', icon: <ClipboardList className="w-5 h-5" />, path: '/mgmt/operations' },
  { id: 'simulator', label: 'Kalkulator Bisnis', icon: <Calculator className="w-5 h-5" />, path: '/mgmt/simulator' },
  { id: 'finance', label: 'Keuangan', icon: <Wallet className="w-5 h-5" />, path: '/mgmt/finance' },
  { id: 'inventory', label: 'Stok & Gudang', icon: <Box className="w-5 h-5" />, path: '/mgmt/inventory' },
  { id: 'knowledge', label: 'BUMDes AI / SOP', icon: <BookOpen className="w-5 h-5" />, path: '/mgmt/knowledge' },
  { id: 'hr', label: 'SDM / Staf', icon: <UserPlus className="w-5 h-5" />, path: '/mgmt/hr' },
];

export const MOCK_OPS: any[] = [
  { id: '1', date: '2023-11-23', unit: 'PETERNAKAN', activity: 'Brooding Hari ke-3', value: 33, metric: '°C', notes: 'Suhu stabil, DOC aktif' },
  { id: '2', date: '2023-11-23', unit: 'TPST', activity: 'Pemilahan Organik', value: 200, metric: 'Kg', notes: 'Persiapan bahan kompos' },
];
