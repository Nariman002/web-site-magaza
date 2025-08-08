// DOM Elementləri
const productContainer = document.getElementById('productContainer');
const categoryButtons = document.querySelectorAll('.category-btn');
const cartCount = document.getElementById('cart-count');
const balanceAmount = document.getElementById('balance-amount');

// Məlumatlar
let products = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let balance = 100000;

// Məhsulları yüklə
fetch('products.json')
    .then(response => response.json())
    .then(data => {
        products = data.products;
        displayProducts(products);
    });

// Məhsulları göstər
function displayProducts(productsToShow) {
    productContainer.innerHTML = '';
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.model}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.brand} ${product.model}</h3>
                <p>${product.description}</p>
                <p class="product-price">${product.price} ${product.currency}</p>
                <button class="add-to-cart" data-id="${product.id}">Səbətə əlavə et</button>
                <a href="detail.html?id=${product.id}" class="detail-link">Ətraflı</a>
            </div>
        `;
        productContainer.appendChild(productCard);
    });

    // Səbətə əlavə et butonları
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Səbətə əlavə et
function addToCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Məhsul səbətə əlavə edildi!');
}

// Səbət sayını yenilə
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Balansı yenilə
function updateBalance() {
    balanceAmount.textContent = balance;
}

// Kateqoriya filtri
categoryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const category = button.getAttribute('data-category');
        
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        if (category === 'all') {
            displayProducts(products);
        } else {
            const filteredProducts = products.filter(p => p.category === category);
            displayProducts(filteredProducts);
        }
    });
});

// İlk yüklənmə
updateCartCount();
updateBalance();