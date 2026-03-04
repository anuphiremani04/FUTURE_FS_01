// ============================================
// Particle Animation
// ============================================

function createParticles() {
    // Particles disabled - static hero section
}

// ============================================
// Number Counter Animation
// ============================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

function observeCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// Navigation
// ============================================

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';

        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });

        // Navbar background on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// Scroll Reveal Animation
// ============================================

function setupScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.about-text, .skill-category, .stat-card, .contact-form-wrapper, .contact-info'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(element);
    });
}

// ============================================
// Technology Stack Visualization
// ============================================

function setupTechStack() {
    const bubbles = document.querySelectorAll('.tech-bubble');
    const tooltip = document.getElementById('techTooltip');
    const tooltipTitle = document.getElementById('tooltipTitle');
    const tooltipDesc = document.getElementById('tooltipDesc');

    bubbles.forEach(bubble => {
        bubble.addEventListener('mouseenter', (e) => {
            const tech = bubble.getAttribute('data-tech');
            const desc = bubble.getAttribute('data-desc');

            tooltipTitle.textContent = tech;
            tooltipDesc.textContent = desc;

            const rect = bubble.getBoundingClientRect();
            tooltip.style.left = (rect.left + rect.width / 2 - 100) + 'px';
            tooltip.style.top = (rect.top - 120) + 'px';
            tooltip.classList.add('visible');
        });

        bubble.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });
    });
}

// ============================================
// Interactive Architecture Diagram
// ============================================

function setupArchitectureDiagram() {
    const nodes = document.querySelectorAll('.arch-node');
    const infoPanel = document.getElementById('archInfoPanel');
    const infoPanelTitle = document.getElementById('infoPanelTitle');
    const infoPanelPoints = document.getElementById('infoPanelPoints');

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            // Remove active state from all nodes
            nodes.forEach(n => {
                n.style.opacity = '0.5';
            });

            // Highlight clicked node
            node.style.opacity = '1';

            // Get data from node
            const title = node.getAttribute('data-title');
            const pointsText = node.getAttribute('data-points');
            const points = pointsText.split('|');

            // Update info panel
            infoPanelTitle.textContent = title;
            infoPanelPoints.innerHTML = points.map(point => `<li>${point.trim()}</li>`).join('');
            infoPanel.style.display = 'block';

            // Animate the connection
            const nodeContent = node.querySelector('.node-content');
            nodeContent.style.animation = 'none';
            setTimeout(() => {
                nodeContent.style.animation = 'pulse 0.5s ease';
            }, 10);
        });
    });

    // Reset on clicking empty space
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.arch-node') && !e.target.closest('.arch-info-panel')) {
            nodes.forEach(n => {
                n.style.opacity = '1';
            });
            infoPanel.style.display = 'none';
        }
    });
}

// ============================================
// Contact Form
// ============================================

function setupContactForm() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = {
            name: form.querySelector('input[type="text"]').value,
            email: form.querySelector('input[type="email"]').value,
            message: form.querySelector('textarea').value
        };

        // Validate form
        if (!data.name || !data.email || !data.message) {
            showFormMessage('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(data.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// ============================================
// Input Focus Effects
// ============================================

function setupInputEffects() {
    const inputs = document.querySelectorAll('.form-input');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.animation = 'inputFocus 0.3s ease';
        });

        input.addEventListener('blur', () => {
            input.parentElement.style.animation = 'none';
        });
    });
}

// ============================================
// Smooth Scrolling
// ============================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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
}

// ============================================
// Lazy Loading for Images/Content
// ============================================

function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// Add Pulse Animation to CSS
// ============================================

function addCustomAnimations() {
    if (!document.getElementById('custom-animations')) {
        const style = document.createElement('style');
        style.id = 'custom-animations';
        style.textContent = `
            @keyframes pulse {
                0% {
                    box-shadow: 0 0 0 0 rgba(108, 92, 231, 0.7);
                }
                70% {
                    box-shadow: 0 0 0 10px rgba(108, 92, 231, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(108, 92, 231, 0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// Performance Optimization
// ============================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// Initialize All
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Create particles
    createParticles();

    // Setup all interactive features
    setupNavigation();
    setupScrollReveal();
    setupTechStack();
    setupArchitectureDiagram();
    setupContactForm();
    setupInputEffects();
    setupSmoothScroll();
    setupLazyLoading();
    observeCounters();
    addCustomAnimations();

    // Adjust particles on resize
    window.addEventListener('resize', debounce(() => {
        // Static hero - no resize adjustments needed
    }, 250));
});

// ============================================
// Accessibility Improvements
// ============================================

// Keyboard navigation for buttons
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Mobile optimization
if (window.matchMedia('(max-width: 768px)').matches) {
    // Reduce animation complexity on mobile
    document.documentElement.style.setProperty('--transition', 'all 0.2s ease');
}

// ============================================
// Error Handling
// ============================================

window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

// ============================================
// Performance Monitoring
// ============================================

window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page Load Time: ' + pageLoadTime + 'ms');
});
