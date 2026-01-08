// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const popupModal = document.getElementById('popupModal');
const closePopup = document.querySelector('.close-popup');
const readMoreBtn = document.querySelector('.read-more-btn');
const viewAllBtn = document.querySelector('.view-all-btn');
const newsletterBtn = document.querySelector('.newsletter-form .btn');
const popupBtn = document.querySelector('.popup-btn');

// Variables
let slideIndex = 1;
let slideInterval;

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Update active link
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Slideshow Functions
function showSlides(n) {
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }
    
    // Hide all slides
    slides.forEach(slide => {
        slide.style.display = 'none';
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active-dot');
    });
    
    // Show current slide and activate corresponding dot
    slides[slideIndex - 1].style.display = 'block';
    dots[slideIndex - 1].classList.add('active-dot');
}

function changeSlide(n) {
    showSlides(slideIndex += n);
    resetSlideInterval();
}

function currentSlide(n) {
    showSlides(slideIndex = n);
    resetSlideInterval();
}

function autoSlide() {
    changeSlide(1);
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(autoSlide, 5000);
}

// Initialize slideshow
showSlides(slideIndex);
slideInterval = setInterval(autoSlide, 5000);

// Popup Modal - Show after 3 seconds
setTimeout(() => {
    popupModal.style.display = 'flex';
}, 3000);

// Close popup when clicking X
closePopup.addEventListener('click', () => {
    popupModal.style.display = 'none';
});

// Close popup when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === popupModal) {
        popupModal.style.display = 'none';
    }
});

// Button click handlers
readMoreBtn.addEventListener('click', () => {
    alert('Redirecting to About page with more details...');
    // In a real implementation, this would navigate to a detailed about page
});

viewAllBtn.addEventListener('click', () => {
    alert('Opening all notices in a new page...');
    // In a real implementation, this would open a notices page
});

newsletterBtn.addEventListener('click', () => {
    const emailInput = document.querySelector('.newsletter-form input');
    if (emailInput.value && emailInput.value.includes('@')) {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});

popupBtn.addEventListener('click', () => {
    popupModal.style.display = 'none';
    alert('Redirecting to admissions page...');
    // In a real implementation, this would navigate to admissions page
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Active link highlighting based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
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

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.memory-item, .event-card, .dept-category').forEach(el => {
    observer.observe(el);
});

// Form validation for newsletter (basic)
document.querySelector('.newsletter-form input').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') {
        newsletterBtn.click();
    }
});

// Add animation classes on page load
window.addEventListener('load', () => {
    document.querySelector('.header').classList.add('loaded');
    document.querySelector('.slideshow').classList.add('loaded');
});