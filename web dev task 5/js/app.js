/* ==========================================================================
   SHOPSPHERE - MAIN APPLICATION INITS & GLOBAL UI (app.js)
   ========================================================================== */

// Global state variables
let compareList = Storage.get('compareList', []);

// DOM Loaded Event Listener
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initScrollToTop();
    initFloatingChat();
    initAccordionFAQs();
    initNewsletterPopup();
    initQuickViewModal();
    initLazyLoading();
    
    // Add page links to header/footer dynamically or run active page checkers
    markActiveNavLink();
});

// 1. Theme Switcher Logic
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (!themeToggleBtn) return;

    // Load initial theme
    const activeTheme = Storage.get('theme', 'light');
    if (activeTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        Storage.set('theme', isDark ? 'dark' : 'light');
        showToast(`Theme switched to ${isDark ? 'Dark' : 'Light'} Mode.`, 'info');
    });
}

// 2. Mobile Navigation Toggle
function initMobileNav() {
    const hamburger = document.getElementById('hamburger-menu');
    const mobileNav = document.getElementById('mobile-nav-drawer');
    const closeBtn = document.getElementById('mobile-nav-close-btn');
    const overlay = document.getElementById('mobile-nav-overlay-layer');

    if (!hamburger || !mobileNav) return;

    const openDrawer = () => {
        mobileNav.classList.add('active');
        if (overlay) overlay.classList.add('active');
    };

    const closeDrawer = () => {
        mobileNav.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
    };

    hamburger.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);
}

// 3. Scroll to Top Button
function initScrollToTop() {
    const btn = document.getElementById('back-to-top-btn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 4. Floating Chat Widget & Bot Logic
function initFloatingChat() {
    const chatBtn = document.getElementById('chat-widget-button');
    const chatBox = document.getElementById('chat-widget-box');
    const chatInput = document.getElementById('chat-input-field');
    const chatSend = document.getElementById('chat-send-button');
    const chatMessages = document.getElementById('chat-messages-container');

    if (!chatBtn || !chatBox) return;

    // Toggle Chatbox
    chatBtn.addEventListener('click', () => {
        chatBox.classList.toggle('active');
        if (chatBox.classList.contains('active') && chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    });

    // Send Message Trigger
    const sendMessage = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // Render User bubble
        appendChatBubble(text, 'user');
        chatInput.value = '';

        // Auto Answer from Bot
        setTimeout(() => {
            const answer = getBotAnswer(text);
            appendChatBubble(answer, 'bot');
        }, 800);
    };

    if (chatSend && chatInput) {
        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    function appendChatBubble(msg, sender) {
        if (!chatMessages) return;
        const bubble = document.createElement('div');
        bubble.className = `chat-msg-bubble ${sender}`;
        bubble.textContent = msg;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotAnswer(userMsg) {
        const msg = userMsg.toLowerCase();
        if (msg.includes('shipping') || msg.includes('delivery')) {
            return "ShopSphere offers free shipping on orders over $100! Flat rate is $10 elsewhere. Standard delivery takes 3-5 business days.";
        }
        if (msg.includes('return') || msg.includes('refund')) {
            return "We have a 30-day hassle-free return policy. Products must be unused and in original packaging. Contact support to start a return.";
        }
        if (msg.includes('payment') || msg.includes('pay')) {
            return "We support Credit/Debit Cards, UPI, and Cash on Delivery (COD) for your convenience.";
        }
        if (msg.includes('coupon') || msg.includes('discount') || msg.includes('promo')) {
            return "Use code SHOPSPHERE10 during checkout to get 10% off your purchase!";
        }
        if (msg.includes('contact') || msg.includes('support') || msg.includes('help')) {
            return "You can reach our team via support@shopsphere.com or call us at +1 (555) 019-2834. Or visit our Contact page!";
        }
        if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
            return "Hello! How can I assist you with your ShopSphere shopping experience today?";
        }
        return "Thank you for reaching out! I'm the ShopSphere assistant. Ask me about: 'shipping', 'returns', 'payments', 'coupons' or type 'hello'.";
    }
}

// 5. Accordion FAQ
function initAccordionFAQs() {
    const headers = document.querySelectorAll('.accordion-header');
    
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentNode;
            const isActive = item.classList.contains('active');
            
            // Close all active FAQs first
            document.querySelectorAll('.accordion-item').forEach(el => {
                el.classList.remove('active');
                const content = el.querySelector('.accordion-content');
                if (content) content.style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                const content = item.querySelector('.accordion-content');
                if (content) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            }
        });
    });
}

