// Ödəniş prosesi
function processPayment() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const currentBalance = parseInt(document.getElementById('currentBalance').textContent);
    const paymentResult = document.getElementById('paymentResult');

    if (total === 0) {
        paymentResult.innerHTML = '<p class="payment-error">Səbətiniz boşdur!</p>';
        return;
    }

    if (currentBalance >= total) {
        // Balansdan çıx
        balance -= total;
        document.getElementById('currentBalance').textContent = balance;
        document.getElementById('balance-amount').textContent = balance;
        
        // Səbəti təmizlə
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        paymentResult.innerHTML = `
            <p class="payment-success">Ödəniş uğurla tamamlandı!</p>
            <p>${total} AZN məbləğində ödəniş edildi.</p>
            <p>Yeni balans: ${balance} AZN</p>
            <a href="index.html" class="back-to-shop">Mağazaya qayıt</a>
        `;
    } else {
        paymentResult.innerHTML = `
            <p class="payment-error">Balansınız kifayət qədər deyil!</p>
            <p>Lazım olan məbləğ: ${total} AZN</p>
            <p>Mövcud balans: ${currentBalance} AZN</p>
            <a href="index.html" class="back-to-shop">Mağazaya qayıt</a>
        `;
    }
}

// Səhifə yüklənəndə ödənişi avtomatik et
window.onload = processPayment;