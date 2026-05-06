import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background: #1a237e;
  color: white;
  padding: 40px 20px;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
`;

const FooterSection = styled.div`
  min-width: 200px;
`;

const Copyright = styled.div`
  text-align: center;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.9rem;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>EduCourses</h3>
          <p>Empowering learners worldwide with high-quality online education.</p>
        </FooterSection>
        <FooterSection>
          <h3>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>Home</li>
            <li>Courses</li>
            <li>About</li>
          </ul>
        </FooterSection>
        <FooterSection>
          <h3>Contact Us</h3>
          <p>Email: info@educourses.com</p>
          <p>Phone: +91 9876543210</p>
        </FooterSection>
      </FooterContent>
      <Copyright>
        &copy; {new Date().getFullYear()} EduCourses. All rights reserved.
      </Copyright>
    </FooterContainer>
  );
}

export default Footer;
