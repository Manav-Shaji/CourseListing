import { Badge, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function CourseCard({ course, isWishlisted, onToggleWishlist, onAddToCart, isInCart }) {
  const discount = course.originalPrice > course.price
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;
  const priceLabel = course.price === 0
    ? 'Free'
    : `₹${course.price.toLocaleString("en-IN")}`;
  const originalPriceLabel = `₹${course.originalPrice.toLocaleString("en-IN")}`;
  let cartButtonLabel = 'Add to Cart';
  if (!course.isAvailable) {
    cartButtonLabel = 'Unavailable';
  } else if (isInCart) {
    cartButtonLabel = 'Added to Cart';
  }

  return (
    <Card className="course-card h-100 border-0 shadow-sm">
      <div className="course-image-wrap">
        <Card.Img variant="top" src={course.image} alt="" loading="lazy" decoding="async" className="course-image" />
        <div className="course-labels">
          {course.isBestseller && <Badge bg="warning" text="dark">Bestseller</Badge>}
          {course.isNew && <Badge bg="success">New</Badge>}
          {course.price === 0 && <Badge bg="info" text="dark">Free</Badge>}
          {!course.isAvailable && <Badge bg="danger">Unavailable</Badge>}
        </div>
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between gap-2 mb-2">
          <Badge bg="light" text="dark">{course.category}</Badge>
          <small className="text-muted">{course.level}</small>
        </div>
        <Card.Title as="h3" className="course-title">{course.title}</Card.Title>
        <Card.Text className="text-muted small mb-2">By {course.instructor}</Card.Text>
        <div className="course-rating mb-2">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" /></svg>
          <strong>{course.rating.toFixed(1)}</strong>
          <span>{course.enrolledStudents.toLocaleString("en-IN")} enrolled</span>
        </div>
        <div className="course-meta mb-3">{course.durationHours} hours <span aria-hidden="true">·</span> {course.language}</div>
        <div className="mt-auto">
          <div className="course-price d-flex align-items-center gap-2 mb-3">
            <strong className="fs-5">{priceLabel}</strong>
            {discount > 0 && <><del className="text-muted small">{originalPriceLabel}</del><Badge bg="success">{discount}% off</Badge></>}
          </div>
          <div className="d-flex gap-2">
            <Button as={Link} to={`/course/${course.id}`} variant="dark" className="flex-grow-1" aria-label={`View ${course.title} details`}>View course</Button>
            <Button
              variant={isWishlisted ? 'danger' : 'outline-danger'}
              className="wishlist-button"
              onClick={() => onToggleWishlist(course.id)}
              aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${course.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
              aria-pressed={isWishlisted}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </Button>
          </div>
          <Button className="w-100 mt-2" variant="outline-primary" disabled={!course.isAvailable || isInCart} onClick={() => onAddToCart(course)}>
            {cartButtonLabel}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CourseCard;