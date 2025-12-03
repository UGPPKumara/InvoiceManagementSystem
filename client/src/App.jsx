import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import ManagePackages from './pages/ManagePackages';
// New Imports
import ManageClients from './pages/ManageClients';
import InvoiceGenerator from './pages/InvoiceGenerator';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />

        <Route path="/dashboard" element={<CompanyDashboard />}>
            <Route index element={<div className="text-gray-500 p-4">Select an option from the sidebar.</div>} />
            <Route path="packages" element={<ManagePackages />} />
            {/* New Routes */}
            <Route path="clients" element={<ManageClients />} />
            <Route path="invoices" element={<InvoiceGenerator />} />
            <Route path="quotation" element={<h2>Quotation Generator Coming Soon</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;