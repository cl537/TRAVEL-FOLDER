let currentUnitPrice = 0;

// 1. Filter and Search Destinations
function filterDestinations() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        const cardCategory = card.getAttribute('data-category');

        const matchesSearch = name.includes(searchText);
        const matchesCategory = (category === 'all' || cardCategory === category);

        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    // Smooth scroll to destinations section
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
}

// 2. Booking Modal Controls
function openBookingModal(packageName, price) {
    currentUnitPrice = price;
    document.getElementById('modalPackage').value = packageName;
    document.getElementById('guestCount').value = 1;
    calculateTotal();
    document.getElementById('bookingModal').style.display = 'flex';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// 3. Dynamic Price Calculator
function calculateTotal() {
    const guests = parseInt(document.getElementById('guestCount').value) || 1;
    const total = currentUnitPrice * guests;
    document.getElementById('totalPrice').innerText = currentUnitPrice === 0 
        ? 'Custom Quote' 
        : `$${total.toLocaleString()}`;
}

// 4. Handle Booking Form Submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const pkg = document.getElementById('modalPackage').value;
    const name = document.getElementById('guestName').value;
    const date = document.getElementById('travelDate').value;
    const guests = document.getElementById('guestCount').value;

    alert(`Booking Confirmed!\n\nThank you, ${name}.\nPackage: ${pkg}\nGuests: ${guests}\nDate: ${date}\n\nOur travel agent will email your itinerary shortly.`);
    
    this.reset();
    closeBookingModal();
});

// 5. Handle Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    alert(`Thank you, ${name}! Your message has been received. Our team will get back to you within 24 hours.`);
    this.reset();
});