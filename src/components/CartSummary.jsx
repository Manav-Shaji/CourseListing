import { Button, Card } from 'react-bootstrap';

const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

function CartSummary({ cart, onEnroll }) {
  const courseCount = cart.length;
  const subtotal = cart.reduce((sum, course) => sum + course.price, 0);
  const discount = cart.reduce((sum, course) => sum + Math.max(0, course.originalPrice - course.price), 0);
  const originalTotal = cart.reduce((sum, course) => sum + course.originalPrice, 0);
  const total = subtotal;

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <h5 className="mb-3">Enrollment Summary</h5>
        <div className="d-flex justify-content-between mb-2"><span>Courses</span><span>{courseCount}</span></div>
        <div className="d-flex justify-content-between mb-2"><span>Original price</span><span>{money(originalTotal)}</span></div>
        <div className="d-flex justify-content-between mb-2 text-success"><span>Discount</span><span>− {money(discount)}</span></div>
        <hr />
        <div className="d-flex justify-content-between fw-bold fs-5 mb-3"><span>Total</span><span>{money(total)}</span></div>
        <Button className="w-100" disabled={!courseCount} onClick={onEnroll}>Complete Enrollment</Button>
        <p className="small text-muted mt-2 mb-0">Enrollment is simulated locally; no payment is processed.</p>
      </Card.Body>
    </Card>
  );
}

export default CartSummary;