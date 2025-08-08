// Səbət məhsullarını göstər
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Səbətiniz boşdur</p>';
        cartTotalElement.textContent = '0';
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.model}" class="cart-item-image">
                <div class="cart-item-info">
                    <h3>${item.brand} ${item.model}</h3>
                    <p>${item.price} ${item.currency} x ${item.quantity}</p>
                    <p class="cart-item-total">${item.price * item.quantity} ${item.currency}</p>
                </div>
                <button class="remove-item" data-id="${item.id}">❌</button>
            </div>
        `;
    }).join('');

    cartTotalElement.textContent = total;

    // Sil butonları
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', removeFromCart);
    });
}

// Səbətdən sil
function removeFromCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
}

// Ödəniş et
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Səbətiniz boşdur!');
        return;
    }
    window.location.href = 'balance.html';
});

// İlk yüklənmə
displayCartItems();
updateCartCount();