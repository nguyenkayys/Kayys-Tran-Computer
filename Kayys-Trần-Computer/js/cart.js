// Cart management module
const CartManager = (() => {
    let cart = [];
    
    // Load cart from localStorage
    const loadCart = () => {
        const savedCart = localStorage.getItem('kayysCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
        updateCartUI();
        return cart;
    };
    
    // Save cart to localStorage
    const saveCart = () => {
        localStorage.setItem('kayysCart', JSON.stringify(cart));
    };
    
    // Add to cart
    const addToCart = (id, name, price, quantity = 1) => {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ id, name, price, quantity });
        }
        saveCart();
        updateCartUI();
        showToast(`✅ Đã thêm ${name} vào giỏ hàng`);
    };
    
    // Update quantity
    const updateQuantity = (id, change) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            saveCart();
            updateCartUI();
        }
    };
    
    // Remove item
    const removeItem = (id) => {
        cart = cart.filter(i => i.id !== id);
        saveCart();
        updateCartUI();
        showToast(`🗑️ Đã xóa sản phẩm khỏi giỏ hàng`);
    };
    
    // Clear cart
    const clearCart = () => {
        cart = [];
        saveCart();
        updateCartUI();
    };
    
    // Get cart total
    const getTotal = () => {
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };
    
    // Get total items
    const getTotalItems = () => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    };
    
    // Format price
    const formatPrice = (price) => {
        return price.toLocaleString('vi-VN') + 'VNđ';
    };
    
    // Show toast notification
    const showToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    };
    
    // Update cart UI
    const updateCartUI = () => {
        const cartCountSpan = document.getElementById('cartTotalCount');
        const cartItemsDiv = document.getElementById('cartItemsList');
        const cartTotalSpan = document.getElementById('cartTotalPrice');
        
        if (cartCountSpan) {
            cartCountSpan.textContent = getTotalItems();
        }
        
        if (cartItemsDiv) {
            if (cart.length === 0) {
                cartItemsDiv.innerHTML = '<div class="empty-cart">🛍️ Giỏ hàng trống, thêm sản phẩm ngay!</div>';
            } else {
                cartItemsDiv.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <div><strong>${item.name}</strong></div>
                            <div style="font-size: 0.85rem; color: #0b2b26;">${formatPrice(item.price)} x ${item.quantity}</div>
                        </div>
                        <div class="cart-item-actions">
                            <button class="cart-qty-minus" data-id="${item.id}">-</button>
                            <span style="margin: 0 5px;">${item.quantity}</span>
                            <button class="cart-qty-plus" data-id="${item.id}">+</button>
                            <button class="cart-remove" data-id="${item.id}">✕</button>
                        </div>
                    </div>
                `).join('');
            }
        }
        
        if (cartTotalSpan) {
            cartTotalSpan.innerHTML = `Tổng: ${formatPrice(getTotal())}`;
        }
    };
    
    // Get cart data
    const getCart = () => cart;
    
    // Public API
    return {
        loadCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        getTotal,
        getTotalItems,
        formatPrice,
        updateCartUI,
        getCart,
        showToast
    };
})();

// Initialize cart when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    CartManager.loadCart();
});