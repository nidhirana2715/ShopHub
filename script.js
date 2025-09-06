

// Product data in Indian Rupees
const products = [
    {
        id: 1,
        name: "Premium Smart Watch",
        category: "electronics",
        price: 14925,
        originalPrice: 18656,
        rating: 4.5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        badge: "Sale",
        isNew: false
    },
    {
        id: 2,
        name: "Cotton Casual Shirt",
        category: "shirts",
        price: 4425,
        originalPrice: null,
        rating: 4.0,
        reviews: 42,
        image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        badge: "New",
        isNew: true
    },
    {
        id: 3,
        name: "Slim Fit Jeans",
        category: "jeans",
        price: 6675,
        originalPrice: null,
        rating: 5.0,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 4,
        name: "Wireless Headphones",
        category: "electronics",
        price: 9675,
        originalPrice: 11925,
        rating: 4.5,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        badge: "Sale",
        isNew: false
    },
    {
        id: 5,
        name: "Casual Chino Pants",
        category: "pants",
        price: 5925,
        originalPrice: null,
        rating: 4.0,
        reviews: 35,
        image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        badge: "New",
        isNew: true
    },
    {
        id: 6,
        name: "Smart Home Speaker",
        category: "electronics",
        price: 11175,
        originalPrice: null,
        rating: 5.0,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: false,
        isNew: true
    },
    {
        id: 7,
        name: "Gaming Laptop",
        category: "electronics",
        price: 89750,
        originalPrice: 104625,
        rating: 4.8,
        reviews: 92,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        badge: "Sale",
        isNew: false
    },
    {
        id: 8,
        name: "Designer Denim Jacket",
        category: "shirts",
        price: 11250,
        originalPrice: null,
        rating: 4.3,
        reviews: 28,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        isNew: true
    },
    {
        id: 9,
        name: "Wireless Earbuds",
        category: "accessories",
        price: 5999,
        originalPrice: 7499,
        rating: 4.6,
        reviews: 76,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        badge: "Sale",
        isNew: false
    },
    {
        id: 10,
        name: "Leather Wallet",
        category: "accessories",
        price: 2999,
        originalPrice: null,
        rating: 4.2,
        reviews: 34,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400",
        inStock: true,
        isNew: true
    }
];

// DOM Elements
const searchInput = document.getElementById('search-input');
const priceRange = document.getElementById('price-range');
const priceValue = document.getElementById('price-value');
const categoryItems = document.querySelectorAll('.category-list li');
const ratingOptions = document.querySelectorAll('.rating-option');
const sortSelect = document.getElementById('sort-by');
const productsGrid = document.getElementById('products-grid');
const cartIcon = document.getElementById('cart-icon');
const cartPanel = document.getElementById('cart-panel');
const closeCart = document.getElementById('close-cart');
const loginLink = document.getElementById('login-link');
const loginModal = document.getElementById('login-modal');
const closeLogin = document.getElementById('close-login');
const accountIcon = document.getElementById('account-icon');
const logoutLink = document.getElementById('logout-link');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const applyFiltersBtn = document.getElementById('apply-filters');
const ordersLink = document.getElementById('orders-link');
const orderHistory = document.getElementById('order-history');
const wishlistLink = document.getElementById('wishlist-link');
const wishlistIcon = document.getElementById('wishlist-icon');
const wishlistCount = document.getElementById('wishlist-count');
const loginBtn = document.getElementById('login-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const homeLink = document.getElementById('home-link');
const newArrivalsLink = document.getElementById('new-arrivals-link');
const electronicsLink = document.getElementById('electronics-link');
const clothingLink = document.getElementById('clothing-link');
const accessoriesLink = document.getElementById('accessories-link');
const forgotPasswordLink = document.getElementById('forgot-password-link');
const forgotModal = document.getElementById('forgot-modal');
const closeForgot = document.getElementById('close-forgot');
const registerModal = document.getElementById('register-modal');
const showRegisterBtn = document.getElementById('show-register-btn');
const closeRegister = document.getElementById('close-register');
const registerBtn = document.getElementById('register-btn');
const backToLoginBtn = document.getElementById('back-to-login-btn');
const sendCodeBtn = document.getElementById('send-code-btn');
const cancelForgotBtn = document.getElementById('cancel-forgot-btn');

// State variables
let cart = [];
let wishlist = [];
let loggedIn = false;
let currentCategory = "all";
let currentRating = 4.0;
let currentPrice = 50000;
let sortBy = "default";
let isNewArrivals = false;

// Initialize the page
function initPage() {
    renderProducts(products);
    updateCartCount();
    updatePriceDisplay();

    // Load from localStorage if available
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCartItems();
        updateCartCount();
    }

    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
        updateWishlistCount();
    }
}

