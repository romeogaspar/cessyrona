/**
 * Contact.js — Improved
 *
 * Changes:
 * 1. Fixed critical bug: `validated` state was being used for BOTH form values AND
 *    Bootstrap's validation boolean — these are two different things. Split into
 *    `formData` (field values) and `isValidated` (Bootstrap validation trigger).
 * 2. Added a success message after form submission
 * 3. Added basic email format check before sending
 * 4. Added a loading state so the button disables while sending
 * 5. Removed react-jss (wasn't even used in this file)
 */

import { useState } from "react";
import { send } from "emailjs-com";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Image from "react-bootstrap/Image";
import Alert from "react-bootstrap/Alert";

const INITIAL_FORM = { from_name: "", email: "", message: "" };

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  // FIX: separated validation flag from form data
  const [isValidated, setIsValidated] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsValidated(true);

    const { from_name, email, message } = formData;

    // FIX: basic validation before hitting the API
    if (!from_name || !email || !message) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSending(true);
    send("service_nvma4wj", "template_85grc0m", formData, "2mrNULEVx6SbA-oo9")
      .then(() => {
        setSent(true);
        setFormData(INITIAL_FORM);
        setIsValidated(false);
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setError("Something went wrong. Please try again.");
      })
      .finally(() => setIsSending(false));
  };

  if (sent) {
    return (
      <Alert variant="success" className="mt-4">
        <Alert.Heading>Message sent! ✅</Alert.Heading>
        <p>Thanks for reaching out. I'll get back to you soon.</p>
        <Button variant="outline-success" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </Alert>
    );
  }

  return (
    <Row className="mt-3">
      <Col>
        {/* FIX: isValidated (boolean) passed to Bootstrap's validated prop */}
        <Form noValidate validated={isValidated} onSubmit={handleSubmit}>
          <Form.Group as={Col} className="mb-3" controlId="validationName">
            <Form.Label>Name</Form.Label>
            <Form.Control
              required
              type="text"
              name="from_name"
              value={formData.from_name}
              onChange={handleChange}
              placeholder="Your Name"
            />
            <Form.Control.Feedback type="invalid">
              Please enter your name.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} className="mb-3" controlId="validationEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
            />
            <Form.Control.Feedback type="invalid">
              Please enter a valid email address.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} className="mb-3" controlId="validationMessage">
            <Form.Label>Message</Form.Label>
            <Form.Control
              required
              as="textarea"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
            />
            <Form.Control.Feedback type="invalid">
              Please write a message.
            </Form.Control.Feedback>
          </Form.Group>

          {error && <Alert variant="danger">{error}</Alert>}

          <Button variant="warning" type="submit" disabled={isSending}>
            {isSending ? "Sending…" : "Send Message"}
          </Button>
        </Form>
      </Col>

      <Col md="auto">
        <Image src="/images/img_1.jpg" fluid rounded alt="Contact illustration" />
      </Col>
    </Row>
  );
}

export default Contact;