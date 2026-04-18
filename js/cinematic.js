/**
 * Cinematic & Productive Enhancements
 * Scroll progress, parallax, lazy loading, and more
 */

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const scrollPosition = window.scrollY;
            const elementOffset = element.offsetTop;
            const distance = scrollPosition - elementOffset;
            const parallaxValue = distance * 0.5;
            
            element.style.transform = `translateY(${parallaxValue}px)`;
        });
    });
}

// Fade In On Scroll
function initFadeInOnScroll() {
    const elements = document.querySelectorAll('.fade-in-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

// Counter Animation
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const startTime = Date.now();
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Smooth Reveal Animation
function initSmoothReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'reveal 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => observer.observe(el));
}

// Lazy Load Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Smooth Scroll to Section
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (!target) return;
            
            e.preventDefault();
            
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

// Realistic Tooltip
function initTooltips() {
    const tooltips = document.querySelectorAll('.tooltip');
    
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', function() {
            this.style.zIndex = '100';
        });
        
        tooltip.addEventListener('mouseleave', function() {
            this.style.zIndex = 'auto';
        });
    });
}

// Performance Monitoring
function initPerformanceMonitoring() {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Portfolio loaded in ${pageLoadTime}ms`);
        
        // Log performance metrics
        const metrics = {
            'DNS Lookup': perfData.domainLookupEnd - perfData.domainLookupStart,
            'TCP Connection': perfData.connectEnd - perfData.connectStart,
            'Request Time': perfData.responseStart - perfData.requestStart,
            'Response Time': perfData.responseEnd - perfData.responseStart,
            'DOM Processing': perfData.domComplete - perfData.domLoading,
            'Total Load Time': pageLoadTime
        };
        
        console.log('📊 Performance Metrics:', metrics);
    });
}

// Smooth Transition Between Sections
function initSectionTransitions() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        observer.observe(section);
    });
}

// Realistic Blur In Effect
function initBlurIn() {
    const blurElements = document.querySelectorAll('.blur-in');
    
    blurElements.forEach((el, index) => {
        el.style.animation = `blurIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s backwards`;
    });
}

// Smooth Loading State
function setLoadingState(element, isLoading) {
    if (isLoading) {
        element.classList.add('loading');
        element.style.pointerEvents = 'none';
    } else {
        element.classList.remove('loading');
        element.style.pointerEvents = 'auto';
    }
}

// Smooth Expand/Collapse
function toggleExpand(element) {
    if (element.classList.contains('expand')) {
        element.classList.remove('expand');
        element.classList.add('collapse');
    } else {
        element.classList.remove('collapse');
        element.classList.add('expand');
    }
}

// Realistic Hover Glow
function initGlowOnHover() {
    const glowElements = document.querySelectorAll('.glow-on-hover');
    
    glowElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.filter = 'drop-shadow(0 0 20px rgba(99, 102, 241, 0.6))';
        });
        
        el.addEventListener('mouseleave', function() {
            this.style.filter = 'drop-shadow(0 0 0px rgba(99, 102, 241, 0))';
        });
    });
}

// Smooth Backdrop
function showBackdrop(callback) {
    const backdrop = document.querySelector('.backdrop') || createBackdrop();
    backdrop.classList.add('active');
    
    backdrop.addEventListener('click', () => {
        hideBackdrop();
        if (callback) callback();
    });
}

function hideBackdrop() {
    const backdrop = document.querySelector('.backdrop');
    if (backdrop) backdrop.classList.remove('active');
}

function createBackdrop() {
    const backdrop = document.createElement('div');
    backdrop.className = 'backdrop';
    document.body.appendChild(backdrop);
    return backdrop;
}

// Smooth Counter on Scroll
function initCountersOnScroll() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const target = parseInt(entry.target.textContent);
                animateCounter(entry.target, target);
                entry.target.dataset.animated = 'true';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Smooth Text Shadow Glow
function initTextShadowGlow() {
    const glowTexts = document.querySelectorAll('.text-shadow-glow');
    
    glowTexts.forEach(text => {
        text.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 30px rgba(99, 102, 241, 0.6)';
        });
        
        text.addEventListener('mouseleave', function() {
            this.style.textShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
        });
    });
}

// Smooth Gradient Text Animation
function initGradientText() {
    const gradientTexts = document.querySelectorAll('.gradient-text');
    
    gradientTexts.forEach(text => {
        text.style.animation = 'gradientShift 8s ease infinite';
    });
}

// Realistic Depth Effect
function initDepthEffect() {
    const depthElements = document.querySelectorAll('.depth-effect');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 10 - 5;
        const y = (e.clientY / window.innerHeight) * 10 - 5;
        
        depthElements.forEach(el => {
            el.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
        });
    });
}

// Smooth Glass Effect
function initGlassEffect() {
    const glassElements = document.querySelectorAll('.glass');
    
    glassElements.forEach(glass => {
        glass.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255, 255, 255, 0.08)';
            this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
        
        glass.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.05)';
            this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        });
    });
}

// Initialize All Features
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎬 Initializing cinematic enhancements...');
    
    initScrollProgress();
    initParallax();
    initFadeInOnScroll();
    initSmoothReveal();
    initLazyLoading();
    initSmoothScroll();
    initTooltips();
    initPerformanceMonitoring();
    initSectionTransitions();
    initBlurIn();
    initGlowOnHover();
    initCountersOnScroll();
    initTextShadowGlow();
    initGradientText();
    initDepthEffect();
    initGlassEffect();
    
    console.log('✅ Cinematic enhancements initialized');
});

// Smooth Transition on Page Unload
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0.8';
});

// Smooth Transition on Page Load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
