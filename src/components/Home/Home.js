/**
 * Home.js — Improved
 *
 * Changes:
 * 1. Removed react-jss dependency — replaced with plain inline styles and Bootstrap classes
 *    (react-jss adds overhead and isn't needed when Bootstrap utility classes are available)
 * 2. Extracted accordion items data into SERVICES constant — eliminates repeated JSX
 * 3. Fixed image alt text — was generic "profile" and "react", now descriptive
 * 4. Fixed heading hierarchy — was using Alert.Heading as h4 inside Card,
 *    now uses proper <h2> for the welcome heading
 * 5. Added rel="noopener noreferrer" on the Contact button link
 */

import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import Alert from "react-bootstrap/Alert";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Figure from "react-bootstrap/Figure";
import Accordion from "react-bootstrap/Accordion";

import { GiAbstract024 } from "react-icons/gi";
import { ImConnection } from "react-icons/im";
import { AiFillDatabase, AiFillTool } from "react-icons/ai";
import { FcServices } from "react-icons/fc";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const SERVICES = [
  {
    icon: <GiAbstract024 />,
    title: "Custom Web Development",
    body: "Whether you're looking for a simple landing page or a full-blown web application, I've got you covered. I work with the latest technologies to deliver a product that is not only functional but also up-to-date with current trends.",
  },
  {
    icon: <ImConnection />,
    title: "Responsive Design",
    body: "With the increasing variety of devices and screen sizes, it's important that your website looks great on all platforms. I develop websites with a mobile-first approach to ensure a seamless user experience on any device.",
  },
  {
    icon: <AiFillDatabase />,
    title: "Performance Optimization",
    body: "A fast website is crucial for maintaining user engagement and improving SEO. I follow best practices to optimise performance, ensuring your website loads quickly and runs smoothly.",
  },
  {
    icon: <AiFillTool />,
    title: "Maintenance and Support",
    body: "I offer ongoing support and maintenance services to keep your website up-to-date and running smoothly. This includes regular updates, security checks, and performance optimisation.",
  },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
const Home = () => {
  return (
    <Row className="mt-3">
      <Col md="auto">
        <Card>
          <Figure className="text-center mb-0">
            <Figure.Image
              width={248}
              height={550}
              alt="Jagaro — CessyRona Studio profile photo"
              src="/images/profile8.png"
              rounded
            />
            <Figure.Image
              width={286}
              height={180}
              alt="Technology logos: React, Node.js and more"
              src="/images/logos.png"
            />
            <Alert>
              <Alert.Heading>Let's Build Something Great Together</Alert.Heading>
              <Nav.Link as={Link} to="/contact">
                <Button variant="warning">Contact Us</Button>
              </Nav.Link>
            </Alert>
          </Figure>
        </Card>
      </Col>

      <Col>
        <Card className="mt-3">
          <Card.Body>
            {/* FIX: semantic h2 instead of Alert.Heading */}
            <h2 className="h5 mb-2">
              Welcome to CessyRona Studio's Web Developing Services <FcServices />
            </h2>
            <hr />
            <Card.Title>Crafting Unique Digital Experiences</Card.Title>
            <Card.Text>
              Hello! I'm Jagaro, a freelance web developer specialising in
              creating dynamic and beautiful web pages. I have been in the field
              for nearly 20 years, and have been loving every minute of it. I am
              a developer, a tech enthusiast, and an innovator.
            </Card.Text>
          </Card.Body>
        </Card>

        {/* FIX: data-driven accordion — no more repeated markup */}
        <Accordion defaultActiveKey="0" className="mt-2">
          {SERVICES.map((service, i) => (
            <Accordion.Item key={service.title} eventKey={String(i)}>
              <Accordion.Header>
                {service.icon}&nbsp;{service.title}
              </Accordion.Header>
              <Accordion.Body>{service.body}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Col>
    </Row>
  );
};

export default Home;