/**
 * Mobile Bubble Menu Logic
 * Simulating the React stagger and spring animations in Vanilla JS.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Menu Configuration
    const items = [
        { label: 'home', href: '#home', ariaLabel: 'Home', rotation: -8, hoverStyles: { bgColor: '#3b82f6', textColor: '#ffffff' } },
        { label: 'about', href: '#about', ariaLabel: 'About', rotation: 8, hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' } },
        { label: 'projects', href: '#projects', ariaLabel: 'Projects', rotation: 8, hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' } },
        { label: 'contact', href: '#contact', ariaLabel: 'Contact', rotation: -8, hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' } }
    ];

    const menuBg = '#ffffff';
    const menuContentColor = '#111111';
    const logo = 'Explore'; // Using text for simplicity
    const animationEasing = 'cubic-bezier(0.34, 1.56, 0.64, 1)'; // Spring-like back.out
    const animationDuration = 500; // ms
    const staggerDelay = 120; // ms

    // Create the DOM struture
    const container = document.createElement('div');
    container.className = 'bubble-menu-container';
    document.body.appendChild(container);

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'bubble-menu-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle navigation');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.style.backgroundColor = menuBg;
    toggleBtn.style.color = menuContentColor;

    toggleBtn.innerHTML = `
        <span class="logo-content" style="font-weight: 700;">${logo}</span>
        <i class="fas fa-times close-icon"></i>
    `;
    container.appendChild(toggleBtn);

    const wrapper = document.createElement('div');
    wrapper.className = 'bubble-items-wrapper';
    container.appendChild(wrapper);

    // Create the bubble items
    const bubbleElements = [];

    // We want the items to stack upwards, so we'll position them using bottom/right
    // Start slightly higher to clear the button
    const startBottom = 60;
    const spacing = 50;

    items.forEach((item, index) => {
        const link = document.createElement('a');
        link.className = 'bubble-item';
        link.href = item.href;
        link.setAttribute('aria-label', item.ariaLabel);

        // Setup initial hidden state
        link.style.bottom = '0px';
        link.style.right = '0px';
        link.style.transform = `scale(0.5) translateY(0) rotate(0deg)`;
        link.style.opacity = '0';
        link.style.pointerEvents = 'none';

        // Add the inner text span
        link.innerHTML = `<span class="bubble-item-inner">${item.label}</span>`;

        // Set CSS variables for hover effects
        link.style.setProperty('--hover-bg', item.hoverStyles.bgColor);
        link.style.setProperty('--hover-color', item.hoverStyles.textColor);

        // Click handler to close menu smoothly and scroll
        link.addEventListener('click', (e) => {
            // Smooth scroll relies on interactions.js enhanceSmoothScroll
            // Just close the menu here
            closeMenu();
        });

        wrapper.appendChild(link);
        bubbleElements.push({
            el: link,
            config: item,
            targetBottom: startBottom + (index * spacing), // Stack upwards
            targetRight: 10 + (Math.abs(item.rotation) > 5 ? Math.sin(item.rotation * Math.PI / 180) * 20 : 0) // slight wave offset based on rotation
        });
    });

    let isOpen = false;

    function openMenu() {
        isOpen = true;
        container.classList.add('is-open');
        toggleBtn.classList.add('is-open');
        toggleBtn.setAttribute('aria-expanded', 'true');

        // Stagger open
        bubbleElements.forEach((itemObj, index) => {
            const { el, config, targetBottom, targetRight } = itemObj;

            // Set transition
            el.style.transition = `
                transform ${animationDuration}ms ${animationEasing} ${index * staggerDelay}ms,
                opacity ${animationDuration}ms ease-out ${index * staggerDelay}ms,
                bottom ${animationDuration}ms ${animationEasing} ${index * staggerDelay}ms,
                right ${animationDuration}ms ${animationEasing} ${index * staggerDelay}ms,
                background-color 0.2s, color 0.2s
            `;

            // Apply open styles
            // The items will fan upwards
            el.style.pointerEvents = 'auto';
            el.style.opacity = '1';
            el.style.bottom = `${targetBottom}px`;
            el.style.right = `${targetRight}px`;
            el.style.transform = `scale(1) rotate(${config.rotation}deg)`;
        });
    }

    function closeMenu() {
        isOpen = false;
        container.classList.remove('is-open');
        toggleBtn.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');

        // Reverse stagger close
        const reversed = [...bubbleElements].reverse();

        reversed.forEach((itemObj, i) => {
            const { el } = itemObj;

            // Faster close with ease-in
            el.style.transition = `
                transform ${animationDuration * 0.7}ms cubic-bezier(0.55, 0.085, 0.68, 0.53) ${i * (staggerDelay * 0.5)}ms,
                opacity ${animationDuration * 0.7}ms ease-in ${i * (staggerDelay * 0.5)}ms,
                bottom ${animationDuration * 0.7}ms cubic-bezier(0.55, 0.085, 0.68, 0.53) ${i * (staggerDelay * 0.5)}ms,
                right ${animationDuration * 0.7}ms cubic-bezier(0.55, 0.085, 0.68, 0.53) ${i * (staggerDelay * 0.5)}ms,
                background-color 0.2s, color 0.2s
            `;

            el.style.pointerEvents = 'none';
            el.style.opacity = '0';
            el.style.bottom = '0px';
            el.style.right = '0px';
            el.style.transform = `scale(0.5) rotate(0deg)`;
        });
    }

    toggleBtn.addEventListener('click', () => {
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (isOpen && !container.contains(e.target)) {
            closeMenu();
        }
    });
});
