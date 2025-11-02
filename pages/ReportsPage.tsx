
import React, { useContext, useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AppContext } from '../context/AppContext';
import Card from '../components/Card';
import { PaymentMethod, Sale } from '../types';

const ReportsPage: React.FC = () => {
  const { sales, products } = useContext(AppContext);
  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  
  const [startDate, setStartDate] = useState(firstDayOfMonth.toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(today.toISOString().split('T')[0]);

  const filteredSales = useMemo(() => {
    return sales.filter(sale => {
      const saleDate = sale.date.split('T')[0];
      return saleDate >= startDate && saleDate <= endDate;
    });
  }, [sales, startDate, endDate]);

  const salesByPaymentMethod = useMemo(() => {
    const data = {
      [PaymentMethod.Cash]: 0,
      [PaymentMethod.Credit]: 0,
      [PaymentMethod.GPay]: 0,
    };
    filteredSales.forEach(sale => {
      data[sale.paymentMethod] += sale.total;
    });
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [filteredSales]);

  const totalRevenue = filteredSales.reduce((sum, s) => sum + s.total, 0);
  
  const totalCostOfGoods = filteredSales.reduce((totalCost, sale) => {
    const saleCost = sale.items.reduce((itemCost, item) => {
      const product = products.find(p => p.id === item.productId);
      return itemCost + (product ? product.purchasePrice * item.quantity : 0);
    }, 0);
    return totalCost + saleCost;
  }, 0);

  const grossProfit = totalRevenue - totalCostOfGoods;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Reports</h2>
      
      <Card title="Filter by Date">
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Start Date</label>
            <input type="date" id="startDate" value={startDate} onChange={e => setStartDate(e.target.value)} className="mt-1 block w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3" />
          </div>
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
            <input type="date" id="endDate" value={endDate} onChange={e => setEndDate(e.target.value)} className="mt-1 block w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3" />
          </div>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card title="Total Revenue">
          <p className="text-3xl font-bold text-green-500">₹{totalRevenue.toFixed(2)}</p>
        </Card>
        <Card title="Gross Profit">
          <p className="text-3xl font-bold text-blue-500">₹{grossProfit.toFixed(2)}</p>
        </Card>
      </div>

      <Card title="Sales by Payment Method">
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={salesByPaymentMethod}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
              <Legend />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Sales Details">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b dark:border-gray-700">
                        <th className="py-2">Date</th>
                        <th className="py-2">Items</th>
                        <th className="py-2 text-right">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredSales.map(sale => (
                        <tr key={sale.id} className="border-b dark:border-gray-700">
                            <td className="py-2 text-sm">{new Date(sale.date).toLocaleDateString()}</td>
                            <td className="py-2 text-sm">{sale.items.length}</td>
                            <td className="py-2 text-right font-semibold">₹{sale.total.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </Card>

    </div>
  );
};

export default ReportsPage;
