import React, { useState } from "react";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const API_IMG = "https://image.tmdb.org/t/p/w500/";

const MovieBox = ({
  title,
  poster_path,
  vote_average,
  release_date,
  overview,
}) => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <Col>
      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src={API_IMG + poster_path} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Button onClick={handleShow}>View More</Button>
          <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
              <Modal.Title>
                <h2>{title}</h2>
              </Modal.Title>
            </Modal.Header>
            <img
              style={{ width: "14rem" }}
              src={API_IMG + poster_path}
              alt="movie"
            />
            <Modal.Body>
              <p>
                <h5>IMDb: {vote_average}</h5>
                <h4>Release Date: {release_date}</h4>
                {overview}
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default MovieBox;
