import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Tabs, Tab, Alert } from 'react-bootstrap';
import { useUser } from '../context/UserContext';
import './Login.css';

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();
  const { login } = useUser();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Simulate login - in a real app, you would authenticate with backend
    // For demo purposes, we'll simulate a successful login
    setError('');
    setSuccess('Login successful! Redirecting...');
    
    // Simulate successful login and update user context
    setTimeout(() => {
      // Mock user data
      const mockUser = {
        id: 'USR001',
        name: formData.email.split('@')[0], // Use email prefix as name
        email: formData.email
      };
      
      // Update user context
      login({ user: mockUser, points: 100 }); // Starting with 100 points
      
      // Navigate to home page
      navigate('/home');
    }, 1500);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.email || !formData.password || !formData.name) {
      setError('Please fill in all required fields');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    // Simulate registration
    setError('');
    setSuccess('Registration successful! You can now log in.');
    setFormData({ email: '', password: '', confirmPassword: '', name: '' });
    
    // Switch to login tab after successful registration
    setTimeout(() => {
      setActiveTab('login');
    }, 2000);
  };

  return (
    <Container className="login-container">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <Card className="login-card">
            <Card.Header>
              <h3 className="text-center">Account</h3>
            </Card.Header>
            <Card.Body>
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => {
                  setActiveTab(k);
                  setError('');
                  setSuccess('');
                }}
                className="mb-3"
              >
                <Tab eventKey="login" title="Login">
                  <Form onSubmit={handleLogin}>
                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">{success}</Alert>}
                    
                    <Form.Group controlId="formEmail">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                      />
                    </Form.Group>

                    <Form.Group controlId="formPassword" className="mt-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                      />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100 mt-4">
                      Login
                    </Button>
                  </Form>
                </Tab>
                
                <Tab eventKey="register" title="Register">
                  <Form onSubmit={handleRegister}>
                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">{success}</Alert>}
                    
                    <Form.Group controlId="formName">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                      />
                    </Form.Group>

                    <Form.Group controlId="formRegEmail" className="mt-3">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                      />
                    </Form.Group>

                    <Form.Group controlId="formRegPassword" className="mt-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                      />
                    </Form.Group>

                    <Form.Group controlId="formConfirmPassword" className="mt-3">
                      <Form.Label>Confirm Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                      />
                    </Form.Group>

                    <Button variant="success" type="submit" className="w-100 mt-4">
                      Register
                    </Button>
                  </Form>
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;