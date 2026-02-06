// ===== PRELOADER =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

// ===== NAVIGATION =====
const header = document.querySelector('.header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky header on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Active navigation link
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const target = link.getAttribute('href');
        if (target.startsWith('#')) {
            const section = document.querySelector(target);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }
        
        // Close mobile menu
        navMenu.classList.remove('active');
    });
});

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.counter');
const speed = 200;

const observerOptions = {
    threshold: 0.5
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            const increment = target / speed;
            
            const updateCounter = () => {
                const current = +entry.target.innerText;
                if (current < target) {
                    entry.target.innerText = Math.ceil(current + increment);
                    setTimeout(updateCounter, 10);
                } else {
                    entry.target.innerText = target + '+';
                }
            };
            
            updateCounter();
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ===== SERVICE CARDS - Learn More =====
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    const learnMoreBtn = card.querySelector('.btn-learn-more');
    learnMoreBtn.addEventListener('click', () => {
        const serviceName = card.querySelector('h3').textContent;
        alert(`Learn more about ${serviceName}\n\nThis feature will show detailed information about the service, including:\n- Treatment details\n- Benefits\n- Before/After results\n- Pricing options\n- FAQs`);
    });
});

// ===== DOCTOR CARD - Book Appointment =====
const doctorBtns = document.querySelectorAll('.doctor-card .btn-small');
doctorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const doctorName = btn.getAttribute('data-doctor');
        const appointmentSection = document.querySelector('#appointment');
        const doctorSelect = document.querySelector('select[name="doctor"]');
        
        // Scroll to appointment section
        appointmentSection.scrollIntoView({ behavior: 'smooth' });
        
        // Pre-select doctor
        setTimeout(() => {
            if (doctorSelect) {
                doctorSelect.value = doctorName;
            }
        }, 500);
    });
});

// ===== APPOINTMENT FORM - MULTI-STEP =====
const appointmentForm = document.getElementById('appointmentForm');
const formSteps = document.querySelectorAll('.form-step');
const nextBtns = document.querySelectorAll('.next-step');
const prevBtns = document.querySelectorAll('.prev-step');

let currentStep = 1;

function showStep(step) {
    formSteps.forEach(formStep => {
        formStep.classList.remove('active');
    });
    
    const activeStep = document.querySelector(`[data-step="${step}"]`);
    if (activeStep) {
        activeStep.classList.add('active');
    }
}

nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const currentFormStep = document.querySelector('.form-step.active');
        const inputs = currentFormStep.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value) {
                isValid = false;
                input.style.borderColor = 'red';
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 2000);
            }
        });
        
        if (isValid) {
            if (currentStep < 4) {
                currentStep++;
                showStep(currentStep);
                
                // Update summary on step 4
                if (currentStep === 4) {
                    updateAppointmentSummary();
                }
            }
        } else {
            alert('Please fill in all required fields');
        }
    });
});

prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            showStep(currentStep);
        }
    });
});

function updateAppointmentSummary() {
    const service = document.querySelector('select[name="service"]');
    const doctor = document.querySelector('select[name="doctor"]');
    const date = document.querySelector('input[name="date"]');
    const timeSlot = document.querySelector('input[name="timeSlot"]:checked');
    
    const servicePrices = {
        'dermatology': 999,
        'laser': 2499,
        'cosmetic': 4999,
        'hair': 1499,
        'acne': 799,
        'antiaging': 3999
    };
    
    if (service.value) {
        const serviceText = service.options[service.selectedIndex].text;
        document.getElementById('summaryService').textContent = serviceText;
        
        const price = servicePrices[service.value];
        document.getElementById('summaryAmount').textContent = `₹${price}`;
    }
    
    if (doctor.value) {
        document.getElementById('summaryDoctor').textContent = doctor.value;
    }
    
    if (date.value && timeSlot) {
        const formattedDate = new Date(date.value).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        document.getElementById('summaryDateTime').textContent = `${formattedDate} at ${timeSlot.value}`;
    }
}

