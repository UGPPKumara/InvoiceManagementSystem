import React, { useState, useEffect } from 'react';
import api from '../api';

const ManagePackages = () => {
    const [packages, setPackages] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        category: 'WordPress',
        packageName: '',
        price: '',
        features: ''
    });

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        try {
            const res = await api.get('/packages');
            setPackages(res.data);
        } catch (err) {
            console.error("Error fetching packages");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/packages', formData);
            setShowModal(false);
            setFormData({ category: 'WordPress', packageName: '', price: '', features: '' });
            fetchPackages();
        } catch (err) {
            alert('Error adding package');
        }
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Delete this package?")) return;
        try {
            await api.delete(`/packages/${id}`);
            fetchPackages();
        } catch (err) {
            alert('Failed to delete');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-bold text-gray-800">Manage Service Packages</h1>
                <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    + Add Package
                </button>
            </div>

            <div className="bg-white rounded shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {packages.map((pkg) => (
                            <tr key={pkg.id}>
                                <td className="px-6 py-4 text-sm text-gray-900">{pkg.category}</td>
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{pkg.packageName}</td>
                                <td className="px-6 py-4 text-sm text-green-600 font-bold">${pkg.price}</td>
                                <td className="px-6 py-4 text-right text-sm">
                                    <button onClick={() => handleDelete(pkg.id)} className="text-red-600 hover:text-red-900">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h2 className="text-lg font-bold mb-4">Add New Package</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <select className="w-full border p-2 rounded" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                                <option value="WordPress">WordPress</option>
                                <option value="MobileApps">Mobile Apps</option>
                                <option value="Websites">Websites</option>
                                <option value="UIUX">UI/UX Design</option>
                            </select>
                            <input className="w-full border p-2 rounded" placeholder="Package Name" required value={formData.packageName} onChange={e => setFormData({...formData, packageName: e.target.value})} />
                            <input className="w-full border p-2 rounded" type="number" placeholder="Price" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                            <textarea className="w-full border p-2 rounded" placeholder="Features" value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} />
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManagePackages;