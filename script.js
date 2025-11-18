document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menú Móvil
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animación del icono hamburguesa (opcional si quisieras cambiarlo a una X)
        hamburger.classList.toggle('toggle');
    });

    // Cerrar menú al hacer click en un link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Animaciones al hacer Scroll (Intersection Observer)
    const observerOptions = {
        root: null, // viewport
        threshold: 0.1, // se activa cuando el 10% del elemento es visible
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Dejar de observar una vez animado
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.scroll-animate');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // 3. Manejo simple del formulario (Demo)
    const contactForm = document.querySelector('.contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por tu interés! Nos pondremos en contacto contigo pronto para evaluar el proyecto.');
            contactForm.reset();
        });
    }
});