// Set minimum date to today
const dateInput = document.querySelector('input[name="date"]');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ===== APPOINTMENT FORM SUBMISSION & PAYMENT =====
appointmentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const formData = new FormData(appointmentForm);
    const appointmentData = Object.fromEntries(formData);
    
    const service = document.querySelector('select[name="service"]');
    const servicePrices = {
        'dermatology': 999,
        'laser': 2499,
        'cosmetic': 4999,
        'hair': 1499,
        'acne': 799,
        'antiaging': 3999
    };
    const amount = servicePrices[service.value];
    
    if (paymentMethod === 'razorpay') {
        // Razorpay Integration (Demo)
        const options = {
            key: 'rzp_test_1234567890', // Replace with your Razorpay Key
            amount: amount * 100, // Amount in paise
            currency: 'INR',
            name: 'OM Clinic',
            description: appointmentData.service,
            image: 'https://cdn-icons-png.flaticon.com/512/2913/2913133.png',
            handler: function (response) {
                console.log('Payment Success:', response);
                showSuccessModal();
                resetAppointmentForm();
            },
            prefill: {
                name: appointmentData.fullName,
                email: appointmentData.email,
                contact: appointmentData.phone
            },
            theme: {
                color: '#667eea'
            },
            modal: {
                ondismiss: function() {
                    alert('Payment cancelled. Please try again.');
                }
            }
        };
        
        if (typeof Razorpay !== 'undefined') {
            const rzp = new Razorpay(options);
            rzp.open();
        } else {
            // Demo mode if Razorpay is not loaded
            alert('Demo Mode: Payment of ₹' + amount + ' initiated.\n\nIn production, this would process the payment through Razorpay.');
            showSuccessModal();
            resetAppointmentForm();
        }
    } else {
        // Pay at clinic
        alert(`Appointment confirmed!\n\nPlease pay ₹${amount} at the clinic.\n\nAppointment Details:\nDoctor: ${appointmentData.doctor}\nDate: ${appointmentData.date}\nTime: ${appointmentData.timeSlot}`);
        showSuccessModal();
        resetAppointmentForm();
    }
});

function showSuccessModal() {
    const successModal = document.getElementById('successModal');
    successModal.classList.add('active');
}

function closeSuccessModal() {
    const successModal = document.getElementById('successModal');
    successModal.classList.remove('active');
    
    // Redirect to a hypothetical appointments page
    alert('Redirecting to your appointments dashboard...');
}

function resetAppointmentForm() {
    appointmentForm.reset();
    currentStep = 1;
    showStep(1);
}

// ===== TESTIMONIALS SLIDER =====
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach(card => {
        card.style.display = 'none';
    });
    
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    if (testimonialCards[index]) {
        testimonialCards[index].style.display = 'block';
        dots[index].classList.add('active');
    }
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(index);
    });
});

// Auto slide testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Initialize first testimonial
showTestimonial(0);

// ===== CONTACT FORM =====
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    alert(`Thank you for contacting OM Clinic!\n\nWe have received your message and will get back to you soon.\n\nName: ${data.name || 'N/A'}\nEmail: ${data.email || 'N/A'}`);
    
    contactForm.reset();
});

// ===== NEWSLETTER FORM =====
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input').value;
    alert(`Thank you for subscribing!\n\nYou will receive health tips and updates at:\n${email}`);
    
    newsletterForm.reset();
});

// ===== LOGIN/SIGNUP MODAL =====
const loginBtn = document.getElementById('loginBtn');
const authModal = document.getElementById('authModal');
const closeModal = document.querySelector('.close-modal');
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');
const switchAuthLinks = document.querySelectorAll('.switch-auth');

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    authModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    authModal.classList.remove('active');
});

authModal.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.classList.remove('active');
    }
});

authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.getAttribute('data-tab');
        
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        authForms.forEach(form => {
            form.classList.remove('active');
            if (form.id === `${tabName}Form`) {
                form.classList.add('active');
            }
        });
    });
});

switchAuthLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const currentForm = link.closest('.auth-form');
        const targetTab = currentForm.id === 'loginForm' ? 'signup' : 'login';
        
        authTabs.forEach(tab => {
            if (tab.getAttribute('data-tab') === targetTab) {
                tab.click();
            }
        });
    });
});

// Login form submission
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const identifier = (document.getElementById('loginIdentifier') || {}).value || '';
    const password = (document.getElementById('loginPassword') || {}).value || '';

    // Allow login via email or phone
    const result = Auth.loginWithIdentifier ? Auth.loginWithIdentifier(identifier, password) : Auth.login(identifier, password);
    if (!result.success) {
        alert(result.message || 'Login failed');
        return;
    }

    // Successful login
    authModal.classList.remove('active');
    e.target.reset();
    renderAuthUI();
    // Open in-page dashboard after login
    alert(`Welcome back, ${result.user.name || result.user.email}!`);
    if (typeof renderDashboard === 'function') renderDashboard();
});

