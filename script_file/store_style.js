//Underline join club page
document.addEventListener('DOMContentLoaded', () => {
    // Detect if current page is the homepage
    const path = window.location.pathname.split('/').pop() || 'store.html';
    const isHome = ['store.html', '', '/'].includes(path);

    if (isHome) {
        // Find the Home link and add 'active' class
        const homeLink = document.querySelector('.nav-bar a[href="store.html"]');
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



// Store Page JavaScript
document.addEventListener('DOMContentLoaded', () => {

    // --- Category Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 2. Add active class to clicked button
            button.classList.add('active');

            // 3. Get filter value
            const filterValue = button.getAttribute('data-filter');

            // 4. Update products
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === category) {
                    // Show product
                    card.classList.remove('hidden');
                    // Add animation class (restart animation)
                    card.style.animation = 'none';
                    card.offsetHeight; /* trigger reflow */
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    // Hide product
                    card.classList.add('hidden');
                }
            });
        });
    });

    // --- Hover Animations (JavaScript enhanced, though CSS handles most) ---
    // Optional: Add listeners if complex JS animation needed, otherwise CSS transition is fine.
    // CSS in store_page.css handles the hover scale/shadow.

    // --- Simple "Add to Cart" Feedback ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Visual feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-check"></i> Added';
            this.style.backgroundColor = '#28a745'; // Green

            // Increment cart
            count++;
            if (cartCount) cartCount.textContent = count;

            // Reset button after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = ''; // Revert to CSS default
            }, 2000);
        });
    });

});


//Scroll Nav bar when scroll down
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


// Underline Home page

document.addEventListener('DOMContentLoaded', () => {
    // Detect if current page is the homepage
    const path = window.location.pathname.split('/').pop() || 'store.html';
    const isHome = ['store.html', '', '/'].includes(path);

    if (isHome) {
        // Find the Home link and add 'active' class
        const homeLink = document.querySelector('.rignt-nav button a[href="store.html"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    }
});