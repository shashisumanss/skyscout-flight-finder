import axios from 'axios';

let accessToken = null;
let tokenExpiry = 0;

async function getToken() {
  if (accessToken && Date.now() < tokenExpiry) {
    return accessToken;
  }

  const response = await axios.post(
    'https://api.amadeus.com/v1/security/oauth2/token',
    new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: process.env.AMADEUS_API_KEY,
      client_secret: process.env.AMADEUS_API_SECRET,
    }),
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  );

  accessToken = response.data.access_token;
  tokenExpiry = Date.now() + (response.data.expires_in - 60) * 1000;
  return accessToken;
}

function getDateRange(month) {
  const now = new Date();
  if (month && month !== 'anytime') {
    const [year, mon] = month.split('-').map(Number);
    return {
      departureDate: `${year}-${String(mon).padStart(2, '0')}-01`,
    };
  }
  const future = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  return {
    departureDate: `${future.getFullYear()}-${String(future.getMonth() + 1).padStart(2, '0')}-01`,
  };
}

export async function searchAmadeus({ origin, destinations, month, maxStops }) {
  const token = await getToken();
  const { departureDate } = getDateRange(month);
  const results = [];

  // Use Flight Inspiration Search for cheapest destinations
  try {
    const inspirationResponse = await axios.get(
      'https://api.amadeus.com/v1/shopping/flight-destinations',
      {
        params: {
          origin: origin,
          departureDate: departureDate.substring(0, 7),
          oneWay: false,
          nonStop: maxStops === '0',
          maxPrice: 5000,
          viewBy: 'DATE',
        },
        headers: { Authorization: `Bearer ${token}` },
        timeout: 15000,
      }
    );

    const destinationSet = new Set(destinations.map(d => d.substring(0, 3)));

    for (const offer of (inspirationResponse.data.data || [])) {
      if (destinationSet.has(offer.destination)) {
        results.push({
          id: `amadeus-${offer.origin}-${offer.destination}-${offer.departureDate}`,
          origin: offer.origin,
          originCity: '',
          originCountry: '',
          destination: offer.destination,
          destinationCity: '',
          destinationCountry: '',
          price: parseFloat(offer.price.total),
          currency: inspirationResponse.data.meta?.currency || 'EUR',
          airline: 'Various',
          airlineLogo: null,
          departDate: offer.departureDate,
          departTime: '',
          arrivalDate: offer.returnDate || '',
          arrivalTime: '',
          duration: '',
          durationMinutes: 0,
          stops: -1,
          stopCities: [],
          bookingUrl: `https://www.amadeus.com`,
          baggageIncluded: false,
          source: 'amadeus',
        });
      }
    }
  } catch (error) {
    console.error('Amadeus inspiration error:', error.response?.data || error.message);
  }

  // Also try cheapest date search for top destinations
  const topDests = destinations.slice(0, 5);
  const datePromises = topDests.map(async (dest) => {
    try {
      const response = await axios.get(
        'https://api.amadeus.com/v1/shopping/flight-dates',
        {
          params: {
            origin: origin,
            destination: dest,
            departureDate: departureDate.substring(0, 7),
            oneWay: false,
            nonStop: maxStops === '0',
            viewBy: 'DATE',
          },
          headers: { Authorization: `Bearer ${token}` },
          timeout: 10000,
        }
      );

      return (response.data.data || []).map(offer => ({
        id: `amadeus-date-${offer.origin}-${offer.destination}-${offer.departureDate}`,
        origin: offer.origin,
        originCity: '',
        originCountry: '',
        destination: offer.destination,
        destinationCity: '',
        destinationCountry: '',
        price: parseFloat(offer.price.total),
        currency: response.data.meta?.currency || 'EUR',
        airline: 'Various',
        airlineLogo: null,
        departDate: offer.departureDate,
        departTime: '',
        arrivalDate: offer.returnDate || '',
        arrivalTime: '',
        duration: '',
        durationMinutes: 0,
        stops: -1,
        stopCities: [],
        bookingUrl: `https://www.amadeus.com`,
        baggageIncluded: false,
        source: 'amadeus',
      }));
    } catch (err) {
      return [];
    }
  });

  const dateResults = await Promise.all(datePromises);
  results.push(...dateResults.flat());

  return results;
}
