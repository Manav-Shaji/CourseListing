import { Form } from 'react-bootstrap';

function SortDropdown({ value, onChange }) {
  return (
    <Form.Group controlId="course-sort" className="course-sort">
      <Form.Label className="course-sort__label">Sort by</Form.Label>
      <div className="course-sort__field">
        <svg className="course-sort__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 4v16m0 0-3-3m3 3 3-3M16 20V4m0 0-3 3m3-3 3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Form.Select className="course-sort__select" value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">Recommended order</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating-high">Rating: High to Low</option>
          <option value="rating-low">Rating: Low to High</option>
          <option value="popular">Most Enrolled</option>
          <option value="duration-short">Duration: Shortest First</option>
          <option value="duration-long">Duration: Longest First</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="title-desc">Title: Z to A</option>
        </Form.Select>
      </div>
    </Form.Group>
  );
}

export default SortDropdown;