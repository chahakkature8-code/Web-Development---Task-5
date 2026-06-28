/* ==========================================================================
   SHOPSPHERE - CART LOGIC MODULE (cart.js)
   ========================================================================== */

const Cart = {
    // Get all cart items
    getItems() {
        return Storage.get('cart', []);
    },

    // Save cart items
    save(items) {
        Storage.set('cart', items);
        this.updateBadge();
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { items } }));
    },

    // Add item to cart
    add(productId, quantity = 1, color = '', size = '') {
        const product = getProductById(productId);
        if (!product) {
            showToast('Product not found.', 'danger');
            return;
        }
        
        if (product.stock <= 0) {
            showToast('Product is currently out of stock.', 'warning');
            return;
        }

        let items = this.getItems();
        
        // Find existing match with same ID, color and size
        const existingIndex = items.findIndex(item => 
            item.productId === productId && 
            item.color === color && 
            item.size === size
        );

        if (existingIndex > -1) {
            const newQty = items[existingIndex].quantity + quantity;
            if (newQty > product.stock) {
                showToast(`Only ${product.stock} items available in stock.`, 'warning');
                items[existingIndex].quantity = product.stock;
            } else {
                items[existingIndex].quantity = newQty;
                showToast('Item quantity updated in cart.', 'success');
            }
        } else {
            if (quantity > product.stock) {
                quantity = product.stock;
                showToast(`Adjusted quantity to maximum available stock (${product.stock}).`, 'warning');
            }
            items.push({
                productId,
                quantity,
                color: color || (product.colors && product.colors[0]) || '',
                size: size || (product.sizes && product.sizes[0]) || ''
            });
            showToast('Added to cart!', 'success');
        }

        this.save(items);
    },

    // Remove item from cart
    remove(productId, color = '', size = '') {
        let items = this.getItems();
        const index = items.findIndex(item => 
            item.productId === productId && 
            item.color === color && 
            item.size === size
        );

        if (index > -1) {
            items.splice(index, 1);
            showToast('Item removed from cart.', 'info');
            this.save(items);
        }
    },

    // Update quantity
    updateQty(productId, newQty, color = '', size = '') {
        const product = getProductById(productId);
        if (!product) return;
        
        let items = this.getItems();
        const index = items.findIndex(item => 
            item.productId === productId && 
            item.color === color && 
            item.size === size
        );

        if (index > -1) {
            if (newQty <= 0) {
                this.remove(productId, color, size);
                return;
            }
            if (newQty > product.stock) {
                showToast(`Only ${product.stock} items available in stock.`, 'warning');
                items[index].quantity = product.stock;
            } else {
                items[index].quantity = newQty;
            }
            this.save(items);
        }
    },

    // Clear cart
    clear() {
        this.save([]);
    },

    // Update the cart badge count in header
    updateBadge() {
        const badges = document.querySelectorAll('.cart-badge');
        const items = this.getItems();
        const count = items.reduce((acc, item) => acc + item.quantity, 0);

        badges.forEach(badge => {
            if (count > 0) {
                badge.textContent = count;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        });
    },

    // Coupon verification
    getAppliedCoupon() {
        return Storage.get('appliedCoupon', null);
    },

    applyCoupon(code) {
        const cleanedCode = code.toUpperCase().trim();
        if (cleanedCode === 'SHOPSPHERE10') {
            Storage.set('appliedCoupon', { code: 'SHOPSPHERE10', discountPercent: 10 });
            showToast('Coupon applied successfully! 10% discount added.', 'success');
            return true;
        }
        showToast('Invalid coupon code.', 'danger');
        return false;
    },

    removeCoupon() {
        Storage.remove('appliedCoupon');
        showToast('Coupon removed.', 'info');
    },

    // Cart calculations
    getTotals() {
        const items = this.getItems();
        let subtotal = 0;

        items.forEach(item => {
            const product = getProductById(item.productId);
            if (product) {
                const finalPrice = calculateDiscountedPrice(product.price, product.discount);
                subtotal += finalPrice * item.quantity;
            }
        });

        // Coupon discount
        let couponDiscount = 0;
        const coupon = this.getAppliedCoupon();
        if (coupon) {
            couponDiscount = subtotal * (coupon.discountPercent / 100);
        }

        const taxableAmount = subtotal - couponDiscount;
        const tax = taxableAmount * 0.08; // 8% tax rate

        // Shipping: Free shipping over $100, otherwise $10 flat rate. Free if empty cart.
        let shipping = 0;
        if (items.length > 0) {
            shipping = taxableAmount >= 100 ? 0 : 10.00;
        }

        const grandTotal = taxableAmount + tax + shipping;

        return {
            subtotal,
            couponDiscount,
            tax,
            shipping,
            grandTotal
        };
    },

    // Render cart items inside cart.html
    renderCartPage() {
        const container = document.getElementById('cart-items-container');
        if (!container) return;

        const items = this.getItems();
        if (items.length === 0) {
            container.innerHTML = `
                <div class="empty-state text-center" style="padding: 50px 0;">
                    <i class="fas fa-shopping-basket" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                    <h3>Your Shopping Cart is Empty</h3>
                    <p style="color: var(--text-muted); margin-bottom: 20px;">Add items to your cart to checkout.</p>
                    <a href="products.html" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            this.updateSummaryDOM();
            return;
        }

        let html = '';
        items.forEach(item => {
            const product = getProductById(item.productId);
            if (!product) return;

            const finalPrice = calculateDiscountedPrice(product.price, product.discount);
            
            // Format colors or sizes as displays
            const colorOption = item.color ? `<span class="cart-item-option">Color: <span class="color-dot-inline" style="background-color: ${item.color};"></span></span>` : '';
            const sizeOption = item.size ? `<span class="cart-item-option">Size: <strong>${item.size}</strong></span>` : '';

            html += `
                <div class="cart-row flex flex-between" style="border-bottom: 1px solid var(--border); padding: 20px 0; gap: 15px; flex-wrap: wrap;">
                    <div class="flex" style="gap: 15px; flex: 1; min-width: 250px;">
                        <img src="${product.image}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-md);">
                        <div>
                            <h4 style="font-size: 1rem; margin-bottom: 6px;"><a href="product.html?id=${product.id}">${product.name}</a></h4>
                            <div class="flex" style="gap: 12px; margin-bottom: 8px;">
                                ${colorOption}
                                ${sizeOption}
                            </div>
                            <button onclick="Cart.remove('${product.id}', '${item.color}', '${item.size}'); Cart.renderCartPage();" style="color: var(--danger); font-size: 0.85rem; font-weight: 500;">
                                <i class="fas fa-trash-alt"></i> Remove
                            </button>
                        </div>
                    </div>
                    
                    <div class="flex-center" style="gap: 20px;">
                        <div class="qv-qty" style="height: 38px;">
                            <button onclick="Cart.updateQty('${product.id}', ${item.quantity - 1}, '${item.color}', '${item.size}'); Cart.renderCartPage();">-</button>
                            <input type="text" value="${item.quantity}" readonly>
                            <button onclick="Cart.updateQty('${product.id}', ${item.quantity + 1}, '${item.color}', '${item.size}'); Cart.renderCartPage();">+</button>
                        </div>
                        <div class="text-right" style="min-width: 100px;">
                            <div style="font-weight: 700; color: var(--primary); font-size: 1.1rem;">${formatCurrency(finalPrice * item.quantity)}</div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">${formatCurrency(finalPrice)} each</div>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
        this.updateSummaryDOM();
    },

    // Update Summary Sidebar/box on cart page or checkout page
    updateSummaryDOM() {
        const totals = this.getTotals();
        
        const subtotalEl = document.getElementById('summary-subtotal');
        const discountEl = document.getElementById('summary-discount');
        const taxEl = document.getElementById('summary-tax');
        const shippingEl = document.getElementById('summary-shipping');
        const grandTotalEl = document.getElementById('summary-total');

        if (subtotalEl) subtotalEl.textContent = formatCurrency(totals.subtotal);
        if (discountEl) discountEl.textContent = totals.couponDiscount > 0 ? `-${formatCurrency(totals.couponDiscount)}` : formatCurrency(0);
        if (taxEl) taxEl.textContent = formatCurrency(totals.tax);
        if (shippingEl) shippingEl.textContent = totals.shipping === 0 ? 'FREE' : formatCurrency(totals.shipping);
        if (grandTotalEl) grandTotalEl.textContent = formatCurrency(totals.grandTotal);
        
        // Show/hide applied coupon indicator
        const coupon = this.getAppliedCoupon();
        const indicatorEl = document.getElementById('applied-coupon-indicator');
        const couponInputEl = document.getElementById('coupon-code-input');
        
        if (indicatorEl) {
            if (coupon) {
                indicatorEl.innerHTML = `
                    <div class="badge badge-success" style="display: flex; align-items: center; gap: 8px; padding: 6px 12px; margin-top: 10px;">
                        <span>Applied: <strong>${coupon.code}</strong> (10%)</span>
                        <i class="fas fa-times" onclick="Cart.removeCoupon(); Cart.renderCartPage();" style="cursor: pointer;"></i>
                    </div>
                `;
                if (couponInputEl) couponInputEl.value = '';
            } else {
                indicatorEl.innerHTML = '';
            }
        }
    }
};

// Initialize badges on load
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateBadge();
});