// 6. Newsletter Popup modal on Home/Index load
function initNewsletterPopup() {
    const modal = document.getElementById('newsletter-modal-container');
    if (!modal) return;

    // Trigger newsletter popup after 5 seconds of load if not dismissed
    const dismissed = Storage.get('newsletterDismissed', false);
    if (!dismissed) {
        setTimeout(() => {
            modal.classList.add('active');
        }, 5000);
    }

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            Storage.set('newsletterDismissed', true);
        });
    }

    // Modal submit handler
    const form = modal.querySelector('#popup-newsletter-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input').value.trim();
            if (email) {
                showToast(`Thank you! ${email} has been subscribed to our newsletter.`, 'success');
                modal.classList.remove('active');
                Storage.set('newsletterDismissed', true);
            }
        });
    }
}

// 7. Quick View Modal Dynamic Implementation
let activeQvProduct = null;
function initQuickViewModal() {
    // Create the modal HTML structure if it doesn't exist
    let modal = document.getElementById('quickview-modal-container');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'quickview-modal-container';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content quickview-content">
                <i class="fas fa-times modal-close" id="qv-close-btn"></i>
                <div class="qv-img-wrapper">
                    <img id="qv-product-img" src="" alt="Product Image">
                </div>
                <div class="qv-details">
                    <span class="badge badge-primary" id="qv-product-badge" style="align-self: flex-start; margin-bottom: 8px;"></span>
                    <h2 class="qv-title" id="qv-product-title"></h2>
                    <div class="product-card-rating" id="qv-product-stars"></div>
                    <div class="qv-price-row">
                        <span class="qv-price" id="qv-product-price"></span>
                        <span class="qv-old-price" id="qv-product-old-price"></span>
                    </div>
                    <p class="qv-desc" id="qv-product-desc"></p>
                    <div class="qv-meta">
                        <div>Category: <span id="qv-product-category"></span></div>
                        <div>Brand: <span id="qv-product-brand"></span></div>
                        <div>Availability: <span id="qv-product-availability"></span></div>
                    </div>
                    
                    <div style="margin-bottom: 20px; display: flex; gap: 15px; flex-direction: column;">
                        <div id="qv-color-selector-wrapper" style="display: none;">
                            <div style="font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Select Color:</div>
                            <div class="flex gap-2" id="qv-color-options"></div>
                        </div>
                        <div id="qv-size-selector-wrapper" style="display: none;">
                            <div style="font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Select Size:</div>
                            <div class="flex gap-2" id="qv-size-options"></div>
                        </div>
                    </div>

                    <div class="qv-actions">
                        <div class="qv-qty">
                            <button id="qv-qty-minus">-</button>
                            <input type="text" id="qv-qty-val" value="1" readonly>
                            <button id="qv-qty-plus">+</button>
                        </div>
                        <button class="btn btn-primary" id="qv-add-btn" style="flex-grow: 1;">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Bind events
        document.getElementById('qv-close-btn').addEventListener('click', () => {
            modal.classList.remove('active');
        });

        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });

        // Quantity selectors
        const qtyVal = document.getElementById('qv-qty-val');
        document.getElementById('qv-qty-minus').addEventListener('click', () => {
            let val = parseInt(qtyVal.value);
            if (val > 1) qtyVal.value = val - 1;
        });
        document.getElementById('qv-qty-plus').addEventListener('click', () => {
            let val = parseInt(qtyVal.value);
            if (activeQvProduct && val < activeQvProduct.stock) {
                qtyVal.value = val + 1;
            }
        });

        // Add to Cart
        document.getElementById('qv-add-btn').addEventListener('click', () => {
            if (!activeQvProduct) return;
            const qty = parseInt(qtyVal.value);
            
            // Get selected color and size
            let selectedColor = '';
            const activeColor = document.querySelector('.color-dot.active');
            if (activeColor) selectedColor = activeColor.dataset.color;

            let selectedSize = '';
            const activeSize = document.querySelector('.size-badge.active');
            if (activeSize) selectedSize = activeSize.dataset.size;

            Cart.add(activeQvProduct.id, qty, selectedColor, selectedSize);
            modal.classList.remove('active');
        });
    }
}

