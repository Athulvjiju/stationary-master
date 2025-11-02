
import React from 'react';
import DashboardIcon from './icons/DashboardIcon';
import SalesIcon from './icons/SalesIcon';
import CustomersIcon from './icons/CustomersIcon';
import StockIcon from './icons/StockIcon';
import ReportsIcon from './icons/ReportsIcon';
import { NavItem } from '../types';

interface BottomNavProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'sales', label: 'Sales', icon: SalesIcon },
  { id: 'customers', label: 'Customers', icon: CustomersIcon },
  { id: 'stock', label: 'Stock', icon: StockIcon },
  { id: 'reports', label: 'Reports', icon: ReportsIcon },
] as const;


const NavButton: React.FC<{
    item: typeof navItems[number];
    isActive: boolean;
    onClick: () => void;
}> = ({ item, isActive, onClick }) => {
    const Icon = item.icon;
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-300'}`}
        >
            <Icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 md:hidden">
      <div className="flex justify-around h-full">
        {navItems.map((item) => (
          <NavButton 
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
