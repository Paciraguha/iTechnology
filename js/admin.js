// iTechnology Admin Panel JavaScript

// ===================================
// Authentication
// ===================================
const defaultCredentials = {
    username: 'admin',
    password: 'admin123'
};

// Check if user is logged in
function checkAuth() {
    return localStorage.getItem('adminLoggedIn') === 'true';
}

// Login Form Handler
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const adminLogin = document.getElementById('adminLogin');
const adminDashboard = document.getElementById('adminDashboard');

loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === defaultCredentials.username && password === defaultCredentials.password) {
        localStorage.setItem('adminLoggedIn', 'true');
        showDashboard();
    } else {
        loginMessage.className = 'form-message error';
        loginMessage.textContent = 'Invalid username or password';
        loginMessage.style.display = 'block';

        setTimeout(() => {
            loginMessage.style.display = 'none';
        }, 3000);
    }
});

function showDashboard() {
    adminLogin.style.display = 'none';
    adminDashboard.style.display = 'grid';
    loadDashboard();
}

function showLogin() {
    adminLogin.style.display = 'flex';
    adminDashboard.style.display = 'none';
}

// Logout
document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem('adminLoggedIn');
    showLogin();
});

// ===================================
// Navigation
// ===================================
const navItems = document.querySelectorAll('.nav-item');
const pageTitle = document.getElementById('pageTitle');
const adminContent = document.getElementById('adminContent');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        const page = item.getAttribute('data-page');
        loadPage(page);
    });
});

function loadPage(page) {
    switch (page) {
        case 'dashboard':
            pageTitle.textContent = 'Dashboard';
            loadDashboard();
            break;
        case 'portfolio':
            pageTitle.textContent = 'Portfolio Management';
            loadPortfolio();
            break;
        case 'contacts':
            pageTitle.textContent = 'Contact Messages';
            loadContacts();
            break;
    }
}

