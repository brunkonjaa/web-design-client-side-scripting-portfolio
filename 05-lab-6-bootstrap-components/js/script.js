/*
 * Bootstrap Components Demo
 * Bruno Suric
 * 29.10.2025
 * Custom JavaScript
 */

// Wait for DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar Functionality
    
    /**
     * Update active nav link based on scroll position
     * This provides visual feedback about which section user is viewing
     */
    function updateActiveNavLink() {
        // Get all sections with IDs
        const sections = document.querySelectorAll('section, div[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        // Get current scroll position
        let currentSection = '';
        
        // Find which section is currently in viewport
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Check if section is in viewport
            if (scrollY >= (sectionTop - 100)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // Update nav links to show active section
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Add scroll event listener for navbar active state
    window.addEventListener('scroll', updateActiveNavLink);
    
    /**
     * Smooth scroll to section when nav link is clicked
     * Also closes mobile menu after click
     */
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
    
    
    // Carousel Functionality
    
    /**
     * Initialize carousel with custom options
     * Auto-play is enabled with 5 second intervals
     */
    const carousel = document.querySelector('#carouselExample');
    if (carousel) {
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000, // Change slide every 5 seconds
            wrap: true,     // Loop back to first slide after last
            keyboard: true, // Allow keyboard navigation
            pause: 'hover'  // Pause on mouse hover
        });
        
        // Log carousel events for debugging (can be removed in production)
        carousel.addEventListener('slide.bs.carousel', function(event) {
            console.log(`Carousel sliding from slide ${event.from} to ${event.to}`);
        });
    }
    
    
    // Accordion Functionality
    
    /**
     * Add custom behavior to accordion
     * Log accordion events and add animations
     */
    const accordionItems = document.querySelectorAll('.accordion-collapse');
    
    accordionItems.forEach(item => {
        // Event when accordion item is being shown
        item.addEventListener('show.bs.collapse', function() {
            console.log(`Accordion item opening: ${this.id}`);
            
            // Add custom class for additional styling (optional)
            this.parentElement.classList.add('accordion-opening');
        });
        
        // Event when accordion item is fully shown
        item.addEventListener('shown.bs.collapse', function() {
            // Remove opening class
            this.parentElement.classList.remove('accordion-opening');
            
            // Scroll to accordion item smoothly
            this.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
        
        // Event when accordion item is being hidden
        item.addEventListener('hide.bs.collapse', function() {
            console.log(`Accordion item closing: ${this.id}`);
        });
    });
    
    
    // Additional UI Enhancements
    
    /**
     * Add fade-in animation to cards when scrolling into view
     */
    function animateCards() {
        const cards = document.querySelectorAll('.card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        cards.forEach(card => observer.observe(card));
    }
    
    // Initialize card animations
    animateCards();
    
    
    /**
     * Add scroll-to-top functionality (optional)
     * Can be activated by adding a button with id="scrollToTop"
     */
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    
    // Console Welcome Message
    
    console.log('%c Welcome to Lab 6! ', 'background: #667eea; color: white; font-size: 20px; padding: 10px;');
    console.log('%c Bootstrap Components Demo ', 'background: #764ba2; color: white; font-size: 16px; padding: 5px;');
    console.log('Page loaded successfully at ' + new Date().toLocaleTimeString());
    
});

/**
 * Additional utility functions
 */

/**
 * Function to dynamically change carousel interval
 * @param {number} newInterval - New interval in milliseconds
 */
function updateCarouselInterval(newInterval) {
    const carousel = document.querySelector('#carouselExample');
    if (carousel) {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) {
            bsCarousel._config.interval = newInterval;
            console.log(`Carousel interval updated to ${newInterval}ms`);
        }
    }
}

/**
 * Function to pause/play carousel programmatically
 * @param {boolean} shouldPause - True to pause, false to play
 */
function toggleCarousel(shouldPause) {
    const carousel = document.querySelector('#carouselExample');
    if (carousel) {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) {
            if (shouldPause) {
                bsCarousel.pause();
                console.log('Carousel paused');
            } else {
                bsCarousel.cycle();
                console.log('Carousel playing');
            }
        }
    }
}
