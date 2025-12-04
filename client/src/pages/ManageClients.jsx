import React, { useState, useEffect } from 'react';
import api from '../api';

const ManageClients = () => {
    const [clients, setClients] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', address: '', phone: '' });

    useEffect(() => { loadClients(); }, []);

    const loadClients = async () => {
        try {
            const res = await api.get('/clients');
            setClients(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/clients', form);
            setForm({ name: '', email: '', address: '', phone: '' });
            loadClients();
        } catch (err) { alert('Error adding client'); }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Clients</h1>

            {/* Add Client Form */}
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="border p-2 rounded" placeholder="Client Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                <input className="border p-2 rounded" type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                <input className="border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                <input className="border p-2 rounded" placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 md:col-span-2">
                    + Add Client
                </button>
            </form>

            {/* Client List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {clients.map(client => (
                            <tr key={client.id}>
                                <td className="px-6 py-4 text-gray-900 font-medium">{client.name}</td>
                                <td className="px-6 py-4 text-gray-500">{client.email}</td>
                                <td className="px-6 py-4 text-gray-500">{client.phone}</td>
                            </tr>
                        ))}
                        {clients.length === 0 && <tr><td colSpan="3" className="p-4 text-center text-gray-400">No clients found.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageClients;