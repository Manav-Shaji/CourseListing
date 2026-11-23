import { useEffect } from 'react';
import { Container, Nav, Navbar as BootstrapNavbar, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ cartCount, wishlistCount, enrolledCount }) {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') return;

    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [location.pathname, location.hash]);

  const scrollToTop = () => {
    if (location.pathname === '/' && !location.hash) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      window.scrollTo({ top: 0, behavior });
    }
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" sticky="top" className="site-navbar">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="site-brand">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM4 5.5v16M8 7h8m-8 4h8" /></svg>
          <span>Course<span className="site-brand__accent">Hub</span></span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="course-navbar" />
        <BootstrapNavbar.Collapse id="course-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Nav.Link as={Link} to="/" onClick={scrollToTop}>Explore</Nav.Link>
            <Nav.Link as={Link} to="/#wishlist">Wishlist <Badge bg="secondary">{wishlistCount}</Badge></Nav.Link>
            <Nav.Link as={Link} to="/cart">Cart <Badge bg="primary">{cartCount}</Badge></Nav.Link>
            <Nav.Link as={Link} to="/#my-learning">My Learning <Badge bg="success">{enrolledCount}</Badge></Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;