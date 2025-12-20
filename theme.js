// Dark Mode Toggle Functionality
(function() {
  'use strict';

  // Theme state
  let isDarkMode = false;

  // Initialize theme immediately (before DOM ready for instant theme application)
  (function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      isDarkMode = true;
      document.documentElement.classList.add('dark-mode');
      if (document.body) {
        document.body.classList.add('dark-mode');
      }
    }
  })();

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    // Ensure theme is applied
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.documentElement.classList.add('dark-mode');
    }

    // Create toggle immediately, then update icon after Font Awesome loads
    createThemeToggle();
    
    // Wait a bit for Font Awesome to load, then update icon
    setTimeout(function() {
      updateThemeIcon();
    }, 100);
    
    // Also retry icon update after a longer delay in case Font Awesome loads slowly
    setTimeout(function() {
      updateThemeIcon();
    }, 500);
  });

  // Create theme toggle button
  function createThemeToggle() {
    // Check if button already exists
    if (document.getElementById('themeToggle')) {
      return;
    }

    const header = document.querySelector('header.nav');
    const logo = document.querySelector('header.nav .logo');
    
    if (!header || !logo) {
      // Retry after a short delay if header/logo isn't ready
      setTimeout(createThemeToggle, 200);
      return;
    }

    const toggleButton = document.createElement('button');
    toggleButton.id = 'themeToggle';
    toggleButton.className = 'theme-toggle';
    toggleButton.setAttribute('aria-label', 'Toggle dark mode');
    toggleButton.setAttribute('type', 'button');
    
    // Use SVG icons as fallback if Font Awesome isn't loaded
    const moonIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    const sunIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    
    // Try Font Awesome first, fallback to SVG
    if (document.querySelector('link[href*="font-awesome"]') || window.FontAwesome) {
      toggleButton.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    } else {
      toggleButton.innerHTML = isDarkMode ? sunIcon : moonIcon;
    }
    
    // Insert the button right after the logo
    logo.parentNode.insertBefore(toggleButton, logo.nextSibling);

    // Add click event listener
    toggleButton.addEventListener('click', function(e) {
      createRipple(e, toggleButton);
      toggleTheme(e, toggleButton);
    });
  }

  // Create ripple effect
  function createRipple(event, button) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(function() {
      ripple.remove();
    }, 600);
  }

  // Create page transition overlay
  function createPageTransition(event, isDark) {
    // Remove any existing overlay
    const existingOverlay = document.querySelector('.theme-transition-overlay');
    if (existingOverlay) {
      existingOverlay.remove();
    }
    
    const overlay = document.createElement('div');
    overlay.className = 'theme-transition-overlay';
    overlay.classList.add(isDark ? 'light-to-dark' : 'dark-to-light');
    
    // Get button position for radial gradient center
    const button = document.getElementById('themeToggle');
    if (button) {
      const rect = button.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      overlay.style.setProperty('--transition-x', x + 'px');
      overlay.style.setProperty('--transition-y', y + 'px');
    }
    
    document.body.appendChild(overlay);
    
    // Remove overlay after animation
    setTimeout(function() {
      overlay.remove();
    }, 500);
  }

  // Toggle theme
  function toggleTheme(event, button) {
    const wasDarkMode = isDarkMode;
    isDarkMode = !isDarkMode;
    
    // Create page transition overlay
    createPageTransition(event, isDarkMode);
    
    // Delay theme change to sync with overlay animation
    setTimeout(function() {
      // Toggle dark-mode class on body and html
      if (isDarkMode) {
        document.body.classList.add('dark-mode');
        document.documentElement.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
        document.documentElement.classList.remove('dark-mode');
      }
      
      // Save preference to localStorage
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
      
      // Update button icon
      updateThemeIcon();
    }, 250); // Halfway through the 500ms overlay animation
  }

  // Update theme toggle button icon
  function updateThemeIcon() {
    const toggleButton = document.getElementById('themeToggle');
    if (!toggleButton) return;

    const sunIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    const moonIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

    if (isDarkMode) {
      if (document.querySelector('link[href*="font-awesome"]') || window.FontAwesome) {
        toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
      } else {
        toggleButton.innerHTML = sunIcon;
      }
      toggleButton.setAttribute('aria-label', 'Switch to light mode');
    } else {
      if (document.querySelector('link[href*="font-awesome"]') || window.FontAwesome) {
        toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
      } else {
        toggleButton.innerHTML = moonIcon;
      }
      toggleButton.setAttribute('aria-label', 'Switch to dark mode');
    }
  }
})();
