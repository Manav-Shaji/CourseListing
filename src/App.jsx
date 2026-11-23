import { useState } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CourseDetails from './pages/CourseDetails';
import Cart from './pages/Cart';
import './App.css';

function AppContent() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [notice, setNotice] = useState('');

  const toggleWishlist = (courseId) => {
    setWishlist((previous) => previous.includes(courseId)
      ? previous.filter((id) => id !== courseId)
      : [...previous, courseId]);
  };

  const addToCart = (course) => {
    if (!course.isAvailable) {
      setNotice('This course is currently unavailable.');
      return;
    }
    if (enrolledCourses.some((item) => item.id === course.id)) {
      setNotice('You are already enrolled in this course.');
      return;
    }
    if (cart.some((item) => item.id === course.id)) {
      setNotice('This course is already in your cart.');
      return;
    }
    setCart((previous) => [...previous, course]);
    setNotice(`${course.title} added to your cart.`);
  };

  const removeFromCart = (courseId) => {
    setCart((previous) => previous.filter((item) => item.id !== courseId));
  };

  const enroll = () => {
    setEnrolledCourses((previous) => {
      const existingIds = new Set(previous.map((course) => course.id));
      return [...previous, ...cart.filter((course) => !existingIds.has(course.id))];
    });
    setNotice(`Enrollment completed for ${cart.length} course(s).`);
    setCart([]);
  };

  return (
    <>
      <Navbar cartCount={cart.length} wishlistCount={wishlist.length} enrolledCount={enrolledCourses.length} />
      {notice && <div className="container pt-3"><Alert variant="info" dismissible onClose={() => setNotice('')}>{notice}</Alert></div>}
      <Routes>
        <Route path="/" element={<Home wishlist={wishlist} cart={cart} enrolledCourses={enrolledCourses} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />} />
        <Route path="/course/:id" element={<CourseDetails cart={cart} onAddToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} onRemove={removeFromCart} onEnroll={enroll} />} />
        <Route path="*" element={<main className="container py-5"><h2>Page not found</h2></main>} />
      </Routes>
      <footer className="site-footer text-center py-4 mt-5"><p className="mb-0">© 2026 CourseHub. Learn at your own pace.</p></footer>
    </>
  );
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

export default App;