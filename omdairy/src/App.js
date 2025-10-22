import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaSignOutAlt, FaBox, FaWarehouse, FaShoppingCart, FaUsers, FaTint, FaLeaf, FaMoneyBillWave, FaFileInvoiceDollar, FaHorse } from 'react-icons/fa';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Inventory from './components/Inventory';
import Sales from './components/Sales';
import Customers from './components/Customers';
import Login from './components/Login';
import Header from './components/Header';
import Footer from './components/Footer';
import MilkCollection from './components/MilkCollection';
import CattleFeeds from './components/CattleFeeds';
import Advance from './components/Advance';
import Invoice from './components/Invoice';
import HerdsInfo from './components/HerdsInfo';
import { AuthProvider, AuthContext } from './AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { useNavigate } from 'react-router-dom';

function Home() {
  return <Dashboard />;
}

function About() {
  return (
    <div className="container mt-5">
      <h1>About OmDairy <FaInfoCircle /></h1>
      <p>OmDairy is committed to providing high-quality dairy products sourced from local farms.</p>
    </div>
  );
}

function AppContent() {
  const { isAuthenticated, logout } = React.useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // If not authenticated and not on login page, redirect to login
  if (!isAuthenticated && location.pathname !== '/login') {
    return <Login />;
  }

  // If authenticated and on login page, redirect to dashboard
  if (isAuthenticated && location.pathname === '/login') {
    navigate('/');
    return null;
  }

  return (
    <>
      {isAuthenticated && <Header />}
      <div className="d-flex">
        {isAuthenticated && (
          <div className="sidebar">
            <div className="p-3">
              <h4>🐮 OmDairy</h4>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <NavLink to="/" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Dashboard"><FaHome /> Dashboard</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/products" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Products"><FaBox /> Products</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/inventory" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Inventory"><FaWarehouse /> Inventory</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/sales" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Sales"><FaShoppingCart /> Sales</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/customers" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Customers"><FaUsers /> Customers</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/milk-collection" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Milk Collection"><FaTint /> Milk Collection</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/cattle-feeds" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Cattle Feeds"><FaLeaf /> Cattle Feeds</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/advance" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Advance"><FaMoneyBillWave /> Advance</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/invoice" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Invoice"><FaFileInvoiceDollar /> Invoice</NavLink>
                </li>
                <li className="mb-2">
                  <NavLink to="/herds-info" className="text-decoration-none" data-bs-toggle="tooltip" data-bs-placement="right" title="Herds Info"><FaHorse /> Herds Info</NavLink>
                </li>
                <li className="mb-2">
                  <button onClick={handleLogout} className="btn btn-link text-decoration-none p-0"><FaSignOutAlt /> Logout</button>
                </li>
              </ul>
            </div>
          </div>
        )}
        <div className={isAuthenticated ? "main-content" : ""}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
            <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
            <Route path="/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
            <Route path="/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
            <Route path="/milk-collection" element={<ProtectedRoute><MilkCollection /></ProtectedRoute>} />
            <Route path="/cattle-feeds" element={<ProtectedRoute><CattleFeeds /></ProtectedRoute>} />
            <Route path="/advance" element={<ProtectedRoute><Advance /></ProtectedRoute>} />
            <Route path="/invoice" element={<ProtectedRoute><Invoice /></ProtectedRoute>} />
            <Route path="/herds-info" element={<ProtectedRoute><HerdsInfo /></ProtectedRoute>} />
            <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
          </Routes>
          {isAuthenticated && <Footer />}
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
