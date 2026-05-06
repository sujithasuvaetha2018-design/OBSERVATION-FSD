import React from "react";
import CourseList from "../components/CourseList";

function Courses() {

  const courses = [
    { id: 1, title: "React Development", desc: "Learn to build modern web apps" },
    { id: 2, title: "Java Programming", desc: "Complete Java fundamentals" },
    { id: 3, title: "Web Design", desc: "HTML, CSS, UI design" },
    { id: 4, title: "Python Basics", desc: "Learn Python for beginners" },
    { id: 5, title: "Node.js", desc: "Backend development with Node" },
    { id: 6, title: "Data Structures", desc: "Learn algorithms and DS" },
    { id: 7, title: "Machine Learning", desc: "Intro to ML concepts" },
    { id: 8, title: "Angular", desc: "Frontend with Angular" },
  ];

  return (
    <div>
      <CourseList courses={courses} />
    </div>
  );
}

export default Courses;
