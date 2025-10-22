import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const Advance = () => {
  const [advances, setAdvances] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingAdvance, setEditingAdvance] = useState(null);
  const [formData, setFormData] = useState({ farmer: '', amount: '', date: '', status: '' });

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/advance')
    .then(res => res.json())
    .then(data => setAdvances(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ farmer: '', amount: '', date: '', status: '' });
    setEditingAdvance(null);
    setShowModal(true);
  };

  const handleEdit = (advance) => {
    setFormData({ farmer: advance.farmer, amount: advance.amount, date: advance.date, status: advance.status });
    setEditingAdvance(advance);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this advance?')) {
      fetch(`/api/advance/${id}`, { method: 'DELETE' })
        .then(() => {
          setAdvances(advances.filter(a => a._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingAdvance ? 'PUT' : 'POST';
    const url = editingAdvance ? `/api/advance/${editingAdvance._id}` : '/api/advance';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newAdvance => {
        if (editingAdvance) {
          setAdvances(advances.map(a => a._id === editingAdvance._id ? newAdvance : a));
        } else {
          setAdvances([...advances, newAdvance]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Advances</h2>
        {role === 'admin' && <Button variant="primary" onClick={handleAdd}>Add New Advance</Button>}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Farmer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {advances.map((advance, index) => (
              <tr key={advance._id || index}>
                <td>{index + 1}</td>
                <td>{advance.farmer}</td>
                <td>₹{advance.amount}</td>
                <td>{advance.date}</td>
                <td>{advance.status}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(advance)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(advance._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingAdvance ? 'Edit Advance' : 'Add Advance'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formFarmer">
              <Form.Label>Farmer</Form.Label>
              <Form.Control
                type="text"
                value={formData.farmer}
                onChange={(e) => setFormData({ ...formData, farmer: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formAmount">
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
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
            <Form.Group controlId="formStatus">
              <Form.Label>Status</Form.Label>
              <Form.Control
                type="text"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              {editingAdvance ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Advance;
