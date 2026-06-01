import React, { useEffect, useState } from "react";
import Image from 'react-bootstrap/Image';

const API_URL = 'https://dog.ceo/api/breeds/image/random/4';

function DogBreeds() {
    const [dogImage, setDogImage] = useState([null]);

    useEffect(() => {
        fetch(API_URL)
            .then(response => response.json())
            .then(data => setDogImage(data.message));
    }, []);


    return (
        <div>
            <h3>Dog Breeds</h3>
           {dogImage.map((dog => (
            <Image key={dog} src={dog} width={200} height={200}  roundedCircle/>
           )))}
        </div>
    )
};
export default DogBreeds;