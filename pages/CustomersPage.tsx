
import React, { useState, useContext } from 'react';
import Card from '../components/Card';
import { AppContext } from '../context/AppContext';
import { Customer, CustomerTransaction, PaymentMethod } from '../types';
import ChevronLeftIcon from '../components/icons/ChevronLeftIcon';
import PlusIcon from '../components/icons/PlusIcon';


const CustomerLedger: React.FC<{ customer: Customer; onBack: () => void }> = ({ customer, onBack }) => {
    const { sales, payments, getCustomerBalance } = useContext(AppContext);

    const transactions = [
        ...sales.filter(s => s.customerId === customer.id && s.paymentMethod === PaymentMethod.Credit),
        ...payments.filter(p => p.customerId === customer.id)
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    let balance = getCustomerBalance(customer.id);

    return (
        <div>
            <button onClick={onBack} className="flex items-center mb-4 text-primary-600 dark:text-primary-400 font-semibold">
                <ChevronLeftIcon className="w-5 h-5 mr-1" />
                Back to Customers
            </button>
            <Card title={`Ledger for ${customer.name}`}>
                <div className="text-right mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400">Current Balance</p>
                    <p className={`text-2xl font-bold ${balance > 0 ? 'text-red-500' : 'text-green-500'}`}>₹{balance.toFixed(2)}</p>
                </div>
                <ul className="space-y-3">
                    {transactions.map(tx => {
                        const isSale = tx.type === 'sale';
                        return (
                            <li key={tx.id} className="p-2 bg-gray-50 dark:bg-gray-700 rounded-md">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{isSale ? 'Sale' : 'Payment Received'}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(tx.date).toLocaleDateString()}</p>
                                    </div>
                                    <p className={`font-bold ${isSale ? 'text-red-500' : 'text-green-500'}`}>
                                        {isSale ? `+ ₹${tx.total.toFixed(2)}` : `- ₹${tx.amount.toFixed(2)}`}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </Card>
        </div>
    );
};

const CustomersPage: React.FC = () => {
    const { customers, getCustomerBalance, setActiveModal } = useContext(AppContext);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

    if (selectedCustomer) {
        return <CustomerLedger customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />;
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Customers</h2>
                <button 
                    onClick={() => setActiveModal('add-customer')}
                    className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md shadow-sm hover:bg-primary-700"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Add Customer
                </button>
            </div>
            <Card>
                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                    {customers.map(customer => {
                        const balance = getCustomerBalance(customer.id);
                        return (
                            <li key={customer.id} onClick={() => setSelectedCustomer(customer)} className="py-3 flex justify-between items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 px-2">
                                <div>
                                    <p className="font-semibold">{customer.name}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{customer.phone}</p>
                                </div>
                                {balance > 0 && (
                                    <span className="text-sm font-bold text-red-500 bg-red-100 dark:bg-red-900/50 px-2 py-1 rounded-full">
                                        Due: ₹{balance.toFixed(2)}
                                    </span>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </Card>
        </div>
    );
};

export default CustomersPage;
