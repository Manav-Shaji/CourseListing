import { Button, Col, Form, Row } from 'react-bootstrap';

function FilterPanel({ categories, filters, onChange, onReset }) {
  const update = (event) => onChange(event.target.name, event.target.value);
  const activeFilterCount = Object.entries(filters).filter(([name, value]) => (
    name === 'priceType' ? value !== 'all' : name === 'rating' ? value !== '0' : Boolean(value)
  )).length;

  return (
    <section className="filter-panel" aria-labelledby="filters-heading">
      <div className="filter-panel__header">
        <div>
          <h2 id="filters-heading">Filter courses</h2>
          <p>Refine by topic, level, price, or time commitment.</p>
        </div>
        <div className="filter-panel__actions">
          {activeFilterCount > 0 && <span className="filter-count">{activeFilterCount} active</span>}
          <Button variant="outline-secondary" className="filter-reset" onClick={onReset} aria-label="Reset search, filters, and sorting">
            Reset all
          </Button>
        </div>
      </div>
      <Row className="g-3">
        <Col xs={12} sm={6} lg={4}>
          <Form.Group controlId="filter-category">
            <Form.Label>Category</Form.Label>
            <Form.Select name="category" value={filters.category} onChange={update}>
              <option value="">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} lg={4}>
          <Form.Group controlId="filter-level">
            <Form.Label>Skill level</Form.Label>
            <Form.Select name="level" value={filters.level} onChange={update}>
              <option value="">All levels</option>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} lg={4}>
          <Form.Group controlId="filter-price">
            <Form.Label>Price</Form.Label>
            <Form.Select name="priceType" value={filters.priceType} onChange={update}>
              <option value="all">All courses</option><option value="free">Free only</option><option value="paid">Paid only</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} lg={4}>
          <Form.Group controlId="filter-rating">
            <Form.Label>Minimum rating</Form.Label>
            <Form.Select name="rating" value={filters.rating} onChange={update}>
              <option value="0">Any rating</option><option value="4">4.0 and above</option><option value="4.5">4.5 and above</option><option value="4.8">4.8 and above</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={6} sm={6} lg={4}>
          <Form.Group controlId="filter-min-duration">
            <Form.Label>Min duration (hours)</Form.Label>
            <Form.Control type="number" min="0" name="minDuration" value={filters.minDuration} onChange={update} />
          </Form.Group>
        </Col>
        <Col xs={6} sm={6} lg={4}>
          <Form.Group controlId="filter-max-duration">
            <Form.Label>Max duration (hours)</Form.Label>
            <Form.Control type="number" min="0" name="maxDuration" value={filters.maxDuration} onChange={update} />
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} lg={4}>
          <Form.Group controlId="filter-language">
            <Form.Label>Language</Form.Label>
            <Form.Select name="language" value={filters.language} onChange={update}>
              <option value="">All languages</option><option value="English">English</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </section>
  );
}

export default FilterPanel;