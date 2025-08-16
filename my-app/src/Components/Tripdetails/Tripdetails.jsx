import React, { useState, useEffect } from "react";
import "./Tripdetails.css";

export default function Tripdetails() {
  const [flights, setFlights] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // Fetch flights from backend
  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/flights", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message || "Failed to fetch flights");
          return;
        }
        setFlights(data.flights);
      } catch (err) {
        console.error(err);
        setError("Server error. Please try again.");
      }
    };

    fetchFlights();
  }, [token]);

  // Get unique "from" cities
  const fromCities = [...new Set(flights.map(f => f.from))];

  // Get unique "to" cities based on selected "from"
  const toCities = from
    ? [...new Set(flights.filter(f => f.from === from).map(f => f.to))]
    : [];

  const handleSearch = () => {
    const filtered = flights.filter(f => f.from === from && f.to === to);
    setResults(filtered);
  };

  return (
    <div className="trip-container">
      <h2>Search Flights</h2>

      {error && <p className="error">{error}</p>}

      <div className="filters">
        <select value={from} onChange={e => setFrom(e.target.value)}>
          <option value="">Select From</option>
          {fromCities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <select value={to} onChange={e => setTo(e.target.value)} disabled={!from}>
          <option value="">Select To</option>
          {toCities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <button onClick={handleSearch} disabled={!from || !to}>Search</button>
      </div>

      <div className="results">
        {results.length > 0 ? (
          results.map((flight, index) => (
            <div className="card" key={index}>
              <h3>{flight.flightName}</h3>
              <p><strong>From:</strong> {flight.from}</p>
              <p><strong>To:</strong> {flight.to}</p>
              <p><strong>Price:</strong> ₹{flight.price}</p>
              <p><strong>Time:</strong> {flight.time}</p>
              <p><strong>Duration:</strong> {flight.duration}</p>
              <p><strong>Pilot:</strong> {flight.pilotName}</p>
            </div>
          ))
        ) : (
          <p>No flights found. Please select From and To.</p>
        )}
      </div>
    </div>
  );
}
