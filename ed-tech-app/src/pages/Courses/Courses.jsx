import { useEffect, useState } from "react";
import axios from "axios";
import "./Courses.css";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/courses",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setCourses(res.data);
    };

    fetch();
  }, []);

  return (
    <div className="courses-page">
      <h2 className="courses-title">Courses</h2>

      <div className="courses-container">
        {courses.map((c) => (
          <div key={c._id} className="course-card">
            <h3>{c.title}</h3>
            <p>{c.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}