// Signup form submission
document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const phone = e.target.querySelector('input[type="tel"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    const result = Auth.register(name, email, phone, password);
    if (!result.success) {
        alert(result.message || 'Registration failed');
        return;
    }

    authModal.classList.remove('active');
    e.target.reset();
    renderAuthUI();
    // After successful registration (auto-login), open dashboard in-page
    alert(result.message || `Welcome, ${name}!`);
    if (typeof renderDashboard === 'function') renderDashboard();
});

// Demo account quick-login
const useDemoBtn = document.getElementById('useDemoBtn');
useDemoBtn && useDemoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const demoEmail = 'demo@omclinic.com';
    const demoPass = 'demo123';
    const identifierInput = document.getElementById('loginIdentifier');
    const passwordInput = document.getElementById('loginPassword');
    if (identifierInput) identifierInput.value = demoEmail;
    if (passwordInput) passwordInput.value = demoPass;

    const result = Auth.loginWithIdentifier ? Auth.loginWithIdentifier(demoEmail, demoPass) : Auth.login(demoEmail, demoPass);
    if (!result.success) {
        alert(result.message || 'Demo login failed');
        return;
    }

    authModal.classList.remove('active');
    renderAuthUI();
    alert(`Logged in as demo user`);
    if (typeof renderDashboard === 'function') renderDashboard();
});

// --- AUTH UI and profile handling ---
const accountLi = document.getElementById('accountLi');
const accountBtn = document.getElementById('accountBtn');
const accountMenu = document.getElementById('accountMenu');
const accountName = document.getElementById('accountName');
const logoutBtn = document.getElementById('logoutBtn');
const myProfileBtn = document.getElementById('myProfileBtn');
const profileModal = document.getElementById('profileModal');
const closeProfileBtn = document.getElementById('closeProfileBtn');
const closeProfileX = document.querySelector('.close-profile-modal');

function renderAuthUI() {
    const currentUser = Auth.getCurrentUser();
    if (currentUser) {
        // show account menu
        accountLi.style.display = '';
        document.getElementById('loginLi').style.display = 'none';
        accountName.textContent = currentUser.name || currentUser.email;
    } else {
        // show login
        accountLi.style.display = 'none';
        document.getElementById('loginLi').style.display = '';
        accountMenu.style.display = 'none';
    }
}

// Toggle account menu
accountBtn && accountBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (accountMenu.style.display === 'none' || !accountMenu.style.display) {
        accountMenu.style.display = 'block';
    } else {
        accountMenu.style.display = 'none';
    }
});

// Logout handler
logoutBtn && logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    Auth.logout();
    renderAuthUI();
    alert('You have been logged out.');
});

// Open profile modal
myProfileBtn && myProfileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openProfileModal();
});

// Open in-page dashboard (no server required)
const dashboardSection = document.getElementById('userDashboard');
const dashboardStats = document.getElementById('dashboardStats');
const dashboardUpcoming = document.getElementById('dashboardUpcoming');
const dashboardPast = document.getElementById('dashboardPast');
const closeDashboardBtn = document.getElementById('closeDashboardBtn');

