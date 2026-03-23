import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { searchKiwi } from './providers/kiwi.js';
import { searchAmadeus } from './providers/amadeus.js';
import { searchMock, searchAirportsMock } from './providers/mock.js';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const CONTINENT_CODES = {
  europe: { kiwi: 'europe', amadeus: ['LON', 'PAR', 'BCN', 'ROM', 'AMS', 'BER', 'PRG', 'VIE', 'LIS', 'ATH', 'IST', 'DUB', 'CPH', 'OSL', 'WAW', 'BUD', 'ZAG'] },
  asia: { kiwi: 'asia', amadeus: ['TYO', 'BKK', 'SIN', 'HKG', 'DEL', 'KUL', 'SGN', 'MNL', 'ICN', 'TPE', 'DPS', 'CMB', 'KTM', 'HAN'] },
  'north-america': { kiwi: 'north-america', amadeus: ['NYC', 'LAX', 'CHI', 'MIA', 'SFO', 'YTO', 'MEX', 'CUN', 'YVR'] },
  'south-america': { kiwi: 'south-america', amadeus: ['GRU', 'BOG', 'SCL', 'LIM', 'EZE', 'GIG', 'MDE', 'UIO', 'MVD'] },
  africa: { kiwi: 'africa', amadeus: ['JNB', 'CPT', 'NBO', 'CAI', 'CMN', 'ADD', 'LOS', 'ACC', 'DAR', 'MRU'] },
  oceania: { kiwi: 'oceania', amadeus: ['SYD', 'MEL', 'AKL', 'BNE', 'PER', 'NAN', 'PPT'] },
};

function hasKiwiKey() {
  return process.env.KIWI_API_KEY && process.env.KIWI_API_KEY !== 'your_kiwi_api_key_here';
}

function hasAmadeusKeys() {
  return process.env.AMADEUS_API_KEY && process.env.AMADEUS_API_KEY !== 'your_amadeus_api_key_here';
}

// Normalize results to a common format
function normalizeResults(results) {
  const seen = new Map();
  
  for (const flight of results) {
    const key = `${flight.origin}-${flight.destination}-${flight.departDate}-${flight.airline}`;
    if (!seen.has(key) || seen.get(key).price > flight.price) {
      seen.set(key, flight);
    }
  }
  
  return Array.from(seen.values()).sort((a, b) => a.price - b.price);
}

// Search flights endpoint
app.get('/api/search', async (req, res) => {
  try {
    const { origin, continent, month, maxStops, cabinClass, passengers, nearbyAirports } = req.query;

    if (!origin) {
      return res.status(400).json({ error: 'Origin airport is required' });
    }

    const continentKey = continent || 'europe';
    const continentData = CONTINENT_CODES[continentKey];

    if (!continentData) {
      return res.status(400).json({ error: 'Invalid continent' });
    }

    const useMock = !hasKiwiKey() && !hasAmadeusKeys();
    let results = [];

    if (useMock) {
      console.log('🎭 Using mock data (no API keys configured)');
      results = searchMock(origin, continentKey, month, maxStops);
    } else {
      const promises = [];

      if (hasKiwiKey()) {
        console.log('🥝 Searching Kiwi...');
        promises.push(
          searchKiwi({
            origin,
            continent: continentData.kiwi,
            month,
            maxStops: maxStops || 'any',
            cabinClass: cabinClass || 'M',
            passengers: passengers || 1,
            nearbyAirports: nearbyAirports === 'true',
          }).catch(err => {
            console.error('Kiwi error:', err.message);
            return [];
          })
        );
      }

      if (hasAmadeusKeys()) {
        console.log('✈️ Searching Amadeus...');
        promises.push(
          searchAmadeus({
            origin,
            destinations: continentData.amadeus,
            month,
            maxStops,
          }).catch(err => {
            console.error('Amadeus error:', err.message);
            return [];
          })
        );
      }

      const allResults = await Promise.all(promises);
      results = allResults.flat();
    }

    const normalized = normalizeResults(results);
    
    res.json({
      results: normalized.slice(0, 100),
      total: normalized.length,
      source: useMock ? 'demo' : 'live',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Failed to search flights' });
  }
});

// Airport search endpoint
app.get('/api/airports', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.length < 2) {
      return res.json([]);
    }

    if (hasKiwiKey()) {
      try {
        const response = await (await import('axios')).default.get(
          'https://tequila-api.kiwi.com/locations/query',
          {
            params: {
              term: query,
              location_types: 'airport',
              limit: 10,
              active_only: true,
            },
            headers: { apikey: process.env.KIWI_API_KEY },
          }
        );

        const airports = response.data.locations.map(loc => ({
          code: loc.code,
          name: loc.name,
          city: loc.city?.name || '',
          country: loc.city?.country?.name || '',
        }));

        return res.json(airports);
      } catch (err) {
        console.error('Airport search API error:', err.message);
      }
    }

    // Fallback to mock airports
    const airports = searchAirportsMock(query);
    res.json(airports);
  } catch (error) {
    console.error('Airport search error:', error);
    res.status(500).json({ error: 'Failed to search airports' });
  }
});

app.listen(PORT, () => {
  console.log(`\n🛫 SkyScout API running on http://localhost:${PORT}`);
  if (!hasKiwiKey() && !hasAmadeusKeys()) {
    console.log('⚠️  No API keys configured — running in demo mode with mock data');
    console.log('   Copy .env.example to .env and add your API keys for live data\n');
  } else {
    console.log(`   Kiwi: ${hasKiwiKey() ? '✅' : '❌'}  |  Amadeus: ${hasAmadeusKeys() ? '✅' : '❌'}\n`);
  }
});
