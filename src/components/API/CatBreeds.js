import React, { useEffect, useState } from "react";
import Pagination from "react-bootstrap/Pagination";
import Table from "react-bootstrap/Table";

const API_URL = "https://catfact.ninja/breeds";

let active = null;
let items = [];
for (let number = 1; number <= 4; number++) {
  items.push(
    <Pagination.Item key={number} active={number === active}>
      {number}
    </Pagination.Item>
  );
}

function CatBreeds() { 

  const [cats, setCats] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setCats(data.data);
      });
  }, []);

  const moreBreeds = async (e) => {
    e.preventDefault();
    const pageNumber = e.target.innerText
    try {
      const url = `https://catfact.ninja/breeds?page=${pageNumber}`;
      const res = await fetch(url);
      const data = await res.json();
      setCats(data.data);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div>
      <h3>Cat Breeds</h3>
      <a href="/facts">
        <h3>Facts About Cat</h3>
      </a>
      <div>
        <Pagination onClick={moreBreeds}>{items}</Pagination>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Breed</th>
            <th>Country</th>
            <th>Origin</th>
            <th>Coat</th>
            <th>Pattern</th>
          </tr>
        </thead>
        {cats.map((cat) => (
          <tbody key={cat.breed}>
            <tr>
              <td>{cat.breed}</td>
              <td>{cat.country}</td>
              <td>{cat.origin}</td>
              <td>{cat.coat}</td>
              <td>{cat.pattern}</td>
            </tr>
          </tbody>
        ))}
      </Table>
    </div>
  );
}
export default CatBreeds;
