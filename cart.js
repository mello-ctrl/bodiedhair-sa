// --- SHOPPING CART FUNCTIONALITY ---
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem('bodiedhair_cart')) || [];
} catch (err) {
    cart = [];
}

const cartToggleBtn = document.getElementById('cartToggleBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadge = document.getElementById('cartBadge');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutWhatsappBtn = document.getElementById('checkoutWhatsappBtn');

function toggleCart() {
    if (!cartDrawer || !cartOverlay) return;
    cartDrawer.classList.toggle('open');
    cartOverlay.classList.toggle('active');
}

if (cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

function addToCartItem(newItem) {
    const existingItem = cart.find(item => item.id === newItem.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...newItem, quantity: 1 });
    }
    updateCart();
    toggleCart();
}

document.querySelectorAll('.add-to-cart-btn[data-id]').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const id = e.currentTarget.getAttribute('data-id');
        const name = e.currentTarget.getAttribute('data-name');
        const price = parseFloat(e.currentTarget.getAttribute('data-price')) || 0;
        const img = e.currentTarget.getAttribute('data-img') || 'images/Bodiedhair.sa logo.jpeg';
        const optionText = e.currentTarget.getAttribute('data-option') || 'Standard';

        addToCartItem({ id, name, price, img, optionText });
    });
});

function updateCart() {
    try {
        localStorage.setItem('bodiedhair_cart', JSON.stringify(cart));
    } catch (err) {
        // Ignore storage quota/privacy errors
    }

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) cartBadge.textContent = totalCount;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your bag is currently empty.</p>`;
        if (cartTotalPrice) cartTotalPrice.textContent = 'R 0';
        return;
    }

    let html = '';
    let grandTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;

        html += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    ${item.optionText ? `<p style="font-size: 0.8rem; opacity: 0.75;">${item.optionText}</p>` : ''}
                    <p>R ${item.price.toLocaleString()} x ${item.quantity}</p>
                    <div class="cart-item-actions">
                        <button type="button" onclick="decreaseQty('${item.id}')">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" onclick="increaseQty('${item.id}')">+</button>
                        <button type="button" class="remove-item-btn" onclick="removeItem('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    if (cartTotalPrice) cartTotalPrice.textContent = `R ${grandTotal.toLocaleString()}`;
}

window.increaseQty = function(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += 1;
        updateCart();
    }
};

window.decreaseQty = function(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCart();
    }
};

window.removeItem = function(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
};

if (checkoutWhatsappBtn) {
    checkoutWhatsappBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your bag is empty!');
            return;
        }

        let message = "Hello BodiedHair! I would like to order the following items from the website:\n\n";
        let grandTotal = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            grandTotal += itemTotal;
            const optSuffix = item.optionText ? ` (${item.optionText})` : '';
            message += `${index + 1}. ${item.name}${optSuffix} (x${item.quantity}) - R ${itemTotal.toLocaleString()}\n`;
        });

        message += `\nGrand Total: R ${grandTotal.toLocaleString()}\n\nPlease let me know about payment and delivery details. Thank you!`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/27732929543?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    });
}

updateCart()