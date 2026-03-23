const AIRLINES = [
  { code: 'FR', name: 'Ryanair', logo: 'https://images.kiwi.com/airlines/64/FR.png' },
  { code: 'W6', name: 'Wizz Air', logo: 'https://images.kiwi.com/airlines/64/W6.png' },
  { code: 'U2', name: 'easyJet', logo: 'https://images.kiwi.com/airlines/64/U2.png' },
  { code: 'LH', name: 'Lufthansa', logo: 'https://images.kiwi.com/airlines/64/LH.png' },
  { code: 'BA', name: 'British Airways', logo: 'https://images.kiwi.com/airlines/64/BA.png' },
  { code: 'AF', name: 'Air France', logo: 'https://images.kiwi.com/airlines/64/AF.png' },
  { code: 'EK', name: 'Emirates', logo: 'https://images.kiwi.com/airlines/64/EK.png' },
  { code: 'TK', name: 'Turkish Airlines', logo: 'https://images.kiwi.com/airlines/64/TK.png' },
  { code: 'QR', name: 'Qatar Airways', logo: 'https://images.kiwi.com/airlines/64/QR.png' },
  { code: 'SQ', name: 'Singapore Airlines', logo: 'https://images.kiwi.com/airlines/64/SQ.png' },
  { code: 'AC', name: 'Air Canada', logo: 'https://images.kiwi.com/airlines/64/AC.png' },
  { code: 'AA', name: 'American Airlines', logo: 'https://images.kiwi.com/airlines/64/AA.png' },
  { code: 'DL', name: 'Delta', logo: 'https://images.kiwi.com/airlines/64/DL.png' },
  { code: 'LA', name: 'LATAM', logo: 'https://images.kiwi.com/airlines/64/LA.png' },
  { code: 'ET', name: 'Ethiopian Airlines', logo: 'https://images.kiwi.com/airlines/64/ET.png' },
  { code: 'QF', name: 'Qantas', logo: 'https://images.kiwi.com/airlines/64/QF.png' },
  { code: 'AK', name: 'AirAsia', logo: 'https://images.kiwi.com/airlines/64/AK.png' },
  { code: 'NK', name: 'Spirit Airlines', logo: 'https://images.kiwi.com/airlines/64/NK.png' },
  { code: 'VY', name: 'Vueling', logo: 'https://images.kiwi.com/airlines/64/VY.png' },
  { code: 'WN', name: 'Southwest', logo: 'https://images.kiwi.com/airlines/64/WN.png' },
];

