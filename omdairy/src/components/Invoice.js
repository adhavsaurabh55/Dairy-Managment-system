import React, { useState, useEffect } from 'react';
import { Table, Container, Button, Modal, Form } from 'react-bootstrap';

const Invoice = () => {
  const [invoices, setInvoices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [formData, setFormData] = useState({ customer: '', amount: '', date: '', status: '' });
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportWeekStart, setReportWeekStart] = useState('');
  const [generatedInvoices, setGeneratedInvoices] = useState([]);

  const role = localStorage.getItem('role');

  useEffect(() => {
    fetch('/api/invoice')
    .then(res => res.json())
    .then(data => setInvoices(data))
    .catch(err => console.error(err));
  }, []);

  const handleAdd = () => {
    setFormData({ customer: '', amount: '', date: '', status: '' });
    setEditingInvoice(null);
    setShowModal(true);
  };

  const handleEdit = (invoice) => {
    setFormData({ customer: invoice.customer, amount: invoice.amount, date: invoice.date, status: invoice.status });
    setEditingInvoice(invoice);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      fetch(`/api/invoice/${id}`, { method: 'DELETE' })
        .then(() => {
          setInvoices(invoices.filter(i => i._id !== id));
        })
        .catch(err => console.error(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingInvoice ? 'PUT' : 'POST';
    const url = editingInvoice ? `/api/invoice/${editingInvoice._id}` : '/api/invoice';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(newInvoice => {
        if (editingInvoice) {
          setInvoices(invoices.map(i => i._id === editingInvoice._id ? newInvoice : i));
        } else {
          setInvoices([...invoices, newInvoice]);
        }
        setShowModal(false);
      })
      .catch(err => console.error(err));
  };

  const handleGenerateReport = () => {
    setShowReportModal(true);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    fetch('/api/invoice/generate-weekly-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weekStart: reportWeekStart })
    })
      .then(res => res.json())
      .then(data => {
        if (data.invoices) {
          setGeneratedInvoices(data.invoices);
          setInvoices([...invoices, ...data.invoices]);
          alert('Weekly report generated successfully!');
        } else {
          alert('Error generating report: ' + data.error);
        }
        setShowReportModal(false);
        setReportWeekStart('');
      })
      .catch(err => {
        console.error(err);
        alert('Error generating report');
      });
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Invoices</h2>
        {role === 'admin' && (
          <>
            <Button variant="primary" onClick={handleAdd}>Add New Invoice</Button>
            <Button variant="success" className="ml-2" onClick={handleGenerateReport}>Generate Weekly Report</Button>
          </>
        )}
      </div>
      <Container>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice, index) => (
              <tr key={invoice._id || index}>
                <td>{index + 1}</td>
                <td>{invoice.customer}</td>
                <td>₹{invoice.amount}</td>
                <td>{invoice.date}</td>
                <td>{invoice.status}</td>
                {role === 'admin' && (
                  <td>
                    <Button variant="warning" size="sm" className="mr-2" onClick={() => handleEdit(invoice)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(invoice._id)}>Delete</Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingInvoice ? 'Edit Invoice' : 'Add Invoice'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formCustomer">
              <Form.Label>Customer</Form.Label>
              <Form.Control
                type="text"
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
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
              {editingInvoice ? 'Update' : 'Add'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
      <Modal show={showReportModal} onHide={() => setShowReportModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Generate Weekly Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleReportSubmit}>
            <Form.Group controlId="formWeekStart">
              <Form.Label>Week Start Date (Monday)</Form.Label>
              <Form.Control
                type="date"
                value={reportWeekStart}
                onChange={(e) => setReportWeekStart(e.target.value)}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Generate Report
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Invoice;