// ===================================
// Dashboard Page
// ===================================
function loadDashboard() {
    const portfolioData = JSON.parse(localStorage.getItem('portfolioItems') || '[]');
    const contactsData = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');

    adminContent.innerHTML = `
        <div class="dashboard-stats">
            <div class="stat-card">
                <h3>Total Portfolio Items</h3>
                <div class="stat-value">${portfolioData.length}</div>
            </div>
            <div class="stat-card" style="border-left-color: #8b5cf6;">
                <h3>Contact Messages</h3>
                <div class="stat-value">${contactsData.length}</div>
            </div>
            <div class="stat-card" style="border-left-color: #ec4899;">
                <h3>Services</h3>
                <div class="stat-value">4</div>
            </div>
            <div class="stat-card" style="border-left-color: #10b981;">
                <h3>Total Clients</h3>
                <div class="stat-value">200+</div>
            </div>
        </div>
        
        <div class="content-card">
            <div class="card-header">
                <h2>Recent Activity</h2>
            </div>
            <div class="card-body">
                <p style="color: var(--text-secondary);">
                    Welcome to the iTechnology Admin Panel. Use the navigation menu to manage your portfolio, 
                    view contact messages, and update website content.
                </p>
                <div style="margin-top: 2rem;">
                    <h3 style="margin-bottom: 1rem;">Quick Actions</h3>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button class="btn btn-primary" onclick="loadPage('portfolio')">
                            Manage Portfolio
                        </button>
                        <button class="btn btn-secondary" onclick="loadPage('contacts')">
                            View Messages
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ===================================
// Portfolio Management
// ===================================
let portfolioItems = JSON.parse(localStorage.getItem('portfolioItems') || '[]');

// Initialize with sample data if empty
if (portfolioItems.length === 0) {
    portfolioItems = [
        {
            id: Date.now() + 1,
            title: "Modern Brand Identity",
            category: "branding",
            description: "Complete brand identity design for a tech startup",
            featured: true,
            date: new Date().toISOString()
        },
        {
            id: Date.now() + 2,
            title: "Social Media Campaign",
            category: "digital",
            description: "Engaging social media graphics for product launch",
            featured: false,
            date: new Date().toISOString()
        },
        {
            id: Date.now() + 3,
            title: "Corporate Brochure",
            category: "print",
            description: "Professional tri-fold brochure design",
            featured: true,
            date: new Date().toISOString()
        }
    ];
    localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
}

function loadPortfolio() {
    portfolioItems = JSON.parse(localStorage.getItem('portfolioItems') || '[]');

    adminContent.innerHTML = `
        <div class="content-card">
            <div class="card-header">
                <h2>Portfolio Items</h2>
                <button class="btn btn-primary" onclick="showProjectModal()">
                    Add New Project
                </button>
            </div>
            <div class="card-body">
                ${portfolioItems.length > 0 ? renderPortfolioTable() : renderEmptyState('portfolio')}
            </div>
        </div>
        
        <!-- Add/Edit Modal -->
        <div class="modal" id="projectModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 id="modalTitle">Add New Project</h2>
                    <button class="modal-close" onclick="closeProjectModal()">&times;</button>
                </div>
                <form id="projectForm">
                    <input type="hidden" id="projectId">
                    <div class="form-group">
                        <label for="projectTitle">Project Title</label>
                        <input type="text" id="projectTitle" required>
                    </div>
                    <div class="form-group">
                        <label for="projectCategory">Category</label>
                        <select id="projectCategory" required>
                            <option value="branding">Branding & Identity</option>
                            <option value="digital">Digital Design</option>
                            <option value="print">Print & Promotional</option>
                            <option value="event">Event & Custom Designs</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="projectDescription">Description</label>
                        <textarea id="projectDescription" rows="4" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" id="projectFeatured">
                            Featured Project
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Save Project</button>
                </form>
            </div>
        </div>
    `;

    // Attach form handler
    document.getElementById('projectForm').addEventListener('submit', saveProject);
}

function renderPortfolioTable() {
    return `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${portfolioItems.map(item => `
                    <tr>
                        <td><strong>${item.title}</strong></td>
                        <td><span class="badge badge-primary">${item.category}</span></td>
                        <td>${item.description.substring(0, 50)}...</td>
                        <td>
                            ${item.featured ? '<span class="badge badge-success">Featured</span>' : ''}
                        </td>
                        <td>
                            <div class="table-actions">
                                <button class="btn-icon" onclick="editProject(${item.id})" title="Edit">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                    </svg>
                                </button>
                                <button class="btn-icon delete" onclick="deleteProject(${item.id})" title="Delete">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <polyline points="3 6 5 6 21 6"></polyline>
                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    </svg>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function showProjectModal(id = null) {
    const modal = document.getElementById('projectModal');
    const form = document.getElementById('projectForm');

    if (id) {
        const project = portfolioItems.find(p => p.id === id);
        document.getElementById('modalTitle').textContent = 'Edit Project';
        document.getElementById('projectId').value = id;
        document.getElementById('projectTitle').value = project.title;
        document.getElementById('projectCategory').value = project.category;
        document.getElementById('projectDescription').value = project.description;
        document.getElementById('projectFeatured').checked = project.featured;
    } else {
        document.getElementById('modalTitle').textContent = 'Add New Project';
        form.reset();
    }

    modal.classList.add('active');
}

function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
}

function saveProject(e) {
    e.preventDefault();

    const id = document.getElementById('projectId').value;
    const projectData = {
        id: id ? parseInt(id) : Date.now(),
        title: document.getElementById('projectTitle').value,
        category: document.getElementById('projectCategory').value,
        description: document.getElementById('projectDescription').value,
        featured: document.getElementById('projectFeatured').checked,
        date: new Date().toISOString()
    };

    if (id) {
        const index = portfolioItems.findIndex(p => p.id === parseInt(id));
        portfolioItems[index] = projectData;
    } else {
        portfolioItems.push(projectData);
    }

    localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
    closeProjectModal();
    loadPortfolio();
}

function editProject(id) {
    showProjectModal(id);
}

function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        portfolioItems = portfolioItems.filter(p => p.id !== id);
        localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
        loadPortfolio();
    }
}

// ===================================
// Contact Messages
// ===================================
function loadContacts() {
    const contacts = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');

    adminContent.innerHTML = `
        <div class="content-card">
            <div class="card-header">
                <h2>Contact Form Submissions</h2>
            </div>
            <div class="card-body">
                ${contacts.length > 0 ? renderContactsTable(contacts) : renderEmptyState('contacts')}
            </div>
        </div>
    `;
}

function renderContactsTable(contacts) {
    return `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Service</th>
                    <th>Message</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${contacts.map((contact, index) => `
                    <tr>
                        <td>${new Date(contact.timestamp).toLocaleDateString()}</td>
                        <td><strong>${contact.name}</strong></td>
                        <td>${contact.email}</td>
                        <td>${contact.phone || '-'}</td>
                        <td><span class="badge badge-primary">${contact.service || 'N/A'}</span></td>
                        <td>${contact.message.substring(0, 50)}...</td>
                        <td>
                            <button class="btn-icon delete" onclick="deleteContact(${index})" title="Delete">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function deleteContact(index) {
    if (confirm('Are you sure you want to delete this message?')) {
        const contacts = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        contacts.splice(index, 1);
        localStorage.setItem('contactSubmissions', JSON.stringify(contacts));
        loadContacts();
    }
}

// ===================================
// Empty States
// ===================================
function renderEmptyState(type) {
    const messages = {
        portfolio: {
            title: 'No Portfolio Items Yet',
            description: 'Add your first project to showcase your work'
        },
        contacts: {
            title: 'No Contact Messages',
            description: 'Contact form submissions will appear here'
        }
    };

    const msg = messages[type];

    return `
        <div class="empty-state">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <h3>${msg.title}</h3>
            <p>${msg.description}</p>
        </div>
    `;
}

// ===================================
// Initialize
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    if (checkAuth()) {
        showDashboard();
    } else {
        showLogin();
    }
});
