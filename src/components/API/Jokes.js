import React, { useEffect, useState } from "react";

const API_URL = 'https://official-joke-api.appspot.com/random_joke';


const Jokes = () => {
    const [jokes, setJokes] = useState(null);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        const fetchJokes = async () => {
            setLoading(true);
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                setJokes(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };
        fetchJokes();
    }, []);

    if (loading) {
        return <span>Loading a joke...</span>
    }

    return (
        <div>
            {jokes &&
                <p key={jokes.id}>{jokes.setup}<br />
                    {jokes.punchline}</p>}
        </div>
    );
}

export default Jokes;