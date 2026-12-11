import { Badge, Button, Card, Container } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { userLogout } from '../redux/userSlice.js';

function Profile({ enrolledCourses }) {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container className="py-5">
      <Card className="mx-auto shadow-sm" style={{ maxWidth: '760px' }}>
        <Card.Body className="p-4 p-md-5">
          <p className="section-eyebrow">Your CourseHub account</p>
          <h1 className="mb-1">{user.name}</h1>
          <p className="text-muted">{user.email}</p>

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-4">
            <div>
              <h2 className="h4 mb-1">My learning</h2>
              <p className="text-muted mb-0">
                {enrolledCourses.length === 1
                  ? '1 enrolled course'
                  : `${enrolledCourses.length} enrolled courses`}
              </p>
            </div>
            <Button as={Link} to="/#my-learning" variant="outline-primary">
              Browse courses
            </Button>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="empty-state empty-state--learning mt-3">
              <h3>No courses yet</h3>
              <p className="mb-0">
                Enroll in a course and it will appear here.
              </p>
            </div>
          ) : (
            <div className="d-grid gap-2 mt-3">
              {enrolledCourses.map((course) => (
                <div
                  className="d-flex align-items-center justify-content-between gap-3 border rounded-3 p-3"
                  key={course.id}
                >
                  <div>
                    <h3 className="h6 mb-1">{course.title}</h3>
                    <p className="text-muted mb-0">{course.instructor}</p>
                  </div>
                  <Badge bg="success">Enrolled</Badge>
                </div>
              ))}
            </div>
          )}

          <Button
            className="mt-4"
            variant="outline-secondary"
            onClick={() => dispatch(userLogout())}
          >
            Sign out
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Profile;