function renderDashboard() {
    const user = Auth.getCurrentUser();
    if (!user) {
        alert('Please login to view your dashboard');
        return;
    }

    // Stats
    const stats = Auth.getUserStats();
    dashboardStats.innerHTML = '';
    const items = [
        { title: 'Total Appointments', value: stats.total },
        { title: 'Upcoming', value: stats.upcoming },
        { title: 'Completed', value: stats.completed },
        { title: 'Cancelled', value: stats.cancelled }
    ];
    items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.minWidth = '160px';
        card.innerHTML = `<h3>${it.title}</h3><p>${it.value}</p>`;
        dashboardStats.appendChild(card);
    });

    // Upcoming
    const upcoming = Auth.getUpcomingAppointments();
    dashboardUpcoming.innerHTML = '';
    if (upcoming.length === 0) {
        dashboardUpcoming.innerHTML = '<p class="small-muted">No upcoming appointments.</p>';
    } else {
        upcoming.forEach(apt => {
            const el = document.createElement('div');
            el.className = 'app-card';
            const date = new Date(apt.date).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
            el.innerHTML = `
                <div class="meta">
                    <div class="info">
                        <strong>${apt.service}</strong>
                        <div class="small-muted">Doctor: ${apt.doctor}</div>
                        <div class="small-muted">${date} • ${apt.timeSlot || ''}</div>
                    </div>
                </div>
                <div class="actions">
                    <button class="btn btn-secondary" data-id="${apt.id}">View</button>
                    <button class="btn btn-primary cancel-btn" data-id="${apt.id}">Cancel</button>
                </div>
            `;
            dashboardUpcoming.appendChild(el);
        });
    }

    // Past
    const past = Auth.getPastAppointments();
    dashboardPast.innerHTML = '';
    if (past.length === 0) {
        dashboardPast.innerHTML = '<p class="small-muted">No past appointments.</p>';
    } else {
        past.forEach(apt => {
            const el = document.createElement('div');
            el.className = 'app-card';
            const date = new Date(apt.date).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
            el.innerHTML = `
                <div class="meta">
                    <div class="info">
                        <strong>${apt.service}</strong>
                        <div class="small-muted">Doctor: ${apt.doctor}</div>
                        <div class="small-muted">${date} • ${apt.timeSlot || ''}</div>
                    </div>
                </div>
                <div class="actions">
                    <button class="btn btn-secondary" data-id="${apt.id}">View</button>
                </div>
            `;
            dashboardPast.appendChild(el);
        });
    }

    // attach cancel handlers
    dashboardSection.querySelectorAll('.cancel-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-id');
            if (!confirm('Are you sure you want to cancel this appointment?')) return;
            const res = Auth.cancelAppointment(id);
            if (res.success) {
                alert('Appointment cancelled');
                renderDashboard();
            } else {
                alert(res.message || 'Could not cancel appointment');
            }
        });
    });

    // show dashboard
    dashboardSection.style.display = '';
    dashboardSection.scrollIntoView({ behavior: 'smooth' });
}

// Bind menu item
const myAppointmentsLink = document.getElementById('myAppointmentsBtn');
myAppointmentsLink && myAppointmentsLink.addEventListener('click', (e) => {
    e.preventDefault();
    renderDashboard();
});

closeDashboardBtn && closeDashboardBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dashboardSection.style.display = 'none';
});

function openProfileModal() {
    const user = Auth.getCurrentUser();
    if (!user) {
        alert('Please login first.');
        return;
    }
    document.getElementById('profileName').value = user.name || '';
    document.getElementById('profileEmail').value = user.email || '';
    document.getElementById('profilePhone').value = user.phone || '';
    profileModal.classList.add('active');
}

function closeProfileModal() {
    profileModal.classList.remove('active');
}

closeProfileBtn && closeProfileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeProfileModal();
});

closeProfileX && closeProfileX.addEventListener('click', () => {
    closeProfileModal();
});

// Submit profile updates
document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profileName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();

    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
        alert('No logged in user.');
        return;
    }

    const result = Auth.updateProfile(currentUser.id, { name, email, phone });
    if (!result.success) {
        alert(result.message || 'Update failed');
        return;
    }

    renderAuthUI();
    alert('Profile updated successfully.');
    closeProfileModal();
});

// Initialize auth UI on load
renderAuthUI();

// ===== SCROLL TO TOP BUTTON =====
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== SMOOTH SCROLLING FOR ALL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== SCROLL REVEAL ANIMATIONS =====
const observeElements = document.querySelectorAll('.service-card, .doctor-card, .blog-card, .about-image, .about-text');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

observeElements.forEach(el => {
    revealObserver.observe(el);
});

// ===== FLOATING ANIMATION FOR HERO FEATURES =====
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
});

// Add floating animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

// ===== IMAGE LAZY LOADING =====
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ===== CONSOLE MESSAGE =====
console.log('%c OM CLINIC - Premium Healthcare Website ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Developed with ❤️ by Your Name ', 'background: #2C3E50; color: white; font-size: 14px; padding: 5px; border-radius: 3px;');
console.log('%c Features: Multi-step Appointment Booking, Razorpay Integration, Responsive Design, Smooth Animations ', 'color: #667eea; font-size: 12px;');

// ===== ANALYTICS & TRACKING (Demo) =====
function trackEvent(category, action, label) {
    console.log(`Event Tracked: ${category} - ${action} - ${label}`);
    // In production, integrate with Google Analytics or similar
}

// Track button clicks
document.querySelectorAll('button, .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('Button', 'Click', btn.textContent || btn.className);
    });
});

// ===== LOADING ENHANCEMENT =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add loaded class for additional animations
    const style2 = document.createElement('style');
    style2.textContent = `
        body.loaded * {
            animation-play-state: running !important;
        }
    `;
    document.head.appendChild(style2);
});

// ===== SERVICE WORKER REGISTRATION (PWA Support - Optional) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable PWA
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}

// ===== PREVENT FORM RESUBMISSION =====
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}
