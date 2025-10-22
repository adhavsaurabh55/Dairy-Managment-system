import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingSale, setEditingSale] = useState(null);
  const [formData, setFormData] = useState({ product: '', quantity: '', total: '', date: '' });

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/sales')
    .then(res => res.json())
    .then(data => setSales(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ product: '', quantity: '', total: '', date: '' });
    setEditingSale(null);
    setShowModal(true);
  };

  const handleEdit = (sale) => {
    setFormData({ product: sale.product, quantity: sale.quantity, total: sale.total, date: sale.date });
    setEditingSale(sale);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this sale?')) {
      fetch(`/api/sales/${id}`, { method: 'DELETE' })
        .then(() => {
          setSales(sales.filter(s => s._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingSale ? 'PUT' : 'POST';
    const url = editingSale ? `/api/sales/${editingSale._id}` : '/api/sales';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newSale => {
        if (editingSale) {
          setSales(sales.map(s => s._id === editingSale._id ? newSale : s));
        } else {
          setSales([...sales, newSale]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Sales</h2>
        {role === 'admin' && <Button variant="primary" onClick={handleAdd}>Add Sale</Button>}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Date</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, index) => (
              <tr key={sale._id || index}>
                <td>{index + 1}</td>
                <td>{sale.product}</td>
                <td>{sale.quantity}</td>
                <td>₹{sale.total}</td>
                <td>{sale.date}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(sale)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(sale._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingSale ? 'Edit Sale' : 'Add Sale'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formProduct">
              <Form.Label>Product</Form.Label>
              <Form.Control
                type="text"
                value={formData.product}
                onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formQuantity">
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formTotal">
              <Form.Label>Total</Form.Label>
              <Form.Control
                type="number"
                value={formData.total}
                onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formDate">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              {editingSale ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Sales;
