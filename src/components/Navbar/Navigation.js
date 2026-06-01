/**
 * Navigation.js — Improved
 *
 * Changes:
 * 1. Moved <BrowserRouter> out — it belongs in index.js, not inside Navigation
 * 2. Offcanvas content extracted to a separate <WhatIsFullStack> component
 * 3. NavDropdown items use <Link> consistently instead of href (avoids full page reload)
 * 4. Added aria-label on Navbar.Toggle for accessibility
 * 5. Removed unused imports
 */

import { useState } from "react";
import { Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link, Routes, Route } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Offcanvas from "react-bootstrap/Offcanvas";
import Button from "react-bootstrap/Button";

import Home from "../Home/Home";
import About from "../About/About";
import Pricing from "../Pricing/Pricing";
import Contact from "../Contact/Contact";
import Notfound from "../Notfound/Notfound";
import Personal from "../Personal/Personal";
import Movies from "../API/Movies";
import Weather from "../API/Weather";
import CatBreeds from "../API/CatBreeds";
import CatFacts from "../API/CatFacts";
import DogBreeds from "../API/DogBreeds";
import SearchAPI from "../API/SearchAPI";
import Jokes from "../API/Jokes";

import "./Navbar.css";

// ---------------------------------------------------------------------------
// Offcanvas content extracted to its own component
// ---------------------------------------------------------------------------
function WhatIsFullStack() {
  return (
    <>
      <Card className="mb-3">
        <Card.Body>
          <Card.Title>What is a Full Stack Web Developer?</Card.Title>
          <Card.Text>
            A full-stack web developer handles databases, servers, systems
            engineering, and clients. They are proficient in both front-end and
            back-end development, able to build fully fledged and complex
            websites or web applications.
          </Card.Text>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <Card.Title>What a Full Stack Developer Does</Card.Title>
          {[
            {
              subtitle: "Front-End Development",
              text: "Creating the parts of a website users interact with — HTML, CSS, JavaScript, and frameworks like React, Angular, or Vue.js.",
            },
            {
              subtitle: "Back-End Development",
              text: "Server-side programming and databases using Node.js, Python, Ruby, or Java with SQL or similar.",
            },
            {
              subtitle: "Version Control / Git",
              text: "Tracking changes and collaborating with other developers using tools like Git.",
            },
            {
              subtitle: "Basic Design Abilities",
              text: "Understanding design principles to implement a designer's vision in code.",
            },
            {
              subtitle: "HTTP and REST",
              text: "Understanding HTTP protocols and REST practices for integrating front-end and back-end.",
            },
            {
              subtitle: "Web Architecture",
              text: "Structuring code, separating files, and organising data in databases efficiently.",
            },
          ].map(({ subtitle, text }) => (
            <div key={subtitle} className="mb-3">
              <Card.Subtitle className="mb-1 fw-semibold">{subtitle}</Card.Subtitle>
              <Card.Text>{text}</Card.Text>
            </div>
          ))}
        </Card.Body>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
function Navigation() {
  const [show, setShow] = useState(false);

  return (
    <>
      <Offcanvas show={show} onHide={() => setShow(false)}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>CessyRona Studio</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <WhatIsFullStack />
        </Offcanvas.Body>
      </Offcanvas>

      <Navbar collapseOnSelect expand="lg" sticky="top" bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand>
            <Button variant="warning" onClick={() => setShow(true)}>
              CessyRona Studio
            </Button>
          </Navbar.Brand>
          {/* FIX: added aria-label for accessibility */}
          <Navbar.Toggle
            aria-controls="responsive-navbar-nav"
            aria-label="Toggle navigation"
          />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="mr-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About Me</Nav.Link>
              <Nav.Link as={Link} to="/pricing">Services</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>
              {/* FIX: use Link for SPA navigation instead of href (avoids page reload) */}
              <NavDropdown title="Sample APIs" id="navbarScrollingDropdown">
                <NavDropdown.Item as={Link} to="/movies">Movie API</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/weather">Weather API</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/cats">Cat Breeds API</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dogs">Dog Photos API</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/search">Search API</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/joke">Random Jokes API</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/cats" element={<CatBreeds />} />
        <Route path="/dogs" element={<DogBreeds />} />
        <Route path="/search" element={<SearchAPI />} />
        <Route path="/joke" element={<Jokes />} />
        <Route path="/facts" element={<CatFacts />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/personal" element={<Personal />} />
        {/* FIX: added path="*" so 404 route actually catches unmatched paths */}
        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
}

export default Navigation;