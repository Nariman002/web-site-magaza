// URL-dən ID parametrini oxu
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get('id'));

// Məhsul məlumatlarını yüklə və göstər
fetch('products.json')
    .then(response => response.json())
    .then(data => {
        const product = data.products.find(p => p.id === productId);
        if (product) {
            displayProductDetail(product);
        } else {
            document.getElementById('productDetail').innerHTML = '<h2>Məhsul tapılmadı</h2>';
        }
    });

// Məhsul detallarını göstər
function displayProductDetail(product) {
    const detailContainer = document.getElementById('productDetail');
    detailContainer.innerHTML = `
        <div class="detail-image-container">
            <img src="${product.image}" alt="${product.model}" class="detail-image">
        </div>
        <div class="detail-info">
            <h1>${product.brand} ${product.model}</h1>
            <p class="detail-price">${product.price} ${product.currency}</p>
            <p class="detail-description">${product.description}</p>
            <button class="add-to-cart" data-id="${product.id}">Səbətə əlavə et</button>
            
            <div class="detail-specs">
                <h2>Texniki xüsusiyyətlər</h2>
                <ul>
                    <li><strong>Kateqoriya:</strong> ${product.category}</li>
                    <li><strong>Brend:</strong> ${product.brand}</li>
                    <li><strong>Model:</strong> ${product.model}</li>
                </ul>
            </div>
        </div>
    `;

    // Səbətə əlavə et butonu
    document.querySelector('.add-to-cart').addEventListener('click', addToCart);
}

// Səbət sayını yenilə
updateCartCount();