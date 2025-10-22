import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ product: '', quantity: '', unit: '' });

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/inventory')
    .then(res => res.json())
    .then(data => setInventory(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ product: '', quantity: '', unit: '' });
    setEditingItem(null);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setFormData({ product: item.product, quantity: item.quantity, unit: item.unit });
    setEditingItem(item);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this inventory item?')) {
      fetch(`/api/inventory/${id}`, { method: 'DELETE' })
        .then(() => {
          setInventory(inventory.filter(i => i._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingItem ? 'PUT' : 'POST';
    const url = editingItem ? `/api/inventory/${editingItem._id}` : '/api/inventory';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newItem => {
        if (editingItem) {
          setInventory(inventory.map(i => i._id === editingItem._id ? newItem : i));
        } else {
          setInventory([...inventory, newItem]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Inventory</h2>
        {role === 'admin' && <Button variant="primary" onClick={handleAdd}>Add Inventory</Button>}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Unit</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, index) => (
              <tr key={item._id || index}>
                <td>{index + 1}</td>
                <td>{item.product}</td>
                <td>{item.quantity}</td>
                <td>{item.unit}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(item)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(item._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingItem ? 'Edit Inventory' : 'Add Inventory'}</Modal.Title>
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
            <Form.Group controlId="formUnit">
              <Form.Label>Unit</Form.Label>
              <Form.Control
                type="text"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              {editingItem ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Inventory;
