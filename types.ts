
export type BusinessUnit = 'PETERNAKAN' | 'TPST';

export interface User {
  id: string;
  name: string;
  role: 'ADMIN' | 'MANAGER' | 'STAFF';
  unit: BusinessUnit | 'BUMDES';
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}

export interface FinanceRecord {
  id: string;
  date: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  description: string;
  unit: BusinessUnit;
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  unit: string;
  category: string;
  businessUnit: BusinessUnit;
}

export interface OperationsLog {
  id: string;
  date: string;
  unit: BusinessUnit;
  activity: string;
  value: number;
  metric: string;
  notes: string;
}
