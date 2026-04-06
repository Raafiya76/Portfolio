import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am a highly motivated Computer Science undergraduate with a
              strong passion for software development and problem solving. I
              enjoy designing efficient solutions and building scalable
              applications that address real-world challenges.
              <br />
              <br />I have hands-on experience as a
              <b className="purple"> Full Stack Developer Intern </b>, where I
              developed web applications using the MERN stack, focusing on
              performance, scalability, and user experience.
              <br />
              <br />
              My technical expertise includes
              <i>
                <b className="purple">
                  {" "}
                  Java, Python, C++, React.js, Node.js, and MongoDB{" "}
                </b>
              </i>
              , along with a solid foundation in
              <b className="purple"> Data Structures and Algorithms </b>,
              Object-Oriented Programming, and Database Management Systems.
              <br />
              <br />
              I have also worked on Artificial Intelligence and Machine Learning
              projects, including developing deep learning models for image
              classification and building intelligent applications.
              <br />
              <br />I am committed to continuous learning and actively
              participate in hackathons and real-world projects to strengthen my
              development and problem-solving skills.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
