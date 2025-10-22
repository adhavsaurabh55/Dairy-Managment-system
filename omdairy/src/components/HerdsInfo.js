import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const HerdsInfo = () => {
  const [herds, setHerds] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingHerd, setEditingHerd] = useState(null);
  const [formData, setFormData] = useState({ name: '', count: '', breed: '', health: '' });

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/herdsinfo')
    .then(res => res.json())
    .then(data => setHerds(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ name: '', count: '', breed: '', health: '' });
    setEditingHerd(null);
    setShowModal(true);
  };

  const handleEdit = (herd) => {
    setFormData({ name: herd.name, count: herd.count, breed: herd.breed, health: herd.health });
    setEditingHerd(herd);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this herd?')) {
      fetch(`/api/herdsinfo/${id}`, { method: 'DELETE' })
        .then(() => {
          setHerds(herds.filter(h => h._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingHerd ? 'PUT' : 'POST';
    const url = editingHerd ? `/api/herdsinfo/${editingHerd._id}` : '/api/herdsinfo';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newHerd => {
        if (editingHerd) {
          setHerds(herds.map(h => h._id === editingHerd._id ? newHerd : h));
        } else {
          setHerds([...herds, newHerd]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Herds Info</h2>
        {role === 'admin' && <Button variant="primary" onClick={handleAdd}>Add New Herd</Button>}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Count</th>
              <th>Breed</th>
              <th>Health</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {herds.map((herd, index) => (
              <tr key={herd._id || index}>
                <td>{index + 1}</td>
                <td>{herd.name}</td>
                <td>{herd.count}</td>
                <td>{herd.breed}</td>
                <td>{herd.health}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(herd)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(herd._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingHerd ? 'Edit Herd' : 'Add Herd'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formCount">
              <Form.Label>Count</Form.Label>
              <Form.Control
                type="number"
                value={formData.count}
                onChange={(e) => setFormData({ ...formData, count: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formBreed">
              <Form.Label>Breed</Form.Label>
              <Form.Control
                type="text"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="formHealth">
              <Form.Label>Health</Form.Label>
              <Form.Control
                type="text"
                value={formData.health}
                onChange={(e) => setFormData({ ...formData, health: e.target.value })}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              {editingHerd ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default HerdsInfo;
