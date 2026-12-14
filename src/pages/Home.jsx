import { useState } from 'react';
import { Badge, Card, Col, Container, Row } from 'react-bootstrap';
import CourseList from '../components/CourseList';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SortDropdown from '../components/SortDropdown';
import Wishlist from '../components/Wishlist';

const initialFilters = { category: '', level: '', priceType: 'all', rating: '0', minDuration: '', maxDuration: '', language: '' };

function Home({ courses, wishlist, cart, enrolledCourses, onToggleWishlist, onAddToCart }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState('');

  const categories = [...new Set(courses.map((course) => course.category))].sort();
  const freeCount = courses.filter((course) => course.price === 0).length;

  let filteredCourses = [...courses];
  if (search !== '') {
    const searchTerm = search.trim().toLowerCase();
    filteredCourses = filteredCourses.filter((course) => {
      const searchableText = [
        course.title,
        course.instructor,
        course.category,
        course.description,
        ...course.tags,
      ]
        .join(' ')
        .toLowerCase();
      return searchableText.includes(searchTerm);
    });
  }
  if (filters.category) {
    filteredCourses = filteredCourses.filter(
      (course) => course.category === filters.category,
    );
  }
  if (filters.level) {
    filteredCourses = filteredCourses.filter(
      (course) => course.level === filters.level,
    );
  }
  if (filters.priceType === 'free') {
    filteredCourses = filteredCourses.filter((course) => course.price === 0);
  } else if (filters.priceType !== 'all') {
    filteredCourses = filteredCourses.filter((course) => course.price > 0);
  }
  filteredCourses = filteredCourses.filter(
    (course) => course.rating >= Number(filters.rating),
  );
  if (filters.minDuration) {
    filteredCourses = filteredCourses.filter(
      (course) => course.durationHours >= Number(filters.minDuration),
    );
  }
  if (filters.maxDuration) {
    filteredCourses = filteredCourses.filter(
      (course) => course.durationHours <= Number(filters.maxDuration),
    );
  }
  if (filters.language) {
    filteredCourses = filteredCourses.filter(
      (course) => course.language === filters.language,
    );
  }

  if (sort === 'price-low') {
    filteredCourses.sort((courseA, courseB) => courseA.price - courseB.price);
  } else if (sort === 'price-high') {
    filteredCourses.sort((courseA, courseB) => courseB.price - courseA.price);
  } else if (sort === 'rating-high') {
    filteredCourses.sort((courseA, courseB) => courseB.rating - courseA.rating);
  } else if (sort === 'rating-low') {
    filteredCourses.sort((courseA, courseB) => courseA.rating - courseB.rating);
  } else if (sort === 'popular') {
    filteredCourses.sort(
      (courseA, courseB) => courseB.enrolledStudents - courseA.enrolledStudents,
    );
  } else if (sort === 'duration-short') {
    filteredCourses.sort(
      (courseA, courseB) => courseA.durationHours - courseB.durationHours,
    );
  } else if (sort === 'duration-long') {
    filteredCourses.sort(
      (courseA, courseB) => courseB.durationHours - courseA.durationHours,
    );
  } else if (sort === 'title-asc') {
    filteredCourses.sort((courseA, courseB) =>
      courseA.title.localeCompare(courseB.title),
    );
  } else if (sort === 'title-desc') {
    filteredCourses.sort((courseA, courseB) =>
      courseB.title.localeCompare(courseA.title),
    );
  }

  const updateFilter = (name, value) => setFilters((previous) => ({ ...previous, [name]: value }));
  const resetFilters = () => { setFilters(initialFilters); setSearch(''); setSort(''); };

  return (
    <Container className="catalog-page py-4 py-lg-5">
      <section className="hero-panel mb-4" aria-labelledby="hero-title">
        <div className="hero-content">
          <Badge className="hero-eyebrow">CourseHub · Learn your way</Badge>
          <h1 id="hero-title">Build skills.<br /><span>Move forward.</span></h1>
          <p>Practical courses to help you take the next step, at your own pace.</p>
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <aside className="hero-summary" aria-label="Course catalog overview">
          <p className="hero-summary__eyebrow">A good place to start</p>
          <div className="hero-summary__total">
            <strong>{courses.length}</strong>
            <span>courses to explore</span>
          </div>
          <div className="hero-summary__stats">
            <div><strong>{categories.length}</strong><span>topics</span></div>
            <div><strong>{freeCount}</strong><span>free courses</span></div>
          </div>
          <p className="hero-summary__note">Pick a subject. Learn something useful.</p>
        </aside>
      </section>

      <FilterPanel categories={categories} filters={filters} onChange={updateFilter} onReset={resetFilters} />

      <div className="catalog-toolbar">
        <div>
          <p className="section-eyebrow">FIND YOUR NEXT SKILL</p>
          <h2 className="section-title mb-1">Explore courses</h2>
          <p className="results-count mb-0" aria-live="polite">
            Showing <strong>{filteredCourses.length}</strong> of {courses.length} courses
          </p>
        </div>
        <div className="sort-control"><SortDropdown value={sort} onChange={setSort} /></div>
      </div>

      <CourseList courses={filteredCourses} wishlist={wishlist} cart={cart} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} />

      <Wishlist courses={courses} wishlist={wishlist} cart={cart} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} />

      <section id="my-learning" className="section-anchor my-learning">
        <div className="section-heading">
          <p className="section-eyebrow">KEEP YOUR MOMENTUM</p>
          <h2 className="section-title mb-1">My learning</h2>
          <p className="text-muted mb-0">Your enrolled courses, all in one place.</p>
        </div>
        {enrolledCourses.length === 0 ? (
          <div className="empty-state empty-state--learning">
            <h3>Ready when you are</h3>
            <p className="mb-0">Enroll in a course and it will appear here.</p>
          </div>
        ) : (
          <Row className="g-3">{enrolledCourses.map((course) => <Col md={6} lg={4} key={course.id}><Card className="learning-card h-100"><Card.Body><Badge bg="success" className="mb-2">Enrolled</Badge><h3>{course.title}</h3><p className="text-muted mb-0">{course.instructor}</p></Card.Body></Card></Col>)}</Row>
        )}
      </section>
    </Container>
  );
}

export default Home;