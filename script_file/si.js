/*const hamburger = document.getElementById('hamburger-btn');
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
        });*/



// Toggle Password Visibility
        document.querySelectorAll('.toggle-password').forEach(icon => {
            icon.addEventListener('click', function () {
                const input = this.previousElementSibling.previousElementSibling; // input is before label
                // No, structure is input, label, icon. input is previous sibling of label, icon is next sibling of label?
                // Structure: input, label, icon.
                // this.previousElementSibling is label.
                // this.previousElementSibling.previousElementSibling is input.
                const inputField = this.parentNode.querySelector('input');
                if (inputField.type === "password") {
                    inputField.type = "text";
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    inputField.type = "password";
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            });
        });



//Underline sign in page
const signInLink = document.getElementById('signin');
        signInLink.classList.add('active');
        document.addEventListener('DOMContentLoaded', () => {
            const currentPage = window.location.pathname.split('/').pop();

            document.querySelectorAll('.nav a').forEach(link => {
                if (link.getAttribute('href') === currentPage) {
                    link.classList.add('active');
                }
            });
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