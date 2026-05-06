import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import CourseList from "../components/CourseList";

function Home() {
  const navigate = useNavigate();
  const topRef = useRef();

  const featuredCourses = [
    { id: 1, title: "React Development", desc: "Learn to build modern web apps" },
    { id: 2, title: "Java Programming", desc: "Complete Java fundamentals" },
    { id: 3, title: "Web Design", desc: "HTML, CSS, UI design" },
  ];

  const goToCourses = () => {
    navigate("/courses");
  };

  return (
    <div ref={topRef}>
      <div
        style={{
          background: "linear-gradient(120deg, #3949ab, #5c6bc0)",
          color: "white",
          textAlign: "center",
          padding: "100px 20px",
        }}
      >
        <h1>Learn New Skills Online</h1>
        <p>Choose the best course and start learning today!</p>
        <button
          onClick={goToCourses}
          style={{ 
            background: "#ffca28", 
            border: "none", 
            padding: "10px 30px", 
            borderRadius: "5px",
            fontSize: "1.1rem",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "20px"
          }}
        >
          View All Courses
        </button>
      </div>

      <div style={{ padding: "50px 20px" }}>
        <h2 style={{ textAlign: "center", color: "#1a237e", marginBottom: "30px" }}>Featured Courses</h2>
        <CourseList courses={featuredCourses} />
      </div>

      <div style={{ backgroundColor: "#f5f5f5", padding: "40px 20px", textAlign: "center" }}>
        <h2 style={{ color: "#1a237e" }}>Why Choose Us?</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "40px", marginTop: "30px", flexWrap: "wrap" }}>
          <div style={{ maxWidth: "250px" }}>
            <h3>Expert Tutors</h3>
            <p>Learn from industry professionals with years of experience.</p>
          </div>
          <div style={{ maxWidth: "250px" }}>
            <h3>Flexible Learning</h3>
            <p>Access courses anytime, anywhere, at your own pace.</p>
          </div>
          <div style={{ maxWidth: "250px" }}>
            <h3>Certificates</h3>
            <p>Get recognized for your skills with course completion certificates.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
