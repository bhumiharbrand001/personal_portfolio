/**
 * Professional Cursor Logic
 * Handles smooth movement and magnetic hover effects
 */

document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.cursor-outline');

    // Only initialize on desktop
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    // Smooth animation loop
    function animate() {
        // Linear interpolation for smooth delay (0.15 factor)
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;

        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        requestAnimationFrame(animate);
    }
    animate();

    // Mouse movement
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Hover effects
    const hoverables = document.querySelectorAll('a, button, .btn, .project-card, .skill-tag, .theme-toggle, .nav-logo, .achievement-card');

    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
            // Optional: Magnetic pull effect could be added here
        });

        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });

    // Text selection cursor style
    const textElements = document.querySelectorAll('p, h1, h2, h3, span, li');
    textElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (!el.closest('a') && !el.closest('button')) {
                document.body.classList.add('text-select');
            }
        });

        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('text-select');
        });
    });

    // Click effects
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});
