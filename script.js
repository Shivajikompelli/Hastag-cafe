// Menu Data
const menuItems = [
    {
        id: 1,
        name: "Veg Sizzler",
        price: 240,
        category: "sizzler",
        description: "Sizzling hot with fresh vegetables & fries",
        veg: true,
        popular: true
    },
    {
        id: 2,
        name: "Hunan Paneer",
        price: 200,
        category: "chinese",
        description: "Spicy paneer in Hunan sauce with vegetables",
        veg: true,
        popular: true
    },
    {
        id: 3,
        name: "Potato Wedges",
        price: 180,
        category: "snack",
        description: "Crispy potato wedges with seasoning",
        veg: true,
        popular: true
    },
    {
        id: 4,
        name: "Veg Lasagna",
        price: 240,
        category: "italian",
        description: "Layered pasta with cheese & vegetables",
        veg: true,
        popular: true
    },
    {
        id: 5,
        name: "Schezwan Fried Rice",
        price: 190,
        category: "chinese",
        description: "Spicy fried rice with Schezwan sauce",
        veg: true,
        popular: false
    },
    {
        id: 6,
        name: "Cold Coffee",
        price: 180,
        category: "coffee",
        description: "Chilled coffee with ice cream & cream",
        veg: true,
        popular: true
    },
    {
        id: 7,
        name: "Frappe",
        price: 180,
        category: "coffee",
        description: "Iced blended coffee beverage",
        veg: true,
        popular: true
    },
    {
        id: 8,
        name: "Mexican Burger",
        price: 220,
        category: "mexican",
        description: "Spicy burger with Mexican flavors",
        veg: true,
        popular: false
    },
    {
        id: 9,
        name: "Pasta Alfredo",
        price: 210,
        category: "italian",
        description: "Creamy pasta in Alfredo sauce",
        veg: true,
        popular: false
    },
    {
        id: 10,
        name: "Chocolate Shake",
        price: 190,
        category: "beverage",
        description: "Rich chocolate milkshake",
        veg: true,
        popular: false
    }
];

// Category Icons
const categoryIcons = {
    'sizzler': 'fas fa-fire',
    'coffee': 'fas fa-coffee',
    'italian': 'fas fa-pizza-slice',
    'mexican': 'fas fa-pepper-hot',
    'chinese': 'fas fa-utensils',
    'snack': 'fas fa-hamburger',
    'beverage': 'fas fa-glass-whiskey'
};

// DOM Elements
let currentFilter = 'all';
let isStickyVisible = false;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize menu
    renderMenuItems();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize scroll handlers
    initializeScrollHandlers();
    
    // Initialize booking modal
    initializeBookingModal();
    
    // Set up navigation
    setupNavigation();
});

// Render Menu Items
function renderMenuItems() {
    const menuGrid = document.querySelector('.menu-grid');
    const filteredItems = currentFilter === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === currentFilter);
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <div class="menu-image" style="background: linear-gradient(45deg, ${getRandomGradient()})">
                <i class="${categoryIcons[item.category] || 'fas fa-utensils'}"></i>
                ${item.popular ? '<div class="popular-badge">🔥 Popular</div>' : ''}
            </div>
            <div class="menu-content">
                <div class="menu-header">
                    <h4>${item.name}</h4>
                    <span class="price">₹${item.price}</span>
                </div>
                <span class="category">${getCategoryName(item.category)}</span>
                <p>${item.description}</p>
                <div class="menu-footer">
                    <div class="veg-indicator ${item.veg ? 'veg' : 'non-veg'}"></div>
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'sizzler': 'Sizzler',
        'coffee': 'Coffee',
        'italian': 'Italian',
        'mexican': 'Mexican',
        'chinese': 'Chinese',
        'snack': 'Snack',
        'beverage': 'Beverage'
    };
    return names[category] || category;
}

// Random Gradient for Menu Items
function getRandomGradient() {
    const gradients = [
        '#f093fb 0%, #f5576c 100%',
        '#4facfe 0%, #00f2fe 100%',
        '#43e97b 0%, #38f9d7 100%',
        '#fa709a 0%, #fee140 100%',
        '#a8edea 0%, #fed6e3 100%'
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Menu Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderMenuItems();
        });
    });
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Gallery Items Hover Effect
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });
}

// Initialize Scroll Handlers
function initializeScrollHandlers() {
    const stickyBar = document.querySelector('.sticky-bar');
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        // Show/Hide Sticky Bar
        if (window.scrollY > 300 && !isStickyVisible) {
            stickyBar.style.display = 'block';
            setTimeout(() => {
                stickyBar.style.opacity = '1';
                stickyBar.style.transform = 'translateY(0)';
            }, 10);
            isStickyVisible = true;
        } else if (window.scrollY <= 300 && isStickyVisible) {
            stickyBar.style.opacity = '0';
            stickyBar.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                stickyBar.style.display = 'none';
            }, 300);
            isStickyVisible = false;
        }
        
        // Show/Hide Back to Top Button
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
        
        // Update active navigation link
        updateActiveNavLink();
    });
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 100)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Initialize Booking Modal
function initializeBookingModal() {
    const modal = document.getElementById('bookingModal');
    const bookingBtns = document.querySelectorAll('[href="#booking"], .nav-booking');
    const closeModal = document.querySelector('.close-modal');
    
    // Open Modal
    bookingBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close Modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // In a real app, you would send this to a server
        console.log('Booking Data:', data);
        
        // Show success message
        alert('Table booked successfully! We will confirm via SMS.');
        
        // Close modal and reset form
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.reset();
    });
}

// Setup Navigation
function setupNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Newsletter Form Submission
document.querySelector('.newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    
    // In a real app, you would send this to a server
    console.log('Newsletter subscription:', email);
    
    // Show success message
    alert('Thanks for subscribing! You\'ll hear from us soon.');
    this.reset();
});

// Add to Cart functionality
document.addEventListener('click', function(e) {
    if (e.target.closest('.add-to-cart')) {
        const button = e.target.closest('.add-to-cart');
        const itemId = button.dataset.id;
        const item = menuItems.find(i => i.id == itemId);
        
        // In a real app, you would add to cart state
        console.log('Added to cart:', item);
        
        // Visual feedback
        button.innerHTML = '<i class="fas fa-check"></i> Added';
        button.style.background = 'var(--success)';
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-plus"></i> Add';
            button.style.background = '';
        }, 2000);
    }
});

// Google Maps Integration (Placeholder)
function initMap() {
    // This would be replaced with actual Google Maps API integration
    console.log('Map would be initialized here with coordinates: 17.4943° N, 78.3996° E');
}

// Initialize map on window load
window.addEventListener('load', initMap);

// Add some interactive animations
document.querySelectorAll('.exp-card, .menu-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});