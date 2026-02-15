import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import './Report.css';

const Report = () => {
  const [captchaImage, setCaptchaImage] = useState('');
  const [userInput, setUserInput] = useState('');
  const [correctCaptcha, setCorrectCaptcha] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Generate a random CAPTCHA string
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
  };

  // Generate CAPTCHA image (using a simple text-based approach)
  const generateCaptchaImage = (captchaText) => {
    // In a real app, this would come from the backend
    // For demo purposes, we'll just store the text
    setCorrectCaptcha(captchaText);
  };

  useEffect(() => {
    const newCaptcha = generateCaptcha();
    generateCaptchaImage(newCaptcha);
  }, []);

  const refreshCaptcha = () => {
    const newCaptcha = generateCaptcha();
    generateCaptchaImage(newCaptcha);
    setUserInput('');
    setMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!userInput) {
      setMessage('Please enter the CAPTCHA');
      return;
    }
    
    if (userInput !== correctCaptcha) {
      setMessage('CAPTCHA does not match. Please try again.');
      refreshCaptcha();
      return;
    }
    
    // Simulate sending report to backend
    setLoading(true);
    setMessage('');
    
    setTimeout(() => {
      setLoading(false);
      setMessage('Report submitted successfully! Thank you for helping keep our platform secure.');
      // Reset form
      setUserInput('');
      refreshCaptcha();
    }, 1500);
  };

  return (
    <Container className="report-container">
      <Row>
        <Col md={12}>
          <h2 className="page-title">Report Content</h2>
          <p className="page-description">Report suspicious or harmful content for review</p>
        </Col>
      </Row>

      <Row className="justify-content-md-center">
        <Col md={6}>
          <Card className="report-card">
            <Card.Header>
              <h4>Submit Report</h4>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                {message && (
                  <Alert variant={message.includes('successfully') ? 'success' : 'danger'}>
                    {message}
                  </Alert>
                )}
                
                <Form.Group controlId="formReportReason">
                  <Form.Label>Reason for Report</Form.Label>
                  <Form.Select defaultValue="">
                    <option value="" disabled>Select a reason</option>
                    <option value="phishing">Phishing Attempt</option>
                    <option value="malware">Malware Distribution</option>
                    <option value="scam">Scam/Fraud</option>
                    <option value="adult">Adult Content</option>
                    <option value="violence">Violent Content</option>
                    <option value="other">Other</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group controlId="formReportDetails" className="mt-3">
                  <Form.Label>Additional Details</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Provide additional details about the content you're reporting..."
                  />
                </Form.Group>

                <Form.Group controlId="formCaptcha" className="mt-4">
                  <Form.Label>Enter CAPTCHA</Form.Label>
                  <div className="captcha-container">
                    <div className="captcha-display">
                      {/* In a real app, this would be an image from the backend */}
                      <div className="captcha-text">{correctCaptcha}</div>
                    </div>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      onClick={refreshCaptcha}
                      className="ml-2"
                    >
                      Refresh
                    </Button>
                  </div>
                  <Form.Control
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Enter the characters shown above"
                    className="mt-2"
                    maxLength="6"
                  />
                </Form.Group>

                <Button 
                  variant="danger" 
                  type="submit" 
                  className="w-100 mt-4"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm mr-2" role="status"></span>
                      Submitting...
                    </>
                  ) : (
                    'Submit Report'
                  )}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Report;