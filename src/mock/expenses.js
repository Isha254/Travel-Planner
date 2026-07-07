/**
 * 50 realistic expense records across categories.
 */
const expenseTitles = {
  food: [
    'Restaurant Dinner', 'Street Food', 'Coffee Shop', 'Grocery Shopping',
    'Fine Dining', 'Lunch at Café', 'Room Service', 'Cooking Class',
    'Food Market', 'Bakery Breakfast', 'Bar & Drinks', 'Airport Meal',
  ],
  hotel: [
    'Hotel Night Stay', 'Resort Booking', 'Hostel Deposit', 'Airbnb Rental',
    'Hotel Upgrade', 'Late Checkout Fee', 'Spa Package', 'Mini Bar',
  ],
  travel: [
    'Flight Ticket', 'Train Pass', 'Taxi Ride', 'Car Rental',
    'Airport Transfer', 'Bus Ticket', 'Ferry Ride', 'Parking Fee',
    'Fuel/Gas', 'Metro Card', 'Uber Ride', 'Travel Insurance',
  ],
  shopping: [
    'Souvenirs', 'Clothing', 'Electronics', 'Local Crafts',
    'Duty Free', 'Gift Shop', 'Artwork', 'Books & Maps',
  ],
  others: [
    'Museum Entry', 'Tour Guide', 'Activity Ticket', 'SIM Card',
    'Laundry', 'Tips & Gratuity', 'Visa Fee', 'Currency Exchange',
  ],
};

const trips = [
  'trip_001', 'trip_003', 'trip_005', 'trip_008', 'trip_010',
  'trip_011', 'trip_013', 'trip_014', 'trip_015', null,
];

const categories = ['food', 'hotel', 'travel', 'shopping', 'others'];

const generateExpenses = () => {
  const expenses = [];
  let id = 1;

  categories.forEach((category) => {
    const titles = expenseTitles[category];
    const count = category === 'food' ? 12 : category === 'travel' ? 11 : category === 'hotel' ? 10 : category === 'shopping' ? 9 : 8;

    for (let i = 0; i < count; i++) {
      const amount = category === 'hotel'
        ? Math.floor(Math.random() * 400) + 80
        : category === 'travel'
          ? Math.floor(Math.random() * 500) + 20
          : category === 'shopping'
            ? Math.floor(Math.random() * 200) + 15
            : category === 'food'
              ? Math.floor(Math.random() * 120) + 8
              : Math.floor(Math.random() * 100) + 10;

      const month = Math.floor(Math.random() * 12);
      const day = Math.floor(Math.random() * 28) + 1;

      expenses.push({
        id: `exp_${String(id).padStart(3, '0')}`,
        title: titles[i % titles.length],
        amount,
        category,
        tripId: trips[Math.floor(Math.random() * trips.length)],
        date: new Date(2025, month, day).toISOString(),
        notes: i % 3 === 0 ? 'Paid with credit card' : '',
      });
      id++;
    }
  });

  return expenses;
};

export const mockExpenses = generateExpenses();

export const getExpensesByCategory = (category) =>
  mockExpenses.filter((e) => e.category === category);

export const getExpensesByTrip = (tripId) =>
  mockExpenses.filter((e) => e.tripId === tripId);
