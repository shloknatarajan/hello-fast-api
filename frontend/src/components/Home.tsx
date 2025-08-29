import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Message {
  message: string;
  random_number: number;
}

const Home: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const [randomNumber, setRandomNumber] = useState<number>(0);
  const [initialLoading, setInitialLoading] = useState<boolean>(true);
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchMessage = async (isInitial = false) => {
    try {
      if (isInitial) {
        setInitialLoading(true);
      } else {
        setButtonLoading(true);
      }
      const response = await axios.get<Message>('/api/hello');
      setMessage(response.data.message);
      setRandomNumber(response.data.random_number);
      if (isInitial) {
        setInitialLoading(false);
      } else {
        setButtonLoading(false);
      }
    } catch (err) {
      setError('Failed to fetch message');
      if (isInitial) {
        setInitialLoading(false);
      } else {
        setButtonLoading(false);
      }
    }
  };

  const handleGenerateNewNumber = () => {
    fetchMessage(false);
  };

  useEffect(() => {
    fetchMessage(true);
  }, []);

  if (initialLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="home">
      <h1>Welcome to FastAPI + React</h1>
      <p>Message from server: {message}</p>
      <p>Random number: {randomNumber}</p>
      <button onClick={handleGenerateNewNumber} disabled={buttonLoading}>
        {buttonLoading ? 'Generating...' : 'Generate New Number'}
      </button>
    </div>
  );
};

export default Home;
