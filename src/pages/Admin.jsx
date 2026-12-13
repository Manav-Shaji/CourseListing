import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  courseAdded,
  courseDeleted,
  courseUpdated,
} from "../redux/coursesSlice.js";

const courseFields = [
  ["title", "Course title", "text"],
  ["instructor", "Instructor", "text"],
  ["category", "Category", "text"],
  ["level", "Level", "text"],
  ["language", "Language", "text"],
  ["durationHours", "Duration (hours)", "number"],
  ["price", "Price", "number"],
  ["originalPrice", "Original price", "number"],
  ["image", "Image URL", "url"],
];

function Admin({ courses }) {
  const dispatch = useDispatch();
  const [editingCourse, setEditingCourse] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const course = Object.fromEntries(formData.entries());
    course.durationHours = Number(course.durationHours);
    course.price = Number(course.price);
    course.originalPrice = Number(course.originalPrice);
    course.description = String(formData.get("description")).trim();
    course.isAvailable = formData.get("isAvailable") === "on";
    course.hasCertificate = formData.get("hasCertificate") === "on";
    course.rating = editingCourse?.rating ?? 4.5;
    course.enrolledStudents = editingCourse?.enrolledStudents ?? 0;
    course.isBestseller = editingCourse?.isBestseller ?? false;
    course.isNew = editingCourse?.isNew ?? true;
    course.tags = editingCourse?.tags ?? [course.category.toLowerCase()];
    course.curriculum = editingCourse?.curriculum ?? [
      "Introduction",
      "Core concepts",
      "Practical exercises",
    ];

    if (editingCourse) {
      dispatch(courseUpdated({ ...editingCourse, ...course }));
      setMessage("Course updated.");
    } else {
      dispatch(courseAdded(course));
      setMessage("Course added to the catalog.");
    }
    setEditingCourse(null);
  };

  const handleDelete = (course) => {
    if (window.confirm(`Remove "${course.title}" from the catalog?`)) {
      dispatch(courseDeleted(course.id));
      setMessage("Course removed from the catalog.");
    }
  };

  return (
    <main className="container py-4">
      <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <p className="section-eyebrow">CourseHub administration</p>
          <h1>Manage courses</h1>
        </div>
        <Link className="btn btn-outline-secondary" to="/">
          Back to courses
        </Link>
      </header>
      <section className="border rounded-3 bg-white p-3 p-md-4 mb-4">
        <h2 className="h4">{editingCourse ? "Edit course" : "Add a course"}</h2>
        <form
          className="row g-3"
          key={editingCourse?.id ?? "new-course"}
          onSubmit={handleSubmit}>
          {courseFields.map(([name, label, type]) => (
            <label className="col-md-6" key={name}>
              {label}
              <input
                className="form-control"
                name={name}
                type={type}
                min={type === "number" ? "0" : undefined}
                required
                defaultValue={editingCourse?.[name] ?? ""}
              />
            </label>
          ))}
          <label className="col-12">
            Description
            <textarea
              className="form-control"
              name="description"
              rows="3"
              required
              defaultValue={editingCourse?.description ?? ""}
            />
          </label>
          <label className="col-12 d-flex gap-2 align-items-center">
            <input
              name="isAvailable"
              type="checkbox"
              defaultChecked={editingCourse?.isAvailable ?? true}
            />{" "}
            Available for enrollment
          </label>
          <label className="col-12 d-flex gap-2 align-items-center">
            <input
              name="hasCertificate"
              type="checkbox"
              defaultChecked={editingCourse?.hasCertificate ?? false}
            />{" "}
            Certificate included
          </label>
          <div className="col-12 d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              {editingCourse ? "Save changes" : "Add course"}
            </button>
            {editingCourse && (
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setEditingCourse(null)}>
                Cancel
              </button>
            )}
          </div>
        </form>
        {message && (
          <p className="mt-3 mb-0" role="status">
            {message}
          </p>
        )}
      </section>
      <section>
        <h2 className="h4 mb-3">Catalog ({courses.length})</h2>
        <div className="d-grid gap-2">
          {courses.map((course) => (
            <article
              className="border rounded-3 bg-white p-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
              key={course.id}>
              <span>
                <strong>{course.title}</strong> · {course.instructor}
              </span>
              <span className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-outline-primary"
                  type="button"
                  onClick={() => setEditingCourse(course)}>
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  type="button"
                  onClick={() => handleDelete(course)}>
                  Delete
                </button>
              </span>
            </article>
          ))}
          {courses.length === 0 && <p>No courses are currently listed.</p>}
        </div>
      </section>
    </main>
  );
}

export default Admin;
