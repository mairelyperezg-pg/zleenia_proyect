// --- BASE DE DATOS (Imágenes Reales + Precios) ---
const productsDB = [
    // --- WOMEN ($58.00) ---
    { id: 1, title: "Women's Soft Set - Lila", price: 58.00, category: "women", image: "https://zleenia.com/wp-content/uploads/2025/10/Pijama-suit-mujeres-4_5_11zon.webp" },
    { id: 2, title: "Women's Pink Classic", price: 58.00, category: "women", image: "https://zleenia.com/wp-content/uploads/2025/10/Pijama-suit-mujeres-12_13_11zon.webp" },
    { id: 3, title: "Women's Beige Lounge", price: 58.00, category: "women", image: "https://zleenia.com/wp-content/uploads/2025/10/2121_1_11zon.jpeg" },
    { id: 4, title: "Women's Comfort Pjs", price: 58.00, category: "women", image: "https://zleenia.com/wp-content/uploads/2025/10/Sin-titulo-1-5.jpg" },
    
    // --- MEN ($58.00) ---
    { id: 5, title: "Men's Midnight Set", price: 58.00, category: "men", image: "https://zleenia.com/wp-content/uploads/2025/11/Pijama-suit-ellos_23_11zon.webp" },
    { id: 6, title: "Men's Grey Relax", price: 58.00, category: "men", image: "https://zleenia.com/wp-content/uploads/2025/11/888888888888888.jpg" },
    { id: 7, title: "Men's Bamboo Short", price: 58.00, category: "men", image: "https://zleenia.com/wp-content/uploads/2025/11/ghjk-1.jpg" },
    { id: 8, title: "Men's Deep Blue", price: 58.00, category: "men", image: "https://zleenia.com/wp-content/uploads/2025/11/4444444.jpg" },

    // --- GIRLS ($48.00) ---
    { id: 9, title: "Girls' Pink Dreams", price: 48.00, category: "girls", image: "https://zleenia.com/wp-content/uploads/2025/11/44.jpg" },
    { id: 10, title: "Girls' Soft Bamboo", price: 48.00, category: "girls", image: "https://zleenia.com/wp-content/uploads/2025/11/fcf.webp" },
    { id: 11, title: "Girls' Cute Set", price: 48.00, category: "girls", image: "https://zleenia.com/wp-content/uploads/2025/11/ppp.jpg" },
    { id: 12, title: "Girls' Family Match", price: 48.00, category: "girls", image: "https://zleenia.com/wp-content/uploads/2025/11/Sin-titulo-1-3.jpg" },

    // --- BOYS ($48.00) ---
    { id: 13, title: "Boys' Blue Adventure", price: 48.00, category: "boys", image: "https://zleenia.com/wp-content/uploads/2025/10/Sin-titulo-1.jpg" },
    { id: 14, title: "Boys' Classic Navy", price: 48.00, category: "boys", image: "https://zleenia.com/wp-content/uploads/2025/11/lglh.jpg" },
    { id: 15, title: "Boys' Sky Blue", price: 48.00, category: "boys", image: "https://zleenia.com/wp-content/uploads/2025/11/Sin-titulo-1-1.jpg" },
    { id: 16, title: "Boys' Cool Grey", price: 48.00, category: "boys", image: "https://zleenia.com/wp-content/uploads/2025/11/Sin-titulo-1-2.jpg" }
];

// Estado Global
let cart = JSON.parse(localStorage.getItem('zleeniaCart')) || [];
let currentProduct = {};

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsDB);
    updateCartUI();
    setupSearch();
});

