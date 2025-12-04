import React, { useState, useEffect } from 'react';
import api from '../api';

const InvoiceGenerator = () => {
    const [clients, setClients] = useState([]);
    const [packages, setPackages] = useState([]);
    const [selectedClient, setSelectedClient] = useState('');
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const cRes = await api.get('/clients');
            const pRes = await api.get('/packages');
            setClients(cRes.data);
            setPackages(pRes.data);
        };
        fetchData();
    }, []);

    const addToInvoice = (pkg) => {
        setCart([...cart, { description: pkg.packageName, price: pkg.price, quantity: 1 }]);
    };

    const handleGenerate = async () => {
        if (!selectedClient || cart.length === 0) return alert('Please select a client and items');
        try {
            await api.post('/invoices', {
                clientId: selectedClient,
                items: cart,
                dueDate: new Date().toISOString().split('T')[0] // Today
            });
            alert('Invoice Generated Successfully!');
            setCart([]);
            setSelectedClient('');
        } catch (err) {
            alert('Failed to generate invoice');
        }
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-100px)]">
            {/* Left Column: Controls */}
            <div className="md:w-1/2 space-y-6 overflow-y-auto">
                
                {/* Client Selector */}
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="font-bold text-lg mb-4">1. Select Client</h3>
                    <select 
                        className="w-full border p-3 rounded bg-gray-50" 
                        value={selectedClient} 
                        onChange={(e) => setSelectedClient(e.target.value)}
                    >
                        <option value="">-- Choose a Client --</option>
                        {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>

                {/* Package List */}
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="font-bold text-lg mb-4">2. Add Services</h3>
                    <div className="space-y-2">
                        {packages.map(pkg => (
                            <div key={pkg.id} className="flex justify-between items-center p-3 border rounded hover:bg-gray-50">
                                <div>
                                    <div className="font-medium">{pkg.packageName}</div>
                                    <div className="text-sm text-gray-500">${pkg.price}</div>
                                </div>
                                <button 
                                    onClick={() => addToInvoice(pkg)}
                                    className="bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200 font-bold"
                                >
                                    + Add
                                </button>
                            </div>
                        ))}
                        {packages.length === 0 && <p className="text-gray-400 text-sm">No packages available. Go create some!</p>}
                    </div>
                </div>
            </div>

            {/* Right Column: Invoice Preview */}
            <div className="md:w-1/2 bg-white shadow-lg border rounded p-8 flex flex-col">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-800">INVOICE</h2>
                        <p className="text-gray-500 mt-1">#{Date.now()}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-gray-700">Bill To:</p>
                        <p className="text-xl text-blue-600">
                            {clients.find(c => c.id == selectedClient)?.name || '...'}
                        </p>
                    </div>
                </div>

                <table className="w-full mb-auto">
                    <thead>
                        <tr className="border-b-2 border-gray-800">
                            <th className="text-left py-2">Description</th>
                            <th className="text-right py-2 w-20">Price</th>
                            <th className="text-right py-2 w-20">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item, i) => (
                            <tr key={i} className="border-b border-gray-200">
                                <td className="py-3">{item.description}</td>
                                <td className="text-right py-3">${item.price}</td>
                                <td className="text-right py-3">${item.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="border-t-2 border-gray-800 pt-4 mt-4 flex justify-between items-center">
                    <span className="text-2xl font-bold text-gray-700">Total Due:</span>
                    <span className="text-3xl font-bold text-blue-600">${total.toFixed(2)}</span>
                </div>

                <button 
                    onClick={handleGenerate}
                    className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg text-lg font-bold shadow-md transition-colors"
                >
                    Generate Invoice
                </button>
            </div>
        </div>
    );
};

export default InvoiceGenerator;