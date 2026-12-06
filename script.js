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
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }
        
        const results = searchBooks(query);
        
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
        alert('Newsletter demo only. Your email has not been submitted or subscribed.');
        e.target.reset();
    });
    
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterBooksByCategory(category);
        });
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.click();
            }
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

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.getElementById(href.slice(1));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
