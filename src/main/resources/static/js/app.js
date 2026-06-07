// Application State
const state = {
    products: [],
    cart: [],
    activeView: 'shop',
    activeCategory: 'all',
    searchQuery: '',
    adminActiveView: 'admin-products',
    orders: [], // Admin orders
    userOrders: [], // Tracked user orders
    currentEditProductId: null
};

// API Base Endpoints
const API_PRODUCTS = '/api/products';
const API_ORDERS = '/api/orders';

// DOM Elements
const elements = {
    logoBtn: document.getElementById('logo-btn'),
    navShop: document.getElementById('nav-shop'),
    navOrders: document.getElementById('nav-orders'),
    navAdmin: document.getElementById('nav-admin'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIconLight: document.getElementById('theme-icon-light'),
    themeIconDark: document.getElementById('theme-icon-dark'),
    cartBtn: document.getElementById('cart-btn'),
    cartCount: document.getElementById('cart-count'),
    heroBanner: document.getElementById('hero-banner'),
    heroShopBtn: document.getElementById('hero-shop-btn'),
    
    // Views
    viewShop: document.getElementById('view-shop'),
    viewOrders: document.getElementById('view-orders'),
    viewAdmin: document.getElementById('view-admin'),
    
    // Shop
    searchInput: document.getElementById('search-input'),
    categoryTabs: document.querySelectorAll('.category-tabs .tab-btn'),
    productList: document.getElementById('product-list'),
    
    // Cart Drawer
    cartDrawerOverlay: document.getElementById('cart-drawer-overlay'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartSummarySection: document.getElementById('cart-summary-section'),
    cartDrawerCount: document.getElementById('cart-drawer-count'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartTotal: document.getElementById('cart-total'),
    cartEmptyShopBtn: document.getElementById('cart-empty-shop-btn'),
    checkoutBtn: document.getElementById('checkout-btn'),
    
    // Checkout Modal
    checkoutModalOverlay: document.getElementById('checkout-modal-overlay'),
    closeCheckoutBtn: document.getElementById('close-checkout-btn'),
    checkoutModal: document.getElementById('checkout-modal'),
    checkoutForm: document.getElementById('checkout-form'),
    step1Indicator: document.getElementById('step-1-indicator'),
    step2Indicator: document.getElementById('step-2-indicator'),
    step3Indicator: document.getElementById('step-3-indicator'),
    checkoutStep1: document.getElementById('checkout-step-1'),
    checkoutStep2: document.getElementById('checkout-step-2'),
    checkoutStep3: document.getElementById('checkout-step-3'),
    step1NextBtn: document.getElementById('step1-next-btn'),
    step2BackBtn: document.getElementById('step2-back-btn'),
    checkoutTotalPrice: document.getElementById('checkout-total-price'),
    receiptOrderId: document.getElementById('receipt-order-id'),
    receiptTotalAmount: document.getElementById('receipt-total-amount'),
    successDoneBtn: document.getElementById('success-done-btn'),
    
    // Product Details Modal
    detailModalOverlay: document.getElementById('detail-modal-overlay'),
    closeDetailBtn: document.getElementById('close-detail-btn'),
    detailCategoryBadge: document.getElementById('detail-category-badge'),
    detailImage: document.getElementById('detail-image'),
    detailName: document.getElementById('detail-name'),
    detailPrice: document.getElementById('detail-price'),
    detailStock: document.getElementById('detail-stock'),
    detailDescription: document.getElementById('detail-description'),
    detailQtyMinus: document.getElementById('detail-qty-minus'),
    detailQtyPlus: document.getElementById('detail-qty-plus'),
    detailQty: document.getElementById('detail-qty'),
    detailAddBtn: document.getElementById('detail-add-btn'),
    
    // Track Orders
    trackOrderForm: document.getElementById('track-order-form'),
    trackEmail: document.getElementById('track-email'),
    ordersResultsContainer: document.getElementById('orders-results-container'),
    ordersListPlaceholder: document.getElementById('orders-list-placeholder'),
    
    // Admin Dashboard
    kpiRevenue: document.getElementById('kpi-revenue'),
    kpiOrdersCount: document.getElementById('kpi-orders-count'),
    kpiProductsCount: document.getElementById('kpi-products-count'),
    adminTabs: document.querySelectorAll('.admin-tab'),
    adminProductsView: document.getElementById('admin-products'),
    adminOrdersView: document.getElementById('admin-orders'),
    addProductBtn: document.getElementById('add-product-btn'),
    adminProductTableBody: document.getElementById('admin-product-table-body'),
    adminOrderTableBody: document.getElementById('admin-order-table-body'),
    
    // Admin Product Modal
    adminProductModalOverlay: document.getElementById('admin-product-modal-overlay'),
    closeAdminProductBtn: document.getElementById('close-admin-product-btn'),
    adminProductModalTitle: document.getElementById('admin-product-modal-title'),
    adminProductForm: document.getElementById('admin-product-form'),
    adminPId: document.getElementById('admin-p-id'),
    adminPName: document.getElementById('admin-p-name'),
    adminPPrice: document.getElementById('admin-p-price'),
    adminPStock: document.getElementById('admin-p-stock'),
    adminPCategory: document.getElementById('admin-p-category'),
    adminPImage: document.getElementById('admin-p-image'),
    adminPDesc: document.getElementById('admin-p-desc'),
    
    // Toast Container
    toastContainer: document.getElementById('toast-container')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadCartFromLocalStorage();
    setupEventListeners();
    fetchProducts();
});

// Theme Control
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        elements.themeIconLight.style.display = 'none';
        elements.themeIconDark.style.display = 'block';
    } else {
        elements.themeIconLight.style.display = 'block';
        elements.themeIconDark.style.display = 'none';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info');
}

// State Persistence (Cart)
function loadCartFromLocalStorage() {
    try {
        const storedCart = localStorage.getItem('aura_cart');
        if (storedCart) {
            state.cart = JSON.parse(storedCart);
            updateCartBadge();
        }
    } catch (e) {
        console.error('Failed to parse cart data', e);
        state.cart = [];
    }
}

function saveCartToLocalStorage() {
    localStorage.setItem('aura_cart', JSON.stringify(state.cart));
    updateCartBadge();
}

function updateCartBadge() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalCount;
    elements.cartDrawerCount.textContent = totalCount;
    
    if (totalCount > 0) {
        elements.cartCount.style.display = 'flex';
        elements.cartCount.classList.add('pulse');
        setTimeout(() => elements.cartCount.classList.remove('pulse'), 300);
    } else {
        elements.cartCount.style.display = 'none';
    }
}

