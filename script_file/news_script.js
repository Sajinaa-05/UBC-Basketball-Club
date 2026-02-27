document.addEventListener('DOMContentLoaded', () => {
        // Detect if current page is the Nwes page
        const path = window.location.pathname.split('/').pop() || 'news.html';
        const isHome = ['news.html', '', '/'].includes(path);

        if (isHome) {
            // Find the Home link and add 'active' class
            const homeLink = document.querySelector('.nav-bar a[href="news.html"]');
            if (homeLink) {
                homeLink.classList.add('active');
            }
        }
    });
//bottom to top button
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