const DESTINATIONS = {
  europe: [
    { code: 'BCN', city: 'Barcelona', country: 'Spain', basePrice: 89 },
    { code: 'BUD', city: 'Budapest', country: 'Hungary', basePrice: 49 },
    { code: 'PRG', city: 'Prague', country: 'Czech Republic', basePrice: 55 },
    { code: 'ATH', city: 'Athens', country: 'Greece', basePrice: 95 },
    { code: 'LIS', city: 'Lisbon', country: 'Portugal', basePrice: 110 },
    { code: 'ROM', city: 'Rome', country: 'Italy', basePrice: 75 },
    { code: 'AMS', city: 'Amsterdam', country: 'Netherlands', basePrice: 85 },
    { code: 'CPH', city: 'Copenhagen', country: 'Denmark', basePrice: 120 },
    { code: 'VIE', city: 'Vienna', country: 'Austria', basePrice: 70 },
    { code: 'WAW', city: 'Warsaw', country: 'Poland', basePrice: 45 },
    { code: 'IST', city: 'Istanbul', country: 'Turkey', basePrice: 65 },
    { code: 'DUB', city: 'Dublin', country: 'Ireland', basePrice: 130 },
    { code: 'ZAG', city: 'Zagreb', country: 'Croatia', basePrice: 60 },
    { code: 'TIA', city: 'Tirana', country: 'Albania', basePrice: 38 },
    { code: 'SOF', city: 'Sofia', country: 'Bulgaria', basePrice: 42 },
    { code: 'BEG', city: 'Belgrade', country: 'Serbia', basePrice: 52 },
    { code: 'RIX', city: 'Riga', country: 'Latvia', basePrice: 48 },
  ],
  asia: [
    { code: 'BKK', city: 'Bangkok', country: 'Thailand', basePrice: 280 },
    { code: 'KUL', city: 'Kuala Lumpur', country: 'Malaysia', basePrice: 250 },
    { code: 'SGN', city: 'Ho Chi Minh City', country: 'Vietnam', basePrice: 310 },
    { code: 'DPS', city: 'Bali', country: 'Indonesia', basePrice: 340 },
    { code: 'MNL', city: 'Manila', country: 'Philippines', basePrice: 290 },
    { code: 'CMB', city: 'Colombo', country: 'Sri Lanka', basePrice: 320 },
    { code: 'KTM', city: 'Kathmandu', country: 'Nepal', basePrice: 350 },
    { code: 'HAN', city: 'Hanoi', country: 'Vietnam', basePrice: 295 },
    { code: 'DEL', city: 'Delhi', country: 'India', basePrice: 380 },
    { code: 'ICN', city: 'Seoul', country: 'South Korea', basePrice: 420 },
    { code: 'NRT', city: 'Tokyo', country: 'Japan', basePrice: 450 },
    { code: 'TPE', city: 'Taipei', country: 'Taiwan', basePrice: 390 },
    { code: 'SIN', city: 'Singapore', country: 'Singapore', basePrice: 350 },
  ],
  'north-america': [
    { code: 'CUN', city: 'Cancún', country: 'Mexico', basePrice: 180 },
    { code: 'MBJ', city: 'Montego Bay', country: 'Jamaica', basePrice: 220 },
    { code: 'SJO', city: 'San José', country: 'Costa Rica', basePrice: 250 },
    { code: 'MEX', city: 'Mexico City', country: 'Mexico', basePrice: 170 },
    { code: 'MIA', city: 'Miami', country: 'USA', basePrice: 150 },
    { code: 'LAX', city: 'Los Angeles', country: 'USA', basePrice: 200 },
    { code: 'YYZ', city: 'Toronto', country: 'Canada', basePrice: 190 },
    { code: 'PUJ', city: 'Punta Cana', country: 'Dominican Republic', basePrice: 210 },
    { code: 'HAV', city: 'Havana', country: 'Cuba', basePrice: 240 },
    { code: 'NAS', city: 'Nassau', country: 'Bahamas', basePrice: 230 },
  ],
  'south-america': [
    { code: 'BOG', city: 'Bogotá', country: 'Colombia', basePrice: 280 },
    { code: 'MDE', city: 'Medellín', country: 'Colombia', basePrice: 290 },
    { code: 'LIM', city: 'Lima', country: 'Peru', basePrice: 310 },
    { code: 'SCL', city: 'Santiago', country: 'Chile', basePrice: 350 },
    { code: 'GRU', city: 'São Paulo', country: 'Brazil', basePrice: 380 },
    { code: 'EZE', city: 'Buenos Aires', country: 'Argentina', basePrice: 340 },
    { code: 'UIO', city: 'Quito', country: 'Ecuador', basePrice: 320 },
    { code: 'GIG', city: 'Rio de Janeiro', country: 'Brazil', basePrice: 390 },
    { code: 'MVD', city: 'Montevideo', country: 'Uruguay', basePrice: 370 },
  ],
  africa: [
    { code: 'CMN', city: 'Casablanca', country: 'Morocco', basePrice: 120 },
    { code: 'RAK', city: 'Marrakech', country: 'Morocco', basePrice: 110 },
    { code: 'CAI', city: 'Cairo', country: 'Egypt', basePrice: 180 },
    { code: 'CPT', city: 'Cape Town', country: 'South Africa', basePrice: 420 },
    { code: 'NBO', city: 'Nairobi', country: 'Kenya', basePrice: 380 },
    { code: 'ADD', city: 'Addis Ababa', country: 'Ethiopia', basePrice: 350 },
    { code: 'DAR', city: 'Dar es Salaam', country: 'Tanzania', basePrice: 400 },
    { code: 'MRU', city: 'Mauritius', country: 'Mauritius', basePrice: 450 },
    { code: 'ACC', city: 'Accra', country: 'Ghana', basePrice: 360 },
    { code: 'LOS', city: 'Lagos', country: 'Nigeria', basePrice: 340 },
  ],
  oceania: [
    { code: 'SYD', city: 'Sydney', country: 'Australia', basePrice: 520 },
    { code: 'MEL', city: 'Melbourne', country: 'Australia', basePrice: 510 },
    { code: 'AKL', city: 'Auckland', country: 'New Zealand', basePrice: 550 },
    { code: 'NAN', city: 'Nadi', country: 'Fiji', basePrice: 480 },
    { code: 'BNE', city: 'Brisbane', country: 'Australia', basePrice: 500 },
    { code: 'PER', city: 'Perth', country: 'Australia', basePrice: 490 },
    { code: 'PPT', city: 'Papeete', country: 'French Polynesia', basePrice: 600 },
  ],
};

