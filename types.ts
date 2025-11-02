
export enum PaymentMethod {
  Cash = 'Cash',
  Credit = 'Credit',
  GPay = 'GPay',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  purchasePrice: number;
}

export interface Customer {
  id: string;
  name: string;
  phone?: string;
}

export interface SaleItem {
  productId: string;
  quantity: number;
  price: number; // Price at the time of sale
}

export interface Sale {
  id: string;
  customerId: string | null; // null for walk-in customers
  items: SaleItem[];
  total: number;
  paymentMethod: PaymentMethod;
  date: string; // ISO string
  type: 'sale';
}

export interface CustomerPayment {
    id: string;
    customerId: string;
    amount: number;
    date: string; // ISO string
    type: 'payment';
}

export interface StockPurchase {
    id:string;
    productId: string;
    quantity: number;
    totalCost: number;
    date: string; // ISO string
    type: 'purchase';
}

export type CustomerTransaction = Sale | CustomerPayment;

export type NavItem = 'dashboard' | 'sales' | 'customers' | 'stock' | 'reports';

export type ToastMessage = {
  message: string;
  type: 'success' | 'error' | 'info';
} | null;

export type QuickAction = 'add-sale' | 'add-payment' | 'add-product' | 'add-purchase' | 'add-customer' | null;
