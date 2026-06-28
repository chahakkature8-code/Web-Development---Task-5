/* ==========================================================================
   SHOPSPHERE - AUTHENTICATION & DASHBOARD LOGIC (auth.js)
   ========================================================================== */

const Auth = {
    // Get current logged-in user
    getCurrentUser() {
        return Storage.get('currentUser', null);
    },

    // Check if user is logged in
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    },

    // Get all registered users
    getUsers() {
        return Storage.get('registeredUsers', []);
    },

    // Register a new user
    register(name, email, password) {
        const users = this.getUsers();
        
        // Check if email already exists
        const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
            showToast('An account with this email already exists.', 'danger');
            return false;
        }

        const newUser = {
            name,
            email,
            password, // In a client-only app we store plain text for demonstration
            addresses: [],
            orders: [],
            wishlist: []
        };

        users.push(newUser);
        Storage.set('registeredUsers', users);
        showToast('Registration successful! Please log in.', 'success');
        return true;
    },

    // Login a user
    login(email, password, rememberMe = false) {
        const users = this.getUsers();
        
        // Find matching user
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        
        if (!user) {
            showToast('Invalid email or password.', 'danger');
            return false;
        }

        // Store active session
        Storage.set('currentUser', {
            name: user.name,
            email: user.email,
            remember: rememberMe
        });

        showToast(`Welcome back, ${user.name}!`, 'success');
        return true;
    },

    // Logout
    logout() {
        Storage.remove('currentUser');
        showToast('Logged out successfully.', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    },

    // Get full profile details for logged in user
    getUserProfile() {
        const session = this.getCurrentUser();
        if (!session) return null;
        
        const users = this.getUsers();
        return users.find(u => u.email.toLowerCase() === session.email.toLowerCase()) || null;
    },

    // Save full profile details
    saveUserProfile(profileData) {
        const session = this.getCurrentUser();
        if (!session) return false;

        let users = this.getUsers();
        const index = users.findIndex(u => u.email.toLowerCase() === session.email.toLowerCase());

        if (index > -1) {
            users[index] = { ...users[index], ...profileData };
            Storage.set('registeredUsers', users);
            // Update session name if changed
            if (profileData.name) {
                session.name = profileData.name;
                Storage.set('currentUser', session);
            }
            showToast('Profile updated successfully!', 'success');
            return true;
        }
        return false;
    },

    // Calculate password strength
    getPasswordStrength(password) {
        let score = 0;
        if (!password) return 0;
        
        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        return score; // Max score is 5
    },

    // Render User Dashboard Details
    renderDashboard() {
        const profile = this.getUserProfile();
        if (!profile) {
            // Not logged in, redirect to login page
            showToast('Please log in to view your dashboard.', 'warning');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
            return;
        }

        // Fill user details
        const uName = document.getElementById('dash-user-name');
        const uEmail = document.getElementById('dash-user-email');
        const welcomeName = document.getElementById('dash-welcome-name');
        const editName = document.getElementById('edit-profile-name');
        const editEmail = document.getElementById('edit-profile-email');

        if (uName) uName.textContent = profile.name;
        if (uEmail) uEmail.textContent = profile.email;
        if (welcomeName) welcomeName.textContent = profile.name;
        if (editName) editName.value = profile.name;
        if (editEmail) editEmail.value = profile.email;

        // Render Addresses list
        this.renderAddressesDOM(profile);

        // Render Orders list
        this.renderOrdersDOM(profile);
    },

    // Render addresses in dashboard
    renderAddressesDOM(profile) {
        const container = document.getElementById('dash-addresses-container');
        if (!container) return;

        if (!profile.addresses || profile.addresses.length === 0) {
            container.innerHTML = `
                <p style="color: var(--text-muted);">No addresses saved yet.</p>
            `;
            return;
        }

        let html = '';
        profile.addresses.forEach((addr, idx) => {
            html += `
                <div style="border: 1px solid var(--border); padding: 15px; border-radius: var(--radius-md); position: relative; background-color: var(--bg-main);">
                    <strong>Address #${idx + 1}</strong>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 5px;">
                        ${addr.street}<br>
                        ${addr.city}, ${addr.state} ${addr.zip}<br>
                        ${addr.country}
                    </p>
                    <button onclick="Auth.deleteAddress(${idx})" style="position: absolute; top: 15px; right: 15px; color: var(--danger); font-size: 0.85rem;">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    // Save Address
    saveAddress(address) {
        const profile = this.getUserProfile();
        if (!profile) return;

        if (!profile.addresses) profile.addresses = [];
        profile.addresses.push(address);
        
        this.saveUserProfile({ addresses: profile.addresses });
        this.renderDashboard();
    },

    // Delete Address
    deleteAddress(idx) {
        const profile = this.getUserProfile();
        if (!profile) return;

        profile.addresses.splice(idx, 1);
        this.saveUserProfile({ addresses: profile.addresses });
        this.renderDashboard();
    },

    // Render orders list
    renderOrdersDOM(profile) {
        const container = document.getElementById('dash-orders-container');
        if (!container) return;

        // Pull orders from global storage filtered by this user email
        const allOrders = Storage.get('orders', []);
        const userOrders = allOrders.filter(o => o.userEmail.toLowerCase() === profile.email.toLowerCase());

        if (userOrders.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 40px 0;">
                    <i class="fas fa-box-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 15px;"></i>
                    <p style="color: var(--text-muted);">You haven't placed any orders yet.</p>
                    <a href="products.html" class="btn btn-primary btn-sm" style="margin-top: 15px;">Start Shopping</a>
                </div>
            `;
            return;
        }

        let html = '';
        userOrders.forEach(order => {
            let itemsHtml = '';
            order.items.forEach(item => {
                const prod = getProductById(item.productId);
                if (prod) {
                    itemsHtml += `
                        <div class="flex" style="gap: 10px; margin-bottom: 8px; font-size: 0.9rem;">
                            <img src="${prod.image}" alt="${prod.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: var(--radius-sm);">
                            <div>
                                <span style="font-weight: 500;">${prod.name}</span> <br>
                                <span style="font-size: 0.8rem; color: var(--text-muted);">Qty: ${item.quantity} | Size: ${item.size || 'N/A'}</span>
                            </div>
                        </div>
                    `;
                }
            });

            html += `
                <div style="border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; margin-bottom: 20px; background-color: var(--bg-card);">
                    <div class="flex flex-between" style="background-color: var(--bg-main); padding: 12px 20px; border-bottom: 1px solid var(--border); font-size: 0.85rem; flex-wrap: wrap; gap: 10px;">
                        <div>
                            <span style="color: var(--text-muted);">ORDER PLACED</span><br>
                            <strong>${order.date}</strong>
                        </div>
                        <div>
                            <span style="color: var(--text-muted);">TOTAL</span><br>
                            <strong>${formatCurrency(order.totals.grandTotal)}</strong>
                        </div>
                        <div>
                            <span style="color: var(--text-muted);">SHIP TO</span><br>
                            <strong>${order.shippingAddress.name}</strong>
                        </div>
                        <div>
                            <span style="color: var(--text-muted);">ORDER #</span><br>
                            <strong>${order.orderId}</strong>
                        </div>
                    </div>
                    <div style="padding: 20px;">
                        <div class="flex flex-between" style="margin-bottom: 15px; flex-wrap: wrap; gap: 10px;">
                            <span class="badge badge-success" style="font-size: 0.8rem;">Status: ${order.status}</span>
                            <span style="font-size: 0.9rem; color: var(--text-muted);">Payment: ${order.paymentMethod}</span>
                        </div>
                        <div>${itemsHtml}</div>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }
};

// Check if user is logged in and adjust navbar login button display
function initNavbarAuthButton() {
    const loginLink = document.getElementById('nav-login-link');
    if (!loginLink) return;

    if (Auth.isLoggedIn()) {
        const user = Auth.getCurrentUser();
        loginLink.innerHTML = `
            <a href="dashboard.html" class="flex-center" style="gap: 8px;" id="nav-user-indicator">
                <i class="fas fa-user-circle"></i>
                <span class="nav-username">${user.name.split(' ')[0]}</span>
            </a>
        `;
    } else {
        loginLink.innerHTML = `
            <a href="login.html" class="flex-center" style="gap: 8px;">
                <i class="fas fa-sign-in-alt"></i> Login
            </a>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbarAuthButton();
});
