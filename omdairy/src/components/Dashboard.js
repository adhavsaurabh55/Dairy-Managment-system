import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Card, Row, Col, Container } from 'react-bootstrap';
import { FaBox, FaWarehouse, FaShoppingCart, FaGlassWhiskey, FaSeedling, FaUsers, FaChartLine, FaBell, FaUser, FaFileInvoice, FaInfoCircle } from 'react-icons/fa';

export default function Dashboard() {
  const navigate = useNavigate();

  const [metrics, setMetrics] = useState([
    { title: "Products", value: 0, icon: "📦", color: "primary", route: "/products" },
    { title: "Inventory", value: 0, icon: "🏭", color: "success", route: "/inventory" },
    { title: "Sales", value: 0, icon: "💰", color: "info", route: "/sales" },
    { title: "Milk Collection", value: 0, icon: "🥛", color: "warning", route: "/milkcollection" },
    { title: "Cattle Feeds", value: 0, icon: "🌾", color: "secondary", route: "/cattlefeeds" },
    { title: "Customers", value: 0, icon: "👥", color: "danger", route: "/customers" },
    { title: "Advance", value: 0, icon: "💵", color: "dark", route: "/advance" },
    { title: "Invoice", value: 0, icon: "📄", color: "info", route: "/invoice" },
    { title: "Herds Info", value: 0, icon: "🐄", color: "success", route: "/herdsinfo" },
  ]);

  const [summary, setSummary] = useState({
    totalRevenue: 0,
    outstanding: 0,
    recentActivities: []
  });

  useEffect(() => {
    // Fetch dashboard data
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, inventoryRes, salesRes, milkRes, feedsRes, customersRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/inventory'),
        fetch('/api/sales'),
        fetch('/api/milkcollection'),
        fetch('/api/cattlefeeds'),
        fetch('/api/customers')
      ]);

      const products = await productsRes.json();
      const inventory = await inventoryRes.json();
      const sales = await salesRes.json();
      const milk = await milkRes.json();
      const feeds = await feedsRes.json();
      const customers = await customersRes.json();

      setMetrics([
        { title: "Products", value: products.length, icon: "📦", color: "primary", route: "/products" },
        { title: "Inventory", value: inventory.length, icon: "🏭", color: "success", route: "/inventory" },
        { title: "Sales", value: sales.length, icon: "💰", color: "info", route: "/sales" },
        { title: "Milk Collection", value: milk.length, icon: "🥛", color: "warning", route: "/milkcollection" },
        { title: "Cattle Feeds", value: feeds.length, icon: "🌾", color: "secondary", route: "/cattlefeeds" },
        { title: "Customers", value: customers.length, icon: "👥", color: "danger", route: "/customers" },
        { title: "Advance", value: 0, icon: "💵", color: "dark", route: "/advance" },
        { title: "Invoice", value: 0, icon: "📄", color: "info", route: "/invoice" },
        { title: "Herds Info", value: 0, icon: "🐄", color: "success", route: "/herdsinfo" },
      ]);

      // Calculate summary data
      const totalRevenue = sales.reduce((sum, sale) => sum + (sale.totalAmount || 0), 0);
      const outstanding = customers.reduce((sum, customer) => sum + (customer.balance || 0), 0);

      setSummary({
        totalRevenue,
        outstanding,
        recentActivities: [
          "New sale added — Invoice #1253",
          "Milk collection updated from Farm A",
          "Inventory low: Cattle feeds"
        ]
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  return (
    <div className="dashboard-container min-vh-100 py-4" style={{background: 'linear-gradient(135deg, #F7FAFC 0%, #E2E8F0 100%)'}}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={10} xl={9}>
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold text-primary mb-2">OmDairy Dashboard</h1>
              <p className="text-muted fs-5">Welcome back! Here's your dairy management overview</p>
            </div>

            {/* Header with user info */}
            <Card className="mb-4 shadow-sm border-0" style={{background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)'}}>
              <Card.Body className="py-3">
                <Row className="align-items-center">
                  <Col>
                    <h2 className="h4 fw-semibold text-dark mb-0">Dashboard Overview</h2>
                  </Col>
                  <Col xs="auto">
                    <div className="d-flex align-items-center gap-3">
                      <FaBell className="text-muted fs-5" />
                      <div className="d-flex align-items-center gap-2">
                        <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white fw-semibold" style={{width: '40px', height: '40px'}}>
                          <FaUser />
                        </div>
                        <span className="fw-medium">Admin</span>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Metrics grid */}
            <Row className="g-4 mb-4">
              {metrics.map((metric, index) => (
                <Col key={index} md={6} lg={4}>
                  <Card
                    className="h-100 shadow-sm border-0 hover-lift cursor-pointer"
                    style={{background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)'}}
                    onClick={() => navigate(metric.route)}
                  >
                    <Card.Body className="d-flex align-items-center p-4">
                      <div className={`rounded-circle bg-${metric.color} bg-opacity-10 d-flex align-items-center justify-content-center me-3`} style={{width: '60px', height: '60px'}}>
                        <span className={`text-${metric.color} fs-4`}>{metric.icon}</span>
                      </div>
                      <div>
                        <div className="text-muted small fw-medium">{metric.title}</div>
                        <div className={`fs-3 fw-bold text-${metric.color}`}>{metric.value}</div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Summary and Activity */}
            <Row className="g-4">
              <Col lg={7}>
                <Card className="h-100 shadow-sm border-0" style={{background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)'}}>
                  <Card.Body className="p-4">
                    <h3 className="h5 fw-semibold text-dark mb-4 d-flex align-items-center">
                      <FaChartLine className="text-primary me-2" />
                      Financial Summary
                    </h3>
                    <Row className="align-items-center">
                      <Col md={8}>
                        <div className="mb-3">
                          <div className="fs-1 fw-bold text-primary">₹{summary.totalRevenue.toLocaleString()}</div>
                          <div className="text-muted">Total Revenue</div>
                        </div>
                        <div className="sparkline-container">
                          <Sparkline />
                        </div>
                      </Col>
                      <Col md={4}>
                        <div className="d-grid gap-3">
                          <div className="bg-light rounded p-3 border">
                            <div className="fs-5 fw-semibold text-success">₹{summary.totalRevenue.toLocaleString()}</div>
                            <div className="text-muted small">Revenue</div>
                          </div>
                          <div className="bg-light rounded p-3 border">
                            <div className="fs-5 fw-semibold text-warning">₹{summary.outstanding.toLocaleString()}</div>
                            <div className="text-muted small">Outstanding</div>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={5}>
                <Card className="h-100 shadow-sm border-0" style={{background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)'}}>
                  <Card.Body className="p-4">
                    <h3 className="h5 fw-semibold text-dark mb-4 d-flex align-items-center">
                      <FaBell className="text-primary me-2" />
                      Recent Activity
                    </h3>
                    <div className="activity-list">
                      {summary.recentActivities.map((activity, index) => (
                        <div key={index} className="d-flex align-items-start mb-3">
                          <div className="bg-primary bg-opacity-25 rounded-circle me-3 mt-1" style={{width: '8px', height: '8px'}}></div>
                          <div className="flex-grow-1">
                            <small className="text-muted">{activity}</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Footer */}
            <div className="text-center mt-5 text-muted">
              <small>© {new Date().getFullYear()} OmDairy Management System — Professional Dashboard</small>
            </div>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-2px);
          transition: transform 0.2s ease;
        }
        .sparkline-container {
          height: 60px;
          margin-top: 20px;
        }
        .activity-list {
          max-height: 200px;
          overflow-y: auto;
        }
      `}</style>
    </div>
  );
}

/* ------------------- Icons & small components -------------------- */

// Metric icons
function ProductIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="3" y="7" width="18" height="10" rx="2" strokeWidth="1.5" />
      <path d="M7 7v-2h10v2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InventoryIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 7h18v10H3z" strokeWidth="1.5" />
      <path d="M12 3v18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SalesIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.5" cy="19.5" r="1.5" />
      <circle cx="17.5" cy="19.5" r="1.5" />
    </svg>
  );
}

function MilkIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 3C8 6 6 9 6 12a6 6 0 0 0 12 0c0-3-2-6-6-9z" strokeWidth="1.4" />
    </svg>
  );
}

function FeedIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M4 20c4-4 7-4 12-2" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 6c2 2 3 3 6 0" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function CustomersIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M16 11a4 4 0 1 0-8 0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 20a8 8 0 0 1 20 0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sparkline() {
  // Simple inline SVG sparkline that resembles the screenshot curve
  return (
    <svg viewBox="0 0 120 40" className="w-100" style={{height: '80px'}}>
      <defs>
        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0d6efd" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 24 C 15 20, 30 14, 45 16 C60 18, 75 8, 90 12 C105 16, 120 6, 140 2" fill="none" stroke="#0d6efd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="scale(0.85,1) translate(0,0)" />
      <path d="M0 24 C 15 20, 30 14, 45 16 C60 18, 75 8, 90 12 C105 16, 120 6, 140 2" fill="url(#g1)" opacity="0.6" transform="scale(0.85,1) translate(0,0)" />
    </svg>
  );
}
