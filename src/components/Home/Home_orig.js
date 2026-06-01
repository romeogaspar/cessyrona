
import { createUseStyles } from 'react-jss';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom'

import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Button from 'react-bootstrap/Button';
import Figure from 'react-bootstrap/Figure';



const useStyles = createUseStyles({
    spacing: {
        marginTop: 10,
    },
    centering: {
        textAlign: 'center',

    }
});


const Home = () => {
    const classes = useStyles();

    return (
        <>
            <Row>
                <Col md="auto" className={classes.spacing}>
                    <Card>
                        <Figure className={classes.centering}>
                            <Figure.Image
                                width={248}
                                height={550}
                                alt="profile"
                                src="/images/profile8.png"
                                rounded
                            />
                            <Figure.Image
                                width={286}
                                height={180}
                                alt="react"
                                src="/images/logos.png"
                            />
                            <Alert>
                                <Alert.Heading>Let's Build Something Great Together</Alert.Heading>
                                Ready to start your next project? <Nav.Link as={Link} to="/contact"><Button variant="warning">Contact Us</Button></Nav.Link>
                            </Alert>
                        </Figure>
                    </Card>
                </Col>
                <Col>
                    <Card className={classes.spacing} >
                        <Card.Body>
                            <Alert.Heading>Welcome to CessyRona Studio's Web Developing Services </Alert.Heading>
                            <hr />
                            <Card.Text>
                                <Card.Title>Crafting Unique Digital Experiences</Card.Title>
                                Hello! I'm Jagaro, a freelance web developer specializing in creating dynamic and beautiful web pages. I have been in the field for nearly 20 years, and have been loving every minute of it. I am a developer, a tech enthusiast, and an innovator.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className={classes.spacing} >
                        <Card.Body>
                            <Card.Title>What I Can Do For You:</Card.Title>
                            <hr />
                            <Card.Text>
                                <Card.Subtitle>Custom Web Development</Card.Subtitle>
                                Whether you're looking for a simple landing page or a full-blown web application, I've got you covered. I work with the latest technologies to deliver a product that is not only functional but also up-to-date with current trends.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className={classes.spacing} >
                        <Card.Body>
                            <Card.Text>
                                <Card.Subtitle>Responsive Design</Card.Subtitle>
                                With the increasing variety of devices and screen sizes, it's important that your website looks great and works perfectly on all platforms. I developed websites with a mobile-first approach to ensure a seamless user experience on any device.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className={classes.spacing} >
                        <Card.Body>
                            <Card.Text>
                                <Card.Subtitle>Performance Optimization</Card.Subtitle>
                                A fast website is crucial for maintaining user engagement and improving SEO. I follow best practices to optimize performance, ensuring your website loads quickly and runs smoothly.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className={classes.spacing} >
                        <Card.Body>
                            <Card.Text>
                                <Card.Subtitle>Maintenance & Support</Card.Subtitle>
                                I offer ongoing support and maintenance services to keep your website up-to-date and running smoothly. This includes regular updates, security checks, and performance optimization.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </>
    );
}

export default Home;