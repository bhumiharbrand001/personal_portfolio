/**
 * Scrambled Text on Hover Effect
 * A Vanilla JS equivalent to the GSAP + ScrambleTextPlugin effect
 * Works on Desktop (Hover/Pointer) and Mobile (Touch/Drag)
 */

document.addEventListener('DOMContentLoaded', () => {
    const containers = document.querySelectorAll('.scramble-hover');

    containers.forEach(container => {
        const radius = parseInt(container.dataset.radius) || 100;
        const maxDuration = parseInt(container.dataset.duration) || 1200; // ms
        const scrambleChars = container.dataset.scrambleChars || '.:';
        const intervalSpeed = parseInt(container.dataset.speed) || 50;

        const originalText = container.textContent;
        // Don't modify if it's already split
        if (container.querySelector('.scramble-char')) return;

        container.innerHTML = '';

        const chars = [];

        for (let i = 0; i < originalText.length; i++) {
            const char = originalText[i];
            if (char === ' ' || char === '\n' || char === '\t') {
                container.appendChild(document.createTextNode(char));
            } else {
                const span = document.createElement('span');
                span.textContent = char;
                span.dataset.content = char;
                span.className = 'scramble-char';
                container.appendChild(span);
                chars.push(span);
            }
        }

        let isInteracting = false;
        let animationFrameId = null;

        const startInteraction = () => {
            isInteracting = true;
        };

        const stopInteraction = () => {
            isInteracting = false;
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }

            // Clean up all running animations immediately when interaction ends
            chars.forEach(c => {
                if (c.isScrambling) {
                    clearTimeout(c.scrambleTimeout);
                    clearInterval(c.scrambleInterval);
                    c.textContent = c.dataset.content;
                    c.isScrambling = false;
                }
            });
        };

        const handleMove = (clientX, clientY) => {
            if (!isInteracting) return;

            // Debounce/Throttle to animation frame
            if (animationFrameId) return;

            animationFrameId = requestAnimationFrame(() => {
                animationFrameId = null;

                // Read Phase - Get all rects
                const positions = chars.map(c => {
                    const rect = c.getBoundingClientRect();
                    return {
                        c,
                        cx: rect.left + rect.width / 2,
                        cy: rect.top + rect.height / 2
                    };
                });

                // Write Phase - Apply interactions
                positions.forEach(({ c, cx, cy }) => {
                    const dx = clientX - cx;
                    const dy = clientY - cy;
                    const dist = Math.hypot(dx, dy);

                    if (dist < radius) {
                        const duration = maxDuration * (1 - dist / radius);

                        if (!c.isScrambling) {
                            c.isScrambling = true;
                            c.scrambleInterval = setInterval(() => {
                                c.textContent = scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                            }, intervalSpeed);
                        }

                        // Extend the restore timeout when actively moving near it
                        clearTimeout(c.scrambleTimeout);
                        c.scrambleTimeout = setTimeout(() => {
                            if (!isInteracting) return;
                            clearInterval(c.scrambleInterval);
                            c.textContent = c.dataset.content;
                            c.isScrambling = false;
                        }, Math.max(duration, 100)); // Minimum animation time
                    }
                });
            });
        };

        // Pointer Events (Desktop / Stylus / Some Touch)
        container.addEventListener('pointerenter', startInteraction);
        container.addEventListener('pointerleave', stopInteraction);
        container.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return; // Let touch events handle mobile dragging
            handleMove(e.clientX, e.clientY);
        });

        // Touch Events (Mobile Dragging)
        // Passive to try not to block scrolling, though if they swipe the text, it will scramble and scroll
        container.addEventListener('touchstart', startInteraction, { passive: true });
        container.addEventListener('touchcancel', stopInteraction);
        container.addEventListener('touchend', stopInteraction);
        container.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches.length > 0) {
                // If they drag out of bounds, touches are still tracked, which is great.
                handleMove(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });

        // Mobile Animation on Scroll View (Fallback so it's not totally hidden if they don't drag)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Slight wave of scrambling when first scrolled into view on mobile
                    startInteraction();
                    let fakeX = entry.boundingClientRect.left;
                    let fakeY = entry.boundingClientRect.top + (entry.boundingClientRect.height / 2);

                    let sweeps = 0;
                    const sweepInterval = setInterval(() => {
                        handleMove(fakeX, fakeY);
                        fakeX += 15;
                        sweeps++;
                        if (sweeps > 50) {
                            clearInterval(sweepInterval);
                            stopInteraction();
                        }
                    }, 20);
                    observer.unobserve(container);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(container);
    });
});
