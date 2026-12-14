import { Button, Card } from 'react-bootstrap';

function CartItem({ course, onRemove }) {
  const priceLabel = course.price === 0
    ? 'Free'
    : `₹${course.price.toLocaleString('en-IN')}`;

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
          <strong>{priceLabel}</strong>
          <div><Button size="sm" variant="link" className="text-danger px-0" onClick={() => onRemove(course.id)}>Remove</Button></div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CartItem;