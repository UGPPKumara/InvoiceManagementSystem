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
        } catch (err) {
            console.error("Failed to load clients");
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/clients', form);
            setForm({ name: '', email: '', address: '', phone: '' });
            loadClients();
        } catch (err) {
            alert("Failed to add client");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Client Management</h1>
            
            {/* Add Client Form */}
            <form onSubmit={handleAdd} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-2 gap-4">
                <input className="border p-2 rounded" placeholder="Client Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                <input className="border p-2 rounded" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                <input className="border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                <input className="border p-2 rounded" placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                <button className="bg-blue-600 text-white py-2 rounded col-span-2 hover:bg-blue-700">Add Client</button>
            </form>

            {/* Client List */}
            <div className="bg-white rounded shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {clients.map(c => (
                            <tr key={c.id}>
                                <td className="px-6 py-4">{c.name}</td>
                                <td className="px-6 py-4">{c.email}</td>
                                <td className="px-6 py-4">{c.phone}</td>
                            </tr>
                        ))}
                        {clients.length === 0 && <tr><td colSpan="3" className="px-6 py-4 text-gray-500">No clients found.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default ManageClients;