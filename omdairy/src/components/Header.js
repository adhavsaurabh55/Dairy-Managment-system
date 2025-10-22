import React, { useState } from 'react';
import { Navbar, Nav, NavDropdown, Badge } from 'react-bootstrap';
import { FaUser, FaSignOutAlt, FaCog, FaBell, FaMoon, FaSun } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('loggedIn');
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  const role = localStorage.getItem('role') || 'User';

  return (
    <Navbar expand="lg" className="navbar" style={{ height: '60px' }}>
      <Navbar.Brand href="#" className="d-flex align-items-center">
        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '40px', height: '40px' }}>
          <span className="fw-bold">🐮</span>
        </div>
        <span className="fw-bold">OmDairy</span>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
        <Nav className="align-items-center">
          <Nav.Link onClick={toggleDarkMode} className="me-3">
            {darkMode ? <FaSun /> : <FaMoon />}
          </Nav.Link>
          <Nav.Link className="me-3 position-relative">
            <FaBell />
            <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle badge rounded-pill">
              3
            </Badge>
          </Nav.Link>
          <NavDropdown title={<><FaUser /> {role.charAt(0).toUpperCase() + role.slice(1)}</>} id="basic-nav-dropdown" align="end">
            <NavDropdown.Item href="#"><FaCog /> Settings</NavDropdown.Item>
            <NavDropdown.Item href="#">Profile</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item onClick={handleLogout}><FaSignOutAlt /> Logout</NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default Header;
