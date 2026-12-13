import { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { DEMO_ADMIN_EMAIL, userLogin, userRegister } from '../redux/userSlice.js';

const loginValues = {
  email: '',
  password: '',
};

const registrationValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const loginSchema = Yup.object({
  email: Yup.string()
    .email('Enter a valid email address')
    .required('Email is required'),
  password: Yup.string().required('Password is required'),
});

const registrationSchema = Yup.object({
  name: Yup.string().trim().required('Full name is required'),
  email: Yup.string()
    .email('Enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
});

function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const user = useSelector((state) => state.user.currentUser);
  const [message, setMessage] = useState('');
  const isRegisterPage = location.pathname === '/register';

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  const switchMode = (nextMode) => {
    setMessage('');
    navigate(nextMode === 'register' ? '/register' : '/login', {
      state: location.state,
    });
  };

  const handleSubmit = (values) => {
    setMessage('');

    if (isRegisterPage) {
      const email = values.email.trim().toLowerCase();
      if (users.some((account) => account.email === email)) {
        setMessage('An account already uses this email.');
        return;
      }

      dispatch(
        userRegister({
          name: values.name.trim(),
          email,
          password: values.password,
          role: email === DEMO_ADMIN_EMAIL ? "admin" : "user",
        }),
      );
      setMessage('Account created. Sign in to continue.');
      navigate('/login', { state: location.state });
      return;
    }

    const email = values.email.trim().toLowerCase();
    const account = users.find(
      (item) => item.email === email && item.password === values.password,
    );
    if (!account) {
      setMessage('Email or password is incorrect.');
      return;
    }

    dispatch(userLogin({ name: account.name, email: account.email, role: account.role || "user" }));
    navigate(location.state?.from || "/");
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={7} lg={5}>
          <section className="p-4 p-md-5 border rounded-4 bg-white shadow-sm">
            <p className="section-eyebrow">CourseHub account</p>
            <h1 className="h2 mb-4">
              {isRegisterPage ? 'Create your account' : 'Welcome back'}
            </h1>

            {message && <Alert variant="info" role="status">{message}</Alert>}

            <Formik
              key={isRegisterPage ? 'register' : 'login'}
              initialValues={isRegisterPage ? registrationValues : loginValues}
              validationSchema={isRegisterPage ? registrationSchema : loginSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit: submitForm,
              }) => (
                <Form noValidate onSubmit={submitForm}>
                  {isRegisterPage && (
                    <Form.Group className="mb-3" controlId="coursehub-name">
                      <Form.Label>Full name</Form.Label>
                      <Form.Control
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.name && Boolean(errors.name)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.name}
                      </Form.Control.Feedback>
                    </Form.Group>
                  )}
                  <Form.Group className="mb-3" controlId="coursehub-email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.email && Boolean(errors.email)}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="coursehub-password">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      autoComplete={isRegisterPage ? 'new-password' : 'current-password'}
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.password && Boolean(errors.password)}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.password}
                    </Form.Control.Feedback>
                  </Form.Group>
                  {isRegisterPage && (
                    <Form.Group className="mb-3" controlId="coursehub-confirm-password">
                      <Form.Label>Confirm password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        autoComplete="new-password"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={
                          touched.confirmPassword && Boolean(errors.confirmPassword)
                        }
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.confirmPassword}
                      </Form.Control.Feedback>
                    </Form.Group>
                  )}
                  <Button type="submit" className="w-100">
                    {isRegisterPage ? 'Create account' : 'Sign in'}
                  </Button>
                </Form>
              )}
            </Formik>

            <p className="text-center mt-3 mb-0">
              {isRegisterPage
                ? 'Already have an account? '
                : "Don't have an account? "}
              <button
                type="button"
                className="btn btn-link p-0 align-baseline"
                onClick={() =>
                  switchMode(isRegisterPage ? 'login' : 'register')
                }
              >
                {isRegisterPage ? 'Sign in' : 'Register'}
              </button>
            </p>
            <p className="small text-muted mt-3 mb-0">
              Demo only: account details are stored in this browser and are
              not secure authentication.
            </p>
            <p className="small text-muted mt-2 mb-0">Demo administrator: {DEMO_ADMIN_EMAIL}</p>
          </section>
        </Col>
      </Row>
    </Container>
  );
}

export default Auth;
