import axios from 'axios';

function getDateRange(month) {
  const now = new Date();
  let startDate, endDate;

  if (month && month !== 'anytime') {
    const [year, mon] = month.split('-').map(Number);
    startDate = new Date(year, mon - 1, 1);
    endDate = new Date(year, mon, 0);
  } else {
    // Search next 6 months
    startDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 1 week out
    endDate = new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000); // 6 months out
  }

  const fmt = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  return { dateFrom: fmt(startDate), dateTo: fmt(endDate) };
}

export async function searchKiwi({ origin, continent, month, maxStops, cabinClass, passengers, nearbyAirports }) {
  const { dateFrom, dateTo } = getDateRange(month);

  const params = {
    fly_from: origin,
    fly_to: continent,
    date_from: dateFrom,
    date_to: dateTo,
    adults: passengers || 1,
    sort: 'price',
    asc: 1,
    limit: 80,
    one_per_date: 0,
    partner: 'picky',
    curr: 'USD',
    locale: 'en',
    max_fly_duration: 48,
    vehicle_type: 'aircraft',
    ret_from_diff_city: true,
    ret_to_diff_city: true,
  };

  if (maxStops !== 'any') {
    params.max_stopovers = parseInt(maxStops) || 2;
  }

  if (cabinClass && cabinClass !== 'M') {
    params.selected_cabins = cabinClass;
  }

  if (nearbyAirports) {
    params.fly_from += '-250km';
  }

  try {
    const response = await axios.get('https://tequila-api.kiwi.com/v2/search', {
      params,
      headers: { apikey: process.env.KIWI_API_KEY },
      timeout: 30000,
    });

    return (response.data.data || []).map(flight => ({
      id: flight.id,
      origin: flight.flyFrom,
      originCity: flight.cityFrom,
      originCountry: flight.countryFrom?.name || '',
      destination: flight.flyTo,
      destinationCity: flight.cityTo,
      destinationCountry: flight.countryTo?.name || '',
      price: flight.price,
      currency: flight.conversion?.USD ? 'USD' : (flight.currency || 'EUR'),
      airline: flight.airlines?.join(', ') || 'Multiple',
      airlineLogo: flight.airlines?.[0] ? `https://images.kiwi.com/airlines/64/${flight.airlines[0]}.png` : null,
      departDate: new Date(flight.dTime * 1000).toISOString().split('T')[0],
      departTime: new Date(flight.dTime * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      arrivalDate: new Date(flight.aTime * 1000).toISOString().split('T')[0],
      arrivalTime: new Date(flight.aTime * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      duration: `${Math.floor(flight.fly_duration / 3600)}h ${Math.floor((flight.fly_duration % 3600) / 60)}m`,
      durationMinutes: Math.floor(flight.fly_duration / 60),
      stops: flight.route.length - 1,
      stopCities: flight.route.slice(0, -1).map(r => r.cityTo),
      bookingUrl: flight.deep_link,
      baggageIncluded: flight.bags_price?.['1'] === 0,
      source: 'kiwi',
    }));
  } catch (error) {
    console.error('Kiwi API error:', error.response?.data || error.message);
    throw error;
  }
}
