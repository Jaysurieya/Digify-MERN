import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Applications from './pages/los/Applications';
import ApplicationDetail from './pages/los/ApplicationDetail';
import Customers from './pages/los/Customers';
import CustomerDetail from './pages/los/CustomerDetail';
import Intermediaries from './pages/los/Intermediaries';
import Tasks from './pages/los/Tasks';
import Communications from './pages/los/Communications';
import Documents from './pages/los/Documents';
import Products from './pages/los/Products';
import Templates from './pages/los/Templates';
import Strategies from './pages/decision/Strategies';
import StrategyDetail from './pages/decision/StrategyDetail';
import Variables from './pages/decision/Variables';
import Processing from './pages/decision/Processing';
import MLModels from './pages/ml/MLModels';
import Simulations from './pages/simulation/Simulations';
import Optimization from './pages/optimization/Optimization';
import OCRTemplates from './pages/ocr/OCRTemplates';
import CompanySettings from './pages/settings/CompanySettings';
import AccountSettings from './pages/settings/AccountSettings';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Dashboard Routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/los" replace />} />
          <Route path="/los" element={<Dashboard />} />

          {/* LOS Routes */}
          <Route path="/los/applications" element={<Applications />} />
          <Route path="/los/applications/:id" element={<ApplicationDetail />} />
          <Route path="/los/customers" element={<Customers />} />
          <Route path="/los/customers/:type/:id" element={<CustomerDetail />} />
          <Route path="/los/intermediaries" element={<Intermediaries />} />
          <Route path="/los/tasks" element={<Tasks />} />
          <Route path="/los/communications" element={<Communications />} />
          <Route path="/los/docs" element={<Documents />} />
          <Route path="/los/products" element={<Products />} />
          <Route path="/los/templates" element={<Templates />} />

          {/* Decision Engine Routes */}
          <Route path="/decision/strategies" element={<Strategies />} />
          <Route path="/decision/strategies/:id" element={<StrategyDetail />} />
          <Route path="/decision/variables" element={<Variables />} />
          <Route path="/decision/processing" element={<Processing />} />

          {/* ML Routes */}
          <Route path="/ml/models" element={<MLModels />} />

          {/* Simulation Routes */}
          <Route path="/simulation" element={<Simulations />} />

          {/* Optimization Routes */}
          <Route path="/optimization" element={<Optimization />} />

          {/* OCR Routes */}
          <Route path="/ocr/templates" element={<OCRTemplates />} />

          {/* Settings */}
          <Route path="/settings/company" element={<CompanySettings />} />
          <Route path="/settings/account" element={<AccountSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
