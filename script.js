document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI
    setupEventListeners();
    checkUserSession();
});

function setupEventListeners() {
    const searchForm = document.getElementById('flight-search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }

    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginModal);
    }
}

function handleSearch(e) {
    e.preventDefault();
    const origin = document.getElementById('origin').value.toLowerCase();
    const destination = document.getElementById('destination').value.toLowerCase();
    const date = document.getElementById('date').value;

    const allFlights = getFlights(); // From data.js
    
    const results = allFlights.filter(flight => {
        const matchOrigin = flight.origin.toLowerCase().includes(origin);
        const matchDest = flight.destination.toLowerCase().includes(destination);
        // Simple date check (ignoring time for now)
        const matchDate = date ? flight.date === date : true;
        
        return matchOrigin && matchDest && matchDate;
    });

    displayResults(results);
}

function displayResults(results) {
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p class="no-results">No flights found. Try different dates or locations.</p>';
        return;
    }

    results.forEach(flight => {
        const card = document.createElement('div');
        card.className = 'card flight-card';
        card.innerHTML = `
            <div class="card-content">
                <div class="flight-header">
                    <h3>${flight.airline}</h3>
                    <span class="price">$${flight.price}</span>
                </div>
                <div class="flight-route">
                    <div class="route-point">
                        <span class="time">${flight.departureTime}</span>
                        <span class="city">${flight.origin}</span>
                    </div>
                    <div class="duration">
                        <span class="arrow">✈</span>
                    </div>
                    <div class="route-point">
                        <span class="time">${flight.arrivalTime}</span>
                        <span class="city">${flight.destination}</span>
                    </div>
                </div>
                <div class="flight-actions">
                    <button class="btn btn-primary" onclick="bookFlight('${flight.id}')">Book Now</button>
                </div>
            </div>
        `;
        resultsContainer.appendChild(card);
    });
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

function bookFlight(flightId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Please log in to book a flight.');
        window.location.href = 'login.html';
        return;
    }
    
    const allFlights = getFlights();
    const flight = allFlights.find(f => f.id === flightId);
    
    if (!flight) return;

    // Populate modal
    const modal = document.getElementById('booking-modal');
    const detailsDiv = document.getElementById('booking-flight-details');
    document.getElementById('booking-flight-id').value = flightId;
    
    detailsDiv.innerHTML = `
        <p><strong>Flight:</strong> ${flight.airline} (${flight.flightNumber})</p>
        <p><strong>Route:</strong> ${flight.origin} to ${flight.destination}</p>
        <p><strong>Price:</strong> $${flight.price}</p>
    `;
    
    // Show modal
    modal.classList.add('show');
    
    // Close handler
    document.querySelector('.close-modal').onclick = () => {
        modal.classList.remove('show');
    };
    
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.classList.remove('show');
        }
    };
}

// Booking Form Handler
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const flightId = document.getElementById('booking-flight-id').value;
        const passengerName = document.getElementById('passenger-name').value;
        const user = JSON.parse(localStorage.getItem('currentUser'));
        
        // Create booking record
        const newBooking = {
            id: 'BK' + Date.now(),
            flightId: flightId,
            userId: user.id,
            passengerName: passengerName,
            bookingDate: new Date().toISOString(),
            ticketId: 'TKT-' + Math.random().toString(36).substr(2, 9).toUpperCase()
        };
        
        // Save to user's bookings
        // Note: In a real app, this would be server-side. 
        // Here we update the local user object and the "users" database.
        
        user.bookings = user.bookings || [];
        user.bookings.push(newBooking);
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update global users list
        const allUsers = getUsers();
        const userIndex = allUsers.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            allUsers[userIndex] = user;
            saveUsers(allUsers);
        }
        
        alert('Booking Confirmed! Your ticket ID is ' + newBooking.ticketId);
        document.getElementById('booking-modal').classList.remove('show');
        window.location.href = 'profile.html';
    });
}

function checkUserSession() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const navLinks = document.querySelector('.nav-links');
    
    if (user) {
        // Update UI for logged in user
        const loginLink = document.querySelector('a[href="#login"]');
        if (loginLink) {
            loginLink.textContent = user.name;
            loginLink.href = 'profile.html';
        }
    }
}

function showLoginModal() {
    // Implementation for login modal
    console.log("Show login modal");
}
