import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background: #1a237e;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
`;

const Logo = styled.h2`
  color: white;
`;

const Menu = styled.div`
  a {
    color: white;
    margin-left: 20px;
    text-decoration: none;
    font-weight: bold;
  }
  a:hover {
    color: #ffca28;
  }
`;

function Navbar() {
  return (
    <Nav>
      <Logo>EduCourses</Logo>
      <Menu>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/about">About</Link>
      </Menu>
    </Nav>
  );
}

export default Navbar;
