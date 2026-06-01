
import { createUseStyles } from 'react-jss';

import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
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

const Pricing = () => {
    const classes = useStyles();
    return (
        <Row>
            <Col className={classes.spacing}>
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src="/images/services_1.png" />
                    <Card.Body>
                        <Card.Title>Personal Website</Card.Title>
                        <Card.Text>
                            Share your personal brand, portfolio, or thoughts with the world.
                            <br />
                            For Quality Works and Affordable Price.
                        </Card.Text>
                        <Nav.Link as={Link} to="/contact"><Button variant="warning">Contact Us</Button></Nav.Link>
                    </Card.Body>
                </Card>
            </Col>
            <Col className={classes.spacing}>
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src="/images/services_2.png" />
                    <Card.Body>
                        <Card.Title>Blog Website</Card.Title>
                        <Card.Text>
                            Offer your visitors a regularly updated unique content each time they view your site.
                            <br />
                            For Quality Works and Affordable Price.
                        </Card.Text>
                        <Nav.Link as={Link} to="/contact"><Button variant="warning">Contact Us</Button></Nav.Link>
                    </Card.Body>
                </Card>
            </Col>
            <Col className={classes.spacing}>
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src="/images/img_2.jpg" />
                    <Card.Body>
                        <Card.Title>Business Website</Card.Title>
                        <Card.Text>
                            Establish your online presence. Build a brand and advance your entrepreneurship goals.
                            <br />
                            For Quality Works and Affordable Price.
                        </Card.Text>
                        <Nav.Link as={Link} to="/contact"><Button variant="warning">Contact Us</Button></Nav.Link>
                    </Card.Body>
                </Card>
            </Col>
            <Col className={classes.spacing}>
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src="/images/donation.png" />
                    <Card.Body>
                        <Card.Title>Non-profit Website</Card.Title>
                        <Card.Text>
                            Charitable or Non-profit organizations. Promote your cause and solicit donations.
                            <br />
                            For Quality Works and Affordable Price.
                        </Card.Text>
                        <Nav.Link as={Link} to="/contact"><Button variant="warning">Contact Us</Button></Nav.Link>
                    </Card.Body>
                </Card>
            </Col>

        </Row>
    );
}

export default Pricing;