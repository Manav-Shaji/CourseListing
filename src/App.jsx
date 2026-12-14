import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CourseDetails from './pages/CourseDetails';
import Cart from './pages/Cart';
import './App.css';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import { courseWishlistToggled, coursesEnrolled as enrollCourses } from './redux/userSlice.js';
import Admin from './pages/Admin';
import Protect from './utils/Protect';
import Unauthorized from './pages/Unauthorized';
import { loadFromStorage } from './redux/store.js';

const CART_STORAGE_KEY = 'coursehub-cart';

function AppContent() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const courses = useSelector((state) => state.courses);
  const userKey = user?.email || 'guest';
  const wishlist = useSelector((state) => state.user.wishlistByUser[userKey] || []);
  const enrolledCourses = useSelector((state) => state.user.enrolledByUser[userKey] || []);
  const [cart, setCart] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, [])
      .map((courseId) => courses.find((course) => course.id === courseId))
      .filter(Boolean),
  );
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart.map((course) => course.id)),
    );
  }, [cart]);

  const toggleWishlist = (courseId) => {
    dispatch(courseWishlistToggled(courseId));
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
    setCart([...cart, course]);
    setNotice(`${course.title} added to your cart.`);
  };

  const removeFromCart = (courseId) => {
    setCart(cart.filter((course) => course.id !== courseId));
  };

  const enroll = () => {
    dispatch(enrollCourses(cart));
    setNotice(`Enrollment completed for ${cart.length} course(s).`);
    setCart([]);
  };

  return (
    <>
      <Navbar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        enrolledCount={enrolledCourses.length}
      />
      {notice && (
        <div className="container pt-3">
          <Alert variant="info" dismissible onClose={() => setNotice("")}>
            {notice}
          </Alert>
        </div>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              courses={courses}
              wishlist={wishlist}
              cart={cart}
              enrolledCourses={enrolledCourses}
              onToggleWishlist={toggleWishlist}
              onAddToCart={addToCart}
            />
          }
        />
        <Route
          path="/course/:id"
          element={<CourseDetails courses={courses} cart={cart} onAddToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart cart={cart} onRemove={removeFromCart} onEnroll={enroll} />
          }
        />
        <Route
          path="/profile"
          element={
            <Profile enrolledCourses={enrolledCourses} />
          }
        />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route element={<Protect />}>
          <Route path="/admin" element={<Admin courses={courses} />} />
        </Route>
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route
          path="*"
          element={
            <main className="container py-5">
              <h2>Page not found</h2>
            </main>
          }
        />
      </Routes>
      <footer className="site-footer text-center py-4 mt-5">
        <p className="mb-0">© 2026 CourseHub. Learn at your own pace.</p>
      </footer>
    </>
  );
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

export default App;