const AIRPORTS_DB = [
  { code: 'YYZ', name: 'Toronto Pearson International', city: 'Toronto', country: 'Canada' },
  { code: 'YTZ', name: 'Billy Bishop Toronto City', city: 'Toronto', country: 'Canada' },
  { code: 'YVR', name: 'Vancouver International', city: 'Vancouver', country: 'Canada' },
  { code: 'YUL', name: 'Montréal–Trudeau International', city: 'Montreal', country: 'Canada' },
  { code: 'YOW', name: 'Ottawa Macdonald–Cartier International', city: 'Ottawa', country: 'Canada' },
  { code: 'YYC', name: 'Calgary International', city: 'Calgary', country: 'Canada' },
  { code: 'YEG', name: 'Edmonton International', city: 'Edmonton', country: 'Canada' },
  { code: 'YWG', name: 'Winnipeg James Armstrong Richardson', city: 'Winnipeg', country: 'Canada' },
  { code: 'JFK', name: 'John F. Kennedy International', city: 'New York', country: 'USA' },
  { code: 'LGA', name: 'LaGuardia', city: 'New York', country: 'USA' },
  { code: 'EWR', name: 'Newark Liberty International', city: 'Newark', country: 'USA' },
  { code: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', country: 'USA' },
  { code: 'ORD', name: "O'Hare International", city: 'Chicago', country: 'USA' },
  { code: 'SFO', name: 'San Francisco International', city: 'San Francisco', country: 'USA' },
  { code: 'MIA', name: 'Miami International', city: 'Miami', country: 'USA' },
  { code: 'ATL', name: 'Hartsfield-Jackson Atlanta International', city: 'Atlanta', country: 'USA' },
  { code: 'DFW', name: 'Dallas/Fort Worth International', city: 'Dallas', country: 'USA' },
  { code: 'BOS', name: 'Boston Logan International', city: 'Boston', country: 'USA' },
  { code: 'SEA', name: 'Seattle-Tacoma International', city: 'Seattle', country: 'USA' },
  { code: 'DEN', name: 'Denver International', city: 'Denver', country: 'USA' },
  { code: 'LHR', name: 'London Heathrow', city: 'London', country: 'UK' },
  { code: 'LGW', name: 'London Gatwick', city: 'London', country: 'UK' },
  { code: 'STN', name: 'London Stansted', city: 'London', country: 'UK' },
  { code: 'CDG', name: 'Paris Charles de Gaulle', city: 'Paris', country: 'France' },
  { code: 'ORY', name: 'Paris Orly', city: 'Paris', country: 'France' },
  { code: 'FRA', name: 'Frankfurt', city: 'Frankfurt', country: 'Germany' },
  { code: 'MUC', name: 'Munich', city: 'Munich', country: 'Germany' },
  { code: 'AMS', name: 'Amsterdam Schiphol', city: 'Amsterdam', country: 'Netherlands' },
  { code: 'MAD', name: 'Madrid-Barajas', city: 'Madrid', country: 'Spain' },
  { code: 'BCN', name: 'Barcelona–El Prat', city: 'Barcelona', country: 'Spain' },
  { code: 'FCO', name: 'Rome Fiumicino', city: 'Rome', country: 'Italy' },
  { code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey' },
  { code: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'UAE' },
  { code: 'SIN', name: 'Singapore Changi', city: 'Singapore', country: 'Singapore' },
  { code: 'HKG', name: 'Hong Kong International', city: 'Hong Kong', country: 'Hong Kong' },
  { code: 'NRT', name: 'Narita International', city: 'Tokyo', country: 'Japan' },
  { code: 'ICN', name: 'Incheon International', city: 'Seoul', country: 'South Korea' },
  { code: 'BKK', name: 'Suvarnabhumi', city: 'Bangkok', country: 'Thailand' },
  { code: 'SYD', name: 'Sydney Kingsford Smith', city: 'Sydney', country: 'Australia' },
  { code: 'MEL', name: 'Melbourne Tullamarine', city: 'Melbourne', country: 'Australia' },
  { code: 'AKL', name: 'Auckland', city: 'Auckland', country: 'New Zealand' },
  { code: 'GRU', name: 'São Paulo–Guarulhos', city: 'São Paulo', country: 'Brazil' },
  { code: 'EZE', name: 'Buenos Aires Ezeiza', city: 'Buenos Aires', country: 'Argentina' },
  { code: 'BOG', name: 'El Dorado International', city: 'Bogotá', country: 'Colombia' },
  { code: 'JNB', name: "O.R. Tambo International", city: 'Johannesburg', country: 'South Africa' },
  { code: 'CPT', name: 'Cape Town International', city: 'Cape Town', country: 'South Africa' },
  { code: 'CAI', name: 'Cairo International', city: 'Cairo', country: 'Egypt' },
  { code: 'NBO', name: 'Jomo Kenyatta International', city: 'Nairobi', country: 'Kenya' },
  { code: 'DEL', name: 'Indira Gandhi International', city: 'Delhi', country: 'India' },
  { code: 'BOM', name: 'Chhatrapati Shivaji Maharaj International', city: 'Mumbai', country: 'India' },
  { code: 'DOH', name: 'Hamad International', city: 'Doha', country: 'Qatar' },
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateFlightDate(month) {
  const now = new Date();
  if (month && month !== 'anytime') {
    const [year, mon] = month.split('-').map(Number);
    const day = randomInt(1, 28);
    return new Date(year, mon - 1, day);
  }
  const daysAhead = randomInt(7, 180);
  return new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);
}

export function searchMock(origin, continent, month, maxStops) {
  const destinations = DESTINATIONS[continent] || DESTINATIONS.europe;
  const results = [];
  const maxStopsNum = maxStops === 'any' || !maxStops ? 3 : parseInt(maxStops);

  for (const dest of destinations) {
    const numFlights = randomInt(2, 5);
    for (let i = 0; i < numFlights; i++) {
      const airline = AIRLINES[randomInt(0, AIRLINES.length - 1)];
      const stops = randomInt(0, Math.min(2, maxStopsNum));
      const priceVariation = randomInt(-30, 50);
      const stopsDiscount = stops === 0 ? 40 : stops === 1 ? 0 : -30;
      const price = Math.max(25, dest.basePrice + priceVariation + stopsDiscount);
      const departDate = generateFlightDate(month);
      const durationBase = stops === 0 ? randomInt(120, 600) : randomInt(300, 1200);

      const stopCities = [];
      if (stops > 0) {
        const transitCities = ['Istanbul', 'Dubai', 'London', 'Frankfurt', 'Amsterdam', 'Paris', 'Doha', 'Singapore', 'Bangkok'];
        for (let s = 0; s < stops; s++) {
          stopCities.push(transitCities[randomInt(0, transitCities.length - 1)]);
        }
      }

      const currencies = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'CHF', 'PLN', 'CZK', 'HUF', 'MXN', 'BRL', 'THB'];
      const currency = currencies[randomInt(0, currencies.length - 1)];
      const currencyMultipliers = { USD: 1, EUR: 0.92, GBP: 0.79, CAD: 1.36, AUD: 1.53, CHF: 0.88, PLN: 4.02, CZK: 23.1, HUF: 362, MXN: 17.2, BRL: 4.95, THB: 35.5 };
      const localPrice = Math.round(price * (currencyMultipliers[currency] || 1));

      results.push({
        id: `mock-${dest.code}-${i}-${Date.now()}`,
        origin: origin || 'YYZ',
        originCity: AIRPORTS_DB.find(a => a.code === origin)?.city || origin || 'Toronto',
        originCountry: AIRPORTS_DB.find(a => a.code === origin)?.country || '',
        destination: dest.code,
        destinationCity: dest.city,
        destinationCountry: dest.country,
        price: localPrice,
        currency,
        priceUSD: price,
        airline: airline.name,
        airlineLogo: airline.logo,
        departDate: departDate.toISOString().split('T')[0],
        departTime: `${String(randomInt(5, 23)).padStart(2, '0')}:${String(randomInt(0, 59)).padStart(2, '0')}`,
        arrivalDate: new Date(departDate.getTime() + durationBase * 60 * 1000).toISOString().split('T')[0],
        arrivalTime: `${String(randomInt(5, 23)).padStart(2, '0')}:${String(randomInt(0, 59)).padStart(2, '0')}`,
        duration: `${Math.floor(durationBase / 60)}h ${durationBase % 60}m`,
        durationMinutes: durationBase,
        stops,
        stopCities,
        bookingUrl: `https://www.kiwi.com/en/search/tiles/${origin || 'YYZ'}/${dest.code}`,
        baggageIncluded: Math.random() > 0.6,
        source: 'demo',
      });
    }
  }

  return results.sort((a, b) => a.priceUSD - b.priceUSD);
}

export function searchAirportsMock(query) {
  const q = query.toLowerCase();
  return AIRPORTS_DB.filter(
    a =>
      a.code.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q)
  ).slice(0, 10);
}
