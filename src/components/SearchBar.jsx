import { Form, InputGroup } from 'react-bootstrap';

function SearchBar({ value, onChange }) {
  return (
    <InputGroup className="search-control">
      <InputGroup.Text className="search-control__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
          <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </InputGroup.Text>
      <Form.Control
        id="course-search"
        type="search"
        size="lg"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search courses, topics, or instructors"
        aria-label="Search courses"
      />
    </InputGroup>
  );
}

export default SearchBar;