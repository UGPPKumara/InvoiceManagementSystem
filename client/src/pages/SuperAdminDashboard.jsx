import React, { useState, useEffect } from 'react';
import api from '../api'; // Import the helper we just made
import { useNavigate } from 'react-router-dom';

const SuperAdminDashboard = () => {
    const navigate = useNavigate();
    const [companies, setCompanies] = useState([]);
    const [formData, setFormData] = useState({
        companyName: '',
        companyEmail: '',
        adminName: '',
        adminEmail: '',
        adminPassword: ''
    });

    // Fetch Companies on Load
    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            const res = await api.get('/companies');
            setCompanies(res.data);
        } catch (err) {
            console.error("Failed to fetch data");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/companies/create', formData);
            alert('Company Created Successfully!');
            fetchCompanies(); // Refresh list
            setFormData({ companyName: '', companyEmail: '', adminName: '', adminEmail: '', adminPassword: '' });
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating company');
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar - Matching your blue design */}
            <div className="w-64 bg-blue-700 text-white flex flex-col">
                <div className="p-6 text-2xl font-bold">Super Admin</div>
                <nav className="flex-1 px-4 space-y-2">
                    <a href="#" className="block py-2.5 px-4 rounded bg-blue-800">Dashboard</a>
                    <a href="#" className="block py-2.5 px-4 rounded hover:bg-blue-600">Settings</a>
                </nav>
                <button onClick={handleLogout} className="p-4 bg-red-600 hover:bg-red-700 text-center">
                    Logout
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-10 overflow-y-auto">
                <h1 className="text-3xl font-bold mb-8">Manage Companies</h1>

                {/* Add Company Form */}
                <div className="bg-white p-6 rounded shadow-md mb-8">
                    <h2 className="text-xl font-semibold mb-4">Add New Company (Tenant)</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Company Name" className="border p-2 rounded" 
                            value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} required />
                        
                        <input type="email" placeholder="Company Email (Contact)" className="border p-2 rounded" 
                            value={formData.companyEmail} onChange={e => setFormData({...formData, companyEmail: e.target.value})} required />
                        
                        <input type="text" placeholder="Admin Name" className="border p-2 rounded" 
                            value={formData.adminName} onChange={e => setFormData({...formData, adminName: e.target.value})} required />
                        
                        <input type="email" placeholder="Admin Login Email" className="border p-2 rounded" 
                            value={formData.adminEmail} onChange={e => setFormData({...formData, adminEmail: e.target.value})} required />
                        
                        <input type="password" placeholder="Admin Login Password" className="border p-2 rounded" 
                            value={formData.adminPassword} onChange={e => setFormData({...formData, adminPassword: e.target.value})} required />
                        
                        <button type="submit" className="bg-green-600 text-white p-2 rounded md:col-span-2 hover:bg-green-700">
                            Create Company
                        </button>
                    </form>
                </div>

                {/* Company List Table */}
                <div className="bg-white rounded shadow-md overflow-hidden">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {companies.map((company) => (
                                <tr key={company.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{company.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{company.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{company.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            Active
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminDashboard;