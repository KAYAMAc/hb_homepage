document.addEventListener('DOMContentLoaded', function() {
    // Banner slider functionality
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    
    // Initialize if there are slides
    if (totalSlides > 0) {
        // Auto-advance slides every 5 seconds
        setInterval(nextSlide, 5000);
        
        // Add click events to dots
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                currentSlide = parseInt(this.getAttribute('data-slide'));
                updateSlider();
            });
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }
    
    function updateSlider() {
        // Update slides
        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlide].classList.add('active');
        
        // Update dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }
    
    // Mobile menu toggle (if needed)
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    
    const nav = document.querySelector('nav');
    
    // Only add mobile menu functionality if screen width is below 768px
    if (window.innerWidth < 768) {
        document.querySelector('header').appendChild(menuToggle);
        nav.style.display = 'none';
        
        menuToggle.addEventListener('click', function() {
            if (nav.style.display === 'none') {
                nav.style.display = 'block';
                menuToggle.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                nav.style.display = 'none';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
    
    // Window resize handler
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            nav.style.display = 'block';
            if (document.querySelector('.menu-toggle')) {
                document.querySelector('.menu-toggle').style.display = 'none';
            }
        } else {
            nav.style.display = 'none';
            if (document.querySelector('.menu-toggle')) {
                document.querySelector('.menu-toggle').style.display = 'block';
                document.querySelector('.menu-toggle').innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
}); 