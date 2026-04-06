import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Shaik Raafiya</span> from{" "}
            <span className="purple">India</span>.
            <br />
            <br />
            I am currently pursuing a degree in Computer Science and have a
            strong interest in software development and problem solving.
            <br />
            <br />I have gained practical experience as a{" "}
            <span className="purple">Full Stack Developer Intern</span>, where I
            worked on building scalable web applications using the MERN stack.
            <br />
            <br />
            My technical skills include{" "}
            <span className="purple">
              Java, Python, C++, React.js, Node.js, and MongoDB
            </span>
            along with a solid foundation in Data Structures and Algorithms.
            <br />
            <br />
            I have also explored Artificial Intelligence and Machine Learning by
            developing deep learning models and intelligent applications.
            <br />
            <br />
            Apart from coding, I enjoy:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Solving Coding Problems 💻
            </li>
            <li className="about-activity">
              <ImPointRight /> Building Real-World Projects 🚀
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring New Technologies 🌐
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Passionate about building scalable software."{" "}
          </p>
          <footer className="blockquote-footer">Shaik Raafiya</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
