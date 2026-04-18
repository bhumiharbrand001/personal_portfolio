/**
 * Pixel Transition Effect (Vanilla JS implementation of React PixelTransition)
 * Applies a grid-based pixelation reveal effect on hover.
 */

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('profilePixelContainer');
    if (!container) return;

    const gridContainer = container.querySelector('.pixel-grid-container');
    const firstContent = container.querySelector('.first-content');
    const secondContent = container.querySelector('.second-content');

    // Configuration
    const gridSize = 8;
    const animationStepDuration = 0.4;
    const pixelColor = '#ffffff';
    const isOnce = false; // set to true if you only want it to happen once

    let pixels = [];
    let isAnimating = false;
    let isHovered = false;
    let animationTimeout = null;
    let hasRunOnce = false;

    // Set variable for pixel color
    container.style.setProperty('--pixel-color', pixelColor);

    // Create the grid
    function createGrid() {
        gridContainer.innerHTML = '';
        pixels = [];

        for (let i = 0; i < gridSize * gridSize; i++) {
            const pixel = document.createElement('div');
            pixel.className = 'pixel-block';
            pixel.style.width = `${100 / gridSize}%`;
            pixel.style.height = `${100 / gridSize}%`;

            // Set initial state
            pixel.style.transition = `opacity ${animationStepDuration}s ease-in-out`;

            gridContainer.appendChild(pixel);
            pixels.push(pixel);
        }
    }

    // Shuffle array for random pixel selection
    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    function animatePixels(showSecondary) {
        if (isAnimating) return;
        isAnimating = true;

        const shuffledPixels = shuffleArray(pixels);
        const totalPixels = shuffledPixels.length;

        // Phase 1: Show pixels randomly
        shuffledPixels.forEach((pixel, index) => {
            const delay = (index / totalPixels) * (animationStepDuration * 1000);

            setTimeout(() => {
                pixel.style.opacity = '1';

                // When we reach the middle of the animation, swap the layers
                if (index === Math.floor(totalPixels / 2)) {
                    if (showSecondary) {
                        firstContent.style.opacity = '0';
                        secondContent.style.zIndex = '1';
                        firstContent.style.zIndex = '0';
                    } else {
                        firstContent.style.opacity = '1';
                        firstContent.style.zIndex = '1';
                        secondContent.style.zIndex = '0';
                    }
                }
            }, delay);
        });

        // Phase 2: Hide pixels after they've all appeared
        const phase2Delay = animationStepDuration * 1000 + 100;

        setTimeout(() => {
            // Re-shuffle for hiding to look random again
            const reshuffledPixels = shuffleArray(pixels);

            reshuffledPixels.forEach((pixel, index) => {
                const delay = (index / totalPixels) * (animationStepDuration * 1000);
                setTimeout(() => {
                    pixel.style.opacity = '0';
                }, delay);
            });

            // Wait for phase 2 to finish
            setTimeout(() => {
                isAnimating = false;

                // Check if state changed during animation
                if (showSecondary !== isHovered && (!isOnce || !hasRunOnce)) {
                    animatePixels(isHovered);
                }
            }, animationStepDuration * 1000);

        }, phase2Delay);
    }

    // Initialize
    createGrid();

    // Event Listeners
    container.addEventListener('mouseenter', () => {
        if (isOnce && hasRunOnce) return;
        isHovered = true;
        if (!isAnimating) {
            animatePixels(true);
            hasRunOnce = true;
        }
    });

    container.addEventListener('mouseleave', () => {
        isHovered = false;
        if (!isAnimating) {
            animatePixels(false);
        }
    });
});
