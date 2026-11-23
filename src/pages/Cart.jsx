import { Button, Col, Container, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

function Cart({ cart, onRemove, onEnroll }) {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <h1 className="section-title mb-4">Your course cart</h1>
      {cart.length === 0 ? (
        <div className="empty-state text-center py-5"><h4>Your cart is empty</h4><p className="text-muted">Add a course to begin your enrollment.</p><Button as={Link} to="/" variant="dark">Explore courses</Button></div>
      ) : (
        <Row className="g-4">
          <Col lg={8}>{cart.map((course) => <CartItem key={course.id} course={course} onRemove={onRemove} />)}</Col>
          <Col lg={4}><CartSummary cart={cart} onEnroll={onEnroll} /><Button variant="link" className="px-0 mt-2" onClick={() => navigate('/')}>Continue exploring</Button></Col>
        </Row>
      )}
    </Container>
  );
}

export default Cart;