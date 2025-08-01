
// Theme Management
const themeToggle = document.getElementById('themeToggle');
const mobileThemeToggle = document.getElementById('mobileThemeToggle');
const themeIcon = document.getElementById('themeIcon');
const mobileThemeIcon = document.getElementById('mobileThemeIcon');

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcons(savedTheme);

function updateThemeIcons(theme) {
  const icon = theme === 'dark' ? 'fa-sun' : 'fa-moon';
  themeIcon.className = `fas ${icon}`;
  mobileThemeIcon.className = `fas ${icon}`;
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcons(newTheme);
}

themeToggle.addEventListener('click', toggleTheme);
mobileThemeToggle.addEventListener('click', toggleTheme);

// Navigation
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const navLinks = document.querySelectorAll('.nav-link, .sidebar-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  sidebar.classList.toggle('active');
});

// Close sidebar when clicking on links
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    sidebar.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
  if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
    sidebar.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

// Smooth scrolling and active navigation
function updateActiveNavLink() {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// Progress Bar
function updateProgressBar() {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('progressBar').style.width = scrolled + '%';
}

// Scroll Events
window.addEventListener('scroll', () => {
  updateActiveNavLink();
  updateProgressBar();
  
  // Back to top button
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

// Back to top functionality
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Typewriter Effect
const typewriterText = "Full Stack Web Developer";
const typewriterElement = document.getElementById('typewriter');
let typewriterIndex = 0;

function typeWriter() {
  if (typewriterIndex < typewriterText.length) {
    typewriterElement.textContent += typewriterText.charAt(typewriterIndex);
    typewriterIndex++;
    setTimeout(typeWriter, 100);
  }
}

// Start typewriter effect after page load
window.addEventListener('load', () => {
  setTimeout(typeWriter, 2000);
});

// Skill Bar Animation
const skillBars = document.querySelectorAll('.skill-progress');
const skillsSection = document.getElementById('skills');
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;
  
  skillBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = width + '%';
  });
  
  skillsAnimated = true;
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.3,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.id === 'skills') {
        animateSkillBars();
      }
      
      // Fade in animations
      const fadeElements = entry.target.querySelectorAll('.fade-in');
      fadeElements.forEach((element, index) => {
        setTimeout(() => {
          element.classList.add('visible');
        }, index * 200);
      });
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Contact Form
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const submitBtn = contactForm.querySelector('.submit-btn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Show loading state
  submitBtn.classList.add('loading');
  
  // Simulate form submission
  setTimeout(() => {
    submitBtn.classList.remove('loading');
    successMessage.classList.add('show');
    contactForm.reset();
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      successMessage.classList.remove('show');
    }, 3000);
  }, 2000);
});

// Certificate Modal
const certificateModal = document.getElementById('certificateModal');
const certificateFrame = document.getElementById('certificateFrame');
const closeModal = document.getElementById('closeModal');

function viewCertificate(certificateType) {
  // You can customize these URLs based on your actual certificate files
  const certificateUrls = {
    'html-css-js': './HCJ.pdf',
    'angular': './Angular.pdf',
    'backend': './express.pdf',
    'python': './Python_Foundation_Certificate.pdf',
    'data-analytics':'./DataAnalytics_python.pdf',
    'python-nptel':'./The_Joy_Computing_Python.pdf'
    
  };
  
  const url = certificateUrls[certificateType];
  if (url) {
    certificateFrame.src = url;
    certificateModal.style.display = 'block';
  } else {
    alert('Certificate not available. Please add the certificate file to the certificates folder.');
  }
}

closeModal.addEventListener('click', () => {
  certificateModal.style.display = 'none';
  certificateFrame.src = '';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === certificateModal) {
    certificateModal.style.display = 'none';
    certificateFrame.src = '';
  }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNavLink();
  updateProgressBar();
});

// Handle window resize
window.addEventListener('resize', () => {
  // Close sidebar on resize to larger screen
  if (window.innerWidth > 768) {
    sidebar.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

// Smooth scroll for navigation links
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
