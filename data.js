const flights = [
    {
        id: 'FL001',
        airline: 'SkyHigh Airways',
        flightNumber: 'SH101',
        origin: 'New York (JFK)',
        destination: 'London (LHR)',
        date: '2023-12-15',
        departureTime: '18:00',
        arrivalTime: '06:00',
        price: 450,
        availableSeats: 120
    },
    {
        id: 'FL002',
        airline: 'Oceanic Airlines',
        flightNumber: 'OA202',
        origin: 'Los Angeles (LAX)',
        destination: 'Tokyo (NRT)',
        date: '2023-12-16',
        departureTime: '11:00',
        arrivalTime: '15:00',
        price: 850,
        availableSeats: 45
    },
    {
        id: 'FL003',
        airline: 'Global Wings',
        flightNumber: 'GW303',
        origin: 'Paris (CDG)',
        destination: 'Dubai (DXB)',
        date: '2023-12-17',
        departureTime: '14:30',
        arrivalTime: '23:30',
        price: 550,
        availableSeats: 80
    },
    {
        id: 'FL004',
        airline: 'SkyHigh Airways',
        flightNumber: 'SH104',
        origin: 'London (LHR)',
        destination: 'New York (JFK)',
        date: '2023-12-20',
        departureTime: '10:00',
        arrivalTime: '13:00',
        price: 480,
        availableSeats: 100
    },
     {
        id: 'FL005',
        airline: 'Emirates',
        flightNumber: 'EM505',
        origin: 'Dubai (DXB)',
        destination: 'Singapore (SIN)',
        date: '2023-12-18',
        departureTime: '09:00',
        arrivalTime: '20:00',
        price: 600,
        availableSeats: 20
    },
    {
        id: 'FL006',
        airline: 'Qantas',
        flightNumber: 'QF606',
        origin: 'Los Angeles (LAX)',
        destination: 'Sydney (SYD)',
        date: '2023-12-21',
        departureTime: '22:30',
        arrivalTime: '08:30',
        price: 1200,
        availableSeats: 50
    },
    {
        id: 'FL007',
        airline: 'Alitalia',
        flightNumber: 'AZ707',
        origin: 'New York (JFK)',
        destination: 'Rome (FCO)',
        date: '2023-12-22',
        departureTime: '17:45',
        arrivalTime: '08:15',
        price: 650,
        availableSeats: 90
    },
    {
        id: 'FL008',
        airline: 'EgyptAir',
        flightNumber: 'MS808',
        origin: 'London (LHR)',
        destination: 'Cairo (CAI)',
        date: '2023-12-23',
        departureTime: '14:00',
        arrivalTime: '21:00',
        price: 400,
        availableSeats: 110
    }
];

const users = [
    {
        id: 'U001',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        bookings: []
    },
    {
        id: 'ADMIN01',
        name: 'Admin User',
        email: 'admin@flightapp.com',
        password: 'adminpassword',
        isAdmin: true
    }
];

// Helper to simulate database
function getFlights() {
    const storedFlights = localStorage.getItem('flights');
    return storedFlights ? JSON.parse(storedFlights) : flights;
}

function saveFlights(flightsData) {
    localStorage.setItem('flights', JSON.stringify(flightsData));
}

function getUsers() {
    const storedUsers = localStorage.getItem('users');
    return storedUsers ? JSON.parse(storedUsers) : users;
}

function saveUsers(usersData) {
    localStorage.setItem('users', JSON.stringify(usersData));
}

// Initialize data if not present
if (!localStorage.getItem('flights')) {
    saveFlights(flights);
}
if (!localStorage.getItem('users')) {
    saveUsers(users);
}
