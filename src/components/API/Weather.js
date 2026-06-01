import React, { useState } from "react";
import axios from "axios";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Weather() {
    const [city, setCity] = useState('');
    const [weatherInfo, setWeatherInfo] = useState(null);
   

    async function getWeather() {
        
        const apiKey = 'c4fc39b79e99894663ab9c89e22ca474'
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        await axios.get(url).then((response) => {
            setWeatherInfo(response.data);
        })
            .catch(err => {
                alert("City not found");
            });
    }


    return (
        <>

            <Card style={{ width: '18rem' }}>
                <Form onSubmit={getWeather}>
                    <Form.Control
                        style={{ textAlign: 'center' }}
                        type="search"
                        placeholder="Enter city name"
                        className="me-2"
                        aria-label="Search"
                        name="query"
                        value={city} onChange={(e) => setCity(e.target.value)}
                    />

                </Form><Button variant="success" onClick={getWeather}>Get Weather</Button>

                {weatherInfo && (
                    <Card.Body>
                        <Card.Title>Weather in {weatherInfo.name}</Card.Title>
                        <Card.Text>
                            Temperature: {weatherInfo.main.temp}°C
                            <br />
                            Humidity: {weatherInfo.main.humidity}%
                            <br />
                            Wind: {weatherInfo.wind.speed} m/s
                            <br />
                            Weather Condition: {weatherInfo.weather[0].description}
                        </Card.Text>
                    </Card.Body>
                )}
            </Card>
        </>
    );
}

export default Weather;