function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    activeQvProduct = product;
    const modal = document.getElementById('quickview-modal-container');
    if (!modal) return;

    // Reset quantity
    document.getElementById('qv-qty-val').value = 1;

    // Set fields
    document.getElementById('qv-product-img').src = product.image;
    document.getElementById('qv-product-title').textContent = product.name;
    document.getElementById('qv-product-desc').textContent = product.description;
    document.getElementById('qv-product-category').textContent = product.category;
    document.getElementById('qv-product-brand').textContent = product.brand;
    
    // Availability Stock
    const avEl = document.getElementById('qv-product-availability');
    const addBtn = document.getElementById('qv-add-btn');
    if (product.stock > 0) {
        avEl.innerHTML = `<span class="badge badge-success">In Stock (${product.stock} left)</span>`;
        addBtn.disabled = false;
        addBtn.classList.remove('out-of-stock');
    } else {
        avEl.innerHTML = `<span class="badge badge-danger">Out of Stock</span>`;
        addBtn.disabled = true;
        addBtn.classList.add('out-of-stock');
    }

    // Rating stars
    document.getElementById('qv-product-stars').innerHTML = `
        ${renderStars(product.rating)} <span>(${product.reviews} reviews)</span>
    `;

    // Pricing
    const finalPrice = calculateDiscountedPrice(product.price, product.discount);
    document.getElementById('qv-product-price').textContent = formatCurrency(finalPrice);
    if (product.discount > 0) {
        document.getElementById('qv-product-old-price').textContent = formatCurrency(product.price);
        document.getElementById('qv-product-old-price').style.display = 'inline';
    } else {
        document.getElementById('qv-product-old-price').style.display = 'none';
    }

    // Badge
    const badgeEl = document.getElementById('qv-product-badge');
    if (product.badge) {
        badgeEl.textContent = product.badge;
        badgeEl.style.display = 'inline-block';
    } else {
        badgeEl.style.display = 'none';
    }

    // Colors selector
    const colorWrapper = document.getElementById('qv-color-selector-wrapper');
    const colorOptions = document.getElementById('qv-color-options');
    if (product.colors && product.colors.length > 0) {
        colorWrapper.style.display = 'block';
        colorOptions.innerHTML = product.colors.map((c, i) => `
            <button class="color-dot ${i === 0 ? 'active' : ''}" 
                data-color="${c}" 
                style="background-color: ${c}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--border);" 
                onclick="selectQvColor(this)">
            </button>
        `).join('');
    } else {
        colorWrapper.style.display = 'none';
    }

    // Sizes selector
    const sizeWrapper = document.getElementById('qv-size-selector-wrapper');
    const sizeOptions = document.getElementById('qv-size-options');
    if (product.sizes && product.sizes.length > 0) {
        sizeWrapper.style.display = 'block';
        sizeOptions.innerHTML = product.sizes.map((s, i) => `
            <button class="size-badge ${i === 0 ? 'active' : ''}" 
                data-size="${s}" 
                style="padding: 6px 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.85rem;" 
                onclick="selectQvSize(this)">
                ${s}
            </button>
        `).join('');
    } else {
        sizeWrapper.style.display = 'none';
    }

    modal.classList.add('active');
}

function selectQvColor(btn) {
    const dots = btn.parentNode.querySelectorAll('.color-dot');
    dots.forEach(d => d.classList.remove('active'));
    btn.classList.add('active');
}

function selectQvSize(btn) {
    const badges = btn.parentNode.querySelectorAll('.size-badge');
    badges.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// 8. Product Comparison feature
function addToCompare(productId) {
    const product = getProductById(productId);
    if (!product) return;

    if (compareList.includes(productId)) {
        showToast('Product is already in compare list.', 'warning');
        return;
    }

    if (compareList.length >= 3) {
        showToast('You can compare a maximum of 3 products. Please clear the list first.', 'warning');
        return;
    }

    compareList.push(productId);
    Storage.set('compareList', compareList);
    showToast(`${product.name} added to comparison list.`, 'success');
}

// Helper to mark active link in Navbar
function markActiveNavLink() {
    const path = window.location.pathname;
    const pageName = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    const links = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === pageName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}
