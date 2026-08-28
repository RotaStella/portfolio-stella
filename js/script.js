// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  const isExpanded = navToggle.classList.contains('active');
  navToggle.setAttribute('aria-expanded', isExpanded);
});

// Close mobile menu when clicking a link
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Active link highlighting
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);

// ===== TYPING EFFECT =====
const typingText = document.getElementById('typing-text');
const phrases = [
  'Aspirante Développeuse Logiciel',
  'Étudiante en STN',
  'Passionnée par la technologie',
  'Créative et curieuse'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typingText.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    isDeleting = true;
    typingSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500; // Pause before next phrase
  }

  setTimeout(typeEffect, typingSpeed);
}

// Start typing effect
if (typingText) {
  setTimeout(typeEffect, 1000);
}

// ===== SCROLL ANIMATIONS =====
const fadeElements = document.querySelectorAll('.section');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in', 'visible');
    }
  });
}, observerOptions);

fadeElements.forEach(element => {
  observer.observe(element);
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contact-form');
const formNotice = document.getElementById('form-notice');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic form validation
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  if (!name || !email || !subject || !message) {
    formNotice.textContent = 'Veuillez remplir tous les champs.';
    formNotice.classList.add('show');
    return;
  }

  if (!isValidEmail(email)) {
    formNotice.textContent = 'Veuillez entrer une adresse email valide.';
    formNotice.classList.add('show');
    return;
  }

  // Simulate form submission
  formNotice.textContent = 'Formulaire prêt à être connecté à un service d\'envoi.';
  formNotice.classList.add('show');

  // Reset form
  contactForm.reset();

  // Hide notice after 5 seconds
  setTimeout(() => {
    formNotice.classList.remove('show');
  }, 5000);
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== LANGUAGE BARS ANIMATION =====
const languageBars = document.querySelectorAll('.language-bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.style.width;
      entry.target.style.width = '0%';
      setTimeout(() => {
        entry.target.style.width = width;
      }, 100);
    }
  });
}, { threshold: 0.5 });

languageBars.forEach(bar => {
  barObserver.observe(bar);
});

// ===== PROJECT CARD HOVER EFFECT =====
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const image = card.querySelector('.project-image');
    if (image) {
      image.style.transform = 'scale(1.05)';
    }
  });

  card.addEventListener('mouseleave', () => {
    const image = card.querySelector('.project-image');
    if (image) {
      image.style.transform = 'scale(1)';
    }
  });
});

// ===== INITIAL LOAD ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
  // Add fade-in class to sections
  document.querySelectorAll('.section').forEach((section, index) => {
    section.classList.add('fade-in');
    setTimeout(() => {
      section.classList.add('visible');
    }, index * 100);
  });

  // Add scrolled class if page is already scrolled
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  }
});
