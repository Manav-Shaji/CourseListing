import { Link, useParams } from 'react-router-dom';
import { Badge, Button, Container } from 'react-bootstrap';

function CourseDetails({ courses, onAddToCart, cart }) {
  const { id } = useParams();
  const course = courses.find((item) => item.id === Number(id));

  if (!course) {
    return (
      <Container className="course-details-page py-5">
        <div className="empty-state text-center">
          <h1>Course not found</h1>
          <p>That course may have been removed or the link may be incorrect.</p>
          <Button as={Link} to="/" variant="dark">Explore courses</Button>
        </div>
      </Container>
    );
  }

  const isInCart = cart.some((item) => item.id === course.id);
  const discount = course.originalPrice > course.price
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;
  const priceLabel = course.price === 0
    ? 'Free'
    : `₹${course.price.toLocaleString("en-IN")}`;
  const originalPriceLabel = `₹${course.originalPrice.toLocaleString("en-IN")}`;
  let cartButtonLabel = 'Add to cart';
  if (!course.isAvailable) {
    cartButtonLabel = 'Unavailable';
  } else if (isInCart) {
    cartButtonLabel = 'Already in cart';
  }

  return (
    <Container className="course-details-page py-4 py-lg-5">
      <nav className="course-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">All courses</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{course.title}</span>
      </nav>

      <article className="course-product" aria-labelledby="course-title">
        <div className="course-product__visual">
          <img src={course.image} alt="" className="course-product__image" />
          <div className="course-product__badges">
            {course.isBestseller && <Badge bg="warning" text="dark">Bestseller</Badge>}
            {course.isNew && <Badge bg="success">New</Badge>}
            {!course.isAvailable && <Badge bg="danger">Unavailable</Badge>}
          </div>
        </div>

        <div className="course-product__body">
          <div className="course-product__labels">
            <Badge bg="light" text="dark">{course.category}</Badge>
            <Badge bg="light" text="dark">{course.level}</Badge>
          </div>
          <h1 id="course-title">{course.title}</h1>
          <p className="course-product__instructor">Taught by <strong>{course.instructor}</strong></p>
          <p className="course-detail-rating">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" /></svg>
            <strong>{course.rating.toFixed(1)}</strong>
            <span>average rating</span><span aria-hidden="true">·</span>
            <span>{course.enrolledStudents.toLocaleString("en-IN")} students</span>
          </p>
          <p className="course-product__description">{course.description}</p>

          <div className="course-purchase">
            <div className="course-purchase__price">
              <p>{priceLabel}</p>
              {discount > 0 && (
                <div className="course-purchase__discount">
                  <del>{originalPriceLabel}</del>
                  <Badge bg="success">Save {discount}%</Badge>
                </div>
              )}
            </div>
            <Button
              className="course-purchase__button"
              disabled={!course.isAvailable || isInCart}
              onClick={() => onAddToCart(course)}
            >
              {cartButtonLabel}
            </Button>
            <p className="course-purchase__note">Enrollment is simulated locally; no payment is processed.</p>
          </div>
        </div>
      </article>

      <div className="course-detail-sections">
        <section className="course-detail-panel" aria-labelledby="curriculum-heading">
          <div className="course-detail-panel__heading">
            <h2 id="curriculum-heading">Course curriculum</h2>
            <span>{course.curriculum.length} lessons</span>
          </div>
          <ol className="course-curriculum">
            {course.curriculum.map((lesson, index) => (
              <li key={lesson}>
                <span className="course-curriculum__number">{String(index + 1).padStart(2, '0')}</span>
                <span>{lesson}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="course-detail-panel" aria-labelledby="information-heading">
          <h2 id="information-heading">Course information</h2>
          <dl className="course-information">
            <div><dt>Instructor</dt><dd>{course.instructor}</dd></div>
            <div><dt>Duration</dt><dd>{course.durationHours} hours</dd></div>
            <div><dt>Language</dt><dd>{course.language}</dd></div>
            <div><dt>Certificate</dt><dd>{course.hasCertificate ? 'Included' : 'Not included'}</dd></div>
            <div><dt>Availability</dt><dd>{course.isAvailable ? 'Available' : 'Unavailable'}</dd></div>
            <div><dt>Prerequisites</dt><dd>None listed</dd></div>
          </dl>
          <h2 className="course-tags-heading">Topics covered</h2>
          <div className="course-tags">
            {course.tags.map((tag) => <Badge bg="light" text="dark" key={tag}>{tag}</Badge>)}
          </div>
        </section>
      </div>
    </Container>
  );
}

export default CourseDetails;
