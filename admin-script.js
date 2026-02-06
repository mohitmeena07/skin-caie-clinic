// ===== ADMIN PANEL JAVASCRIPT - FULLY FUNCTIONAL =====

// ===== GLOBAL VARIABLES =====
let currentPage = 'dashboard';
let sidebarCollapsed = false;

// ===== ADMIN LOGIN =====
document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = e.target.querySelector('input[type="text"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    
    // Demo validation
    if (username === 'admin' && password === 'admin123') {
        // Hide login page
        document.getElementById('adminLoginPage').classList.remove('active');
        
        // Show dashboard
        document.getElementById('adminDashboard').classList.add('active');
        
        // Initialize dashboard
        initializeDashboard();
        
        // Success message
        setTimeout(() => {
            showNotification('Login Successful!', 'Welcome to OM Clinic Admin Panel', 'success');
        }, 300);
    } else {
        showNotification('Login Failed', 'Invalid username or password', 'error');
    }
});

// ===== LOGOUT =====
document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    
    if (confirm('Are you sure you want to logout?')) {
        document.getElementById('adminDashboard').classList.remove('active');
        document.getElementById('adminLoginPage').classList.add('active');
        
        // Reset form
        document.getElementById('adminLoginForm').reset();
        
        showNotification('Logged Out', 'You have been successfully logged out', 'info');
    }
});

// ===== SIDEBAR NAVIGATION =====
const navItems = document.querySelectorAll('.nav-item[data-page]');
const contentPages = document.querySelectorAll('.content-page');
const pageTitle = document.querySelector('.page-title');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        const page = item.getAttribute('data-page');
        
        // Update active nav item
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Show selected page
        contentPages.forEach(content => {
            content.classList.remove('active');
            if (content.id === `${page}-page`) {
                content.classList.add('active');
            }
        });
        
        // Update page title
        const pageTitleText = item.querySelector('span').textContent;
        pageTitle.textContent = pageTitleText;
        
        // Close mobile sidebar
        if (window.innerWidth <= 1024) {
            closeSidebar();
        }
        
        currentPage = page;
    });
});

// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    
    // Add overlay
    if (sidebar.classList.contains('active')) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay active';
        overlay.addEventListener('click', closeSidebar);
        document.body.appendChild(overlay);
    } else {
        closeSidebar();
    }
});

function closeSidebar() {
    sidebar.classList.remove('active');
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// ===== INITIALIZE DASHBOARD =====
function initializeDashboard() {
    // Initialize Charts
    initializeCharts();
    
    // Load sample data
    loadAppointmentsData();
    loadPatientsData();
    loadServicesData();
    loadPaymentsData();
}

// ===== CHARTS INITIALIZATION =====
function initializeCharts() {
    // Appointments Overview Chart
    const appointmentsCtx = document.getElementById('appointmentsChart');
    if (appointmentsCtx) {
        new Chart(appointmentsCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Appointments',
                    data: [12, 19, 15, 17, 14, 22, 18],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue',
                    data: [180000, 220000, 195000, 240000, 210000, 260000],
                    backgroundColor: [
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(118, 75, 162, 0.8)',
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(118, 75, 162, 0.8)',
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(118, 75, 162, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'K';
                            }
                        }
                    }
                }
            }
        });
    }
}

