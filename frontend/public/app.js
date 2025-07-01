// State management
let cart = [];
let isLoggedIn = false;

// UI Functions
function showLoginForm() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
}

function showRegisterForm() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
}

function updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userInfo = document.getElementById('user-info');
    
    if (isLoggedIn) {
        authButtons.style.display = 'none';
        userInfo.style.display = 'block';
    } else {
        authButtons.style.display = 'block';
        userInfo.style.display = 'none';
    }
}

// API Functions
async function login(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: formData.get('username'),
                password: formData.get('password'),
            }),
        });
        
        if (response.ok) {
            isLoggedIn = true;
            updateAuthUI();
            document.getElementById('auth-forms').style.display = 'none';
            loadProducts();
        } else {
            const data = await response.json();
            alert(data.error);
        }
    } catch (error) {
        alert('Error logging in');
    }
}

async function register(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: formData.get('username'),
                email: formData.get('email'),
                password: formData.get('password'),
            }),
        });
        
        if (response.ok) {
            alert('Registration successful! Please login.');
            showLoginForm();
        } else {
            const data = await response.json();
            alert(data.error);
        }
    } catch (error) {
        alert('Error registering');
    }
}

async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        
        const productsGrid = document.getElementById('products-grid');
        productsGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <h3>${product.Name}</h3>
                <p>${product.Description}</p>
                <p>Price: $${product.Price}</p>
                <p>Stock: ${product.Stock}</p>
                <button onclick="addToCart(${JSON.stringify(product)})">Add to Cart</button>
            </div>
        `).join('');
    } catch (error) {
        alert('Error loading products');
    }
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.ProductID);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.ProductID,
            name: product.Name,
            price: product.Price,
            quantity: 1
        });
    }
    
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalAmount = document.getElementById('total-amount');
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = total.toFixed(2);
}

async function placeOrder() {
    if (!isLoggedIn) {
        alert('Please login to place an order');
        return;
    }
    
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ products: cart }),
        });
        
        if (response.ok) {
            alert('Order placed successfully!');
            cart = [];
            updateCart();
        } else {
            const data = await response.json();
            alert(data.error);
        }
    } catch (error) {
        alert('Error placing order');
    }
}

function logout() {
    isLoggedIn = false;
    cart = [];
    updateCart();
    updateAuthUI();
    document.getElementById('auth-forms').style.display = 'block';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    loadProducts();
});