// Toast Notifications
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'fa-circle-check';
    if (type === 'error') icon = 'fa-circle-exclamation';
    if (type === 'info') icon = 'fa-circle-info';
    
    toast.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span>${message}</span>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3500);
}

// Navigation / View Switching
function switchView(viewName) {
    if (viewName === state.activeView) return;
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    if (viewName === 'shop') elements.navShop.classList.add('active');
    if (viewName === 'orders') elements.navOrders.classList.add('active');
    if (viewName === 'admin') elements.navAdmin.classList.add('active');
    
    // Hide all view sections, show active
    elements.viewShop.classList.remove('active');
    elements.viewOrders.classList.remove('active');
    elements.viewAdmin.classList.remove('active');
    
    if (viewName === 'shop') {
        elements.viewShop.classList.add('active');
        elements.heroBanner.style.display = 'flex';
    } else {
        elements.heroBanner.style.display = 'none';
        if (viewName === 'orders') elements.viewOrders.classList.add('active');
        if (viewName === 'admin') {
            elements.viewAdmin.classList.add('active');
            loadAdminData();
        }
    }
    
    state.activeView = viewName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fetch Products from Backend API
async function fetchProducts() {
    elements.productList.innerHTML = `
        <div class="loading-spinner">
            <i class="fa-solid fa-circle-notch fa-spin"></i> Loading Catalog...
        </div>
    `;
    
    try {
        let url = API_PRODUCTS;
        const params = [];
        if (state.activeCategory !== 'all') {
            params.push(`category=${encodeURIComponent(state.activeCategory)}`);
        }
        if (state.searchQuery.trim() !== '') {
            params.push(`search=${encodeURIComponent(state.searchQuery.trim())}`);
        }
        if (params.length > 0) {
            url += '?' + params.join('&');
        }
        
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        
        state.products = await response.json();
        renderProducts(state.products);
    } catch (e) {
        console.error('Failed to load products', e);
        elements.productList.innerHTML = `
            <div class="loading-spinner text-danger" style="grid-column: 1/-1;">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <p>Failed to connect to the backend server.</p>
                <button class="btn btn-secondary btn-sm" onclick="fetchProducts()">Retry Connection</button>
            </div>
        `;
        showToast('Error connecting to backend database', 'error');
    }
}

// Render Products Grid
function renderProducts(productsList) {
    if (productsList.length === 0) {
        elements.productList.innerHTML = `
            <div class="loading-spinner text-muted" style="grid-column: 1/-1;">
                <i class="fa-solid fa-magnifying-glass-minus"></i>
                <p>No products match your search or filters.</p>
            </div>
        `;
        return;
    }
    
    elements.productList.innerHTML = '';
    productsList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card glass-card product-card';
        
        const isOutOfStock = product.stockQuantity <= 0;
        const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5;
        
        let stockClass = 'stock-in';
        let stockText = 'In Stock';
        if (isOutOfStock) {
            stockClass = 'stock-out';
            stockText = 'Out of Stock';
        } else if (isLowStock) {
            stockClass = 'stock-low';
            stockText = `Only ${product.stockQuantity} Left`;
        }
        
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.imageUrl}" alt="${product.name}" loading="lazy">
                <span class="category-badge">${product.category}</span>
            </div>
            <div class="product-details">
                <h3 class="product-name" data-id="${product.id}">${product.name}</h3>
                <div class="product-meta">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <span class="stock-status ${stockClass}">${stockText}</span>
                </div>
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
                    ${isOutOfStock ? 'Sold Out' : '<i class="fa-solid fa-cart-plus"></i> Add to Cart'}
                </button>
            </div>
        `;
        
        // Add event listeners
        card.querySelector('.product-name').addEventListener('click', () => openProductDetails(product.id));
        card.querySelector('.add-to-cart-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id, 1);
        });
        
        elements.productList.appendChild(card);
    });
}

// Product Details Dialog
let detailsQuantity = 1;
let currentDetailProduct = null;

function openProductDetails(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    currentDetailProduct = product;
    detailsQuantity = 1;
    
    elements.detailCategoryBadge.textContent = product.category;
    elements.detailCategoryBadge.className = 'badge badge-shipped'; // purple color
    elements.detailImage.src = product.imageUrl;
    elements.detailImage.alt = product.name;
    elements.detailName.textContent = product.name;
    elements.detailPrice.textContent = `$${product.price.toFixed(2)}`;
    elements.detailDescription.textContent = product.description;
    
    const isOutOfStock = product.stockQuantity <= 0;
    elements.detailStock.textContent = isOutOfStock ? 'Out of Stock' : `In Stock (${product.stockQuantity} available)`;
    elements.detailStock.className = isOutOfStock ? 'stock-status stock-out' : 'stock-status stock-in';
    
    elements.detailQty.textContent = detailsQuantity;
    elements.detailAddBtn.disabled = isOutOfStock;
    elements.detailAddBtn.innerHTML = isOutOfStock ? 'Sold Out' : '<i class="fa-solid fa-cart-plus"></i> Add to Cart';
    
    elements.detailModalOverlay.classList.add('active');
}

function closeProductDetails() {
    elements.detailModalOverlay.classList.remove('active');
    currentDetailProduct = null;
}

function adjustDetailsQuantity(amount) {
    if (!currentDetailProduct) return;
    const maxStock = currentDetailProduct.stockQuantity;
    const newQty = detailsQuantity + amount;
    
    if (newQty >= 1 && newQty <= maxStock) {
        detailsQuantity = newQty;
        elements.detailQty.textContent = detailsQuantity;
    } else if (newQty > maxStock) {
        showToast(`Only ${maxStock} items available in stock`, 'warning');
    }
}

// Cart Management
function addToCart(productId, quantity) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const maxStock = product.stockQuantity;
    const existingItem = state.cart.find(item => item.product.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity <= maxStock) {
            existingItem.quantity += quantity;
            showToast(`Updated ${product.name} quantity in cart!`, 'success');
        } else {
            existingItem.quantity = maxStock;
            showToast(`Added max available stock (${maxStock}) of ${product.name} to cart`, 'warning');
        }
    } else {
        if (quantity <= maxStock) {
            state.cart.push({ product, quantity });
            showToast(`Added ${product.name} to cart!`, 'success');
        } else {
            showToast(`Cannot add selected quantity. Only ${maxStock} in stock`, 'error');
            return;
        }
    }
    
    saveCartToLocalStorage();
    updateCartDrawer();
}

function updateCartDrawer() {
    if (state.cart.length === 0) {
        elements.cartItemsContainer.innerHTML = `
            <div class="empty-cart-view">
                <i class="fa-solid fa-cart-flatbed"></i>
                <p>Your shopping cart is empty</p>
                <button class="btn btn-secondary btn-sm" id="cart-empty-shop-btn-2">Start Shopping</button>
            </div>
        `;
        document.getElementById('cart-empty-shop-btn-2')?.addEventListener('click', toggleCartDrawer);
        elements.cartSummarySection.style.display = 'none';
        return;
    }
    
    elements.cartItemsContainer.innerHTML = '';
    elements.cartSummarySection.style.display = 'block';
    
    let subtotal = 0;
    
    state.cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        subtotal += itemTotal;
        
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item';
        itemRow.innerHTML = `
            <img src="${item.product.imageUrl}" alt="${item.product.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.product.name}</div>
                <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
                <div class="cart-item-actions">
                    <div class="qty-control">
                        <button class="qty-btn minus-qty" data-id="${item.product.id}"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn plus-qty" data-id="${item.product.id}"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <button class="remove-item-btn" data-id="${item.product.id}"><i class="fa-solid fa-trash-can"></i> Remove</button>
                </div>
            </div>
        `;
        
        // Quantity event listeners
        itemRow.querySelector('.minus-qty').addEventListener('click', () => changeCartItemQty(item.product.id, -1));
        itemRow.querySelector('.plus-qty').addEventListener('click', () => changeCartItemQty(item.product.id, 1));
        itemRow.querySelector('.remove-item-btn').addEventListener('click', () => removeCartItem(item.product.id));
        
        elements.cartItemsContainer.appendChild(itemRow);
    });
    
    elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    elements.cartTotal.textContent = `$${subtotal.toFixed(2)}`;
}

function changeCartItemQty(productId, delta) {
    const item = state.cart.find(item => item.product.id === productId);
    if (!item) return;
    
    // Find in products catalog to get max stock
    const product = state.products.find(p => p.id === productId) || item.product;
    const maxStock = product.stockQuantity;
    
    const newQty = item.quantity + delta;
    if (newQty >= 1) {
        if (newQty <= maxStock) {
            item.quantity = newQty;
        } else {
            showToast(`Sorry, only ${maxStock} units of this item are available`, 'warning');
        }
    }
    
    saveCartToLocalStorage();
    updateCartDrawer();
}

function removeCartItem(productId) {
    state.cart = state.cart.filter(item => item.product.id !== productId);
    saveCartToLocalStorage();
    updateCartDrawer();
    showToast('Item removed from cart', 'info');
}

function toggleCartDrawer() {
    elements.cartDrawerOverlay.classList.toggle('active');
    if (elements.cartDrawerOverlay.classList.contains('active')) {
        updateCartDrawer();
    }
}

// Multi-Step Checkout Modal Flow
function openCheckout() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    // Compute total price
    let subtotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    elements.checkoutTotalPrice.textContent = `($${subtotal.toFixed(2)})`;
    
    // Reset wizard view
    elements.cartDrawerOverlay.classList.remove('active');
    
    resetCheckoutSteps();
    elements.checkoutModalOverlay.classList.add('active');
}

function closeCheckout() {
    elements.checkoutModalOverlay.classList.remove('active');
}

function resetCheckoutSteps() {
    elements.step1Indicator.className = 'step active';
    elements.step2Indicator.className = 'step';
    elements.step3Indicator.className = 'step';
    
    elements.checkoutStep1.className = 'checkout-step active';
    elements.checkoutStep2.className = 'checkout-step';
    elements.checkoutStep3.className = 'checkout-step';
    
    elements.checkoutForm.reset();
}

function handleStep1Next() {
    // Validate inputs
    const name = document.getElementById('cust-name').value;
    const email = document.getElementById('cust-email').value;
    const address = document.getElementById('cust-address').value;
    
    if (!name || !email || !address) {
        showToast('Please fill out all shipping details', 'warning');
        return;
    }
    
    // Validate email pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'warning');
        return;
    }
    
    // Progress UI
    elements.step1Indicator.classList.remove('active');
    elements.step1Indicator.classList.add('completed');
    elements.step2Indicator.classList.add('active');
    
    elements.checkoutStep1.classList.remove('active');
    elements.checkoutStep2.classList.add('active');
}

function handleStep2Back() {
    elements.step2Indicator.classList.remove('active');
    elements.step1Indicator.classList.remove('completed');
    elements.step1Indicator.classList.add('active');
    
    elements.checkoutStep2.classList.remove('active');
    elements.checkoutStep1.classList.add('active');
}

async function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    // Assemble payload
    const name = document.getElementById('cust-name').value;
    const email = document.getElementById('cust-email').value;
    const address = document.getElementById('cust-address').value;
    
    // Format cart items
    const itemsPayload = state.cart.map(item => ({
        product: { id: item.product.id },
        quantity: item.quantity
    }));
    
    const payload = {
        customerName: name,
        customerEmail: email,
        shippingAddress: address,
        items: itemsPayload
    };
    
    // Disable submit button during processing
    const submitBtn = document.getElementById('place-order-submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    
    try {
        const response = await fetch(API_ORDERS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Checkout failed');
        }
        
        // Checkout success!
        elements.receiptOrderId.textContent = `#ORD-${data.id}`;
        elements.receiptTotalAmount.textContent = `$${data.totalAmount.toFixed(2)}`;
        
        // Clear cart
        state.cart = [];
        saveCartToLocalStorage();
        
        // Update products catalog (since stocks dropped)
        fetchProducts();
        
        // Move to success step
        elements.step2Indicator.classList.remove('active');
        elements.step2Indicator.classList.add('completed');
        elements.step3Indicator.classList.add('active');
        
        elements.checkoutStep2.classList.remove('active');
        elements.checkoutStep3.classList.add('active');
        
        // Store user email in tracking form automatically for convenience
        elements.trackEmail.value = email;
        
        showToast('Order placed successfully!', 'success');
    } catch (e) {
        console.error('Checkout failed', e);
        showToast(e.message || 'Connection lost during checkout', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Track Orders view
async function handleTrackOrdersSubmit(e) {
    e.preventDefault();
    const email = elements.trackEmail.value.trim();
    if (!email) return;
    
    const submitBtn = elements.trackOrderForm.querySelector('button');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
    
    try {
        // Fetch all orders from backend
        const response = await fetch(API_ORDERS);
        if (!response.ok) throw new Error('Could not fetch orders history');
        
        const allOrders = await response.json();
        
        // Filter orders by email on the frontend
        state.userOrders = allOrders.filter(order => order.customerEmail.toLowerCase() === email.toLowerCase());
        
        elements.ordersResultsContainer.style.display = 'block';
        renderTrackedOrders();
    } catch (e) {
        console.error('Error tracking orders', e);
        showToast('Failed to retrieve order history', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Retrieve Orders';
    }
}

function renderTrackedOrders() {
    if (state.userOrders.length === 0) {
        elements.ordersListPlaceholder.innerHTML = `
            <div class="card glass-card text-center" style="padding: 40px;">
                <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 16px;"></i>
                <p>No orders found matching this email address.</p>
            </div>
        `;
        return;
    }
    
    elements.ordersListPlaceholder.innerHTML = '';
    state.userOrders.forEach(order => {
        const card = document.createElement('div');
        card.className = 'order-history-card glass-card';
        
        const dateObj = new Date(order.orderDate);
        const formattedDate = dateObj.toLocaleDateString() + ' ' + dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        let statusBadgeClass = 'badge-pending';
        if (order.status === 'SHIPPED') statusBadgeClass = 'badge-shipped';
        if (order.status === 'DELIVERED') statusBadgeClass = 'badge-delivered';
        if (order.status === 'CANCELLED') statusBadgeClass = 'badge-cancelled';
        
        // Render item rows
        let itemsHtml = '';
        order.items.forEach(item => {
            itemsHtml += `
                <div class="order-item-row">
                    <div class="order-item-desc">
                        <img src="${item.product.imageUrl}" alt="${item.product.name}">
                        <div>
                            <div><strong>${item.product.name}</strong></div>
                            <div class="text-muted small">Qty: ${item.quantity} @ $${item.price.toFixed(2)} each</div>
                        </div>
                    </div>
                    <div><strong>$${(item.price * item.quantity).toFixed(2)}</strong></div>
                </div>
            `;
        });
        
        card.innerHTML = `
            <div class="order-history-header">
                <div>
                    <div><strong>ORDER #ORD-${order.id}</strong></div>
                    <div class="text-muted small">Placed on ${formattedDate}</div>
                </div>
                <div>
                    <span class="badge ${statusBadgeClass}">${order.status}</span>
                </div>
            </div>
            <div class="order-details-grid">
                <div style="flex: 2;">
                    <h5 class="mb-3">Items Purchased</h5>
                    <div class="order-items-list">
                        ${itemsHtml}
                    </div>
                </div>
                <div class="card" style="padding: 16px; background: rgba(0,0,0,0.15); margin-bottom: 0; border: 1px solid var(--border-color); border-radius: 12px; height: fit-content;">
                    <h5 class="mb-3">Shipping Details</h5>
                    <div class="small">
                        <p><strong>Recipient:</strong> ${order.customerName}</p>
                        <p class="mt-2"><strong>Address:</strong><br>${order.shippingAddress}</p>
                        <hr style="margin: 12px 0; border-color: var(--border-color);">
                        <div class="d-flex justify-content-between" style="display: flex; justify-content: space-between; font-weight: 700; font-size: 1.05rem;">
                            <span>Total Paid:</span>
                            <span class="logo-accent">$${order.totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        elements.ordersListPlaceholder.appendChild(card);
    });
}

// Admin Dashboard Operations
async function loadAdminData() {
    try {
        // Fetch products & orders
        const prodResponse = await fetch(API_PRODUCTS);
        const orderResponse = await fetch(API_ORDERS);
        
        if (!prodResponse.ok || !orderResponse.ok) throw new Error('API fetch failed');
        
        const products = await prodResponse.json();
        state.orders = await orderResponse.json();
        
        // Calculate Metrics
        elements.kpiProductsCount.textContent = products.length;
        elements.kpiOrdersCount.textContent = state.orders.length;
        
        const totalRevenue = state.orders
            .filter(o => o.status !== 'CANCELLED')
            .reduce((sum, o) => sum + o.totalAmount, 0);
            
        elements.kpiRevenue.textContent = `$${totalRevenue.toFixed(2)}`;
        
        // Render Tables
        renderAdminProducts(products);
        renderAdminOrders(state.orders);
    } catch (e) {
        console.error('Failed to load admin dashboard data', e);
        showToast('Admin data fetch failure', 'error');
    }
}

function renderAdminProducts(productsList) {
    elements.adminProductTableBody.innerHTML = '';
    productsList.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${product.imageUrl}" alt="${product.name}"></td>
            <td><strong>${product.name}</strong></td>
            <td>${product.category}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.stockQuantity}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn action-btn-edit" data-id="${product.id}" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="action-btn action-btn-delete" data-id="${product.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        
        tr.querySelector('.action-btn-edit').addEventListener('click', () => openAdminEditProduct(product.id));
        tr.querySelector('.action-btn-delete').addEventListener('click', () => deleteProduct(product.id));
        
        elements.adminProductTableBody.appendChild(tr);
    });
}

function renderAdminOrders(ordersList) {
    elements.adminOrderTableBody.innerHTML = '';
    ordersList.forEach(order => {
        const dateObj = new Date(order.orderDate);
        const dateStr = dateObj.toLocaleDateString();
        const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#ORD-${order.id}</td>
            <td>${dateStr}</td>
            <td>${order.customerName}</td>
            <td>${order.customerEmail}</td>
            <td>${itemCount}</td>
            <td><strong>$${order.totalAmount.toFixed(2)}</strong></td>
            <td>
                <select class="admin-status-select" data-id="${order.id}">
                    <option value="PENDING" ${order.status === 'PENDING' ? 'selected' : ''}>PENDING</option>
                    <option value="SHIPPED" ${order.status === 'SHIPPED' ? 'selected' : ''}>SHIPPED</option>
                    <option value="DELIVERED" ${order.status === 'DELIVERED' ? 'selected' : ''}>DELIVERED</option>
                    <option value="CANCELLED" ${order.status === 'CANCELLED' ? 'selected' : ''}>CANCELLED</option>
                </select>
            </td>
            <td>
                <button class="btn btn-secondary btn-sm view-order-details-btn" data-id="${order.id}"><i class="fa-solid fa-circle-info"></i> View</button>
            </td>
        `;
        
        // Status update change listener
        tr.querySelector('.admin-status-select').addEventListener('change', (e) => {
            updateOrderStatus(order.id, e.target.value);
        });
        
        // View order details
        tr.querySelector('.view-order-details-btn').addEventListener('click', () => {
            elements.trackEmail.value = order.customerEmail;
            switchView('orders');
            // Mock submission trigger to load results automatically
            elements.trackOrderForm.dispatchEvent(new Event('submit'));
        });
        
        elements.adminOrderTableBody.appendChild(tr);
    });
}

// Admin: Edit/Delete/Add Product Actions
function openAdminAddProduct() {
    state.currentEditProductId = null;
    elements.adminProductForm.reset();
    elements.adminPId.value = '';
    elements.adminProductModalTitle.textContent = 'Add New Product';
    elements.adminProductModalOverlay.classList.add('active');
}

function openAdminEditProduct(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    state.currentEditProductId = productId;
    elements.adminPId.value = product.id;
    elements.adminPName.value = product.name;
    elements.adminPPrice.value = product.price;
    elements.adminPStock.value = product.stockQuantity;
    elements.adminPCategory.value = product.category;
    elements.adminPImage.value = product.imageUrl;
    elements.adminPDesc.value = product.description;
    
    elements.adminProductModalTitle.textContent = 'Edit Product Details';
    elements.adminProductModalOverlay.classList.add('active');
}

function closeAdminProductModal() {
    elements.adminProductModalOverlay.classList.remove('active');
}

async function handleAdminProductSubmit(e) {
    e.preventDefault();
    
    const payload = {
        name: elements.adminPName.value,
        price: parseFloat(elements.adminPPrice.value),
        stockQuantity: parseInt(elements.adminPStock.value),
        category: elements.adminPCategory.value,
        imageUrl: elements.adminPImage.value,
        description: elements.adminPDesc.value
    };
    
    const isEditing = state.currentEditProductId !== null;
    const url = isEditing ? `${API_PRODUCTS}/${state.currentEditProductId}` : API_PRODUCTS;
    const method = isEditing ? 'PUT' : 'POST';
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) throw new Error('Failed to save product');
        
        showToast(isEditing ? 'Product updated successfully!' : 'New product created successfully!', 'success');
        closeAdminProductModal();
        loadAdminData(); // Refresh Tables
        fetchProducts(); // Refresh shop catalog
    } catch (e) {
        console.error('Error saving product', e);
        showToast('Failed to save product information', 'error');
    }
}

async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product? This will remove it from the store catalog.')) return;
    
    try {
        const response = await fetch(`${API_PRODUCTS}/${productId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to delete product');
        
        showToast('Product deleted successfully', 'success');
        loadAdminData();
        fetchProducts();
    } catch (e) {
        console.error(e);
        showToast('Failed to delete product', 'error');
    }
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        const response = await fetch(`${API_ORDERS}/${orderId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.message || 'Status update failed');
        }
        
        showToast(`Order #${orderId} status set to ${newStatus}`, 'success');
        loadAdminData();
    } catch (e) {
        console.error(e);
        showToast(e.message || 'Failed to update order status', 'error');
        // Re-load to undo visual change
        loadAdminData();
    }
}