// Format currency for display
function formatCurrency(amount) {
    return amount.toLocaleString('en-IN');
}

// Update price display
function updatePriceDisplay() {
    priceValue.textContent = `₹${formatCurrency(currentPrice)}`;
}

// Render products to the grid
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        productsGrid.innerHTML = `
                    <div class="empty-state" style="grid-column: 1 / -1;">
                        <i class="fas fa-search"></i>
                        <h3>No products found</h3>
                        <p>Try adjusting your filters or search query</p>
                    </div>
                `;
        return;
    }

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.id = product.id;

        let badgeHTML = '';
        if (product.badge) {
            const badgeClass = product.badge === "New" ? "badge warning" : "badge";
            badgeHTML = `<div class="${badgeClass}">${product.badge}</div>`;
        }

        let originalPriceHTML = '';
        if (product.originalPrice) {
            originalPriceHTML = `<span class="original-price">${formatCurrency(product.originalPrice)}</span>`;
        }

        productCard.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                        ${badgeHTML}
                        <div class="quick-actions">
                            <button class="wishlist-btn"><i class="far fa-heart"></i></button>
                            <button><i class="fas fa-eye"></i></button>
                        </div>
                    </div>
                    <div class="product-info">
                        <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">${formatCurrency(product.price)}</div>
                        ${originalPriceHTML}
                        <div class="product-rating">
                            <div class="stars">
                                ${renderStars(product.rating)}
                            </div>
                            <span class="rating-count">(${product.reviews})</span>
                        </div>
                        <div class="availability">
                            <i class="fas fa-${product.inStock ? 'check' : 'times'}-circle"></i>
                            <span class="${product.inStock ? 'in-stock' : 'out-of-stock'}">${product.inStock ? 'In Stock' : 'Pre-order'}</span>
                        </div>
                        <div class="product-actions">
                            <button class="buy-now"><i class="fas fa-bolt"></i> ${product.inStock ? 'Buy Now' : 'Pre-order'}</button>
                            <button class="add-to-cart"><i class="fas fa-shopping-cart"></i> Add</button>
                        </div>
                    </div>
                `;

        productsGrid.appendChild(productCard);
    });

    // Add event listeners to the new buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productId = parseInt(productCard.dataset.id);
            addToCart(productId);
        });
    });

    document.querySelectorAll('.buy-now').forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productId = parseInt(productCard.dataset.id);
            buyNow(productId);
        });
    });

    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productId = parseInt(productCard.dataset.id);
            toggleWishlist(productId);
        });
    });
}

// Render star rating
function renderStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }

    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }

    return starsHTML;
}

// Filter products based on current filters
function filterProducts() {
    let filteredProducts = [...products];

    // Filter by category
    if (currentCategory !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === currentCategory
        );
    }

    // Filter by price
    filteredProducts = filteredProducts.filter(product =>
        product.price <= currentPrice
    );

    // Filter by rating
    filteredProducts = filteredProducts.filter(product =>
        product.rating >= currentRating
    );

    // Filter for new arrivals
    if (isNewArrivals) {
        filteredProducts = filteredProducts.filter(product =>
            product.isNew
        );
    }

    // Sort products
    switch (sortBy) {
        case "price-low":
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case "price-high":
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case "rating":
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case "newest":
            filteredProducts.reverse();
            break;
    }

    renderProducts(filteredProducts);
}

// Add to cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCartCount();
    renderCartItems();
    saveCart();

    // Show feedback
    const addButton = document.querySelector(`.product-card[data-id="${productId}"] .add-to-cart`);
    addButton.innerHTML = '<i class="fas fa-check"></i> Added';
    addButton.style.backgroundColor = 'var(--success)';

    setTimeout(() => {
        addButton.innerHTML = '<i class="fas fa-shopping-cart"></i> Add';
        addButton.style.backgroundColor = '';
    }, 1500);
}

// Buy Now functionality
function buyNow(productId) {
    if (!loggedIn) {
        loginModal.classList.add('active');
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Clear cart and add this product
    cart = [{
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
    }];

    updateCartCount();
    renderCartItems();
    saveCart();

    // Show cart and proceed to checkout
    cartPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
}

// Update wishlist count
function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}

// Render cart items
function renderCartItems() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-shopping-cart"></i>
                        <h3>Your cart is empty</h3>
                        <p>Add some products to your cart</p>
                    </div>
                `;
        cartTotalPrice.textContent = '0';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.dataset.id = item.id;

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${formatCurrency(item.price)}</div>
                        <div class="cart-item-actions">
                            <div class="quantity-control">
                                <button class="quantity-btn minus">-</button>
                                <span>${item.quantity}</span>
                                <button class="quantity-btn plus">+</button>
                            </div>
                            <button class="remove-item">
                                <i class="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                `;

        cartItems.appendChild(cartItem);
    });

    cartTotalPrice.textContent = formatCurrency(total);

    // Add event listeners to cart buttons
    document.querySelectorAll('.minus').forEach(button => {
        button.addEventListener('click', function () {
            const cartItem = this.closest('.cart-item');
            const productId = parseInt(cartItem.dataset.id);
            updateCartItemQuantity(productId, -1);
        });
    });

    document.querySelectorAll('.plus').forEach(button => {
        button.addEventListener('click', function () {
            const cartItem = this.closest('.cart-item');
            const productId = parseInt(cartItem.dataset.id);
            updateCartItemQuantity(productId, 1);
        });
    });

    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function () {
            const cartItem = this.closest('.cart-item');
            const productId = parseInt(cartItem.dataset.id);
            removeFromCart(productId);
        });
    });
}

