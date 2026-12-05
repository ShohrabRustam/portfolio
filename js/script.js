// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger');
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scroll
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

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Form Submission Handler
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    const formMessage = document.getElementById('formMessage');
    
    // Create mailto link
    const mailtoLink = `mailto:mohdrustam001@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    formMessage.className = 'form-message success';
    formMessage.textContent = 'Opening your email client... Please send the email to complete your message.';
    
    // Reset form
    setTimeout(() => {
        document.getElementById('contactForm').reset();
        formMessage.style.display = 'none';
    }, 5000);
    
    return false;
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Reveal lower-page content as it enters the viewport.
document.querySelectorAll(
    '.section-title, .about-text, .about-info, .timeline-item, .project-card, ' +
    '.skill-category, .contact-info, .contact-form'
).forEach((element, index) => {
    element.classList.add('scroll-reveal');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    observer.observe(element);
});

// Active Navigation Link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Download Resume Function
document.querySelector('.about-info .btn')?.addEventListener('click', (e) => {
    // If resume.pdf doesn't exist, prevent default and show message
    const resumeExists = true; // Change this based on whether you have a PDF
    if (!resumeExists) {
        e.preventDefault();
        alert('Resume PDF is being prepared. Please check back soon or contact me directly.');
    }
});

// Counter Animation for Stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    counters.forEach(counter => {
        const target = counter.textContent;
        const isNumber = /^\d+/.test(target);
        
        if (isNumber) {
            const number = parseInt(target.match(/\d+/)[0]);
            const duration = 2000;
            const increment = number / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    clearInterval(timer);
                    counter.textContent = target;
                } else {
                    counter.textContent = Math.floor(current) + target.replace(/^\d+/, '');
                }
            }, 16);
        }
    });
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
});

// Print log for debugging
console.log('Portfolio website loaded successfully!');
console.log('Shohrab Rustam - Backend Software Engineer');
console.log('Contact: mohdrustam001@gmail.com');

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
}

function updateThemeIcon() {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    icon.className = document.body.classList.contains('light-theme') ? 'fas fa-moon' : 'fas fa-sun';
}

updateThemeIcon();

themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem(
        'portfolio-theme',
        document.body.classList.contains('light-theme') ? 'light' : 'dark'
    );
    updateThemeIcon();
});

// Match the reference's staggered letter entrance in the hero name.
const heroHighlight = document.querySelector('.hero-title .highlight');
if (heroHighlight) {
    const name = heroHighlight.textContent.trim();
    heroHighlight.textContent = '';
    heroHighlight.setAttribute('aria-label', name);

    [...name].forEach((letter, index) => {
        const span = document.createElement('span');
        span.className = 'hero-name-letter';
        span.textContent = letter === ' ' ? '\u00a0' : letter;
        span.style.setProperty('--letter-index', index);
        heroHighlight.appendChild(span);
    });
}

document.querySelectorAll('.nav-links a').forEach((link, index) => {
    link.style.setProperty('--nav-i', index);
});

const introOverlay = document.querySelector('#introOverlay');
const introName = introOverlay?.querySelector('.intro-name');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealPage() {
    document.body.classList.add('motion-ready');
}

if (introOverlay && introName && !prefersReducedMotion) {
    const name = introName.textContent.trim();
    introName.textContent = '';

    [...name].forEach((letter, index) => {
        const span = document.createElement('span');
        span.className = letter === ' ' ? 'intro-letter is-space' : 'intro-letter';
        span.textContent = letter === ' ' ? '\u00a0' : letter;
        span.style.setProperty('--letter-index', index);
        introName.appendChild(span);
    });

    const lettersEnd = 0.8 + Math.max(0, name.length - 1) * 0.08;
    const glowDelay = Math.max(0, lettersEnd - 0.3);
    const timelineEnd = Math.max(lettersEnd, glowDelay + 0.5) + 0.8;
    introName.style.setProperty('--glow-delay', `${glowDelay}s`);

    requestAnimationFrame(() => {
        introOverlay.classList.add('is-playing');
        window.setTimeout(() => {
            introOverlay.classList.add('is-leaving');
        }, timelineEnd * 1000);
        window.setTimeout(() => {
            introOverlay.remove();
            revealPage();
        }, (timelineEnd + 0.6) * 1000);
    });
} else {
    introOverlay?.remove();
    revealPage();
}

startParticleField();

function startParticleField() {
    const canvas = document.getElementById('particleField');
    if (!canvas) return;
    const context = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let particles = [];
    const mouse = { x: -9999, y: -9999 };

    const rgba = (hex, alpha) => {
        const value = hex.replace('#', '');
        const red = parseInt(value.slice(0, 2), 16);
        const green = parseInt(value.slice(2, 4), 16);
        const blue = parseInt(value.slice(4, 6), 16);
        return `rgba(${red}, ${green}, ${blue}, ${Math.max(0, Math.min(1, alpha))})`;
    };

    const palette = () => (
        document.body.classList.contains('light-theme')
            ? { background: '#fafafa', dot: '#000000', link: '#1a73e8' }
            : { background: '#1c1c1c', dot: '#ffffff', link: '#00BFFF' }
    );

    const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * ratio);
        canvas.height = Math.floor(window.innerHeight * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const area = (window.innerWidth * window.innerHeight) / 1000 / (ratio > 1 ? ratio : 1);
        const count = Math.max(36, Math.min(110, Math.round((area * 80) / 800)));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7,
            radius: 2.5 + Math.random() * 0.5,
            radiusDelta: (Math.random() - 0.5) * 0.02,
            opacity: 0.3 + Math.random() * 0.3,
            opacityDelta: (Math.random() < 0.5 ? -1 : 1) * 0.004
        }));
    };

    const frame = () => {
        const colors = palette();
        const width = window.innerWidth;
        const height = window.innerHeight;
        context.clearRect(0, 0, width, height);
        context.fillStyle = colors.background;
        context.fillRect(0, 0, width, height);

        particles.forEach((particle) => {
            if (!reduced) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.opacity += particle.opacityDelta;
                particle.radius += particle.radiusDelta;
                if (particle.opacity < 0.1 || particle.opacity > 0.6) particle.opacityDelta *= -1;
                if (particle.radius < 1 || particle.radius > 3) particle.radiusDelta *= -1;
                if (particle.x < -20 || particle.x > width + 20 || particle.y < -20 || particle.y > height + 20) {
                    particle.x = Math.random() * width;
                    particle.y = Math.random() * height;
                }
            }

            const distance = Math.hypot(particle.x - mouse.x, particle.y - mouse.y);
            let radius = particle.radius;
            let opacity = particle.opacity;
            let color = colors.dot;
            if (distance < 100) {
                const mix = 1 - distance / 100;
                radius += (6 - radius) * mix;
                opacity += (0.8 - opacity) * mix;
                color = colors.link;
            }

            context.beginPath();
            context.fillStyle = rgba(color, opacity);
            context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
            context.fill();
        });

        for (let i = 0; i < particles.length; i += 1) {
            for (let j = i + 1; j < particles.length; j += 1) {
                const distance = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (distance < 180) {
                    context.strokeStyle = rgba(colors.link, 0.2 * (1 - distance / 180));
                    context.lineWidth = 1;
                    context.beginPath();
                    context.moveTo(particles[i].x, particles[i].y);
                    context.lineTo(particles[j].x, particles[j].y);
                    context.stroke();
                }
            }

            const mouseDistance = Math.hypot(particles[i].x - mouse.x, particles[i].y - mouse.y);
            if (mouseDistance < 150) {
                context.strokeStyle = rgba(colors.link, 0.2 * (1 - mouseDistance / 150));
                context.beginPath();
                context.moveTo(particles[i].x, particles[i].y);
                context.lineTo(mouse.x, mouse.y);
                context.stroke();
            }
        }

        requestAnimationFrame(frame);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });
    resize();
    frame();
}