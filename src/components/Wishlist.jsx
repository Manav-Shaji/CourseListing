import { Button } from 'react-bootstrap';
import CourseList from './CourseList';

function Wishlist({ courses, wishlist, cart, onToggleWishlist, onAddToCart }) {
  const savedCourses = courses.filter((course) => wishlist.includes(course.id));

  return (
    <section id="wishlist" className="section-anchor mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div><h2 className="section-title mb-1">Your wishlist</h2><p className="text-muted mb-0">Courses you want to explore later.</p></div>
        {savedCourses.length > 0 && <Button size="sm" variant="outline-danger" onClick={() => savedCourses.forEach((course) => onToggleWishlist(course.id))}>Clear wishlist</Button>}
      </div>
      <CourseList courses={savedCourses} wishlist={wishlist} cart={cart} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} />
    </section>
  );
}

export default Wishlist;