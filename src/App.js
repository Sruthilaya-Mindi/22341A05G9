import { useState } from 'react';
import { logEvent } from './loggingMiddleware';
import './App.css';
function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMjM0MWEwNWc5QGdtcml0LmVkdS5pbiIsImV4cCI6MTc1NzM5NjkyMiwiaWF0IjoxNzU3Mzk2MDIyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZGVhMGFjOGQtNzMzOS00NjY3LWFmM2UtMzVkNTNjYmE4NTQ3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic3J1dGhpbGF5YSBtaW5kaSIsInN1YiI6IjBlMGQxNTFhLTc5ZGItNDZlMC1hZDM2LTQ1ODUwNTQ2YjA2MyJ9LCJlbWFpbCI6IjIyMzQxYTA1ZzlAZ21yaXQuZWR1LmluIiwibmFtZSI6InNydXRoaWxheWEgbWluZGkiLCJyb2xsTm8iOiIyMjM0MWEwNWc5IiwiYWNjZXNzQ29kZSI6ImVldGhOZSIsImNsaWVudElEIjoiMGUwZDE1MWEtNzlkYi00NmUwLWFkMzYtNDU4NTA1NDZiMDYzIiwiY2xpZW50U2VjcmV0IjoiZmhDSlJxU1RXenhER2d2QSJ9.MmXmavNzdtkxix_5oPqtS_cCjfqNrJv3E90TtTzTUz4"; 
  const clientID = "0e0d151a-79db-46e0-ad36-45850546b063";
  const URL_SHORTENER_API = "http://20.244.56.144/evaluation-service/logs";
  const handleInputChange = (event) => {
    setLongUrl(event.target.value);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setShortUrl('');
    setIsLoading(true);
    logEvent('info', 'URL shortening request initiated', { originalUrl: longUrl });
    try {
      const response = await fetch(URL_SHORTENER_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
          'clientId': clientID,
        },
        body: JSON.stringify({ longUrl }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        logEvent('error', 'API call failed', { status: response.status, details: errorData });
        throw new Error(errorData.message || 'Failed to shorten the URL. Please check your URL.');
      }
      const data = await response.json();
      setShortUrl(data.shortUrl);
      logEvent('success', 'URL shortened successfully', { shortUrl: data.shortUrl });
    } catch (err) {
      setError(err.message);
      logEvent('critical', 'An unexpected error occurred', { error: err.message });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="app-container">
      <h1>React URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="url" value={longUrl} onChange={handleInputChange} placeholder="Enter a long URL..." required
        />
        <button type="submit" disabled={isLoading}> {isLoading ? 'Shortening...' : 'Shorten'}</button>
      </form>
      {error && <p className="error-message">{error}</p>}
      {shortUrl && (
        <div className="result-container">
          <p>Your shortened URL:</p>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;