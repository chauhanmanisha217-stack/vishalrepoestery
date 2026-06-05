// API Configuration
const API_BASE = 'https://pick-my-trips.preview.emergentagent.com/api';

// Destinations Data
const destinations = [
    { name: 'Himachal Pradesh', slug: 'himachal', image: 'https://images.unsplash.com/photo-1621617249658-f7541ef42a93?w=800', description: 'Mountains, valleys, and serene landscapes' },
    { name: 'Leh Ladakh', slug: 'leh', image: 'https://images.unsplash.com/photo-1619837374214-f5b9eb80876d?w=800', description: 'High-altitude desert and mountain passes' },
    { name: 'Kashmir', slug: 'kashmir', image: 'https://images.unsplash.com/photo-1614591276564-7b3e69347a48?w=800', description: 'Paradise on Earth with stunning lakes' },
    { name: 'Goa', slug: 'goa', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', description: 'Sun, sand, and beaches' }
];

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.remove('transparent');
    } else {
        header.classList.add('transparent');
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Load Destinations
function loadDestinations() {
    const grid = document.getElementById('destinationGrid');
    if (!grid) return;
    
    destinations.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <div class="destination-image" style="background-image: url('${dest.image}')">
                <div class="destination-overlay">
                    <h3>${dest.name}</h3>
                    <p>${dest.description}</p>
                    <a href="${dest.slug}.html" class="btn btn-gold" style="margin-top: 1rem;">Explore</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Load Packages from API
async function loadPackages(destination) {
    try {
        const response = await fetch(`${API_BASE}/packages/${destination}`);
        const packages = await response.json();
        return packages;
    } catch (error) {
        console.error('Error loading packages:', error);
        return [];
    }
}

// Display Packages
function displayPackages(packages, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    packages.forEach(pkg => {
        const card = createPackageCard(pkg);
        container.appendChild(card);
    });
}

// Create Package Card
function createPackageCard(pkg) {
    const card = document.createElement('div');
    card.className = 'package-card';
    
    const imageUrl = pkg.images && pkg.images[0] ? pkg.images[0] : 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800';
    
    card.innerHTML = `
        <div class="package-image" style="background-image: url('${imageUrl}')">
            <div class="hot-offer">Hot Offer</div>
            <div class="on-request">On Request</div>
        </div>
        <div class="package-content">
            <h3 class="package-title">${pkg.name}</h3>
            <div class="package-places">
                <span class="icon">📍</span>
                <div>
                    <strong>Places Covered</strong>
                    <p>${pkg.places_covered || pkg.destination}</p>
                </div>
            </div>
            <div class="package-amenities">
                <div class="amenity"><span>🏨</span><p>Hotel</p></div>
                <div class="amenity"><span>🍴</span><p>Food</p></div>
                <div class="amenity"><span>🚗</span><p>Car Rental</p></div>
                <div class="amenity"><span>🔭</span><p>Sightseeing</p></div>
            </div>
            <div class="package-footer">
                <div class="duration">${pkg.duration}</div>
                <button class="btn btn-orange" onclick="viewPackageDetails('${pkg.id}', '${pkg.destination}')">VIEW DETAILS</button>
            </div>
        </div>
    `;
    
    return card;
}

// View Package Details
function viewPackageDetails(packageId, destination) {
    window.location.href = `package-details.html?id=${packageId}&dest=${destination}`;
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    loadDestinations();
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});