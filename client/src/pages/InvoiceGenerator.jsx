import React, { useState, useEffect } from 'react';
import api from '../api';

const InvoiceGenerator = () => {
    const [clients, setClients] = useState([]);
    const [packages, setPackages] = useState([]);
    const [selectedClient, setSelectedClient] = useState('');
    const [cart, setCart] = useState([]); // Items to invoice

    useEffect(() => {
        api.get('/clients').then(res => setClients(res.data));
        api.get('/packages').then(res => setPackages(res.data));
    }, []);

    const addToInvoice = (pkg) => {
        setCart([...cart, { description: pkg.packageName, price: pkg.price, quantity: 1 }]);
    };

    const handleCreateInvoice = async () => {
        if(!selectedClient || cart.length === 0) return alert("Select Client and Items");
        try {
            await api.post('/invoices', {
                clientId: selectedClient,
                items: cart,
                dueDate: new Date().toISOString().split('T')[0]
            });
            alert("Invoice Created Successfully!");
            setCart([]);
        } catch (err) {
            alert("Failed to create invoice");
        }
    };

    return (
        <div className="flex gap-6 h-full">
            {/* Left: Selection Panel */}
            <div className="w-1/2 space-y-6">
                
                {/* 1. Select Client */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-2">1. Select Client</h3>
                    <select className="w-full border p-2 rounded" onChange={e => setSelectedClient(e.target.value)}>
                        <option value="">-- Choose Client --</option>
                        {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>

                {/* 2. Select Packages */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-2">2. Add Packages to Invoice</h3>
                    <div className="space-y-2">
                        {packages.map(pkg => (
                            <div key={pkg.id} className="flex justify-between items-center border-b pb-2">
                                <div>
                                    <div className="font-medium">{pkg.packageName}</div>
                                    <div className="text-sm text-gray-500">${pkg.price}</div>
                                </div>
                                <button onClick={() => addToInvoice(pkg)} className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">+ Add</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right: Invoice Preview */}
            <div className="w-1/2 bg-white p-8 rounded shadow border border-gray-200 flex flex-col">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-right">INVOICE</h2>
                
                <div className="mb-8">
                    <div className="text-gray-500 text-sm">Bill To:</div>
                    <div className="font-bold text-lg">
                        {clients.find(c => c.id == selectedClient)?.name || 'Select a Client'}
                    </div>
                </div>

                <table className="w-full mb-8">
                    <thead>
                        <tr className="border-b-2 border-black">
                            <th className="text-left py-2">Description</th>
                            <th className="text-right py-2">Qty</th>
                            <th className="text-right py-2">Price</th>
                            <th className="text-right py-2">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item, index) => (
                            <tr key={index} className="border-b">
                                <td className="py-2">{item.description}</td>
                                <td className="py-2 text-right">{item.quantity}</td>
                                <td className="py-2 text-right">${item.price}</td>
                                <td className="py-2 text-right">${item.price * item.quantity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="mt-auto text-right text-2xl font-bold">
                    Total: ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
                </div>

                <button onClick={handleCreateInvoice} className="mt-6 w-full bg-blue-700 text-white py-3 rounded font-bold hover:bg-blue-800">
                    Generate Invoice
                </button>
            </div>
        </div>
    );
};

export default InvoiceGenerator;