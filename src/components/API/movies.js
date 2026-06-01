import { useEffect, useState } from "react";
import MovieBox from "./MovieBox";
import "bootstrap/dist/css/bootstrap.min.css";
import Row from "react-bootstrap/Row";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Button from "react-bootstrap/Button";

const API_URL =
  "https://api.themoviedb.org/3/movie/popular?api_key=3eb436d96f334f7abe79d1ad9a4d4d7c";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");

  const API_SEARCH = `https://api.themoviedb.org/3/search/movie?api_key=3eb436d96f334f7abe79d1ad9a4d4d7c&query=${query}`;

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setMovies(data.results);
      });
  }, []);
  const searchMovie = async (e) => {
    e.preventDefault();
    console.log("Searching");
    try {
      const url = API_SEARCH;
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      setMovies(data.results);
    } catch (e) {
      console.log(e);
    }
  };

  const changeHandler = (e) => {
    setQuery(e.target.value);
  };

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container fluid>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-3"
              style={{ maxHeight: "100px" }}
              navbarScroll
            ></Nav>
            <Form className="d-flex" onSubmit={searchMovie}>
              <Form.Control
                type="search"
                placeholder="Search Movie"
                className="me-2"
                aria-label="Search"
                name="query"
                value={query}
                onChange={changeHandler}
              />
              <Button variant="outline-success" type="submit">
                Search
              </Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="d-flex justify-content-center mt-5">
        {movies.length > 0 ? (
          <Row>
            {movies.map((movieReq) => (
              <MovieBox key={movieReq.id} {...movieReq} />
            ))}
          </Row>
        ) : (
          <h2>Sorry...No movie found</h2>
        )}
      </div>
    </>
  );
}

export default Movies;
