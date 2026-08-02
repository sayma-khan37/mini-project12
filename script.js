// ============================================
// SCRIPT.JS - Complete JavaScript
// ============================================

// ============================================
// PRODUCT DATA with Hover Images
// ============================================

const products = [
    // Hot Coffee
    { 
        id: 1, name: 'Americano', category: 'hot-coffee', 
        desc: 'Equal parts espresso, milk, and sugar - smooth and satisfying.', 
        price: 249, 
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/americano.png',
        rating: 4.8, reviews: 124 
    },
    { 
        id: 2, name: 'Black Coffee', category: 'hot-coffee', 
        desc: 'Pure coffee goodness - strong, bold, and authentic.', 
        price: 199, 
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/black coffee1.png',
        rating: 4.5, reviews: 98 
    },
    { 
        id: 3, name: 'Mocha', category: 'hot-coffee', 
        desc: 'Chocolate and coffee - a match made in heaven!', 
        price: 279, 
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/mocha.png',
        rating: 4.9, reviews: 156 
    },
    { 
        id: 4, name: 'Cappuccino', category: 'hot-coffee', 
        desc: 'Classic Italian coffee with creamy foam on top.', 
        price: 289, 
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/cappuccino.png',
        rating: 4.7, reviews: 89 
    },
    
    // Cold Coffee
    { 
        id: 5, name: 'Iced Latte', category: 'cold-coffee', 
        desc: 'Chilled espresso with cold milk and ice - refreshing!', 
        price: 299, 
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/iced latte.png',
        rating: 4.6, reviews: 76 
    },
    { 
        id: 6, name: 'Cold Brew', category: 'cold-coffee', 
        desc: 'Smooth, bold cold-brewed coffee - perfectly chilled.', 
        price: 319, 
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/cold brew.png',
        rating: 4.4, reviews: 54 
    },
    { 
        id: 7, name: 'Frappe', category: 'cold-coffee', 
        desc: 'Blended coffee with ice and cream - frosty delight!', 
        price: 329, 
        image: 'IMAGE/frappe.png',
        hoverImage: 'IMAGE/frappe1.png',
        rating: 4.3, reviews: 67 
    },
    { 
        id: 8, name: 'Iced Mocha', category: 'cold-coffee', 
        desc: 'Chilled mocha with chocolate syrup - sweet and cool.', 
        price: 309, 
        image: 'IMAGE/iced mocha.png',
        hoverImage: 'IMAGE/iced mocha1.png',
        rating: 4.8, reviews: 92 
    },
    
    // Snacks
    { 
        id: 9, name: 'Samosa', category: 'snacks', 
        desc: 'Crispy pastry with spiced potato filling - Indian classic.', 
        price: 99, 
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/samosa.png',
        rating: 4.7, reviews: 145 
    },
    { 
        id: 10, name: 'Kachori', category: 'snacks', 
        desc: 'Flaky pastry with spicy lentil filling - crispy delight.', 
        price: 89, 
        image: 'IMAGE/kachori.png',
        hoverImage: 'IMAGE/kachori1.png',
        rating: 4.5, reviews: 78 
    },
    { 
        id: 11, name: 'Butter Croissant', category: 'snacks', 
        desc: 'Flaky, buttery French pastry - melt in your mouth.', 
        price: 159, 
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/butter croissant.png',
        rating: 4.6, reviews: 67 
    },
    { 
        id: 12, name: 'Blueberry Muffin', category: 'snacks', 
        desc: 'Freshly baked with real blueberries - soft and sweet.', 
        price: 179, 
        image: 'IMAGE/blueberry muffin.png',
        hoverImage: 'IMAGE/blueberry muffin1.png',
        rating: 4.4, reviews: 43 
    },
    
    // Fast Food
    { 
        id: 13, name: 'Maggi', category: 'fast-food', 
        desc: 'Classic instant noodles with fresh veggies - comfort food!', 
        price: 149, 
        image: 'IMAGE/maggi.png',
        hoverImage: 'IMAGE/maggi1.png',
        rating: 4.8, reviews: 234 
    },
    { 
        id: 14, name: 'Pasta', category: 'fast-food', 
        desc: 'Creamy pasta with herbs and cheese - Italian favorite.', 
        price: 229, 
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&h=400&fit=crop',
        hoverImage: 'IMAGE/pasta.png',
        rating: 4.7, reviews: 189 
    },
    { 
        id: 15, name: 'Manchurian', category: 'fast-food', 
        desc: 'Crispy veg balls in tangy sauce - Chinese street food.', 
        price: 259, 
        image: 'IMAGE/machurian.png',
        hoverImage: 'IMAGE/machurian1.png',
        rating: 4.6, reviews: 167 
    },
    { 
        id: 16, name: 'Veg Burger', category: 'fast-food', 
        desc: 'Grilled veg patty with fresh veggies - classic favorite.', 
        price: 199, 
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=400&fit=crop',
        rating: 4.5, reviews: 123 
    },
    
    // Beverages
    { 
        id: 17, name: 'Lassi', category: 'beverages', 
        desc: 'Traditional sweet yogurt drink - refreshing and creamy.', 
        price: 129, 
        image: 'IMAGE/lassi.png',
        hoverImage: 'IMAGE/lassi1.png',
        rating: 4.9, reviews: 156 
    },
    { 
        id: 18, name: 'Mango Shake', category: 'beverages', 
        desc: 'Creamy mango milkshake - tropical delight!', 
        price: 179, 
        image: 'IMAGE/mango shake.png',
        hoverImage: 'IMAGE/mango shake1.png',
        rating: 4.7, reviews: 98 
    },
    { 
        id: 19, name: 'Green Tea', category: 'beverages', 
        desc: 'Healthy green tea with honey - soothing and fresh.', 
        price: 149, 
        image: 'IMAGE/green tea.png',
        hoverImage: 'IMAGE/green tea1.png',
        rating: 4.3, reviews: 67 
    },
    { 
        id: 20, name: 'Fresh Juice', category: 'beverages', 
        desc: 'Fresh seasonal fruit juice - natural and healthy.', 
        price: 159, 
        image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=600&h=400&fit=crop',
        hoverImage: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=400&fit=crop',
        rating: 4.5, reviews: 89 
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================

let cart = [];
let wishlist = [];
let loyaltyPoints = 0;
let productQuantities = {};

// ============================================
// PAGE NAVIGATION
// ============================================

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById('page-' + pageName);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// MOBILE MENU
// ============================================

function toggleMobileMenu() {
    document.getElementById('hamburger').classList.toggle('active');
    document.getElementById('navMenu').classList.toggle('active');
    document.getElementById('mobileOverlay').classList.toggle('active');
}

function closeMobileMenu() {
    document.getElementById('hamburger').classList.remove('active');
    document.getElementById('navMenu').classList.remove('active');
    document.getElementById('mobileOverlay').classList.remove('active');
}

// ============================================
// INFINITE TYPEWRITER
// ============================================

function initTypewriter() {
    const element = document.querySelector('.typewriter');
    if (!element) return;
    
    const text = element.textContent;
    element.textContent = '';
    let charIndex = 0;
    let isDeleting = false;
    
    function typeWriter() {
        if (!isDeleting) {
            if (charIndex < text.length) {
                element.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 60);
            } else {
                isDeleting = true;
                setTimeout(typeWriter, 2000);
            }
        } else {
            if (charIndex > 0) {
                element.textContent = text.substring(0, charIndex - 1);
                charIndex--;
                setTimeout(typeWriter, 30);
            } else {
                isDeleting = false;
                setTimeout(typeWriter, 500);
            }
        }
    }
    
    setTimeout(typeWriter, 500);
}

// ============================================
// RENDER PRODUCTS
// ============================================

function renderFeaturedProducts() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    
    const featured = products.slice(0, 4);
    grid.innerHTML = featured.map(product => createProductCard(product)).join('');
    attachProductEvents();
}