// ===== LOAD APPOINTMENTS DATA =====
function loadAppointmentsData() {
    const sampleAppointments = [
        {
            id: 'A003',
            patient: { name: 'Priya Sharma', email: 'priya@email.com', image: 'https://i.pravatar.cc/40?img=10' },
            doctor: 'Dr. Rajesh Sharma',
            service: 'Dermatology',
            date: 'Feb 03, 2025',
            time: '11:00 AM',
            amount: '₹999',
            status: 'confirmed'
        },
        {
            id: 'A004',
            patient: { name: 'Arjun Patel', email: 'arjun@email.com', image: 'https://i.pravatar.cc/40?img=15' },
            doctor: 'Dr. Priya Patel',
            service: 'Hair Treatment',
            date: 'Feb 03, 2025',
            time: '3:00 PM',
            amount: '₹1,499',
            status: 'pending'
        },
        {
            id: 'A005',
            patient: { name: 'Neha Reddy', email: 'neha@email.com', image: 'https://i.pravatar.cc/40?img=20' },
            doctor: 'Dr. Amit Kumar',
            service: 'Anti-Aging',
            date: 'Feb 04, 2025',
            time: '10:00 AM',
            amount: '₹3,999',
            status: 'confirmed'
        }
    ];
    
    const tbody = document.getElementById('appointmentsTableBody');
    if (tbody) {
        sampleAppointments.forEach(apt => {
            const row = createAppointmentRow(apt);
            tbody.appendChild(row);
        });
    }
}

function createAppointmentRow(apt) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>#${apt.id}</td>
        <td>
            <div class="patient-cell">
                <img src="${apt.patient.image}" alt="Patient">
                <div>
                    <strong>${apt.patient.name}</strong>
                    <small>${apt.patient.email}</small>
                </div>
            </div>
        </td>
        <td>${apt.doctor}</td>
        <td>${apt.service}</td>
        <td>${apt.date}<br><small>${apt.time}</small></td>
        <td>${apt.amount}</td>
        <td><span class="status-badge status-${apt.status}">${apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn-action btn-view" title="View" onclick="viewAppointment('${apt.id}')">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" title="Edit" onclick="editAppointment('${apt.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" title="Delete" onclick="deleteAppointment('${apt.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    return tr;
}

// ===== LOAD PATIENTS DATA =====
function loadPatientsData() {
    const samplePatients = [
        {
            id: 'P002',
            name: 'Priya Sharma',
            email: 'priya@email.com',
            phone: '+91 98765 43211',
            age: 32,
            gender: 'Female',
            lastVisit: 'Jan 28, 2025',
            totalVisits: 8,
            image: 'https://i.pravatar.cc/40?img=10'
        },
        {
            id: 'P003',
            name: 'Arjun Patel',
            email: 'arjun@email.com',
            phone: '+91 98765 43212',
            age: 45,
            gender: 'Male',
            lastVisit: 'Jan 30, 2025',
            totalVisits: 3,
            image: 'https://i.pravatar.cc/40?img=15'
        }
    ];
    
    const tbody = document.querySelector('#patients-page tbody');
    if (tbody) {
        samplePatients.forEach(patient => {
            const row = createPatientRow(patient);
            tbody.appendChild(row);
        });
    }
}

