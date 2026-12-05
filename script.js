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

function checkReveal() {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;
    
    revealElements.forEach(element => {
        const revealTop = element.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

document.documentElement.classList.add('js');

// Escutar evento de scroll
window.addEventListener('scroll', checkReveal);
// Checar assim que a página carregar
window.addEventListener('load', checkReveal);
checkReveal();

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(11, 14, 20, 0.9)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(21, 26, 34, 0.7)';
        navbar.style.boxShadow = 'none';
    }
});
