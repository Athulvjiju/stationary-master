
import React, { createContext, useState, ReactNode, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { Product, Customer, Sale, CustomerPayment, StockPurchase, ToastMessage, QuickAction, PaymentMethod, SaleItem } from '../types';

interface AppContextType {
  products: Product[];
  customers: Customer[];
  sales: Sale[];
  payments: CustomerPayment[];
  purchases: StockPurchase[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  addCustomer: (customer: Omit<Customer, 'id'>) => void;
  addSale: (sale: Omit<Sale, 'id' | 'type' | 'date'>) => void;
  addPayment: (payment: Omit<CustomerPayment, 'id' | 'type' | 'date'>) => void;
  addPurchase: (purchase: Omit<StockPurchase, 'id' | 'type' | 'date'>) => void;
  getCustomerBalance: (customerId: string) => number;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  toast: ToastMessage;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  activeModal: QuickAction;
  setActiveModal: (modal: QuickAction) => void;
  editingProduct: Product | null;
  setEditingProduct: (product: Product | null) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

const initialProducts: Product[] = [
  { id: 'p1', name: 'Blue Pen', price: 10, stock: 100, purchasePrice: 5 },
  { id: 'p2', name: 'A4 Notebook', price: 50, stock: 50, purchasePrice: 25 },
  { id: 'p3', name: 'Pencil Box', price: 25, stock: 20, purchasePrice: 15 },
];
const initialCustomers: Customer[] = [
  { id: 'c1', name: 'John Doe', phone: '1234567890' },
  { id: 'c2', name: 'Jane Smith', phone: '0987654321' },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useLocalStorage<Product[]>('products', initialProducts);
  const [customers, setCustomers] = useLocalStorage<Customer[]>('customers', initialCustomers);
  const [sales, setSales] = useLocalStorage<Sale[]>('sales', []);
  const [payments, setPayments] = useLocalStorage<CustomerPayment[]>('payments', []);
  const [purchases, setPurchases] = useLocalStorage<StockPurchase[]>('purchases', []);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
  const [toast, setToast] = useState<ToastMessage>(null);
  const [activeModal, setActiveModal] = useState<QuickAction>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);


  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };
  
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const addProduct = (product: Omit<Product, 'id'>) => {
    setProducts(prev => [...prev, { ...product, id: `p${Date.now()}` }]);
    showToast('Product added successfully', 'success');
    setActiveModal(null);
  };
  
  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    showToast('Product updated successfully', 'success');
    setActiveModal(null);
    setEditingProduct(null);
  }

  const addCustomer = (customer: Omit<Customer, 'id'>) => {
    setCustomers(prev => [...prev, { ...customer, id: `c${Date.now()}` }]);
    showToast('Customer added successfully', 'success');
    setActiveModal(null);
  };

  const addSale = (sale: Omit<Sale, 'id' | 'type' | 'date'>) => {
    const newSale: Sale = {
      ...sale,
      id: `s${Date.now()}`,
      type: 'sale',
      date: new Date().toISOString(),
    };
    setSales(prev => [...prev, newSale]);
    // Decrease stock
    newSale.items.forEach(item => {
      setProducts(prevProducts => prevProducts.map(p => 
        p.id === item.productId ? { ...p, stock: p.stock - item.quantity } : p
      ));
    });
    showToast('Sale recorded successfully', 'success');
    setActiveModal(null);
  };
  
  const addPayment = (payment: Omit<CustomerPayment, 'id' | 'type' | 'date'>) => {
    setPayments(prev => [...prev, { ...payment, id: `pay${Date.now()}`, type: 'payment', date: new Date().toISOString() }]);
    showToast('Payment recorded successfully', 'success');
    setActiveModal(null);
  };

  const addPurchase = (purchase: Omit<StockPurchase, 'id' | 'type' | 'date'>) => {
    setPurchases(prev => [...prev, {...purchase, id: `pur${Date.now()}`, type: 'purchase', date: new Date().toISOString() }]);
    // Increase stock
    setProducts(prevProducts => prevProducts.map(p => 
      p.id === purchase.productId ? { ...p, stock: p.stock + purchase.quantity } : p
    ));
    showToast('Purchase recorded successfully', 'success');
    setActiveModal(null);
  };

  const getCustomerBalance = (customerId: string): number => {
    const totalCreditSales = sales
      .filter(s => s.customerId === customerId && s.paymentMethod === PaymentMethod.Credit)
      .reduce((sum, s) => sum + s.total, 0);

    const totalPayments = payments
      .filter(p => p.customerId === customerId)
      .reduce((sum, p) => sum + p.amount, 0);

    return totalCreditSales - totalPayments;
  };

  return (
    <AppContext.Provider value={{
      products, customers, sales, payments, purchases,
      addProduct, updateProduct, addCustomer, addSale, addPayment, addPurchase,
      getCustomerBalance, theme, toggleTheme, toast, showToast, activeModal, setActiveModal,
      editingProduct, setEditingProduct
    }}>
      {children}
    </AppContext.Provider>
  );
};
