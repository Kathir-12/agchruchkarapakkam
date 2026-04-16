// Navigation Toggle
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

// Close mobile menu when a link is clicked
const closeNav = () => {
    const nav = document.querySelector('.nav-links');
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelectorAll('.nav-links li');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                navLinks.forEach(link => link.style.animation = '');
            }
        });
    });
}

// Smooth scrolling for navigation links
const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// Initialize AOS (Animate on Scroll)
const initAOS = () => {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}

// Form submission handler (AJAX via Formspree)
const handleFormSubmit = () => {
    const form = document.querySelector('.prayer-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const status = document.createElement('p');
            status.style.marginTop = '15px';
            status.style.fontWeight = 'bold';
            
            const data = new FormData(form);
            const button = form.querySelector('button');
            const originalBtnText = button.textContent;
            
            try {
                button.disabled = true;
                button.textContent = 'Sending...';
                
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    alert('Thank you for your prayer request. We have received it and will be praying for you!');
                    form.reset();
                } else {
                    const result = await response.json();
                    if (Object.hasOwn(result, 'errors')) {
                        alert(result["errors"].map(error => error["message"]).join(", "));
                    } else {
                        alert('Oops! There was a problem submitting your request. Please try again later.');
                    }
                }
            } catch (error) {
                alert('Oops! There was a problem submitting your request. Please check your connection and try again.');
            } finally {
                button.disabled = false;
                button.textContent = originalBtnText;
            }
        });
    }
}

// Run all functions
const app = () => {
    navSlide();
    closeNav();
    smoothScroll();
    initAOS();
    handleFormSubmit();
}

app();