// Update cart item quantity
function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        renderCartItems();
        saveCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
    saveCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Toggle wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);

    if (index === -1) {
        wishlist.push(productId);
    } else {
        wishlist.splice(index, 1);
    }

    updateWishlistCount();
    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    // Update heart icon
    const wishlistButton = document.querySelector(`.product-card[data-id="${productId}"] .wishlist-btn i`);
    if (wishlist.includes(productId)) {
        wishlistButton.classList.remove('far');
        wishlistButton.classList.add('fas');
        wishlistButton.style.color = 'var(--accent)';
    } else {
        wishlistButton.classList.remove('fas');
        wishlistButton.classList.add('far');
        wishlistButton.style.color = '';
    }
}

// Navigation functions
function setActiveNavLink(link) {
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active');
    });
    link.classList.add('active');
}

function showCategory(category) {
    currentCategory = category;
    isNewArrivals = false;
    document.querySelector('.products-header h2').innerHTML = `<i class="fas fa-bolt"></i> ${category.charAt(0).toUpperCase() + category.slice(1)}`;
    filterProducts();
}

function showNewArrivals() {
    isNewArrivals = true;
    document.querySelector('.products-header h2').innerHTML = `<i class="fas fa-star"></i> New Arrivals`;
    filterProducts();
}

