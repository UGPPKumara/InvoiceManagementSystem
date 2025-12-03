import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import ManagePackages from './pages/ManagePackages';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Super Admin */}
        <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
        
        {/* Company User Dashboard (Nested Routes) */}
        <Route path="/dashboard" element={<CompanyDashboard />}>
            <Route index element={
                <div className="text-center mt-20 text-gray-500">
                    <h2 className="text-2xl">Select an option from the sidebar</h2>
                </div>
            } />
            <Route path="packages" element={<ManagePackages />} />
            <Route path="invoices" element={<h2>Invoice Generator Coming Soon</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;