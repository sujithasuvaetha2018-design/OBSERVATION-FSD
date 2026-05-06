import React from "react";
import styles from "./CourseList.module.css";

function CourseList({ courses }) {
  return (
    <div style={{ textAlign: "center", padding: "30px" }}> 
      <ul className={styles.list}>
        {courses.map((course) => (
          <li key={course.id} className={styles.card}>
            <h3>{course.title}</h3>
            <p>{course.desc}</p>
            <button>Enroll</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseList;
