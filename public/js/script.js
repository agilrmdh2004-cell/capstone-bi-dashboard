/* ============================================================
   PT MUSASHI AUTO PARTS INDONESIA
   Business Intelligence Dashboard
   Enterprise JavaScript
   ============================================================ */

/* ============================================================
   GLOBAL VARIABLES
   ============================================================ */
let selectedDashboard = '';
let dashboardUrls = {
    inventory: 'https://app.powerbi.com/reportEmbed?reportId=51125932-08b4-4e85-9a85-5e4117837b45&autoAuth=true&ctid=24959766-5c6f-4228-b658-2eaabf9d7581',
    procurement: 'https://app.powerbi.com/reportEmbed?reportId=463ba361-5a26-4fdb-9f7c-39bb556ae2a5&autoAuth=true&ctid=24959766-5c6f-4228-b658-2eaabf9d7581',
    aging: 'https://app.powerbi.com/reportEmbed?reportId=355f6937-b52f-4cc2-8ac4-47e7fe6054a9&autoAuth=true&ctid=24959766-5c6f-4228-b658-2eaabf9d7581',
};

/* ============================================================
   LOADING SCREEN
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

    const loadingScreen = document.querySelector('.loading-screen');

    if (loadingScreen) {
        setTimeout(function () {
            loadingScreen.classList.add('hidden');

            setTimeout(function () {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 2500);
    }

    initializeCurrentDate();
    initializeModal();
    initializeNavigation();
    initializeScrollAnimations();
    initializeRippleEffect();
    initializeDashboardCards();
});

/* ============================================================
   CURRENT DATE
   ============================================================ */
function initializeCurrentDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        const currentDate = new Date().toLocaleDateString('en-US', options);
        dateElement.textContent = currentDate;
    }
}

/* ============================================================
   MODAL POPUP
   ============================================================ */
function initializeModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalCancel = document.querySelector('.modal-btn-secondary');
    const modalContinue = document.querySelector('.modal-btn-primary');

    // Close modal on cancel button
    if (modalCancel) {
        modalCancel.addEventListener('click', closeModal);
    }

    // Close modal on continue button
    if (modalContinue) {
        modalContinue.addEventListener('click', function () {
            openDashboard();
        });
    }

    // Close modal on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

function showModal(dashboardName) {
    selectedDashboard = dashboardName;
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalDashboardName = document.querySelector('.modal-dashboard-name');
    const dashboardTitles = {
        inventory: 'Inventory Monitoring Dashboard',
        procurement: 'Procurement Monitoring Dashboard',
        aging: 'Aging Stock Dashboard'
    };

    if (modalDashboardName) {
        modalDashboardName.textContent = dashboardTitles[dashboardName];
    }

    if (modalOverlay) {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    selectedDashboard = '';
}

function openDashboard() {
    if (selectedDashboard) {
        const dashboardPages = {
            inventory: '/inventory',
            procurement: '/procurement',
            aging: '/aging'
        };
        const page = dashboardPages[selectedDashboard];
        closeModal();
        setTimeout(function () {
            window.location.href = page;
        }, 300);
    }
}

/* ============================================================
   RESPONSIVE NAVIGATION
   ============================================================ */
function initializeNavigation() {
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarNav = document.querySelector('.navbar-nav');

    if (navbarToggle && navbarNav) {
        navbarToggle.addEventListener('click', function () {
            navbarNav.classList.toggle('active');
        });

        // Close navigation when clicking on a link
        const navLinks = navbarNav.querySelectorAll('a');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navbarNav.classList.remove('active');
            });
        });
    }

    // Add scroll effect to navbar
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
            } else {
                navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.08)';
            }
        }
    });
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ============================================================
   SCROLL ANIMATIONS
   ============================================================ */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(function (element) {
        observer.observe(element);
    });
}

/* ============================================================
   RIPPLE EFFECT
   ============================================================ */
function initializeRippleEffect() {
    const buttons = document.querySelectorAll('.dashboard-card-btn, .modal-btn, .back-btn');

    buttons.forEach(function (button) {
        button.addEventListener('click', function (e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            button.appendChild(ripple);

            setTimeout(function () {
                ripple.remove();
            }, 600);
        });
    });
}

/* ============================================================
   DASHBOARD CARDS
   ============================================================ */
function initializeDashboardCards() {
    const inventoryCard = document.querySelector('.dashboard-card[data-dashboard="inventory"]');
    const procurementCard = document.querySelector('.dashboard-card[data-dashboard="procurement"]');
    const agingCard = document.querySelector('.dashboard-card[data-dashboard="aging"]');

    if (inventoryCard) {
        inventoryCard.addEventListener('click', function () {
            showModal('inventory');
        });
    }

    if (procurementCard) {
        procurementCard.addEventListener('click', function () {
            showModal('procurement');
        });
    }

    if (agingCard) {
        agingCard.addEventListener('click', function () {
            showModal('aging');
        });
    }
}

/* ============================================================
   DASHBOARD IFRAME LOADING
   ============================================================ */
function initializeDashboardIframe() {
    const iframe = document.querySelector('.dashboard-iframe');
    const loading = document.querySelector('.dashboard-loading');

    if (iframe && loading) {
        iframe.addEventListener('load', function () {
            loading.style.display = 'none';
        });

        // Hide loading after timeout even if iframe doesn't load
        setTimeout(function () {
            loading.style.display = 'none';
        }, 5000);
    }
}

/* ============================================================
   ANIMATED WELCOME TEXT
   ============================================================ */
function typeWriter(element, text, speed) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

/* ============================================================
   HOVER EFFECTS
   ============================================================ */
// Additional hover effects are handled in CSS with transitions
// This function can be extended for custom JavaScript hover effects

/* ============================================================
   CARD ANIMATION
   ============================================================ */
function addCardAnimations() {
    const cards = document.querySelectorAll('.dashboard-card, .developer-card, .profile-card');

    cards.forEach(function (card, index) {
        card.style.animationDelay = (index * 0.1) + 's';
    });
}

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function () {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ============================================================
   ERROR HANDLING
   ============================================================ */
window.addEventListener('error', function (e) {
    console.error('An error occurred:', e.error);
});

/* ============================================================
   PERFORMANCE OPTIMIZATION
   ============================================================ */
// Debounce scroll events for better performance
const debouncedScroll = debounce(function () {
    // Scroll-related operations
}, 100);

window.addEventListener('scroll', debouncedScroll);

/* ============================================================
   ACCESSIBILITY
   ============================================================ */
// Add keyboard navigation support
document.addEventListener('keydown', function (e) {
    // Handle keyboard navigation
    if (e.key === 'Tab') {
        // Tab navigation is handled by browser
    }
});

/* ============================================================
   INITIALIZATION FOR DASHBOARD PAGES
   ============================================================ */
if (document.querySelector('.dashboard-page')) {
    initializeDashboardIframe();
}

/* ============================================================
   WELCOME TEXT ANIMATION (HOME PAGE)
   ============================================================ */
const welcomeElement = document.querySelector('.hero-welcome');
if (welcomeElement) {
    const welcomeText = welcomeElement.textContent;
    setTimeout(function () {
        typeWriter(welcomeElement, welcomeText, 50);
    }, 1500);
}
