
import React, { useContext } from 'react';
import Card from '../components/Card';
import { AppContext } from '../context/AppContext';
import { Product } from '../types';

const StockPage: React.FC = () => {
    const { products, setActiveModal, setEditingProduct } = useContext(AppContext);

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setActiveModal('add-product');
    };

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Stock Inventory</h2>
            <Card>
                <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b dark:border-gray-700">
                            <th className="p-2">Product</th>
                            <th className="p-2 text-center">Stock</th>
                            <th className="p-2 text-right">Price</th>
                            <th className="p-2 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} className="border-b dark:border-gray-700">
                                <td className="p-2 font-medium">{product.name}</td>
                                <td className={`p-2 text-center font-bold ${product.stock < 10 ? 'text-red-500' : ''}`}>{product.stock}</td>
                                <td className="p-2 text-right">₹{product.price.toFixed(2)}</td>
                                <td className="p-2 text-right">
                                    <button onClick={() => handleEdit(product)} className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-semibold">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            </Card>
        </div>
    );
};

export default StockPage;
