import CourseCard from './CourseCard';

function CourseList({ courses, wishlist, cart, onToggleWishlist, onAddToCart }) {
  if (!courses.length) {
    return <div className="empty-state text-center py-5"><h3>No courses found</h3><p className="text-muted mb-0">Try changing your search or filters.</p></div>;
  }

  return (
    <div className="row g-4">
      {courses.map((course) => (
        <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={course.id}>
          <CourseCard
            course={course}
            isWishlisted={wishlist.includes(course.id)}
            isInCart={cart.some((item) => item.id === course.id)}
            onToggleWishlist={onToggleWishlist}
            onAddToCart={onAddToCart}
          />
        </div>
      ))}
    </div>
  );
}

export default CourseList;