function showHome() {
    currentCategory = "all";
    isNewArrivals = false;
    document.querySelector('.products-header h2').innerHTML = `<i class="fas fa-bolt"></i> Featured Products`;
    filterProducts();
}

// Event Listeners
priceRange.addEventListener('input', () => {
    currentPrice = parseInt(priceRange.value);
    updatePriceDisplay();
});

categoryItems.forEach(item => {
    item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        currentCategory = item.dataset.category;
        filterProducts();
    });
});

ratingOptions.forEach(option => {
    option.addEventListener('click', () => {
        ratingOptions.forEach(o => o.classList.remove('active'));
        option.classList.add('active');
        currentRating = parseFloat(option.dataset.rating);
    });
});

sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    filterProducts();
});

applyFiltersBtn.addEventListener('click', () => {
    filterProducts();
});

cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeCart.addEventListener('click', () => {
    cartPanel.classList.remove('active');
    document.body.style.overflow = 'auto';
});

loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('active');
});

closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
    if (e.target === cartPanel) {
        cartPanel.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    if (e.target === registerModal) {
        registerModal.classList.remove('active');
    }
    if (e.target === forgotModal) {
        forgotModal.classList.remove('active');
    }
});

loginBtn.addEventListener('click', () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        loggedIn = true;
        loginModal.classList.remove('active');
        alert('Login successful! Welcome back.');
    } else {
        alert('Please enter both email and password.');
    }
});

logoutLink.addEventListener('click', (e) => {
    e.preventDefault();
    loggedIn = false;
    alert('You have been logged out.');
});

ordersLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (!loggedIn) {
        loginModal.classList.add('active');
        return;
    }

    orderHistory.classList.add('active');
    document.querySelector('.products-grid').style.display = 'none';
});

wishlistLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (!loggedIn) {
        loginModal.classList.add('active');
        return;
    }
    alert('Wishlist page would show here');
});

wishlistIcon.addEventListener('click', (e) => {
    e.preventDefault();
    if (!loggedIn) {
        loginModal.classList.add('active');
        return;
    }
    alert('Wishlist page would show here');
});

checkoutBtn.addEventListener('click', () => {
    if (!loggedIn) {
        loginModal.classList.add('active');
        cartPanel.classList.remove('active');
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    alert('Order placed successfully! Thank you for your purchase.');
    cart = [];
    updateCartCount();
    renderCartItems();
    saveCart();
    cartPanel.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Navigation event listeners
homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveNavLink(homeLink);
    showHome();
});

newArrivalsLink.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveNavLink(newArrivalsLink);
    showNewArrivals();
});

electronicsLink.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveNavLink(electronicsLink);
    showCategory('electronics');
});

clothingLink.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveNavLink(clothingLink);
    showCategory('shirts');
});

accessoriesLink.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveNavLink(accessoriesLink);
    showCategory('accessories');
});

// Account modals
forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    forgotModal.classList.add('active');
});

showRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    registerModal.classList.add('active');
});

backToLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.remove('active');
    loginModal.classList.add('active');
});

closeRegister.addEventListener('click', () => {
    registerModal.classList.remove('active');
});

closeForgot.addEventListener('click', () => {
    forgotModal.classList.remove('active');
});

registerBtn.addEventListener('click', () => {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (!name || !email || !password || !confirm) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }

    loggedIn = true;
    registerModal.classList.remove('active');
    alert('Registration successful! Welcome to ShopHub.');
});

sendCodeBtn.addEventListener('click', () => {
    const email = document.getElementById('forgot-email').value;

    if (!email) {
        alert('Please enter your email');
        return;
    }

    // Simulate sending a code
    document.getElementById('forgot-code').disabled = false;
    document.getElementById('forgot-code').placeholder = "Enter code sent to your email";
    alert('Verification code has been sent to your email (use 123456 for demo)');
});

cancelForgotBtn.addEventListener('click', () => {
    forgotModal.classList.remove('active');
});

// Initialize the page
initPage();
