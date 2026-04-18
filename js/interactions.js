/**
 * Portfolio Interactions
 * Handles user interactions, form submission, and mobile menu
 */

// Removed legacy mobile menu toggle and styles.

// Form submission handler
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        // Get form values
        const formData = new FormData(form);
        const data = {
            name: form.querySelector('input[name="name"]').value,
            email: form.querySelector('input[name="email"]').value,
            subject: form.querySelector('input[name="subject"]').value,
            message: form.querySelector('textarea[name="message"]').value
        };

        // Validate form
        if (!data.name || !data.email || !data.subject || !data.message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }

        // Check if Formspree ID is configured
        if (form.action.includes('YOUR_FORM_ID')) {
            showNotification('Form not configured. Please add your Formspree ID.', 'error');
            console.error('Please sign up at https://formspree.io to get your form ID and update the action attribute in index.html');
            return;
        }

        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                showSuccessModal();
                form.reset();
            } else {
                const errorData = await response.json();
                if (Object.hasOwn(errorData, 'errors')) {
                    showNotification(errorData.errors.map(error => error.message).join(", "), 'error');
                } else {
                    showNotification('Oops! There was a problem submitting your form', 'error');
                }
            }
        } catch (error) {
            showNotification('Oops! There was a problem submitting your form', 'error');
            console.error('Form submission error:', error);
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// Success Modal Animation
function showSuccessModal() {
    // Create modal if it doesn't exist
    if (!document.querySelector('.success-modal')) {
        const modalHTML = `
            <div class="success-modal">
                <div class="success-card">
                    <div class="success-icon-wrapper">
                        <div class="success-icon">
                            <i class="fas fa-check"></i>
                        </div>
                        <div class="success-ring"></div>
                    </div>
                    <h3>Message Sent!</h3>
                    <p>Thank you for reaching out. I will get back to you as soon as possible.</p>
                    <button class="success-btn" onclick="closeSuccessModal()">Awesome!</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    const modal = document.querySelector('.success-modal');

    // Play sound (optional, subtle)
    // const audio = new Audio('path/to/success.mp3');
    // audio.play().catch(e => console.log('Audio play failed'));

    // Show modal
    requestAnimationFrame(() => {
        modal.classList.add('active');
        createConfetti();
    });
}

function closeSuccessModal() {
    const modal = document.querySelector('.success-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove(); // Remove from DOM to reset animations for next time
        }, 400);
    }
}

// Confetti Effect
function createConfetti() {
    const colors = ['#6366f1', '#ec4899', '#8b5cf6', '#10b981', '#f59e0b'];
    const modal = document.querySelector('.success-modal');

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.top = '-10px';

        modal.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Make close function global
window.closeSuccessModal = closeSuccessModal;

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 300ms ease-out;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 300ms ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Smooth scroll enhancement
function enhanceSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            // Calculate offset for fixed navbar
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

// Add hover effects to interactive elements
function addHoverEffects() {
    const style = document.createElement('style');
    style.textContent = `
        .project-card, .skill-category, .achievement-card, .education-card, .exp-card {
            cursor: pointer;
        }
        
        .skill-tag {
            cursor: pointer;
        }
        
        .project-link {
            cursor: pointer;
        }
        
        .stat {
            cursor: default;
        }
    `;
    document.head.appendChild(style);
}

// Keyboard navigation
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        }

        // Ctrl/Cmd + K opens search (placeholder for future feature)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            console.log('Search feature coming soon');
        }
    });
}

// Performance optimization: Lazy load images
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Add focus styles for accessibility
function addAccessibilityStyles() {
    const style = document.createElement('style');
    style.textContent = `
        button:focus, a:focus, input:focus, textarea:focus {
            outline: 2px solid var(--primary);
            outline-offset: 2px;
        }
        
        .btn:focus {
            outline: 2px solid white;
            outline-offset: 2px;
        }
        
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize all interactions
document.addEventListener('DOMContentLoaded', function () {
    initContactForm();
    enhanceSmoothScroll();
    addHoverEffects();
    initKeyboardNavigation();
    initLazyLoading();
    addAccessibilityStyles();

    console.log('Portfolio interactions initialized');
});

// Handle window resize for responsive behavior
let resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
        // Resize logic removed as mobile menu is now handled by bubble-menu
    }, 250);
});

// Add print styles
function addPrintStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media print {
            .navbar, .scroll-to-top, .contact-form {
                display: none;
            }
            
            body {
                background: white;
                color: black;
            }
            
            section {
                page-break-inside: avoid;
            }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', addPrintStyles);

// Performance monitoring
function logPerformanceMetrics() {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    });
}

// Scroll to Top Button Logic
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('active');
        } else {
            scrollBtn.classList.remove('active');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initScrollToTop();
});

logPerformanceMetrics();
