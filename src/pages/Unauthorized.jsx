import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <main className="container py-5">
      <h1>403 - Unauthorized</h1>
      <p>You do not have permission to access this page.</p>
      <Link className="btn btn-primary" to="/">
        Return to courses
      </Link>
    </main>
  );
}

export default Unauthorized;
