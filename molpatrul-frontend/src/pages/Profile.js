import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table } from 'react-bootstrap';
import { useUser } from '../context/UserContext';
import './Profile.css';

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState(0);

  const { user, points } = useUser();

  useEffect(() => {
    // Simulate fetching additional user data from backend
    setTimeout(() => {
      setVisits(42); // Mock visit count
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <Container className="profile-container">
      <Row>
        <Col md={12}>
          <h2 className="page-title">User Profile</h2>
          <p className="page-description">View and manage your account information</p>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      ) : (
        <Row>
          <Col md={8} className="mx-auto">
            <Card className="profile-card">
              <Card.Header>
                <h4>Account Information</h4>
              </Card.Header>
              <Card.Body>
                <Table striped bordered hover responsive>
                  <tbody>
                    <tr>
                      <td><strong>User ID</strong></td>
                      <td>{user?.id || 'USR001'}</td>
                    </tr>
                    <tr>
                      <td><strong>Name</strong></td>
                      <td>{user?.name || 'John Doe'}</td>
                    </tr>
                    <tr>
                      <td><strong>Points</strong></td>
                      <td><span className="points-highlight">{points}</span></td>
                    </tr>
                    <tr>
                      <td><strong>Visits</strong></td>
                      <td>{visits}</td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Profile;