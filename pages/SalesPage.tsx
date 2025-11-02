
import React, { useContext } from 'react';
import Card from '../components/Card';
import { AppContext } from '../context/AppContext';

const SalesPage: React.FC = () => {
    const { sales, customers, products } = useContext(AppContext);
    
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Sales</h2>
            <Card title="Recent Sales">
                {sales.length > 0 ? (
                <ul className="space-y-2">
                    {sales.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10).map(sale => (
                    <li key={sale.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                        <div className="flex justify-between items-center">
                            <span className="font-semibold">{customers.find(c => c.id === sale.customerId)?.name || 'Walk-in'}</span>
                            <span className="font-bold text-lg">₹{sale.total.toFixed(2)}</span>
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            <span>{new Date(sale.date).toLocaleString()}</span> - <span>{sale.paymentMethod}</span>
                        </div>
                        <ul className="mt-2 text-sm">
                            {sale.items.map(item => {
                                const product = products.find(p => p.id === item.productId);
                                return <li key={item.productId}>- {item.quantity} x {product?.name || 'Unknown'}</li>
                            })}
                        </ul>
                    </li>
                    ))}
                </ul>
                ) : (
                <p className="text-gray-500 dark:text-gray-400">No sales recorded yet.</p>
                )}
            </Card>
        </div>
    );
};

export default SalesPage;