// --- 1. RENDERIZADO ---
function renderProducts(products) {
    const container = document.getElementById('product-container');
    
    if(products.length === 0) {
        container.innerHTML = '<div class="col-12 text-center py-5 text-muted">No encontramos productos con ese nombre. 🧐</div>';
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="product-card h-100 shadow-sm" onclick="openProductModal(${product.id})">
                <div class="card-img-wrapper">
                    <img src="${product.image}" class="card-img-top" alt="${product.title}">
                </div>
                <div class="card-body p-3 text-center">
                    <small class="text-muted text-uppercase fw-bold" style="font-size: 0.7rem; letter-spacing: 1px;">${product.category}</small>
                    <h6 class="card-title my-2 text-truncate">${product.title}</h6>
                    <div class="price-tag">$${product.price.toFixed(2)}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// --- 2. FILTROS Y BUSCADOR ---
function filterProducts(category) {
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        renderProducts(productsDB);
    } else {
        const filtered = productsDB.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

function setupSearch() {
    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = productsDB.filter(p => p.title.toLowerCase().includes(term));
        renderProducts(filtered);
    };

    const desktopInput = document.getElementById('search-input');
    const mobileInput = document.getElementById('search-input-mobile');

    if(desktopInput) desktopInput.addEventListener('keyup', handleSearch);
    if(mobileInput) mobileInput.addEventListener('keyup', handleSearch);
}

// --- 3. MODAL DETALLE ---
function openProductModal(id) {
    const product = productsDB.find(p => p.id === id);
    if (!product) return;
    
    currentProduct = product;

    document.getElementById('modal-title').innerText = product.title;
    document.getElementById('modal-price').innerText = `$${product.price.toFixed(2)}`;
    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-category').innerText = product.category.toUpperCase();
    document.getElementById('modal-qty').value = 1;
    document.getElementById('modal-size').value = "M"; 

    new bootstrap.Modal(document.getElementById('productModal')).show();
}

// --- 4. LOGICA CARRITO (Con Tallas) ---
function addToCartFromModal() {
    const qty = parseInt(document.getElementById('modal-qty').value) || 1;
    const size = document.getElementById('modal-size').value;
    
    const existingItem = cart.find(item => item.id === currentProduct.id && item.size === size);

    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ ...currentProduct, qty: qty, size: size });
    }

    saveAndUpdate();
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    const toastEl = document.getElementById('liveToast');
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveAndUpdate();
}

function clearCart() {
    cart = [];
    saveAndUpdate();
}

function saveAndUpdate() {
    localStorage.setItem('zleeniaCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    document.getElementById('cart-count').innerText = count;

    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<div class="text-center py-4 text-muted"><i class="fa-solid fa-basket-shopping fa-2x mb-2 opacity-25"></i><p>Tu cesta está vacía.</p></div>';
    } else {
        container.innerHTML = cart.map((item, index) => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            return `
                <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${item.image}" width="60" height="60" class="rounded border" style="object-fit:cover;">
                        <div>
                            <p class="m-0 fw-bold text-primary-dark text-truncate" style="max-width: 160px;">${item.title}</p>
                            <span class="badge bg-light text-dark border my-1">Talla: ${item.size}</span>
                            <div class="small text-muted">$${item.price} x ${item.qty}</div>
                        </div>
                    </div>
                    <div class="text-end">
                        <span class="d-block fw-bold">$${subtotal.toFixed(2)}</span>
                        <button class="btn text-danger btn-sm p-0 mt-1" onclick="removeFromCart(${index})">
                            <small>Eliminar</small>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
    totalEl.innerText = `$${total.toFixed(2)}`;
}

// --- 5. PROCESO DE PAGO Y FACTURACIÓN PDF ---
function processPayment() {
    const name = document.getElementById('card-name').value;
    const number = document.getElementById('card-number').value;
    
    if(cart.length === 0) {
        alert("Tu cesta está vacía.");
        return;
    }

    if (name === "" || number === "") {
        alert("Por favor, completa los datos de la tarjeta.");
        return;
    }

    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando...';
    btn.disabled = true;

    setTimeout(() => {
        // 1. Cerrar modal
        bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
        
        // 2. Generar PDF
        generateInvoice(name);

        // 3. Mensaje
        alert(`¡Pago Exitoso! 🎉\n\nGracias ${name}. Tu factura se ha descargado.`);
        
        // 4. Limpiar
        clearCart();
        btn.innerHTML = originalText;
        btn.disabled = false;
        document.getElementById('payment-form').reset();
    }, 2000);
}

function generateInvoice(clientName) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text("ZLEENIA", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Comprobante de Compra", 105, 30, { align: "center" });

    doc.setFontSize(10);
    doc.text(`Fecha: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 20, 50);
    doc.text(`Cliente: ${clientName}`, 20, 56);
    doc.text(`ID Transacción: #${Math.floor(Math.random() * 1000000)}`, 20, 62);

    doc.setLineWidth(0.5);
    doc.line(20, 70, 190, 70);

    let y = 80;
    doc.setFont("helvetica", "bold");
    doc.text("Producto", 20, y);
    doc.text("Talla", 110, y);
    doc.text("Cant.", 140, y);
    doc.text("Total", 170, y);
    
    y += 10;
    doc.setFont("helvetica", "normal");

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        const title = item.title.length > 35 ? item.title.substring(0, 35) + "..." : item.title;

        doc.text(title, 20, y);
        doc.text(item.size, 115, y);
        doc.text(item.qty.toString(), 145, y);
        doc.text(`$${itemTotal.toFixed(2)}`, 170, y);
        y += 10;
    });

    doc.line(20, y, 190, y);
    y += 10;
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`TOTAL:`, 110, y);
    doc.setTextColor(0, 123, 255);
    doc.text(`$${total.toFixed(2)}`, 170, y);

    doc.save(`Factura_Zleenia_${Date.now()}.pdf`);
}