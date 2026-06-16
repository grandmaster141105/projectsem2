import { useEffect, useState } from "react";

const STORAGE_KEY = "student-dashboard-courses";
const defaultCourses = [
  { id: 1, name: "Calculus I", instructor: "Dr. Patel", progress: 78 },
  { id: 2, name: "English Literature", instructor: "Prof. Kim", progress: 92 },
  { id: 3, name: "Biology Lab", instructor: "Dr. Nguyen", progress: 64 },
];

const loadCourses = () => {
  if (typeof window === "undefined") return defaultCourses;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultCourses;
  try {
    return JSON.parse(saved);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return defaultCourses;
  }
};

export default function Courses() {
  const [courses, setCourses] = useState(loadCourses);
  const [courseName, setCourseName] = useState("");
  const [instructor, setInstructor] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editInstructor, setEditInstructor] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  const updateProgress = (id, progress) => {
    setCourses((current) => current.map((course) => (course.id === id ? { ...course, progress } : course)));
  };

  const addCourse = (event) => {
    event.preventDefault();
    if (!courseName.trim() || !instructor.trim()) return;
    setCourses((current) => [
      ...current,
      { id: Date.now(), name: courseName.trim(), instructor: instructor.trim(), progress: 0 },
    ]);
    setCourseName("");
    setInstructor("");
  };

  const startEditingInstructor = (id, currentInstructor) => {
    setEditingId(id);
    setEditInstructor(currentInstructor);
  };

  const saveInstructor = (id) => {
    if (!editInstructor.trim()) return;
    setCourses((current) =>
      current.map((course) =>
        course.id === id ? { ...course, instructor: editInstructor.trim() } : course
      )
    );
    setEditingId(null);
    setEditInstructor("");
  };

  const removeCourse = (id) => {
    setCourses((current) => current.filter((course) => course.id !== id));
  };

  return (
    <div className="page-panel">
      <h2>Courses</h2>
      <p>Review your enrolled classes and track progress.</p>

      <form className="course-form" onSubmit={addCourse}>
        <h3>Add New Course</h3>
        <input
          type="text"
          value={courseName}
          placeholder="Course name"
          onChange={(event) => setCourseName(event.target.value)}
        />
        <input
          type="text"
          value={instructor}
          placeholder="Instructor name"
          onChange={(event) => setInstructor(event.target.value)}
        />
        <button type="submit" className="button button-primary">
          Add Course
        </button>
      </form>

      <div className="table-card">
        <div className="table-row table-header">
          <div>Course</div>
          <div>Instructor</div>
          <div>Progress</div>
          <div>Actions</div>
        </div>
        {courses.map((course) => (
          <div key={course.id} className="table-row course-row">
            <div>{course.name}</div>
            <div className="instructor-cell">
              {editingId === course.id ? (
                <div className="edit-instructor">
                  <input
                    type="text"
                    value={editInstructor}
                    onChange={(event) => setEditInstructor(event.target.value)}
                    autoFocus
                  />
                  <button
                    className="button button-primary"
                    onClick={() => saveInstructor(course.id)}
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="instructor-display">
                  <span>{course.instructor}</span>
                  <button
                    className="button button-secondary"
                    onClick={() => startEditingInstructor(course.id, course.instructor)}
                  >
                    Change
                  </button>
                </div>
              )}
            </div>
            <div className="course-progress">
              <span>{course.progress}%</span>
              <input
                type="range"
                min="0"
                max="100"
                value={course.progress}
                onChange={(event) => updateProgress(course.id, parseInt(event.target.value, 10))}
              />
            </div>
            <div>
              <button
                className="button button-secondary"
                onClick={() => removeCourse(course.id)}
                title="Remove course"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
