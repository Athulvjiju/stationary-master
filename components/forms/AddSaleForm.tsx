
import React, { useState, useContext, useMemo } from 'react';
import { AppContext } from '../../context/AppContext';
import { PaymentMethod, SaleItem, Customer } from '../../types';
import XIcon from '../icons/XIcon';

const AddSaleForm: React.FC = () => {
    const { customers, products, addSale } = useContext(AppContext);
    const [customerId, setCustomerId] = useState<string | null>(null);
    const [items, setItems] = useState<SaleItem[]>([]);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.Cash);

    const handleAddItem = (productId: string) => {
        if (!productId) return;
        const existingItem = items.find(i => i.productId === productId);
        const product = products.find(p => p.id === productId);
        if (!product) return;

        if (existingItem) {
            setItems(items.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i));
        } else {
            setItems([...items, { productId, quantity: 1, price: product.price }]);
        }
    };
    
    const handleRemoveItem = (productId: string) => {
        setItems(items.filter(i => i.productId !== productId));
    };

    const handleQuantityChange = (productId: string, quantity: number) => {
        if (quantity < 1) return;
        setItems(items.map(i => i.productId === productId ? { ...i, quantity } : i));
    };

    const total = useMemo(() => {
        return items.reduce((sum, item) => {
            const product = products.find(p => p.id === item.productId);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);
    }, [items, products]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (items.length === 0) {
            alert("Please add at least one item.");
            return;
        }
        if (paymentMethod === PaymentMethod.Credit && !customerId) {
            alert("Please select a customer for credit sales.");
            return;
        }

        addSale({ customerId, items, total, paymentMethod });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Customer</label>
                <select onChange={(e) => setCustomerId(e.target.value || null)} value={customerId || ''} className="mt-1 block w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500">
                    <option value="">Walk-in</option>
                    {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Add Product</label>
                <select onChange={(e) => handleAddItem(e.target.value)} value="" className="mt-1 block w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500">
                    <option value="" disabled>Select a product</option>
                    {products.map(p => <option key={p.id} value={p.id}>{p.name} - ₹{p.price}</option>)}
                </select>
            </div>

            <div className="space-y-2">
                {items.map(item => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;
                    return (
                        <div key={item.productId} className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-700 rounded-md">
                            <div>
                                <p className="font-semibold">{product.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">₹{product.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input type="number" value={item.quantity} onChange={e => handleQuantityChange(item.productId, parseInt(e.target.value))} className="w-16 p-1 text-center bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md" />
                                <button type="button" onClick={() => handleRemoveItem(item.productId)} className="p-1 text-red-500 hover:text-red-700"><XIcon className="w-5 h-5"/></button>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            {items.length > 0 && (
                <div className="text-xl font-bold text-right">
                    Total: ₹{total.toFixed(2)}
                </div>
            )}

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Payment Method</label>
                <div className="mt-2 flex space-x-4">
                    {Object.values(PaymentMethod).map(method => (
                        <label key={method} className="flex items-center">
                            <input type="radio" name="paymentMethod" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300" />
                            <span className="ml-2 text-gray-700 dark:text-gray-300">{method}</span>
                        </label>
                    ))}
                </div>
            </div>

            <button type="submit" className="w-full bg-primary-600 text-white py-2 px-4 rounded-md shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                Record Sale
            </button>
        </form>
    );
}

export default AddSaleForm;