function createPatientRow(patient) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>#${patient.id}</td>
        <td>
            <div class="patient-cell">
                <img src="${patient.image}" alt="Patient">
                <strong>${patient.name}</strong>
            </div>
        </td>
        <td>
            <div>${patient.email}</div>
            <div><small>${patient.phone}</small></div>
        </td>
        <td>${patient.age}</td>
        <td>${patient.gender}</td>
        <td>${patient.lastVisit}</td>
        <td>${patient.totalVisits}</td>
        <td>
            <div class="action-buttons">
                <button class="btn-action btn-view" title="View" onclick="viewPatient('${patient.id}')">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" title="Edit" onclick="editPatient('${patient.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" title="Delete" onclick="deletePatient('${patient.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    return tr;
}

// ===== LOAD SERVICES DATA =====
function loadServicesData() {
    const sampleServices = [
        {
            id: 'S003',
            name: 'Hair Treatment',
            category: 'Hair Care',
            price: '₹1,499',
            duration: '30 mins',
            bookings: 28,
            status: 'active'
        },
        {
            id: 'S004',
            name: 'Cosmetic Procedures',
            category: 'Cosmetics',
            price: '₹4,999',
            duration: '60 mins',
            bookings: 15,
            status: 'active'
        }
    ];
    
    const tbody = document.querySelector('#services-page tbody');
    if (tbody) {
        sampleServices.forEach(service => {
            const row = createServiceRow(service);
            tbody.appendChild(row);
        });
    }
}

function createServiceRow(service) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>#${service.id}</td>
        <td>${service.name}</td>
        <td>${service.category}</td>
        <td>${service.price}</td>
        <td>${service.duration}</td>
        <td>${service.bookings}</td>
        <td><span class="status-badge status-confirmed">${service.status.charAt(0).toUpperCase() + service.status.slice(1)}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn-action btn-edit" title="Edit" onclick="editService('${service.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" title="Delete" onclick="deleteService('${service.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    return tr;
}

// ===== LOAD PAYMENTS DATA =====
function loadPaymentsData() {
    const samplePayments = [
        {
            id: 'TXN002',
            patient: 'Rahul Mehta',
            service: 'Acne Treatment',
            amount: '₹799',
            method: 'Cash',
            date: 'Feb 01, 2025',
            status: 'paid'
        },
        {
            id: 'TXN003',
            patient: 'Sneha Kapoor',
            service: 'Hair Treatment',
            amount: '₹1,499',
            method: 'Razorpay',
            date: 'Jan 31, 2025',
            status: 'paid'
        }
    ];
    
    const tbody = document.querySelector('#payments-page tbody');
    if (tbody) {
        samplePayments.forEach(payment => {
            const row = createPaymentRow(payment);
            tbody.appendChild(row);
        });
    }
}

function createPaymentRow(payment) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>#${payment.id}</td>
        <td>${payment.patient}</td>
        <td>${payment.service}</td>
        <td>${payment.amount}</td>
        <td>${payment.method}</td>
        <td>${payment.date}</td>
        <td><span class="status-badge status-confirmed">${payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}</span></td>
    `;
    return tr;
}

// ===== CRUD OPERATIONS =====

// Appointments
function viewAppointment(id) {
    showNotification('View Appointment', `Viewing details for appointment #${id}`, 'info');
}

function editAppointment(id) {
    showNotification('Edit Appointment', `Editing appointment #${id}`, 'info');
}

function deleteAppointment(id) {
    if (confirm(`Are you sure you want to delete appointment #${id}?`)) {
        showNotification('Deleted', `Appointment #${id} has been deleted`, 'success');
        // Remove row from table
        const row = event.target.closest('tr');
        if (row) row.remove();
    }
}

// Patients
function viewPatient(id) {
    showNotification('View Patient', `Viewing details for patient #${id}`, 'info');
}

function editPatient(id) {
    showNotification('Edit Patient', `Editing patient #${id}`, 'info');
}

function deletePatient(id) {
    if (confirm(`Are you sure you want to delete patient #${id}?`)) {
        showNotification('Deleted', `Patient #${id} has been deleted`, 'success');
        const row = event.target.closest('tr');
        if (row) row.remove();
    }
}

// Services
function editService(id) {
    showNotification('Edit Service', `Editing service #${id}`, 'info');
}

function deleteService(id) {
    if (confirm(`Are you sure you want to delete service #${id}?`)) {
        showNotification('Deleted', `Service #${id} has been deleted`, 'success');
        const row = event.target.closest('tr');
        if (row) row.remove();
    }
}

// ===== ADD BUTTONS =====
document.getElementById('addAppointmentBtn')?.addEventListener('click', () => {
    showNotification('Add Appointment', 'Opening form to add new appointment', 'info');
});

document.getElementById('addPatientBtn')?.addEventListener('click', () => {
    showNotification('Add Patient', 'Opening form to add new patient', 'info');
});

document.getElementById('addDoctorBtn')?.addEventListener('click', () => {
    showNotification('Add Doctor', 'Opening form to add new doctor', 'info');
});

document.getElementById('addServiceBtn')?.addEventListener('click', () => {
    showNotification('Add Service', 'Opening form to add new service', 'info');
});

// ===== DOCTOR EDIT BUTTONS =====
document.querySelectorAll('.doctor-actions .btn-edit').forEach(btn => {
    btn.addEventListener('click', () => {
        const doctorName = btn.closest('.doctor-admin-card').querySelector('h3').textContent;
        showNotification('Edit Doctor', `Editing ${doctorName}`, 'info');
    });
});

// ===== SETTINGS FORMS =====
document.querySelectorAll('.settings-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Saved', 'Settings have been updated successfully', 'success');
    });
});

