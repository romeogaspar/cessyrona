import { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Pagination from "react-bootstrap/Pagination";

const FACTS_URL = 'https://catfact.ninja/facts';

let active = null;
let items = [];
for (let number = 1; number <= 34; number++) {
    items.push(
        <Pagination.Item key={number} active={number === active}>
            {number}
        </Pagination.Item>
    )
}

function CatFacts() {
    const [facts, setFacts] = useState([]);

    useEffect(() => {
        fetch(FACTS_URL)
            .then((res) => res.json())
            .then(data => {
                console.log(data)
                setFacts(data.data);
            })
    }, []);

    const moreFacts = async (e) => {
        e.preventDefault();
        try {
            const url = `https://catfact.ninja/facts?page=${e.target.innerText}`;
            const response = await fetch(url);
            const data = await response.json();
            setFacts(data.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <div>
                <h3>Facts About Cats</h3>
                <a href="/breeds"><h3>Cat Breeds</h3></a>
            </div>
            <Row>
                <Col>
                    <Pagination onClick={moreFacts}>{items}</Pagination>
                    {facts.map((fact => (
                        <Card className="e-card-horizontal" key={fact.fact} style={{ width: 'auto', marginBlock: '2px' }}>
                            <Card.Body>
                                {fact.fact}
                            </Card.Body>
                        </Card>
                    )))}
                </Col></Row>
        </>

    )
}

export default CatFacts;