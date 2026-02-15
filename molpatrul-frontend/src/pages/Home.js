import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Home.css';

const Home = () => {
  return (
    <Container className="home-container">
      <Row>
        <Col md={12}>
          <h1 className="welcome-title">Welcome to MolPatrul</h1>
          <p className="welcome-subtitle">Your trusted platform for content verification and security</p>
        </Col>
      </Row>
      
      <Row className="mt-5">
        <Col md={4} className="mb-4">
          <Card className="feature-card">
            <Card.Body>
              <Card.Title>Content Verification</Card.Title>
              <Card.Text>
                Help us identify and categorize potentially harmful content on the internet.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="feature-card">
            <Card.Body>
              <Card.Title>Reward System</Card.Title>
              <Card.Text>
                Earn points for your contributions to the community's safety.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="feature-card">
            <Card.Body>
              <Card.Title>Secure Platform</Card.Title>
              <Card.Text>
                A trusted environment for reporting and verifying online content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;