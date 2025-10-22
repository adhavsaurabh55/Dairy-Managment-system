import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-light text-center text-muted py-3 mt-5 border-top">
      <Container>
        <Row>
          <Col>
            <p className="mb-0">
              © 2025 OmDairy. All rights reserved. Made with <FaHeart className="text-danger" /> for quality dairy products.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
