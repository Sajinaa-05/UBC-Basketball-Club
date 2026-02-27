
// Image slider
class ImageSlider {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = document.querySelectorAll('.slide').length;
        this.slideInterval = 2500; // 2.5 seconds
        this.autoSlide = null;

        this.init();
    }

    init() {
        this.bindDots();
        this.startAutoSlide();

        // Pause on hover
        const container = document.querySelector('.slider-container');
        container.addEventListener('mouseenter', () => this.pauseAutoSlide());
        container.addEventListener('mouseleave', () => this.startAutoSlide());
    }

    bindDots() {
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });
    }

    goToSlide(index) {
        if (index === this.currentSlide) return;

        // Update slides
        document.querySelectorAll('.slide').forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });

        // Update dots
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        this.currentSlide = index;
    }

    nextSlide() {
        const next = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(next);
    }

    startAutoSlide() {
        this.pauseAutoSlide(); // Clear any existing
        this.autoSlide = setInterval(() => this.nextSlide(), this.slideInterval);
    }

    pauseAutoSlide() {
        if (this.autoSlide) {
            clearInterval(this.autoSlide);
            this.autoSlide = null;
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new ImageSlider();
});


// Underline Home page

document.addEventListener('DOMContentLoaded', () => {
    // Detect if current page is the homepage
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const isHome = ['index.html', '', '/'].includes(path);

    if (isHome) {
        // Find the Home link and add 'active' class
        const homeLink = document.querySelector('.nav-bar a[href="index.html"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    }
});

//Scroll buttom to top btn
document.addEventListener('DOMContentLoaded', () => {
    const scrollBtn = document.querySelector('.scroll-to-top');

    if (!scrollBtn) {
        console.error("Scroll button not found! Check class name.");
        return;
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});


//Scroll Navigation

document.addEventListener('DOMContentLoaded', () => {
            let lastScrollTop = 0;
            const navbar = document.querySelector('.nav');
            const scrollThreshold = 5; // Minimum scroll amount to trigger change

            window.addEventListener('scroll', () => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

                // Prevent negative scroll values (mobile bounce)
                if (scrollTop < 0) return;

                // Always show navbar at very top
                if (scrollTop < 10) {
                    navbar.classList.remove('nav-hidden');
                    lastScrollTop = scrollTop;
                    return;
                }

                if (Math.abs(lastScrollTop - scrollTop) <= scrollThreshold) return;

                if (scrollTop > lastScrollTop) {
                    // Scrolling Down -> Hide Navbar
                    navbar.classList.add('nav-hidden');
                } else {
                    // Scrolling Up -> Show Navbar
                    navbar.classList.remove('nav-hidden');
                }

                lastScrollTop = scrollTop;
            });
        });

//About section : Number increasing


