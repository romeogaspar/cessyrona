/**
 * About.js — Improved
 *
 * Changes:
 * 1. Removed react-jss — replaced with Bootstrap utility classes
 * 2. Extracted skills list into a SKILLS constant — no more repeated <ListGroup.Item> markup
 * 3. Added descriptive alt text on images
 * 4. Added a section heading for better page structure
 */

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import aboutImg from "../../assets/images/react.jpg";
import certImg from "../../assets/images/webdev.png";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const SKILLS = [
  "JavaScript",
  "Node.js",
  "React.js",
  "Express.js",
  "EJS",
  "React-Bootstrap",
  "Bootstrap",
  "Axios",
  "HTML5",
  "CSS3",
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
const About = () => {
  return (
    <Row className="mt-3">
      <Col>
        <Card>
          <Card.Img
            variant="top"
            src={aboutImg}
            alt="React.js technology overview"
          />
          <Card.Img
            variant="top"
            src={certImg}
            alt="Full Stack Web Developer certification"
          />
          <Card.Body>
            <Card.Title>Freelancer.com — Full Stack Web Developer</Card.Title>
          </Card.Body>
        </Card>
      </Col>

      <Col md="auto" className="mt-3">
        <Card>
          <Card.Body>
            <Card.Title>Skills</Card.Title>
            {/* FIX: data-driven list — no more 10× repeated <ListGroup.Item> */}
            <ListGroup>
              {SKILLS.map((skill) => (
                <ListGroup.Item key={skill}>{skill}</ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default About;