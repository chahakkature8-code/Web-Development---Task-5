/* ==========================================================================
   SHOPSPHERE - LIVE SEARCH & SUGGESTIONS MODULE (search.js)
   ========================================================================== */

const Search = {
    debounceTimeout: null,

    init() {
        const searchInputs = document.querySelectorAll('.search-input');
        
        searchInputs.forEach(input => {
            // Find or create suggestions container
            let suggestionsContainer = input.parentNode.querySelector('.search-suggestions');
            if (!suggestionsContainer) {
                suggestionsContainer = document.createElement('div');
                suggestionsContainer.className = 'search-suggestions';
                input.parentNode.appendChild(suggestionsContainer);
            }

            // Keyboard input event
            input.addEventListener('input', (e) => {
                const query = e.target.value;
                this.debounce(() => {
                    this.getSuggestions(query, suggestionsContainer);
                }, 300);
            });

            // Enter key search submission
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.submitSearch(input.value);
                }
            });

            // Hide suggestions when clicking outside
            document.addEventListener('click', (e) => {
                if (!input.contains(e.target) && !suggestionsContainer.contains(e.target)) {
                    suggestionsContainer.style.display = 'none';
                }
            });

            // Show suggestions on focus if there is value
            input.addEventListener('focus', () => {
                if (input.value.trim().length > 1) {
                    suggestionsContainer.style.display = 'block';
                }
            });
        });
    },

    debounce(func, delay) {
        clearTimeout(this.debounceTimeout);
        this.debounceTimeout = setTimeout(func, delay);
    },

    getSuggestions(query, container) {
        if (!query || query.trim().length <= 1) {
            container.style.display = 'none';
            container.innerHTML = '';
            return;
        }

        const results = searchProducts(query).slice(0, 5); // Max 5 suggestions
        
        if (results.length === 0) {
            container.innerHTML = `
                <div style="padding: 12px; color: var(--text-muted); font-size: 0.9rem; text-align: center;">
                    No products found
                </div>
            `;
            container.style.display = 'block';
            return;
        }

        let html = '';
        results.forEach(product => {
            const finalPrice = calculateDiscountedPrice(product.price, product.discount);
            html += `
                <div class="suggestion-item" onclick="window.location.href='product.html?id=${product.id}'">
                    <img class="suggestion-img" src="${product.image}" alt="${product.name}">
                    <div class="suggestion-info">
                        <div class="suggestion-name">${product.name}</div>
                        <div class="suggestion-price">${formatCurrency(finalPrice)}</div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
        container.style.display = 'block';
    },

    submitSearch(query) {
        const trimmed = query.trim();
        if (trimmed) {
            window.location.href = `products.html?search=${encodeURIComponent(trimmed)}`;
        }
    }
};

// Initialize search when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Search.init();
});
