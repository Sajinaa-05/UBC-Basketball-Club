document.addEventListener("DOMContentLoaded", function () {

    const rows = document.querySelectorAll('.profile-row');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, {
      threshold: 0.25
    });
  
    rows.forEach(row => observer.observe(row));
  
  });



  /* Message Upcoming */
  document.addEventListener("DOMContentLoaded", function () {
    const text = document.querySelector(".ready-text");
  
    if (!text) return;
  
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          text.classList.add("show");
        }
      });
    }, { threshold: 0.5 });
  
    observer.observe(text);
  });

  // Underline Players page

document.addEventListener('DOMContentLoaded', () => {
    // Detect if current page is the homepage
    const path = window.location.pathname.split('/').pop() || 'players.html';
    const isHome = ['players.html', '', '/'].includes(path);

    if (isHome) {
        // Find the Home link and add 'active' class
        const homeLink = document.querySelector('.nav-bar a[href="players.html"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    }
});