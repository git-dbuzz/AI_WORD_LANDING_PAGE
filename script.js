
// Initialize Lucide icons
lucide.createIcons();

// Global variables
let currentProjectIndex = 0;
const totalProjects = 5;
let projectAutoplayInterval;
let isHovering = false;

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLogo = document.getElementById('nav-logo');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 10) {
            navbar.classList.remove('bg-black', 'text-white');
            navbar.classList.add('bg-white', 'shadow-sm', 'text-black');
            navLogo.classList.remove('brightness-0', 'invert');
        } else {
            navbar.classList.remove('bg-white', 'shadow-sm', 'text-black');
            navbar.classList.add('bg-black', 'text-white');
            navLogo.classList.add('brightness-0', 'invert');
        }
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    let isMenuOpen = false;

    mobileMenuButton.addEventListener('click', function () {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            mobileMenu.classList.remove('max-h-0', 'opacity-0');
            mobileMenu.classList.add('max-h-80', 'opacity-100');
            mobileMenuButton.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
        } else {
            mobileMenu.classList.remove('max-h-80', 'opacity-100');
            mobileMenu.classList.add('max-h-0', 'opacity-0');
            mobileMenuButton.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
        }

        lucide.createIcons();
    });
}

// Close mobile menu
function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuButton = document.getElementById('mobile-menu-button');

    mobileMenu.classList.remove('max-h-80', 'opacity-100');
    mobileMenu.classList.add('max-h-0', 'opacity-0');
    mobileMenuButton.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';

    lucide.createIcons();
}

// Smooth scrolling functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToContact() {
    const contactSection = document.getElementById('contact-info');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);

                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Project carousel functions
function updateProjectClasses() {
    const projectCards = document.querySelectorAll('.project-card');
    const dots = document.querySelectorAll('.dot');

    projectCards.forEach((card, index) => {
        card.classList.remove('active', 'next', 'prev', 'hidden');

        if (index === currentProjectIndex) {
            card.classList.add('active');
        } else if (index === (currentProjectIndex + 1) % totalProjects) {
            card.classList.add('next');
        } else if (index === (currentProjectIndex - 1 + totalProjects) % totalProjects) {
            card.classList.add('prev');
        } else {
            card.classList.add('hidden');
        }
    });

    dots.forEach((dot, index) => {
        if (index === currentProjectIndex) {
            dot.classList.remove('bg-gray-200', 'w-2');
            dot.classList.add('bg-gray-500', 'w-5');
        } else {
            dot.classList.remove('bg-gray-500', 'w-5');
            dot.classList.add('bg-gray-200', 'w-2');
        }
    });
}

function nextProject() {
    currentProjectIndex = (currentProjectIndex + 1) % totalProjects;
    updateProjectClasses();
}

function previousProject() {
    currentProjectIndex = (currentProjectIndex - 1 + totalProjects) % totalProjects;
    updateProjectClasses();
}

function goToProject(index) {
    currentProjectIndex = index;
    updateProjectClasses();
}

function initProjectCarousel() {
    const carousel = document.getElementById('project-carousel');

    // Mouse hover events
    carousel.addEventListener('mouseenter', () => {
        isHovering = true;
        clearInterval(projectAutoplayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        isHovering = false;
        startProjectAutoplay();
    });

    // Touch events for mobile
    let touchStartX = null;
    let touchEndX = null;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (!touchStartX || !touchEndX) return;

        const diffX = touchStartX - touchEndX;
        const minSwipeDistance = 50;

        if (Math.abs(diffX) > minSwipeDistance) {
            if (diffX > 0) {
                nextProject();
            } else {
                previousProject();
            }
        }
    }

    // Initialize carousel
    updateProjectClasses();
    startProjectAutoplay();
}

function startProjectAutoplay() {
    if (!isHovering) {
        projectAutoplayInterval = setInterval(() => {
            if (!isHovering) {
                nextProject();
            }
        }, 4000);
    }
}

// Newsletter form handling
function handleNewsletterSubmit(event) {
    event.preventDefault();

    const email = document.getElementById('newsletter-email').value;

    if (!email) {
        alert('Please enter your email address.');
        return;
    }

    // Simulate form submission
    alert('Thank you for subscribing to our newsletter!');
    document.getElementById('newsletter-email').value = '';
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Initialize components
    initNavbar();
    initMobileMenu();
    animateCounters();
    initProjectCarousel();

    // Initialize Lucide icons for any dynamically created content
    setTimeout(() => {
        lucide.createIcons();
    }, 100);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
setTimeout(() => {
    const animatedElements = document.querySelectorAll('.feature-item, .project-card, .bg-gradient-to-r');
    animatedElements.forEach(el => observer.observe(el));
}, 500);
