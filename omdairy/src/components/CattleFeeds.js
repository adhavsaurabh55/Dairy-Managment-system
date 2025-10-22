import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const CattleFeeds = () => {
  const [feeds, setFeeds] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingFeed, setEditingFeed] = useState(null);
  const [formData, setFormData] = useState({ type: '', quantity: '', supplier: '', date: '' });

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/cattlefeeds')
    .then(res => res.json())
    .then(data => setFeeds(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ type: '', quantity: '', supplier: '', date: '' });
    setEditingFeed(null);
    setShowModal(true);
  };

  const handleEdit = (feed) => {
    setFormData({ type: feed.type, quantity: feed.quantity, supplier: feed.supplier, date: feed.date });
    setEditingFeed(feed);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this cattle feed?')) {
      fetch(`/api/cattlefeeds/${id}`, { method: 'DELETE' })
        .then(() => {
          setFeeds(feeds.filter(f => f._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingFeed ? 'PUT' : 'POST';
    const url = editingFeed ? `/api/cattlefeeds/${editingFeed._id}` : '/api/cattlefeeds';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newFeed => {
        if (editingFeed) {
          setFeeds(feeds.map(f => f._id === editingFeed._id ? newFeed : f));
        } else {
          setFeeds([...feeds, newFeed]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Cattle Feeds</h2>
        {role === 'admin' && <Button variant="primary" onClick={handleAdd}>Add New Feed</Button>}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Supplier</th>
              <th>Date</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {feeds.map((feed, index) => (
              <tr key={feed._id || index}>
                <td>{index + 1}</td>
                <td>{feed.type}</td>
                <td>{feed.quantity}kg</td>
                <td>{feed.supplier}</td>
                <td>{feed.date}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(feed)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(feed._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingFeed ? 'Edit Cattle Feed' : 'Add Cattle Feed'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formType">
              <Form.Label>Type</Form.Label>
              <Form.Control
                type="text"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formQuantity">
              <Form.Label>Quantity (kg)</Form.Label>
              <Form.Control
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formSupplier">
              <Form.Label>Supplier</Form.Label>
              <Form.Control
                type="text"
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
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
              {editingFeed ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default CattleFeeds;
