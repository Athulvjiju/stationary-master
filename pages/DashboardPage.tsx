
import React, { useContext } from 'react';
import Card from '../components/Card';
import { AppContext } from '../context/AppContext';
import { PaymentMethod } from '../types';

const StatCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
  <Card className={`text-white ${color}`}>
    <h4 className="text-sm font-medium opacity-80">{title}</h4>
    <p className="text-3xl font-bold">{value}</p>
  </Card>
);

const DashboardPage: React.FC = () => {
  const { sales, customers, getCustomerBalance, products } = useContext(AppContext);

  const today = new Date().toISOString().split('T')[0];
  const todaySales = sales.filter(s => s.date.startsWith(today));
  const todaySalesTotal = todaySales.reduce((sum, s) => sum + s.total, 0);

  const totalCreditDue = customers.reduce((sum, c) => sum + getCustomerBalance(c.id), 0);

  const totalStockValue = products.reduce((sum, p) => sum + (p.stock * p.purchasePrice), 0);
  
  const lowStockProducts = products.filter(p => p.stock < 10);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard title="Today's Sales" value={`₹${todaySalesTotal.toFixed(2)}`} color="bg-green-500" />
        <StatCard title="Total Credit Due" value={`₹${totalCreditDue.toFixed(2)}`} color="bg-red-500" />
        <StatCard title="Total Stock Value" value={`₹${totalStockValue.toFixed(2)}`} color="bg-blue-500" />
      </div>

      <Card title="Recent Sales">
        {todaySales.length > 0 ? (
          <ul className="space-y-2">
            {todaySales.slice(0, 5).map(sale => (
              <li key={sale.id} className="flex justify-between items-center p-2 rounded-md bg-gray-50 dark:bg-gray-700">
                <span>{customers.find(c => c.id === sale.customerId)?.name || 'Walk-in'}</span>
                <span className="font-semibold">₹{sale.total.toFixed(2)}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${sale.paymentMethod === PaymentMethod.Credit ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                  {sale.paymentMethod}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No sales today yet.</p>
        )}
      </Card>

       <Card title="Low Stock Items">
        {lowStockProducts.length > 0 ? (
          <ul className="space-y-2">
            {lowStockProducts.map(product => (
              <li key={product.id} className="flex justify-between items-center p-2 rounded-md bg-red-50 dark:bg-red-900/50">
                <span>{product.name}</span>
                <span className="font-bold text-red-500">{product.stock} left</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">All products have sufficient stock.</p>
        )}
      </Card>
    </div>
  );
};

export default DashboardPage;
