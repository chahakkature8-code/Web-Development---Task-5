/* ==========================================================================
   SHOPSPHERE - CHECKOUT LOGIC MODULE (checkout.js)
   ========================================================================== */

const Checkout = {
    init() {
        this.renderOrderSummary();
        this.setupPaymentTabs();
        this.setupFormSubmit();
    },

    // Render Order Summary in Checkout Page
    renderOrderSummary() {
        const container = document.getElementById('checkout-items-summary');
        if (!container) return;

        const items = Cart.getItems();
        if (items.length === 0) {
            container.innerHTML = `<p style="color: var(--text-muted);">No items in your cart.</p>`;
            return;
        }

        let html = '';
        items.forEach(item => {
            const product = getProductById(item.productId);
            if (!product) return;

            const finalPrice = calculateDiscountedPrice(product.price, product.discount);
            html += `
                <div class="flex flex-between" style="border-bottom: 1px solid var(--border); padding-bottom: 12px; margin-bottom: 12px; font-size: 0.9rem;">
                    <div style="max-width: 70%;">
                        <strong>${product.name}</strong>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">
                            Qty: ${item.quantity} ${item.color ? `| Color: <span class="color-dot-inline" style="background-color: ${item.color};"></span>` : ''} ${item.size ? `| Size: ${item.size}` : ''}
                        </div>
                    </div>
                    <div style="font-weight: 600; color: var(--primary);">${formatCurrency(finalPrice * item.quantity)}</div>
                </div>
            `;
        });
        container.innerHTML = html;

        // Recalculate totals in checkout page summary
        Cart.updateSummaryDOM();
    },

    // Payment Selection tabs toggles
    setupPaymentTabs() {
        const tabs = document.querySelectorAll('.payment-tab');
        const contents = document.querySelectorAll('.payment-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active classes
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.style.display = 'none');

                // Add active to clicked
                tab.classList.add('active');
                
                const method = tab.dataset.method;
                const content = document.getElementById(`payment-content-${method}`);
                if (content) {
                    content.style.display = 'block';
                }
            });
        });
    },

    // Submit Checkout form
    setupFormSubmit() {
        const form = document.getElementById('checkout-billing-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.placeOrder();
        });
    },

    // Handle order submission
    placeOrder() {
        const items = Cart.getItems();
        if (items.length === 0) {
            showToast('Your cart is empty. Cannot place order.', 'danger');
            return;
        }

        // Validate form inputs
        const name = document.getElementById('checkout-name').value.trim();
        const email = document.getElementById('checkout-email').value.trim();
        const street = document.getElementById('checkout-address').value.trim();
        const city = document.getElementById('checkout-city').value.trim();
        const state = document.getElementById('checkout-state').value.trim();
        const country = document.getElementById('checkout-country').value.trim();
        const zip = document.getElementById('checkout-zip').value.trim();

        if (!name || !email || !street || !city || !state || !country || !zip) {
            showToast('Please fill out all billing and shipping fields.', 'warning');
            return;
        }

        // Get payment method details
        const activeTab = document.querySelector('.payment-tab.active');
        const paymentMethod = activeTab ? activeTab.dataset.method.toUpperCase() : 'CREDIT_CARD';

        // Payment field validation
        if (paymentMethod === 'CARD') {
            const cardNum = document.getElementById('card-number').value.trim();
            const cardExpiry = document.getElementById('card-expiry').value.trim();
            const cardCvv = document.getElementById('card-cvv').value.trim();
            if (!cardNum || !cardExpiry || !cardCvv) {
                showToast('Please fill out your credit card information.', 'warning');
                return;
            }
        } else if (paymentMethod === 'UPI') {
            const upiId = document.getElementById('upi-id').value.trim();
            if (!upiId) {
                showToast('Please fill out your UPI ID.', 'warning');
                return;
            }
        }

        // Generate Order Object
        const orderId = 'SS-' + Math.floor(100000 + Math.random() * 900000);
        const orderDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        const totals = Cart.getTotals();
        
        const newOrder = {
            orderId,
            userEmail: email,
            date: orderDate,
            items,
            totals,
            shippingAddress: {
                name,
                street,
                city,
                state,
                country,
                zip
            },
            paymentMethod,
            status: 'Processing'
        };

        // Save order globally
        const orders = Storage.get('orders', []);
        orders.push(newOrder);
        Storage.set('orders', orders);

        // If user logged in, add order to user details as well
        if (Auth.isLoggedIn()) {
            const profile = Auth.getUserProfile();
            if (profile) {
                if (!profile.orders) profile.orders = [];
                profile.orders.push(orderId);
                // Also save address if they don't have it
                const addressExists = profile.addresses.some(a => a.street === street && a.zip === zip);
                if (!addressExists) {
                    profile.addresses.push({ street, city, state, country, zip });
                }
                Auth.saveUserProfile(profile);
            }
        }

        // Clear Cart
        Cart.clear();

        // Switch to Order Success Section
        this.showOrderSuccess(orderId, email, totals.grandTotal);
    },

    // Toggle Order Success view
    showOrderSuccess(orderId, email, grandTotal) {
        const checkoutGrid = document.getElementById('checkout-main-grid');
        const successSection = document.getElementById('checkout-success-section');
        const successOrderId = document.getElementById('success-order-id');
        const successOrderEmail = document.getElementById('success-order-email');
        const successOrderTotal = document.getElementById('success-order-total');

        if (checkoutGrid && successSection) {
            checkoutGrid.style.display = 'none';
            successSection.style.display = 'block';
            
            if (successOrderId) successOrderId.textContent = orderId;
            if (successOrderEmail) successOrderEmail.textContent = email;
            if (successOrderTotal) successOrderTotal.textContent = formatCurrency(grandTotal);

            showToast('Order placed successfully!', 'success');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
};

// Autocomplete checkout fields if user is logged in
document.addEventListener('DOMContentLoaded', () => {
    if (Auth.isLoggedIn()) {
        const profile = Auth.getUserProfile();
        if (profile) {
            const nameEl = document.getElementById('checkout-name');
            const emailEl = document.getElementById('checkout-email');
            
            if (nameEl) nameEl.value = profile.name;
            if (emailEl) emailEl.value = profile.email;

            // Autocomplete first address if exists
            if (profile.addresses && profile.addresses.length > 0) {
                const addr = profile.addresses[0];
                const streetEl = document.getElementById('checkout-address');
                const cityEl = document.getElementById('checkout-city');
                const stateEl = document.getElementById('checkout-state');
                const countryEl = document.getElementById('checkout-country');
                const zipEl = document.getElementById('checkout-zip');

                if (streetEl) streetEl.value = addr.street;
                if (cityEl) cityEl.value = addr.city;
                if (stateEl) stateEl.value = addr.state;
                if (countryEl) countryEl.value = addr.country;
                if (zipEl) zipEl.value = addr.zip;
            }
        }
    }

    // Initialize checkout page
    if (document.getElementById('checkout-billing-form')) {
        Checkout.init();
    }
});
