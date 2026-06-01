import React from 'react';
import Row from 'react-bootstrap/Row';
import Entry from './Entry';
import service_contents from './service_content';


const Pricing = () => {

    return (
        <Row>
            {service_contents.map(serviceContents => (
                <Entry
                    key={serviceContents.title}
                    imgURL={serviceContents.imgURL}
                    title={serviceContents.title}
                    text={serviceContents.text}
                    price={serviceContents.price}
                    motto={serviceContents.motto}
                    link={serviceContents.link}
                />
            ))}
        </Row>
    );
}

export default Pricing;