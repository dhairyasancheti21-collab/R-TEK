// Initialize Data from LocalStorage or Defaults
let products = JSON.parse(localStorage.getItem('rtek_products')) || [
    { id: 1, name: "Junction Box 100x100", code: "R-TEK-JB-101", price: 250.00, description: "High-quality IP65 rated junction box for electrical connections.", image: "" },
    { id: 2, name: "Distribution Board 12 Way", code: "R-TEK-DB-201", price: 850.00, description: "12-way distribution board with DIN rail mounting.", image: "" },
    { id: 3, name: "MCCB Enclosure 200x300", code: "R-TEK-MCCB-301", price: 1250.00, description: "Heavy-duty enclosure for MCCB up to 100A.", image: "" }
];

let contactInfo = JSON.parse(localStorage.getItem('rtek_contact')) || {
    address: "Mysore Road, #120, Avalahalli Main Rd, New Timberyard Layout, Telecom Colony, Srinagar, Bengaluru, 560026",
    phone: "+91 93425 29897",
    email: "ashish_m78@rediffmail.com"
};

// UI Rendering for index.html
function renderMainSite() {
    const grid = document.getElementById('product-grid');
    if (grid) {
        grid.innerHTML = products.map(p => `
            <div class="product-card">
                <div class="product-image"><i class="fas fa-box"></i></div>
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <p class="product-code">${p.code}</p>
                    <p class="product-desc">${p.description}</p>
                    <p class="product-price">₹${p.price}</p>
                </div>
            </div>
        `).join('');
    }

    const contactContainer = document.getElementById('contact-display');
    if (contactContainer) {
        contactContainer.innerHTML = `
            <div class="contact-item"><i class="fas fa-map-marker-alt"></i><div><h3>Address</h3><p>${contactInfo.address}</p></div></div>
            <div class="contact-item"><i class="fas fa-phone"></i><div><h3>Phone</h3><p>${contactInfo.phone}</p></div></div>
            <div class="contact-item"><i class="fas fa-envelope"></i><div><h3>Email</h3><p>${contactInfo.email}</p></div></div>
        `;
    }
}

// Admin Logic for admin.html
function renderAdminPanel() {
    const list = document.getElementById('products-list');
    if (list) {
        list.innerHTML = products.map(p => `
            <div class="product-item">
                <span><strong>${p.name}</strong> (${p.code})</span>
                <button class="delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
            </div>
        `).join('');
    }

    if (document.getElementById('save-contact-btn')) {
        document.getElementById('address').value = contactInfo.address;
        document.getElementById('phone').value = contactInfo.phone;
        document.getElementById('email').value = contactInfo.email;
    }
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveData();
    renderAdminPanel();
}

function saveData() {
    localStorage.setItem('rtek_products', JSON.stringify(products));
    localStorage.setItem('rtek_contact', JSON.stringify(contactInfo));
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderMainSite();
    renderAdminPanel();

    // Modal Control
    const modal = document.getElementById('product-modal');
    if (modal) {
        document.getElementById('add-product-btn').onclick = () => modal.style.display = 'block';
        document.querySelector('.close').onclick = () => modal.style.display = 'none';
        
        document.getElementById('product-form').onsubmit = (e) => {
            e.preventDefault();
            const newProd = {
                id: Date.now(),
                name: document.getElementById('product-name').value,
                code: document.getElementById('product-code').value,
                price: document.getElementById('product-price').value,
                description: document.getElementById('product-desc').value
            };
            products.push(newProd);
            saveData();
            renderAdminPanel();
            modal.style.display = 'none';
        };
    }

    // Save Contact
    const saveContactBtn = document.getElementById('save-contact-btn');
    if (saveContactBtn) {
        saveContactBtn.onclick = () => {
            contactInfo = {
                address: document.getElementById('address').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value
            };
            saveData();
            alert('Contact Information Updated!');
        };
    }
});