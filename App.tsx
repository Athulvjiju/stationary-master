
import React, { useState, useContext } from 'react';
import BottomNav from './components/BottomNav';
import FAB from './components/FAB';
import DashboardPage from './pages/DashboardPage';
import SalesPage from './pages/SalesPage';
import CustomersPage from './pages/CustomersPage';
import StockPage from './pages/StockPage';
import ReportsPage from './pages/ReportsPage';
import { AppContext } from './context/AppContext';
import Toast from './components/Toast';
import SideNav from './components/SideNav';
import DesktopQuickAdd from './components/DesktopQuickAdd';
import Modal from './components/Modal';
import AddSaleForm from './components/forms/AddSaleForm';
import AddPaymentForm from './components/forms/AddPaymentForm';
import AddCustomerForm from './components/forms/AddCustomerForm';
import ProductForm from './components/forms/ProductForm';
// FIX: Import `NavItem` type to be used for the activeTab state.
import { Product, NavItem } from './types';

const App: React.FC = () => {
  // FIX: Explicitly type the `activeTab` state with `NavItem` to prevent type errors.
  const [activeTab, setActiveTab] = useState<NavItem>('dashboard');
  const { theme, toggleTheme, toast, activeModal, setActiveModal, editingProduct, setEditingProduct } = useContext(AppContext);

  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'sales':
        return <SalesPage />;
      case 'customers':
        return <CustomersPage />;
      case 'stock':
        return <StockPage />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <DashboardPage />;
    }
  };
  
  const handleCloseModal = () => {
    setActiveModal(null);
    if (editingProduct) {
        setEditingProduct(null);
    }
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-200">
      {/* --- Desktop Sidebar --- */}
      <SideNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <header className="flex items-center justify-between md:justify-end h-16 px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shrink-0 z-10">
          {/* Title for Mobile View */}
          <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400 md:hidden">Shop Manager</h1>
          
          {/* Header Actions */}
          <div className="flex items-center space-x-4">
            <DesktopQuickAdd />
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 md:pb-6">
          {renderContent()}
        </main>
      </div>

      {/* --- Mobile-only UI --- */}
      <FAB />
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* --- Global Modals --- */}
      <Modal title="Add New Sale" isOpen={activeModal === 'add-sale'} onClose={handleCloseModal}>
        <AddSaleForm />
      </Modal>
      <Modal title="Add Customer Payment" isOpen={activeModal === 'add-payment'} onClose={handleCloseModal}>
        <AddPaymentForm />
      </Modal>
      <Modal title="Add New Customer" isOpen={activeModal === 'add-customer'} onClose={handleCloseModal}>
        <AddCustomerForm />
      </Modal>
      <Modal title={editingProduct ? 'Edit Product' : 'Add New Product'} isOpen={activeModal === 'add-product'} onClose={handleCloseModal}>
        <ProductForm product={editingProduct ?? undefined} />
      </Modal>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default App;
