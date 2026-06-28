/* ==========================================================================
   SHOPSPHERE - WISHLIST LOGIC MODULE (wishlist.js)
   ========================================================================== */

const Wishlist = {
    // Get all items in wishlist
    getItems() {
        return Storage.get('wishlist', []);
    },

    // Toggle item in wishlist
    toggle(productId) {
        let items = this.getItems();
        const index = items.indexOf(productId);
        let added = false;

        if (index === -1) {
            items.push(productId);
            added = true;
            showToast('Item added to wishlist!', 'success');
        } else {
            items.splice(index, 1);
            showToast('Item removed from wishlist.', 'info');
        }

        Storage.set('wishlist', items);
        this.updateBadge();
        
        // Trigger custom event so other components can react
        window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: { productId, added } }));
        return added;
    },

    // Check if item in wishlist
    has(productId) {
        return this.getItems().includes(productId);
    },

    // Update the wishlist badge in header
    updateBadge() {
        const badges = document.querySelectorAll('.wishlist-badge');
        const count = this.getItems().length;
        
        badges.forEach(badge => {
            if (count > 0) {
                badge.textContent = count;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        });
    },

    // Render Wishlist Page items
    renderPage(containerId = 'wishlist-container') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const wishlistIds = this.getItems();
        if (wishlistIds.length === 0) {
            container.innerHTML = `
                <div class="empty-state text-center" style="padding: 40px 0; grid-column: 1 / -1;">
                    <i class="far fa-heart" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                    <h3>Your Wishlist is Empty</h3>
                    <p style="color: var(--text-muted); margin-bottom: 20px;">Explore our catalog and add items you love to your wishlist.</p>
                    <a href="products.html" class="btn btn-primary">Browse Products</a>
                </div>
            `;
            return;
        }

        let html = '';
        wishlistIds.forEach(id => {
            const product = PRODUCTS.find(p => p.id === id);
            if (!product) return;

            const finalPrice = calculateDiscountedPrice(product.price, product.discount);
            const priceHtml = product.discount > 0 
                ? `<span class="product-card-price">${formatCurrency(finalPrice)}</span>
                   <span class="product-card-old-price">${formatCurrency(product.price)}</span>`
                : `<span class="product-card-price">${formatCurrency(product.price)}</span>`;

            const badgeHtml = product.badge 
                ? `<span class="badge badge-secondary product-card-badge">${product.badge}</span>` 
                : '';

            const starHtml = renderStars(product.rating);
            const inStock = product.stock > 0;
            const stockBadge = inStock 
                ? `<span class="badge badge-success">In Stock</span>`
                : `<span class="badge badge-danger">Out of Stock</span>`;

            html += `
                <div class="product-card" data-id="${product.id}">
                    ${badgeHtml}
                    <button class="product-card-wishlist active" onclick="Wishlist.handleCardToggle('${product.id}')" aria-label="Remove from wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <div class="product-card-img-wrapper">
                        <img class="product-card-img" src="${product.image}" alt="${product.name}">
                        <div class="product-card-actions-overlay">
                            <button class="product-card-overlay-btn" onclick="openQuickView('${product.id}')" title="Quick View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="product-card-overlay-btn" onclick="addToCompare('${product.id}')" title="Compare">
                                <i class="fas fa-sync-alt"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-card-content">
                        <div class="product-card-cat">${product.category}</div>
                        <a href="product.html?id=${product.id}" class="product-card-title">${product.name}</a>
                        <div class="product-card-rating">
                            ${starHtml}
                            <span>(${product.reviews} reviews)</span>
                        </div>
                        <div style="margin-bottom: 12px;">${stockBadge}</div>
                        <div class="product-card-footer">
                            <div class="product-card-price-box">
                                ${priceHtml}
                            </div>
                            <button class="btn btn-primary btn-sm ${inStock ? '' : 'out-of-stock'}" 
                                onclick="Cart.add('${product.id}')" ${inStock ? '' : 'disabled'}>
                                <i class="fas fa-shopping-cart"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    },

    // Handle clicks from card wishlists inside the wishlist page directly
    handleCardToggle(productId) {
        this.toggle(productId);
        this.renderPage();
    }
};

// Initialize badges on load
document.addEventListener('DOMContentLoaded', () => {
    Wishlist.updateBadge();
});
