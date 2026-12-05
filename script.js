// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

function setMenuOpen(isOpen) {
    mobileMenuToggle.classList.toggle('active', isOpen);
    navLinks.classList.toggle('active', isOpen);
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
}

mobileMenuToggle.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('active'));
});

// Fechar menu mobile ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        setMenuOpen(false);
    });
});

// Fechar menu mobile com a tecla Esc
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenuOpen(false);
        mobileMenuToggle.focus();
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

document.documentElement.classList.add('js');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -100px 0px' });

    revealElements.forEach(element => revealObserver.observe(element));
} else {
    revealElements.forEach(element => element.classList.add('active'));
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
let isNavbarScrolled = false;

function updateNavbarState() {
    const shouldBeScrolled = window.scrollY > 50;
    if (shouldBeScrolled !== isNavbarScrolled) {
        isNavbarScrolled = shouldBeScrolled;
        navbar.classList.toggle('scrolled', shouldBeScrolled);
    }
}

window.addEventListener('scroll', updateNavbarState, { passive: true });
updateNavbarState();
