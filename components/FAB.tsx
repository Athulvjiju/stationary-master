
import React, { useState, useContext, useRef, useEffect } from 'react';
import PlusIcon from './icons/PlusIcon';
import XIcon from './icons/XIcon';
import { AppContext } from '../context/AppContext';
import { QuickAction } from '../types';

const FAB: React.FC = () => {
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
    <div ref={menuRef} className="fixed bottom-20 right-5 z-20 md:hidden">
      {isOpen && (
        <div className="flex flex-col items-end mb-4 space-y-3">
          <button onClick={() => handleActionClick('add-sale')} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-full shadow-lg hover:bg-primary-600">
            Add Sale
          </button>
          <button onClick={() => handleActionClick('add-payment')} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-full shadow-lg hover:bg-primary-600">
            Add Payment
          </button>
          <button onClick={() => handleActionClick('add-customer')} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-full shadow-lg hover:bg-primary-600">
            Add Customer
          </button>
          <button onClick={() => handleActionClick('add-product')} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-full shadow-lg hover:bg-primary-600">
            Add Product
          </button>
        </div>
      )}
      <button
        onClick={toggleMenu}
        className="w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-700 transition-transform duration-300 transform hover:scale-110"
        aria-label="Quick Actions"
      >
        {isOpen ? <XIcon className="w-7 h-7" /> : <PlusIcon className="w-7 h-7" />}
      </button>
    </div>
  );
};

export default FAB;
