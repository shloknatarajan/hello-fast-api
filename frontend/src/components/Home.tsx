import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Message {
  message: string;
  random_number: number;
}

const Home: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const [randomNumber, setRandomNumber] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await axios.get<Message>('/api/hello');
        setMessage(response.data.message);
        setRandomNumber(response.data.random_number);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch message');
        setLoading(false);
      }
    };

    fetchMessage();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="home">
      <h1>Welcome to FastAPI + React</h1>
      <p>Message from server: {message}</p>
      <p>Random number: {randomNumber}</p>
    </div>
  );
};

export default Home;
