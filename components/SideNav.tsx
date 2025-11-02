
import React from 'react';
import DashboardIcon from './icons/DashboardIcon';
import SalesIcon from './icons/SalesIcon';
import CustomersIcon from './icons/CustomersIcon';
import StockIcon from './icons/StockIcon';
import ReportsIcon from './icons/ReportsIcon';
import { NavItem } from '../types';

interface SideNavProps {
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

const NavLink: React.FC<{
    item: typeof navItems[number];
    isActive: boolean;
    onClick: () => void;
}> = ({ item, isActive, onClick }) => {
    const Icon = item.icon;
    return (
        <button
            onClick={onClick}
            className={`flex items-center w-full px-4 py-3 transition-colors duration-200 ${
                isActive 
                ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-300 border-r-4 border-primary-500 font-semibold' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
        >
            <Icon className="w-6 h-6 mr-3" />
            <span className="font-medium">{item.label}</span>
        </button>
    );
};


const SideNav: React.FC<SideNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="hidden md:flex flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shrink-0">
      <div className="flex items-center h-16 px-4 border-b border-gray-200 dark:border-gray-700">
         <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">Shop Manager</h1>
      </div>
      <div className="flex-1 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </div>
    </nav>
  );
};

export default SideNav;
