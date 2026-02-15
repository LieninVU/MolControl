import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import './Links.css';

const Links = () => {
  const [textContent, setTextContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock categories
  const categories = [
    'Phishing',
    'Malware',
    'Scam',
    'Fake News',
    'Adult Content',
    'Violence',
    'Other'
  ];

  // Simulate fetching text content from backend
  useEffect(() => {
    loadNextText();
  }, []);

  const loadNextText = () => {
    setIsLoading(true);
    // Simulating API call to backend
    setTimeout(() => {
      setTextContent('This is a sample text that needs to be reviewed for potential security threats. The content appears to contain suspicious links and requests for personal information.');
      setIsLoading(false);
      setSelectedCategory('');
      setError('');
    }, 1000);
  };

  const handleSubmit = () => {
    if (!selectedCategory) {
      setError('Please select a category');
      return;
    }

    // Simulate sending data to backend
    setIsLoading(true);
    setTimeout(() => {
      alert(`Text classified as ${selectedCategory}. Response sent to server.`);
      loadNextText(); // Load next text
    }, 1000);
  };

  const markAsSafe = () => {
    // Simulate marking as safe
    setIsLoading(true);
    setTimeout(() => {
      alert('Text marked as safe. Response sent to server.');
      loadNextText(); // Load next text
    }, 1000);
  };

  return (
    <Container className="links-container">
      <Row>
        <Col md={12}>
          <h2 className="page-title">Content Verification</h2>
          <p className="page-description">Review the text below and classify it appropriately</p>
        </Col>
      </Row>

      {error && (
        <Row>
          <Col md={12}>
            <Alert variant="danger">{error}</Alert>
          </Col>
        </Row>
      )}

      <Row>
        <Col md={8}>
          <Card className="text-card">
            <Card.Body>
              {isLoading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              ) : (
                <>
                  <Card.Title>Text for Review</Card.Title>
                  <Card.Text className="review-text">
                    {textContent || 'No text available. Loading...'}
                  </Card.Text>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="classification-card">
            <Card.Body>
              <Card.Title>Classification</Card.Title>
              
              <div className="category-selection">
                <label>Select Category:</label>
                <select 
                  className="form-control mb-3" 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  disabled={isLoading}
                >
                  <option value="">Choose a category</option>
                  {categories.map((category, index) => (
                    <option key={index} value={category}>{category}</option>
                  ))}
                </select>
                
                <Button 
                  variant="success" 
                  className="w-100 mb-2" 
                  onClick={handleSubmit}
                  disabled={isLoading}
                >
                  Mark as Dangerous
                </Button>
                
                <Button 
                  variant="primary" 
                  className="w-100" 
                  onClick={markAsSafe}
                  disabled={isLoading}
                >
                  Mark as Safe
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Links;