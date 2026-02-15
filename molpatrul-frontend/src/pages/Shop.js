import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useUser } from '../context/UserContext';
import './Shop.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const { points, updatePoints } = useUser();

  // Mock products data
  const mockProducts = [
    {
      id: 1,
      name: 'Premium Membership',
      description: 'Access to premium features for 1 month',
      price: 50,
      image: 'https://via.placeholder.com/200x150'
    },
    {
      id: 2,
      name: 'Extended Protection',
      description: 'Additional security features for 3 months',
      price: 120,
      image: 'https://via.placeholder.com/200x150'
    },
    {
      id: 3,
      name: 'Advanced Analytics',
      description: 'Detailed reports and insights for 6 months',
      price: 200,
      image: 'https://via.placeholder.com/200x150'
    },
    {
      id: 4,
      name: 'Priority Support',
      description: '24/7 priority customer support for 1 year',
      price: 300,
      image: 'https://via.placeholder.com/200x150'
    },
    {
      id: 5,
      name: 'Custom Reports',
      description: 'Generate custom reports for 3 months',
      price: 150,
      image: 'https://via.placeholder.com/200x150'
    },
    {
      id: 6,
      name: 'Team Access',
      description: 'Add up to 5 team members for 6 months',
      price: 400,
      image: 'https://via.placeholder.com/200x150'
    }
  ];

  useEffect(() => {
    // Simulate fetching products from backend
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const handlePurchase = (productId, price) => {
    if (points < price) {
      setMessage('Not enough points to purchase this item');
      return;
    }

    // Simulate purchase
    updatePoints(points - price);
    setMessage(`Purchase successful! You bought item ID: ${productId}`);
    
    // Clear message after 3 seconds
    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  return (
    <Container className="shop-container">
      <Row>
        <Col md={12}>
          <h2 className="page-title">Shop</h2>
          <div className="points-display">
            <h4>Your Points: <span className="points-amount">{points}</span></h4>
          </div>
          <p className="page-description">Browse our selection of premium features and services</p>
        </Col>
      </Row>

      {message && (
        <Row>
          <Col md={12}>
            <Alert variant={message.includes('successful') ? 'success' : 'danger'}>
              {message}
            </Alert>
          </Col>
        </Row>
      )}

      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      ) : (
        <Row>
          {products.map(product => (
            <Col key={product.id} md={4} sm={6} xs={12} className="mb-4">
              <Card className="product-card">
                <Card.Img variant="top" src={product.image} alt={product.name} />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="price">Points: {product.price}</span>
                    <Button 
                      variant="primary" 
                      onClick={() => handlePurchase(product.id, product.price)}
                      disabled={points < product.price}
                    >
                      {points < product.price ? 'Insufficient Points' : 'Buy Now'}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Shop;