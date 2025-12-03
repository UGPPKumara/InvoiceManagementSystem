import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';

const CompanyDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    // Get user safely
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;
    
    const [isServicesOpen, setIsServicesOpen] = useState(true);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path ? 'bg-blue-800' : 'hover:bg-blue-600';

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <div className="w-64 bg-[#1e40af] text-white flex flex-col shrink-0 transition-all duration-300">
                <div className="p-6 border-b border-blue-500 flex items-center gap-3">
                   <h1 className="text-xl font-bold">Dashboard</h1>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
                    <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-md ${isActive('/dashboard')}`}>
                        <span>🏠</span> Company Profile
                    </Link>

                    {/* Dropdown Menu */}
                    <div>
                        <button 
                            onClick={() => setIsServicesOpen(!isServicesOpen)}
                            className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-blue-600 text-left"
                        >
                            <div className="flex items-center gap-3">
                                <span>⚙️</span> Manage Services
                            </div>
                            <span>{isServicesOpen ? '▼' : '▶'}</span>
                        </button>

                        {isServicesOpen && (
                            <div className="ml-8 mt-1 space-y-1 border-l-2 border-blue-400 pl-2">
                                <Link to="/dashboard/packages" className="block px-4 py-2 text-sm text-blue-100 hover:text-white hover:bg-blue-600 rounded-md">
                                    📦 All Packages
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="pt-4 text-xs font-semibold text-blue-300 uppercase px-4">Document Generation</div>
                    
                    <Link to="/dashboard/invoices" className={`flex items-center gap-3 px-4 py-3 rounded-md ${isActive('/dashboard/invoices')}`}>
                        <span>📄</span> Generate Invoice
                    </Link>

                    <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-md ${isActive('/dashboard')}`}>
    <span>🏠</span> Company Profile
</Link>

{/* NEW CLIENTS LINK */}
<Link to="/dashboard/clients" className={`flex items-center gap-3 px-4 py-3 rounded-md ${isActive('/dashboard/clients')}`}>
    <span>👥</span> Manage Clients
</Link>

                </nav>

                <div className="p-4 border-t border-blue-500">
                    <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-md text-sm font-bold">
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto p-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">Welcome, {user?.name}</h2>
                </div>
                {/* This is where child routes (ManagePackages, etc.) will appear */}
                <Outlet /> 
            </div>
        </div>
    );
};

export default CompanyDashboard;