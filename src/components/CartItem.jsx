import { Button, Card } from 'react-bootstrap';

const money = (value) => value === 0 ? 'Free' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

function CartItem({ course, onRemove }) {
  return (
    <Card className="mb-3 border-0 shadow-sm">
      <Card.Body className="d-flex flex-column flex-sm-row align-items-sm-center gap-3">
        <img src={course.image} alt={course.title} className="cart-course-image" />
        <div className="flex-grow-1">
          <h5 className="mb-1">{course.title}</h5>
          <p className="text-muted small mb-1">By {course.instructor}</p>
          <span className="small text-muted">{course.durationHours} hours · {course.level}</span>
        </div>
        <div className="text-sm-end">
          <strong>{money(course.price)}</strong>
          <div><Button size="sm" variant="link" className="text-danger px-0" onClick={() => onRemove(course.id)}>Remove</Button></div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CartItem;