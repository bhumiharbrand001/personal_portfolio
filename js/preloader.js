/**
 * Cinematic Preloader Logic
 * Handles the split-screen reveal and hero element entrance animations
 */

document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.querySelector('.preloader');

    // Ensure preloader is visible for at least 2.5 seconds for the full effect
    const minLoadTime = 2500;
    const startTime = Date.now();

    window.addEventListener('load', () => {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minLoadTime - elapsedTime);

        setTimeout(() => {
            if (preloader) {
                // Trigger the shutter open animation
                preloader.classList.add('fade-out');

                // Enable scrolling
                document.body.style.overflow = 'visible';

                // Trigger Hero Animations sequentially after shutters open
                setTimeout(() => {
                    triggerHeroAnimations();
                }, 400); // Wait for shutters to start opening

                // Remove preloader from DOM after animation completes
                setTimeout(() => {
                    preloader.remove();
                }, 1000);
            }
        }, remainingTime);
    });
});

function triggerHeroAnimations() {
    // Select hero elements
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDesc = document.querySelector('.hero-description');
    const heroBtns = document.querySelector('.hero-buttons');
    const heroVisual = document.querySelector('.hero-visual');
    const navbar = document.querySelector('.navbar');

    // Helper to add animation class
    const animate = (el, delay) => {
        if (el) {
            el.style.opacity = '0';
            el.style.animation = `fadeInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards ${delay}s`;
        }
    };

    // Animate elements in sequence
    if (navbar) {
        navbar.style.opacity = '0';
        navbar.style.animation = 'fadeInDown 0.8s ease forwards 0.2s';
    }

    animate(heroTitle, 0.3);
    animate(heroSubtitle, 0.5);
    animate(heroDesc, 0.7);
    animate(heroBtns, 0.9);

    if (heroVisual) {
        heroVisual.style.opacity = '0';
        heroVisual.style.animation = 'zoomIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards 0.6s';
    }
}

// Add keyframes for hero animations dynamically
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes fadeInDown {
        from { opacity: 0; transform: translateY(-30px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes zoomIn {
        from { opacity: 0; transform: scale(0.8) rotate(-5deg); }
        to { opacity: 1; transform: scale(1) rotate(0); }
    }
`;
document.head.appendChild(styleSheet);
