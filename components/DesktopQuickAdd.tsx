
import React, { useState, useContext, useRef, useEffect } from 'react';
import PlusIcon from './icons/PlusIcon';
import { AppContext } from '../context/AppContext';
import { QuickAction } from '../types';

const DesktopQuickAdd: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setActiveModal } = useContext(AppContext);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setIsOpen(prev => !prev);
  
  const handleActionClick = (action: QuickAction) => {
      setActiveModal(action);
      setIsOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef]);

  return (
    <div ref={menuRef} className="hidden md:block relative">
      <button
        onClick={toggleMenu}
        className="flex items-center justify-center px-4 py-2 bg-primary-600 text-white rounded-md shadow-sm hover:bg-primary-700"
        aria-label="Quick Actions"
      >
        <PlusIcon className="w-5 h-5 mr-2" />
        Quick Add
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-20 border border-gray-200 dark:border-gray-700">
          <button onClick={() => handleActionClick('add-sale')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
            Add Sale
          </button>
          <button onClick={() => handleActionClick('add-payment')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
            Add Payment
          </button>
           <button onClick={() => handleActionClick('add-customer')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
            Add Customer
          </button>
          <button onClick={() => handleActionClick('add-product')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
            Add Product
          </button>
        </div>
      )}
    </div>
  );
};

export default DesktopQuickAdd;
