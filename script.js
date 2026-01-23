// Sample book data
const booksData = {
    featured: [
        { id: 1, title: "The Midnight Library", author: "Matt Haig", price: 24.99, category: "fiction" },
        { id: 2, title: "Atomic Habits", author: "James Clear", price: 27.99, category: "non-fiction" },
        { id: 3, title: "The Silent Patient", author: "Alex Michaelides", price: 22.99, category: "mystery" },
        { id: 4, title: "Project Hail Mary", author: "Andy Weir", price: 28.99, category: "sci-fi" },
        { id: 5, title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", price: 23.99, category: "romance" },
        { id: 6, title: "Educated", author: "Tara Westover", price: 26.99, category: "biography" }
    ],
    bestsellers: [
        { id: 7, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", price: 29.99, category: "fiction" },
        { id: 8, title: "Spare", author: "Prince Harry", price: 32.99, category: "biography" },
        { id: 9, title: "Fourth Wing", author: "Rebecca Yarros", price: 25.99, category: "romance" },
        { id: 10, title: "The Woman in Me", author: "Britney Spears", price: 30.99, category: "biography" },
        { id: 11, title: "Holly", author: "Stephen King", price: 28.99, category: "mystery" },
        { id: 12, title: "The Heaven & Earth Grocery Store", author: "James McBride", price: 27.99, category: "fiction" }
    ]
};

// Shopping cart
let cart = [];

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartClose = document.getElementById('cart-close');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const newsletterForm = document.getElementById('newsletter-form');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBooks();
    setupEventListeners();
    updateCartUI();
});

// Render books
function renderBooks() {
    const featuredGrid = document.getElementById('featured-books');
    const bestsellersGrid = document.getElementById('bestseller-books');
    
    featuredGrid.innerHTML = booksData.featured.map(book => createBookCard(book)).join('');
    bestsellersGrid.innerHTML = booksData.bestsellers.map(book => createBookCard(book)).join('');
}

// Create book card HTML
function createBookCard(book) {
    return `
        <div class="book-card" data-id="${book.id}">
            <div class="book-cover"></div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-footer">
                    <span class="book-price">$${book.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${book.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            
            // Update active state
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Search modal
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput.focus();
    });
    
    searchClose.addEventListener('click', () => {
        searchModal.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });
    
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }
        
        const allBooks = [...booksData.featured, ...booksData.bestsellers];
        const results = allBooks.filter(book => 
            book.title.toLowerCase().includes(query) || 
            book.author.toLowerCase().includes(query) ||
            book.category.toLowerCase().includes(query)
        );
        
        if (results.length > 0) {
            searchResults.innerHTML = results.map(book => `
                <div class="book-card" style="margin-bottom: 1rem;">
                    <div class="book-info">
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">by ${book.author}</p>
                        <div class="book-footer">
                            <span class="book-price">$${book.price.toFixed(2)}</span>
                            <button class="add-to-cart-btn" onclick="addToCart(${book.id}); document.getElementById('search-modal').classList.remove('active');">Add to Cart</button>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            searchResults.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No books found</p>';
        }
    });
    
    // Cart modal
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        updateCartUI();
    });
    
    cartClose.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert(`Thank you for your order! Total: $${calculateTotal().toFixed(2)}\n\nThis is a demo. No actual payment will be processed.`);
        cart = [];
        updateCartUI();
        cartModal.classList.remove('active');
    });
    
    // Newsletter form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input').value;
        alert(`Thank you for subscribing with ${email}!\n\nYou'll receive our latest updates and exclusive offers.`);
        e.target.reset();
    });
    
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterBooksByCategory(category);
        });
    });
}

// Add to cart
function addToCart(bookId) {
    const allBooks = [...booksData.featured, ...booksData.bestsellers];
    const book = allBooks.find(b => b.id === bookId);
    
    if (book) {
        const existingItem = cart.find(item => item.id === bookId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...book, quantity: 1 });
        }
        updateCartUI();
        
        // Show feedback
        showNotification('Book added to cart!');
    }
}

// Remove from cart
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartUI();
}

// Calculate total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image"></div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-author">${item.author}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                    <div class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</div>
                </div>
            </div>
        `).join('');
    }
    
    // Update total
    cartTotal.textContent = `$${calculateTotal().toFixed(2)}`;
}

// Filter books by category
function filterBooksByCategory(category) {
    const allBooks = [...booksData.featured, ...booksData.bestsellers];
    const filtered = allBooks.filter(book => book.category === category);
    
    // Scroll to featured section
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    
    // Update featured books grid
    const featuredGrid = document.getElementById('featured-books');
    featuredGrid.innerHTML = filtered.map(book => createBookCard(book)).join('');
    
    // Update section title
    const sectionTitle = document.querySelector('#featured .section-title');
    sectionTitle.textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} Books`;
    
    showNotification(`Showing ${category} books`);
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, hsl(260, 80%, 55%), hsl(320, 75%, 60%));
        color: white;
        padding: 1rem 2rem;
        border-radius: 1rem;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
