// Page Loader
window.addEventListener('load', function() {
  const loaderOverlay = document.getElementById('loaderOverlay');
  if (loaderOverlay) {
    // Add a small delay for smooth transition
    setTimeout(function() {
      loaderOverlay.classList.add('hidden');
      // Remove from DOM after animation completes
      setTimeout(function() {
        loaderOverlay.style.display = 'none';
      }, 500);
    }, 300);
  }
});

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('header.nav nav');
  
  if (navToggle && nav) {
    navToggle.addEventListener('click', function() {
      nav.classList.toggle('open');
      // Update aria-expanded for accessibility
      const isOpen = nav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when clicking on a link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
          nav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
      if (window.innerWidth <= 768) {
        const isClickInsideNav = nav.contains(event.target);
        const isClickOnToggle = navToggle.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnToggle && nav.classList.contains('open')) {
          nav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#!') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Fade-in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with fade-in class
  document.querySelectorAll('.card, .stack-item, .project-card, .section').forEach(el => {
    observer.observe(el);
  });

  // Back to top button
  const backToTopButton = document.getElementById('backToTop');
  if (backToTopButton) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
      } else {
        backToTopButton.classList.remove('visible');
      }
    });

    backToTopButton.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Active navigation link highlighting
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('header.nav nav a');
  
  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (linkPath === currentPath || (currentPath === '/' && linkPath.includes('index.html'))) {
      link.style.color = '#1a1a1a';
      link.style.fontWeight = '600';
    }
  });

  // Resume Registration Form Handler
  const resumeForm = document.getElementById('resumeForm');
  const resumeFormContainer = document.getElementById('resumeFormContainer');
  const resumeContent = document.getElementById('resumeContent');
  const showResumeLink = document.getElementById('showResumeLink');

  // Check if user has already registered (stored in localStorage)
  if (localStorage.getItem('resumeAccessGranted') === 'true') {
    if (resumeFormContainer) resumeFormContainer.style.display = 'none';
    if (resumeContent) resumeContent.style.display = 'block';
  }

  if (resumeForm) {
    resumeForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const formData = new FormData(resumeForm);
      const name = resumeForm.querySelector('input[type="text"]').value;
      const email = resumeForm.querySelector('input[type="email"]').value;
      const company = resumeForm.querySelectorAll('input[type="text"]')[1].value;
      
      // Store registration in localStorage
      localStorage.setItem('resumeAccessGranted', 'true');
      localStorage.setItem('resumeUserName', name);
      localStorage.setItem('resumeUserEmail', email);
      localStorage.setItem('resumeUserCompany', company);
      
      // Hide form and show resume
      if (resumeFormContainer) {
        resumeFormContainer.style.transition = 'opacity 0.3s ease';
        resumeFormContainer.style.opacity = '0';
        setTimeout(function() {
          resumeFormContainer.style.display = 'none';
          if (resumeContent) {
            resumeContent.style.display = 'block';
            resumeContent.style.opacity = '0';
            setTimeout(function() {
              resumeContent.style.transition = 'opacity 0.5s ease';
              resumeContent.style.opacity = '1';
            }, 50);
          }
        }, 300);
      }
    });
  }

  // Show resume link handler
  if (showResumeLink) {
    showResumeLink.addEventListener('click', function(e) {
      e.preventDefault();
      if (localStorage.getItem('resumeAccessGranted') === 'true') {
        if (resumeFormContainer) resumeFormContainer.style.display = 'none';
        if (resumeContent) resumeContent.style.display = 'block';
      }
    });
  }

  // Download resume button handler
  const downloadResumeBtn = document.getElementById('downloadResumeBtn');
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', function(e) {
      // Check if user has registered
      if (localStorage.getItem('resumeAccessGranted') !== 'true') {
        e.preventDefault();
        alert('Please register first to download the resume.');
        return;
      }
      // The download will proceed automatically via the href attribute
      // No need to prevent default - let the browser handle the download
    });
  }
});

