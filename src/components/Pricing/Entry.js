/**
 * Entry.js — Improved
 *
 * Changes:
 * 1. Removed react-jss — replaced with Bootstrap utility classes
 * 2. Fixed Card width — hardcoded "18rem" caused overflow on small screens,
 *    now uses w-100 so it fills the column responsively
 * 3. Split title and price into separate elements for better visual hierarchy
 * 4. Added descriptive alt text on the card image
 */

import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import { Link } from "react-router-dom";

function Entry({ imgURL, title, text, price, motto, link }) {
  return (
    <Col className="mt-3">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={imgURL}
          alt={`${title} service illustration`}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title>{title}</Card.Title>
          <p className="text-warning fw-semibold mb-2">{price}</p>
          <Card.Text className="flex-grow-1">
            {text}
            <br />
            <span className="text-muted">{motto}</span>
          </Card.Text>
          <Nav.Link as={Link} to={link} className="p-0 mt-2">
            <Button variant="warning" className="w-100">
              Contact Us
            </Button>
          </Nav.Link>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Entry;