// Event Listeners setup
function setupEventListeners() {
    // Nav Links
    elements.logoBtn.addEventListener('click', (e) => { e.preventDefault(); switchView('shop'); });
    elements.navShop.addEventListener('click', (e) => { e.preventDefault(); switchView('shop'); });
    elements.navOrders.addEventListener('click', (e) => { e.preventDefault(); switchView('orders'); });
    elements.navAdmin.addEventListener('click', (e) => { e.preventDefault(); switchView('admin'); });
    elements.heroShopBtn.addEventListener('click', () => {
        elements.viewShop.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Theme
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Search & Category Tabs
    elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        // Debounce search a bit
        clearTimeout(state.searchTimeout);
        state.searchTimeout = setTimeout(() => {
            fetchProducts();
        }, 300);
    });
    
    elements.categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            elements.categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.activeCategory = tab.dataset.category;
            fetchProducts();
        });
    });
    
    // Cart Drawer Trigger
    elements.cartBtn.addEventListener('click', toggleCartDrawer);
    elements.closeCartBtn.addEventListener('click', toggleCartDrawer);
    elements.cartDrawerOverlay.addEventListener('click', (e) => {
        if (e.target === elements.cartDrawerOverlay) toggleCartDrawer();
    });
    
    // Checkout trigger
    elements.checkoutBtn.addEventListener('click', openCheckout);
    elements.closeCheckoutBtn.addEventListener('click', closeCheckout);
    elements.checkoutModalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.checkoutModalOverlay) closeCheckout();
    });
    
    // Checkout Step Actions
    elements.step1NextBtn.addEventListener('click', handleStep1Next);
    elements.step2BackBtn.addEventListener('click', handleStep2Back);
    elements.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    elements.successDoneBtn.addEventListener('click', () => {
        closeCheckout();
        switchView('shop');
    });
    
    // Product Details Modal
    elements.closeDetailBtn.addEventListener('click', closeProductDetails);
    elements.detailModalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.detailModalOverlay) closeProductDetails();
    });
    
    elements.detailQtyMinus.addEventListener('click', () => adjustDetailsQuantity(-1));
    elements.detailQtyPlus.addEventListener('click', () => adjustDetailsQuantity(1));
    
    elements.detailAddBtn.addEventListener('click', () => {
        if (currentDetailProduct) {
            addToCart(currentDetailProduct.id, detailsQuantity);
            closeProductDetails();
        }
    });
    
    // Track Orders
    elements.trackOrderForm.addEventListener('submit', handleTrackOrdersSubmit);
    
    // Admin Tabs
    elements.adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            elements.adminTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const adminView = tab.dataset.adminView;
            elements.adminProductsView.classList.remove('active');
            elements.adminOrdersView.classList.remove('active');
            
            if (adminView === 'admin-products') elements.adminProductsView.classList.add('active');
            if (adminView === 'admin-orders') elements.adminOrdersView.classList.add('active');
            
            state.adminActiveView = adminView;
        });
    });
    
    // Admin Products CRUD Actions
    elements.addProductBtn.addEventListener('click', openAdminAddProduct);
    elements.closeAdminProductBtn.addEventListener('click', closeAdminProductModal);
    elements.adminProductModalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.adminProductModalOverlay) closeAdminProductModal();
    });
    elements.adminProductForm.addEventListener('submit', handleAdminProductSubmit);
}