function renderMenuProducts() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => createProductCard(product)).join('');
    attachProductEvents();
}

function createProductCard(product) {
    const inWishlist = wishlist.some(item => item.id === product.id);
    const quantity = productQuantities[product.id] || 0;
    
    return `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-image" onclick="openModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" loading="lazy" />
                <img src="${product.hoverImage}" alt="${product.name}" class="hover-img" loading="lazy" />
                <span class="product-badge">${getCategoryLabel(product.category)}</span>
                <div class="product-hover">
                    <button class="wishlist-btn ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="Add to wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); openModal(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-category">${getCategoryLabel(product.category)}</div>
                <p class="product-desc">${product.desc}</p>
                <div class="product-rating">
                    <div class="rating-stars" data-product-id="${product.id}" onclick="event.stopPropagation();">
                        ${createRatingStars(product.id, product.rating)}
                    </div>
                    <span class="rating-value">${product.rating}</span>
                    <span class="rating-message" id="rating-msg-${product.id}"></span>
                </div>
                <div class="product-bottom">
                    <span class="product-price">₹ ${product.price}</span>
                    <div class="quantity-control">
                        <button onclick="event.stopPropagation(); updateQuantity(${product.id}, -1)">−</button>
                        <span class="qty-display" id="qty-${product.id}">${quantity}</span>
                        <button onclick="event.stopPropagation(); updateQuantity(${product.id}, 1)">+</button>
                    </div>
                    <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createRatingStars(productId, rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += `<span class="star active" data-value="${i}" data-product="${productId}">★</span>`;
        } else if (i === fullStars + 1 && hasHalf) {
            stars += `<span class="star active" data-value="${i}" data-product="${productId}">★</span>`;
        } else {
            stars += `<span class="star" data-value="${i}" data-product="${productId}">★</span>`;
        }
    }
    return stars;
}

function getCategoryLabel(category) {
    const labels = {
        'hot-coffee': '☕ Hot Coffee',
        'cold-coffee': '🧊 Cold Coffee',
        'snacks': '🍿 Snacks',
        'fast-food': '🍝 Fast Food',
        'beverages': '🥤 Beverages'
    };
    return labels[category] || category;
}

// ============================================
// USER RATING SYSTEM (Real Interactive)
// ============================================

function attachRatingEvents() {
    document.querySelectorAll('.rating-stars').forEach(container => {
        const productId = parseInt(container.dataset.productId);
        const stars = container.querySelectorAll('.star');
        
        // Hover effect
        stars.forEach(star => {
            star.addEventListener('mouseenter', function() {
                const value = parseInt(this.dataset.value);
                stars.forEach(s => {
                    const val = parseInt(s.dataset.value);
                    if (val <= value) {
                        s.classList.add('hover');
                    } else {
                        s.classList.remove('hover');
                    }
                });
            });
            
            star.addEventListener('mouseleave', function() {
                stars.forEach(s => s.classList.remove('hover'));
            });
            
            // Click to rate
            star.addEventListener('click', function(e) {
                e.stopPropagation();
                const rating = parseInt(this.dataset.value);
                rateProduct(productId, rating);
            });
        });
    });
}

function rateProduct(productId, rating) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update product rating
    const totalReviews = product.reviews;
    const currentTotal = product.rating * totalReviews;
    const newTotal = currentTotal + rating;
    product.reviews = totalReviews + 1;
    product.rating = Math.round((newTotal / product.reviews) * 10) / 10;
    
    // Save to localStorage
    saveRatings();
    
    // Show thank you message
    const msgEl = document.getElementById(`rating-msg-${productId}`);
    if (msgEl) {
        msgEl.textContent = `⭐ You rated ${rating} stars!`;
        msgEl.style.color = '#F4B400';
        msgEl.style.fontWeight = '600';
        setTimeout(() => {
            msgEl.textContent = '';
        }, 3000);
    }
    
    // Re-render products
    renderFeaturedProducts();
    renderMenuProducts();
    
    // Re-attach events after re-render
    setTimeout(attachRatingEvents, 100);
    
    showNotification(`⭐ You rated ${product.name} ${rating} stars!`, 'success');
}

function saveRatings() {
    const ratingsData = products.map(p => ({ id: p.id, rating: p.rating, reviews: p.reviews }));
    localStorage.setItem('adCafeRatings', JSON.stringify(ratingsData));
}

function loadRatings() {
    const saved = localStorage.getItem('adCafeRatings');
    if (saved) {
        try {
            const ratingsData = JSON.parse(saved);
            ratingsData.forEach(r => {
                const product = products.find(p => p.id === r.id);
                if (product) {
                    product.rating = r.rating;
                    product.reviews = r.reviews;
                }
            });
        } catch (e) {}
    }
}

// ============================================
// QUANTITY SYSTEM
// ============================================

function updateQuantity(productId, delta) {
    if (!productQuantities[productId]) {
        productQuantities[productId] = 0;
    }
    productQuantities[productId] = Math.max(0, productQuantities[productId] + delta);
    
    const display = document.getElementById(`qty-${productId}`);
    if (display) {
        display.textContent = productQuantities[productId];
    }
}

function getQuantity(productId) {
    return productQuantities[productId] || 0;
}

// ============================================
// CART SYSTEM
// ============================================

function addToCart(productId) {
    const quantity = getQuantity(productId);
    if (quantity === 0) {
        showNotification('Please select quantity first!', 'error');
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ ...product, quantity: quantity });
    }
    
    productQuantities[productId] = 0;
    const display = document.getElementById(`qty-${productId}`);
    if (display) display.textContent = '0';
    
    updateCartUI();
    showNotification(`☕ ${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showNotification('Item removed from cart', 'info');
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">🛒 Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                            <span>Qty: ${item.quantity}</span>
                            <span class="cart-item-price">₹ ${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">&times;</button>
                </div>
            `).join('');
        }
    }
    
    if (cartTotal) {
        cartTotal.textContent = `₹ ${totalPrice.toFixed(2)}`;
    }
}

// ============================================
// WISHLIST SYSTEM
// ============================================

function toggleWishlist(productId) {
    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('❤️ Removed from wishlist', 'info');
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            wishlist.push(product);
            showNotification(`❤️ ${product.name} added to wishlist!`, 'success');
        }
    }
    updateWishlistUI();
    renderFeaturedProducts();
    renderMenuProducts();
    setTimeout(attachRatingEvents, 100);
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    updateWishlistUI();
    renderFeaturedProducts();
    renderMenuProducts();
    setTimeout(attachRatingEvents, 100);
    showNotification('Removed from wishlist', 'info');
}

function updateWishlistUI() {
    const wishlistItems = document.getElementById('wishlistItems');
    const wishlistCount = document.getElementById('wishlistCount');
    
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? 'flex' : 'none';
    
    if (wishlistItems) {
        if (wishlist.length === 0) {
            wishlistItems.innerHTML = '<p class="empty-wishlist">❤️ Your wishlist is empty</p>';
        } else {
            wishlistItems.innerHTML = wishlist.map(item => `
                <div class="wishlist-item">
                    <div class="wishlist-item-info">
                        <div class="wishlist-item-name">${item.name}</div>
                        <div class="wishlist-item-price">₹ ${item.price}</div>
                    </div>
                    <button class="wishlist-item-remove" onclick="removeFromWishlist(${item.id})">&times;</button>
                </div>
            `).join('');
        }
    }
}

// ============================================
// MODAL POPUP SYSTEM
// ============================================

function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const body = document.getElementById('modalBody');
    const inWishlist = wishlist.some(item => item.id === product.id);
    const ratingStars = createRatingStars(product.id, product.rating);
    
    body.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="modal-image" />
        <div style="padding:0 30px 30px;">
            <h2>${product.name}</h2>
            <div class="modal-category">${getCategoryLabel(product.category)}</div>
            <p class="modal-desc">${product.desc}</p>
            <div class="modal-price">₹ ${product.price}</div>
            <div class="modal-rating">
                <span class="stars" style="cursor:pointer;font-size:1.2rem;color:#F4B400;">${ratingStars}</span>
                <span>${product.rating}</span>
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); openModal(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn ${inWishlist ? 'btn-primary' : 'btn-outline'}" onclick="toggleWishlist(${product.id}); openModal(${product.id})">
                    <i class="fas fa-heart"></i> ${inWishlist ? '❤️ In Wishlist' : 'Add to Wishlist'}
                </button>
            </div>
            <div style="margin-top:16px;">
                <label>Quantity:</label>
                <div class="quantity-control" style="margin-top:8px;">
                    <button onclick="updateQuantity(${product.id}, -1); openModal(${product.id})">−</button>
                    <span class="qty-display" id="modal-qty-${product.id}">${productQuantities[product.id] || 0}</span>
                    <button onclick="updateQuantity(${product.id}, 1); openModal(${product.id})">+</button>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// CART / WISHLIST SIDEBARS
// ============================================

function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function openWishlist() {
    document.getElementById('wishlistSidebar').classList.add('open');
    document.getElementById('wishlistOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWishlist() {
    document.getElementById('wishlistSidebar').classList.remove('open');
    document.getElementById('wishlistOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    showNotification(`✅ Order placed! Total: ₹${totalPrice.toFixed(2)} for ${totalItems} items`, 'success');
    addLoyaltyPoints(totalItems);
    
    setTimeout(() => {
        cart = [];
        updateCartUI();
        closeCart();
        showNotification('Thank you for your order! ☕', 'info');
    }, 2000);
}

// ============================================
// LOYALTY SYSTEM
// ============================================

function loadLoyalty() {
    const saved = localStorage.getItem('adCafeLoyalty');
    if (saved) {
        loyaltyPoints = parseInt(saved) || 0;
    }
    updateLoyaltyUI();
}

function saveLoyalty() {
    localStorage.setItem('adCafeLoyalty', loyaltyPoints.toString());
}

function addLoyaltyPoints(amount = 1) {
    loyaltyPoints += amount * 10;
    saveLoyalty();
    updateLoyaltyUI();
    
    if (loyaltyPoints >= 50 && loyaltyPoints < 60) {
        showNotification('🎉 50 points! Your next drink is half price!', 'success');
    }
    if (loyaltyPoints >= 100 && loyaltyPoints < 110) {
        showNotification('🎉 100 points! Get a FREE drink!', 'success');
    }
}

function updateLoyaltyUI() {
    const badge = document.getElementById('loyaltyBadge');
    const pointsDisplay = document.getElementById('loyaltyPoints');
    
    if (badge && pointsDisplay) {
        pointsDisplay.textContent = loyaltyPoints;
        badge.style.display = 'flex';
        
        if (loyaltyPoints >= 100) {
            badge.style.background = '#F4B400';
            badge.querySelector('i').className = 'fas fa-crown';
        } else if (loyaltyPoints >= 50) {
            badge.style.background = '#C8956C';
        } else {
            badge.style.background = '#6F4E37';
        }
    }
}

// ============================================
// WEATHER SUGGESTION
// ============================================

async function getWeatherSuggestion() {
    const weatherElement = document.getElementById('weatherText');
    if (!weatherElement) return;
    
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-37.8136&longitude=144.9631&current_weather=true');
        
        if (!response.ok) throw new Error('Weather API error');
        
        const data = await response.json();
        const temp = data.current_weather.temperature;
        
        let suggestion = '';
        if (temp > 30) suggestion = '☀️ Hot! Try Iced Latte!';
        else if (temp > 25) suggestion = '🌤️ Warm! Perfect for Cold Brew.';
        else if (temp > 15) suggestion = '☕ Nice! A Cappuccino would be great.';
        else if (temp > 5) suggestion = '🌧️ Cool! Try Hot Mocha.';
        else suggestion = '❄️ Freezing! You need Hot Chocolate!';
        
        weatherElement.textContent = suggestion + ' (' + Math.round(temp) + '°C)';
        
    } catch (error) {
        weatherElement.textContent = '☕ What\'s your favorite coffee today?';
    }
}

// ============================================
// BUSYNESS INDICATOR
// ============================================

function updateBusyness() {
    const statusElement = document.getElementById('busynessStatus');
    const detailElement = document.getElementById('busynessDetail');
    
    if (!statusElement || !detailElement) return;
    
    const hour = new Date().getHours();
    let busyness = 0;
    
    if (hour >= 8 && hour < 10) busyness = 0;
    else if (hour >= 10 && hour < 12) busyness = 1;
    else if (hour >= 12 && hour < 14) busyness = 2;
    else if (hour >= 14 && hour < 17) busyness = 1;
    else if (hour >= 17 && hour < 19) busyness = 2;
    else if (hour >= 19 && hour < 21) busyness = 3;
    else busyness = 0;
    
    const statuses = [
        { status: '🟢 Quiet', detail: 'Great for working!' },
        { status: '🟡 Buzzing', detail: 'Getting busy!' },
        { status: '🟠 Crowded', detail: 'Limited seating' },
        { status: '🔴 Full House', detail: 'Takeaway recommended' }
    ];
    
    const current = statuses[busyness];
    statusElement.textContent = current.status;
    detailElement.textContent = current.detail;
    
    const colors = ['#27AE60', '#F39C12', '#E67E22', '#E74C3C'];
    statusElement.style.color = colors[busyness];
}

// ============================================
// COFFEE QUIZ
// ============================================

const quizData = {
    questions: [
        {
            text: "How do you like your coffee?",
            options: [
                { value: 'sweet', label: '🍬 Sweet & Creamy' },
                { value: 'bitter', label: '☕ Strong & Bitter' },
                { value: 'balanced', label: '⚖️ Perfectly Balanced' }
            ]
        },
        {
            text: "What's your morning mood?",
            options: [
                { value: 'lazy', label: '😴 Lazy - Need a warm hug' },
                { value: 'energetic', label: '⚡ Energetic - Bring it on!' },
                { value: 'chill', label: '😌 Chill - Taking it slow' }
            ]
        },
        {
            text: "What's your favorite flavor?",
            options: [
                { value: 'chocolate', label: '🍫 Chocolate' },
                { value: 'caramel', label: '🍯 Caramel' },
                { value: 'vanilla', label: '🍦 Vanilla' },
                { value: 'none', label: '🌰 Just pure coffee' }
            ]
        }
    ],
    results: {
        'sweet': { name: 'Mocha', desc: 'Sweet, rich, and creamy - perfect for chocolate lovers!' },
        'bitter': { name: 'Black Coffee', desc: 'Strong, bold, and pure - for the true coffee connoisseur.' },
        'balanced': { name: 'Americano', desc: 'Perfectly balanced - smooth and satisfying every time.' },
        'chocolate': { name: 'Mocha', desc: 'Chocolate and coffee - a match made in heaven!' },
        'caramel': { name: 'Caramel Latte', desc: 'Sweet caramel with smooth espresso - pure bliss.' },
        'vanilla': { name: 'Vanilla Latte', desc: 'Classic vanilla with creamy milk - simple and perfect.' },
        'none': { name: 'Espresso', desc: 'Pure, intense, and authentic - the heart of coffee.' },
        'lazy': { name: 'Hot Chocolate', desc: 'Warm, comforting, and sweet - like a hug in a cup.' },
        'energetic': { name: 'Cold Brew', desc: 'Refreshing, bold, and energizing - perfect for a busy day.' },
        'chill': { name: 'Iced Latte', desc: 'Smooth, cool, and relaxing - take it easy today.' }
    }
};

let currentQuestion = 0;
let quizAnswers = [];

function startQuiz() {
    currentQuestion = 0;
    quizAnswers = [];
    showQuizQuestion();
}

function showQuizQuestion() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    
    if (currentQuestion >= quizData.questions.length) {
        showQuizResult();
        return;
    }
    
    const question = quizData.questions[currentQuestion];
    container.innerHTML = `
        <div class="quiz-question">
            <h3>Q${currentQuestion + 1}: ${question.text}</h3>
            <div class="quiz-options">
                ${question.options.map(opt => `
                    <button class="quiz-option" data-value="${opt.value}">
                        ${opt.label}
                    </button>
                `).join('')}
            </div>
            <div style="margin-top:16px;font-size:0.9rem;color:var(--text-light);">
                Question ${currentQuestion + 1} of ${quizData.questions.length}
            </div>
        </div>
    `;
    
    container.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', function() {
            quizAnswers.push(this.dataset.value);
            currentQuestion++;
            showQuizQuestion();
        });
    });
}

function showQuizResult() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    
    let resultKey = quizAnswers[0] || 'balanced';
    
    if (quizAnswers.includes('chocolate')) resultKey = 'chocolate';
    else if (quizAnswers.includes('caramel')) resultKey = 'caramel';
    else if (quizAnswers.includes('vanilla')) resultKey = 'vanilla';
    else if (quizAnswers.includes('lazy')) resultKey = 'lazy';
    else if (quizAnswers.includes('energetic')) resultKey = 'energetic';
    else if (quizAnswers.includes('chill')) resultKey = 'chill';
    else if (quizAnswers.includes('none')) resultKey = 'none';
    else if (quizAnswers.includes('bitter')) resultKey = 'bitter';
    else if (quizAnswers.includes('sweet')) resultKey = 'sweet';
    
    const result = quizData.results[resultKey] || quizData.results['balanced'];
    
    container.innerHTML = `
        <div class="quiz-result">
            <h3>🎉 Your Perfect Coffee Is:</h3>
            <h2>${result.name}</h2>
            <p>${result.desc}</p>
            <button class="btn btn-primary" onclick="resetQuiz()" style="margin-top:20px;">
                🔄 Try Again
            </button>
        </div>
    `;
}

function resetQuiz() {
    startQuiz();
}

// ============================================
// CONTACT FORM
// ============================================

function handleContactForm(event) {
    event.preventDefault();
    const name = document.getElementById('contactName').value;
    showNotification(`✅ Thank you ${name}! We'll get back to you soon.`, 'success');
    document.getElementById('contactForm').reset();
}

// ============================================
// NEWSLETTER
// ============================================

function subscribeNewsletter() {
    const input = document.getElementById('newsletterInput');
    const email = input.value.trim();
    
    if (email && email.includes('@')) {
        showNotification('✅ Subscribed! Welcome to the AD Cafe family!', 'success');
        input.value = '';
    } else {
        showNotification('Please enter a valid email address.', 'error');
    }
}

// ============================================
// MENU FILTERS
// ============================================

function initMenuFilters() {
    const filters = document.querySelectorAll('.menu-filter');
    const grid = document.getElementById('menuGrid');
    
    filters.forEach(filter => {
        filter.addEventListener('click', function() {
            filters.forEach(f => {
                f.classList.remove('btn-primary');
                f.classList.add('btn-outline');
            });
            this.classList.remove('btn-outline');
            this.classList.add('btn-primary');
            
            const filterValue = this.dataset.filter;
            const cards = grid.querySelectorAll('.product-card');
            
            cards.forEach(card => {
                if (filterValue === 'all' || card.dataset.category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.3s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ============================================
// ATTACH PRODUCT EVENTS
// ============================================

function attachProductEvents() {
    attachRatingEvents();
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'success') {
    const colors = {
        success: '#27AE60',
        error: '#E74C3C',
        info: '#3498DB'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        padding: 16px 24px;
        background: ${colors[type] || colors.info};
        color: white;
        border-radius: 12px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
        font-family: 'Inter', sans-serif;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Add notification animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100px); opacity: 0; }
    }
`;
document.head.appendChild(styleSheet);

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
        closeWishlist();
        closeModal();
    }
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Load saved data
    loadRatings();
    loadLoyalty();
    
    // Render products
    renderFeaturedProducts();
    renderMenuProducts();
    
    // Initialize features
    initTypewriter();
    getWeatherSuggestion();
    updateBusyness();
    startQuiz();
    initMenuFilters();
    
    // Update UIs
    updateCartUI();
    updateWishlistUI();
    
    // Attach rating events after render
    setTimeout(attachRatingEvents, 200);
    
    // Close mobile menu on resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
    
    console.log('☕ AD Cafe - Website Loaded Successfully!');
    console.log('📦 Products loaded:', products.length);
    console.log('❤️ Wishlist items:', wishlist.length);
    console.log('🛒 Cart items:', cart.length);
    console.log('⭐ Rating system active! Click stars to rate.');
});