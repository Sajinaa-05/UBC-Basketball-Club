
/* counter */
document.addEventListener("DOMContentLoaded", () => {

  const counters = document.querySelectorAll(".counter");
  const statsSection = document.querySelector(".stats-section");
  const speed = 200;
  let animating = false;

  const startCounters = () => {
    if (animating) return; // prevent re-trigger while hovering
    animating = true;

    counters.forEach(counter => {
      const target = Number(counter.dataset.target);
      counter.innerText = "0+";

      const updateCount = () => {
        const count = Number(counter.innerText.replace("+", ""));
        const increment = Math.ceil(target / speed);

        if (count < target) {
          counter.innerText = (count + increment) + "+";
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target + "+";
        }
      };

      updateCount();
    });
  };

/* Number Increase */
  const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".left");
const next = document.querySelector(".right");

let index = 0;

next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  slider.style.transform = `translateX(-${index * 100}%)`;
});

prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  slider.style.transform = `translateX(-${index * 100}%)`;
});

/* Pathway */
const steps = document.querySelectorAll(".pathway-step");

function revealSteps() {
  steps.forEach(step => {
    const top = step.getBoundingClientRect().top;
    const trigger = window.innerHeight - 120;

    if (top < trigger) {
      step.classList.add("show");
    }
  });
}

/* Testimonials */
const toggle = document.querySelector(".review-toggle");
const content = document.querySelector(".review-content");

toggle.addEventListener("mouseenter", () => {
  content.classList.add("show");
});


window.addEventListener("scroll", revealSteps);
revealSteps();
window.addEventListener("scroll", revealSteps);
  const restoreOriginal = () => {
    animating = false;
    counters.forEach(counter => {
      counter.innerText = counter.dataset.target + "+";
    });
  };

  statsSection.addEventListener("mouseenter", startCounters);
  statsSection.addEventListener("mouseleave", restoreOriginal);

});

/* Click Me */
document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector(".testimonials");
  const popup = document.getElementById("touchPopup");

  if (!section || !popup) return;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      popup.style.display = "inline-block";
    }
  });

  observer.observe(section);

  popup.onclick = () => popup.style.display = "none";
});





document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".accordion-header");

  headers.forEach(header => {
    header.addEventListener("click", () => {
      const body = header.nextElementSibling;
      const icon = header.querySelector(".icon");

      // Close all others (optional – comment out if not needed)
      document.querySelectorAll(".accordion-body").forEach(b => {
        if (b !== body) {
          b.style.maxHeight = null;
          b.previousElementSibling.querySelector(".icon").textContent = "+";
        }
      });

      // Toggle current
      if (body.style.maxHeight) {
        body.style.maxHeight = null;
        icon.textContent = "+";
      } else {
        body.style.maxHeight = body.scrollHeight + "px";
        icon.textContent = "–";
      }
    });
  });
});


// Underline About us page

document.addEventListener('DOMContentLoaded', () => {
    // Detect if current page is the homepage
    const path = window.location.pathname.split('/').pop() || 'about.html';
    const isHome = ['about.html', '', '/'].includes(path);

    if (isHome) {
        // Find the Home link and add 'active' class
        const homeLink = document.querySelector('.nav-bar a[href="about.html"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    }
});

//Scroll Navigation



