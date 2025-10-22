import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const MilkCollection = () => {
  const [collections, setCollections] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [formData, setFormData] = useState({ date: '', farmer: '', quantity: '', fat: '', snf: '' });

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/milkcollection')
    .then(res => res.json())
    .then(data => setCollections(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ date: '', farmer: '', quantity: '', fat: '', snf: '' });
    setEditingCollection(null);
    setShowModal(true);
  };

  const handleEdit = (collection) => {
    setFormData({ date: collection.date, farmer: collection.farmer, quantity: collection.quantity, fat: collection.fat, snf: collection.snf });
    setEditingCollection(collection);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this milk collection?')) {
      fetch(`/api/milkcollection/${id}`, { method: 'DELETE' })
        .then(() => {
          setCollections(collections.filter(c => c._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingCollection ? 'PUT' : 'POST';
    const url = editingCollection ? `/api/milkcollection/${editingCollection._id}` : '/api/milkcollection';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newCollection => {
        if (editingCollection) {
          setCollections(collections.map(c => c._id === editingCollection._id ? newCollection : c));
        } else {
          setCollections([...collections, newCollection]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Milk Collection</h2>
        {role === 'admin' && <Button variant="primary" onClick={handleAdd}>Add New Collection</Button>}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Farmer</th>
              <th>Quantity</th>
              <th>Fat</th>
              <th>SNF</th>
              <th>Rate/Liter</th>
              <th>Total Amount</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {collections.map((collection, index) => (
              <tr key={collection._id || index}>
                <td>{index + 1}</td>
                <td>{collection.date}</td>
                <td>{collection.farmer}</td>
                <td>{collection.quantity}L</td>
                <td>{collection.fat}%</td>
                <td>{collection.snf}%</td>
                <td>₹{collection.ratePerLiter}</td>
                <td>₹{collection.totalAmount}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(collection)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(collection._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingCollection ? 'Edit Milk Collection' : 'Add Milk Collection'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formDate">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formFarmer">
              <Form.Label>Farmer</Form.Label>
              <Form.Control
                type="text"
                value={formData.farmer}
                onChange={(e) => setFormData({ ...formData, farmer: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formQuantity">
              <Form.Label>Quantity (L)</Form.Label>
              <Form.Control
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formFat">
              <Form.Label>Fat (%)</Form.Label>
              <Form.Control
                type="number"
                step="0.1"
                value={formData.fat}
                onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formSnf">
              <Form.Label>SNF (%)</Form.Label>
              <Form.Control
                type="number"
                step="0.1"
                value={formData.snf}
                onChange={(e) => setFormData({ ...formData, snf: e.target.value })}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              {editingCollection ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default MilkCollection;