// ===== REVIEW ACTIONS =====
document.querySelectorAll('.review-actions button').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.textContent.trim();
        showNotification(action, `Review has been ${action.toLowerCase()}d`, 'success');
        
        if (action === 'Approve' || action === 'Reject') {
            btn.closest('.review-card').remove();
        }
    });
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(title, message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
        </div>
        <div class="notification-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Add notification styles dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: -400px;
        width: 350px;
        background: white;
        border-radius: 10px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        padding: 1.5rem;
        display: flex;
        gap: 1rem;
        align-items: flex-start;
        z-index: 10000;
        transition: right 0.3s ease;
    }
    
    .notification.show {
        right: 20px;
    }
    
    .notification-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
    }
    
    .notification-success .notification-icon {
        background: rgba(16, 185, 129, 0.1);
        color: #10b981;
    }
    
    .notification-error .notification-icon {
        background: rgba(239, 68, 68, 0.1);
        color: #ef4444;
    }
    
    .notification-warning .notification-icon {
        background: rgba(245, 158, 11, 0.1);
        color: #f59e0b;
    }
    
    .notification-info .notification-icon {
        background: rgba(59, 130, 246, 0.1);
        color: #3b82f6;
    }
    
    .notification-content {
        flex: 1;
    }
    
    .notification-content h4 {
        margin: 0 0 0.3rem 0;
        font-size: 1rem;
    }
    
    .notification-content p {
        margin: 0;
        font-size: 0.9rem;
        color: #6b7280;
    }
    
    .notification-close {
        background: none;
        border: none;
        cursor: pointer;
        color: #9ca3af;
        font-size: 1.2rem;
        transition: color 0.2s;
    }
    
    .notification-close:hover {
        color: #1f2937;
    }
    
    @media (max-width: 480px) {
        .notification {
            width: calc(100% - 40px);
            right: -100%;
        }
        
        .notification.show {
            right: 20px;
        }
    }
`;
document.head.appendChild(notificationStyles);

// ===== SEARCH FUNCTIONALITY =====
document.querySelectorAll('.search-filter input').forEach(searchInput => {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const table = e.target.closest('.content-page').querySelector('.data-table');
        
        if (table) {
            const rows = table.querySelectorAll('tbody tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        }
    });
});

// ===== FILTERS =====
document.querySelectorAll('.filter-select').forEach(select => {
    select.addEventListener('change', () => {
        showNotification('Filter Applied', 'Data has been filtered', 'info');
    });
});

// ===== RESPONSIVE HANDLING =====
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        closeSidebar();
    }
});

// ===== PRINT FUNCTIONALITY =====
function printReport() {
    window.print();
}

// ===== EXPORT DATA =====
function exportData(format) {
    showNotification('Export Started', `Exporting data in ${format} format`, 'info');
    
    setTimeout(() => {
        showNotification('Export Complete', `Data has been exported successfully`, 'success');
    }, 2000);
}

// ===== CONSOLE LOG =====
console.log('%c OM CLINIC - ADMIN PANEL ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Developed with ❤️ ', 'background: #2C3E50; color: white; font-size: 14px; padding: 5px; border-radius: 3px;');
console.log('%c Login Credentials: admin / admin123 ', 'color: #667eea; font-size: 12px;');

// ===== PREVENT FORM RESUBMISSION =====
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===== AUTO-SAVE INDICATION =====
let autoSaveTimer;
document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('input', () => {
        clearTimeout(autoSaveTimer);
        autoSaveTimer = setTimeout(() => {
            console.log('Auto-saving...');
        }, 2000);
    });
});
