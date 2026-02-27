const form = document.getElementById('joinForm');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Reset errors
    document.querySelectorAll('.error').forEach(el => el.style.display = 'none');

    let valid = true;

    // Name
    if (!form.name.value.trim()) {
        document.getElementById('nameError').style.display = 'block';
        valid = false;
    }

    // Email
    const email = form.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        document.getElementById('emailError').style.display = 'block';
        valid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Invalid email format';
        document.getElementById('emailError').style.display = 'block';
        valid = false;
    }

    // Phone
    if (!form.phone.value.trim()) {
        document.getElementById('phoneError').style.display = 'block';
        valid = false;
    }

    // Year/Department
    if (!form.yearDept.value) {
        document.getElementById('yearDeptError').style.display = 'block';
        valid = false;
    }

    if (valid) {
        alert("Thank you for joining UBC!\nWe will contact you soon.");
        form.reset();
    }
});

//Underline join club page
document.addEventListener('DOMContentLoaded', () => {
    // Detect if current page is the homepage
    const path = window.location.pathname.split('/').pop() || 'join_club.html';
    const isHome = ['join_club.html', '', '/'].includes(path);

    if (isHome) {
        // Find the Home link and add 'active' class
        const homeLink = document.querySelector('.nav-bar a[href="join_club.html"]');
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




const hamburger = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Optional: toggle hamburger icon to X
    hamburger.querySelector('i').classList.toggle('fa-bars');
    hamburger.querySelector('i').classList.toggle('fa-times');
});

// Optional: close menu when clicking a link (good UX)
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.querySelector('i').classList.add('fa-bars');
        hamburger.querySelector('i').classList.remove('fa-times');
    });
});
    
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

