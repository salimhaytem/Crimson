// =========================================
// CRIMSON STUDIO - JAVASCRIPT ANIMATIONS
// =========================================

// Header scroll behavior
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// =========================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// =========================================

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    // Fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Slide-up elements (projects and journal)
    document.querySelectorAll('.slide-up').forEach(el => {
        observer.observe(el);
    });

    // Typewriter lines (manifesto)
    document.querySelectorAll('.typewriter-line').forEach(el => {
        observer.observe(el);
    });

    // Split animate (expertise)
    document.querySelectorAll('.split-animate').forEach(el => {
        observer.observe(el);
    });
});

// =========================================
// TESTIMONIALS CAROUSEL
// =========================================

let currentTestimonialIndex = 0;
const testimonialItems = document.querySelectorAll('.testimonial-item');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    // Hide all testimonials
    testimonialItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show selected testimonial
    if (testimonialItems[index]) {
        testimonialItems[index].classList.add('active');
    }
    
    // Activate corresponding dot
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

// Dot click handlers
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonialIndex = index;
        showTestimonial(currentTestimonialIndex);
    });
});

// Auto-rotate testimonials every 5 seconds
setInterval(() => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialItems.length;
    showTestimonial(currentTestimonialIndex);
}, 5000);

// =========================================
// TYPEWRITER EFFECT FOR MANIFESTO
// =========================================

function typewriterEffect(element, delay = 0) {
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    
    let i = 0;
    const speed = 30;
    
    setTimeout(() => {
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, speed);
    }, delay);
}

// Apply typewriter effect to manifesto texts when visible
const manifestoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const lines = entry.target.parentElement.querySelectorAll('.typewriter-line');
            lines.forEach((line, index) => {
                typewriterEffect(line, index * 1000);
            });
        }
    });
}, { threshold: 0.3 });

const manifestoSection = document.querySelector('.manifesto-content');
if (manifestoSection) {
    manifestoObserver.observe(manifestoSection);
}

// =========================================
// TYPING EFFECT FOR JOURNAL TITLES
// =========================================

function typingEffect(element) {
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    
    let i = 0;
    const speed = 50;
    
    const typeInterval = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
        }
    }, speed);
}

// Apply typing effect to journal article titles on hover
document.querySelectorAll('.journal-article').forEach(article => {
    const title = article.querySelector('.article-title');
    const originalText = title.textContent;
    let isAnimating = false;
    
    article.addEventListener('mouseenter', () => {
        if (!isAnimating && !article.dataset.typed) {
            isAnimating = true;
            article.dataset.typed = 'true';
            typingEffect(title);
            setTimeout(() => {
                isAnimating = false;
            }, originalText.length * 50 + 100);
        }
    });
});

// =========================================
// CONTACT FORM HANDLER
// =========================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simulate form submission
        alert(`Merci ${name}! Votre message a été envoyé.\n\nNous vous répondrons à ${email} très bientôt.`);
        
        // Reset form
        contactForm.reset();
        
        // Add fire effect to button
        const sendButton = contactForm.querySelector('.send-button');
        sendButton.textContent = 'Fire Sent!';
        sendButton.style.backgroundColor = '#A10000';
        
        setTimeout(() => {
            sendButton.textContent = 'Send Fire';
            sendButton.style.backgroundColor = '';
        }, 2000);
    });
}

// =========================================
// CURSOR GLOW EFFECT (OPTIONAL)
// =========================================

let cursorGlow = null;

// Create cursor glow element
function createCursorGlow() {
    cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(229, 9, 20, 0.4) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        transform: translate(-50%, -50%);
        display: none;
    `;
    document.body.appendChild(cursorGlow);
}

// Update cursor glow position
document.addEventListener('mousemove', (e) => {
    if (!cursorGlow) {
        createCursorGlow();
    }
    
    cursorGlow.style.display = 'block';
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    
    // Enlarge glow on interactive elements
    const target = e.target;
    if (target.matches('a, button, .project-card, .expertise-card, .journal-article, .nav-link')) {
        cursorGlow.style.width = '40px';
        cursorGlow.style.height = '40px';
    } else {
        cursorGlow.style.width = '20px';
        cursorGlow.style.height = '20px';
    }
});

// Hide cursor glow when mouse leaves window
document.addEventListener('mouseleave', () => {
    if (cursorGlow) {
        cursorGlow.style.display = 'none';
    }
});

// =========================================
// PARALLAX SCROLL EFFECT FOR HERO
// =========================================

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && scrolled < window.innerHeight) {
        const heroContent = heroSection.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    }
});

// =========================================
// WAVE ANIMATION FOR CTA BUTTON
// =========================================

document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: ripple-effect 0.6s ease-out;
            pointer-events: none;
        `;
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        0% {
            width: 10px;
            height: 10px;
            opacity: 1;
        }
        100% {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// =========================================
// PROJECT CARDS TILT EFFECT
// =========================================

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// =========================================
// LOAD COMPLETE
// =========================================

window.addEventListener('load', () => {
    console.log('%c🔥 CRIMSON STUDIO 🔥', 'color: #E50914; font-size: 24px; font-weight: bold;');
    console.log('%cDesign That Bleeds Passion', 'color: #C0C0C0; font-size: 14px;');
});

// =========================================
// PERFORMANCE OPTIMIZATION
// =========================================

// Debounce function for scroll events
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

// Apply debounce to scroll-heavy operations
const debouncedScroll = debounce(() => {
    // Additional scroll operations can be added here
}, 10);

window.addEventListener('scroll', debouncedScroll);
