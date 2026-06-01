import React from "react";
import { createUseStyles } from 'react-jss';

import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';
import { Nav } from 'react-bootstrap';

const useStyles = createUseStyles({
    spacing: {
        marginTop: 10,
    },
    centering: {
        textAlign: 'center',

    }
});

function Entry(props) {
    const classes = useStyles();
    return (
        <Col className={classes.spacing}>
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={props.imgURL} />
                <Card.Body>
                    <Card.Title>{props.title}</Card.Title>
                    <Card.Text>
                        {props.text}
                        <br />
                        {props.motto}
                    </Card.Text>
                    <Nav.Link as={Link} to={props.link}><Button variant="warning">Contact Us</Button></Nav.Link>
                </Card.Body>
            </Card>
        </Col>
    );
}

export default Entry;