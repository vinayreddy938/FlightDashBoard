import express from 'express';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { authenticateToken } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();
const flightsFilePath = join(__dirname, '../data/flights.json');

const readFlights = () => {
  try {
    const data = fs.readFileSync(flightsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Get all flights with optional filtering and search
router.get('/', authenticateToken, (req, res) => {
  try {
    let flights = readFlights();
    const { search, pilotName, location, sortBy, sortOrder } = req.query;

    // Search functionality
    if (search) {
      const searchTerm = search.toLowerCase();
      flights = flights.filter(flight =>
        flight.pilotName.toLowerCase().includes(searchTerm) ||
        flight.location.toLowerCase().includes(searchTerm) ||
        flight.id.toLowerCase().includes(searchTerm)
      );
    }

    // Filter by pilot name
    if (pilotName) {
      flights = flights.filter(flight =>
        flight.pilotName.toLowerCase().includes(pilotName.toLowerCase())
      );
    }

    // Filter by location
    if (location) {
      flights = flights.filter(flight =>
        flight.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Sorting
    if (sortBy) {
      flights.sort((a, b) => {
        let aValue, bValue;
        
        switch (sortBy) {
          case 'startTime':
            aValue = new Date(a.startTime);
            bValue = new Date(b.startTime);
            break;
          case 'duration':
            aValue = a.duration;
            bValue = b.duration;
            break;
          case 'pilotName':
            aValue = a.pilotName.toLowerCase();
            bValue = b.pilotName.toLowerCase();
            break;
          case 'location':
            aValue = a.location.toLowerCase();
            bValue = b.location.toLowerCase();
            break;
          default:
            return 0;
        }

        if (aValue < bValue) return sortOrder === 'desc' ? 1 : -1;
        if (aValue > bValue) return sortOrder === 'desc' ? -1 : 1;
        return 0;
      });
    }

    res.json({
      flights,
      total: flights.length,
      message: 'Flights retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get flight by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const flights = readFlights();
    const flight = flights.find(f => f.id === req.params.id);

    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    res.json({ flight, message: 'Flight retrieved successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;