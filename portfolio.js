// Portfolio Infinite Scroll Functionality
(function() {
  'use strict';

  // Project data array - empty since all real projects are already displayed on the page
  const allProjects = [];

  // Configuration
  const config = {
    initialLoad: 3,        // Number of projects to show initially
    loadMore: 2,          // Number of projects to load per scroll
    scrollThreshold: 200, // Distance from bottom to trigger load (px)
    loadingDelay: 800     // Simulated loading delay (ms)
  };

  // State management
  let state = {
    currentIndex: 0,
    isLoading: false,
    allLoaded: false,
    projectsContainer: null,
    loadingIndicator: null,
    endMessage: null
  };

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    state.projectsContainer = document.getElementById('projectsContainer');
    
    if (!state.projectsContainer) {
      console.warn('Projects container not found. Infinite scroll will not work.');
      return;
    }

    // Create loading indicator
    createLoadingIndicator();
    
    // Create end message
    createEndMessage();
    
    // Load initial projects
    loadProjects(config.initialLoad);
    
    // Set up scroll listener
    setupScrollListener();
  });

  // Create loading indicator
  function createLoadingIndicator() {
    const loader = document.createElement('div');
    loader.id = 'projectsLoader';
    loader.className = 'projects-loader';
    loader.innerHTML = `
      <div class="loader-spinner"></div>
      <p>Loading more projects...</p>
    `;
    loader.style.display = 'none';
    state.projectsContainer.parentElement.appendChild(loader);
    state.loadingIndicator = loader;
  }

  // Create end message
  function createEndMessage() {
    const endMsg = document.createElement('div');
    endMsg.id = 'projectsEndMessage';
    endMsg.className = 'projects-end-message';
    endMsg.innerHTML = `
      <p>✨ You've reached the end!</p>
      <p class="end-subtitle">Thanks for exploring my projects.</p>
    `;
    endMsg.style.display = 'none';
    state.projectsContainer.parentElement.appendChild(endMsg);
    state.endMessage = endMsg;
  }

  // Load projects
  function loadProjects(count) {
    if (state.isLoading || state.allLoaded) return;

    state.isLoading = true;
    
    // Show loading indicator
    if (state.loadingIndicator) {
      state.loadingIndicator.style.display = 'flex';
    }

    // Simulate API delay
    setTimeout(function() {
      const projectsToLoad = allProjects.slice(state.currentIndex, state.currentIndex + count);
      
      if (projectsToLoad.length === 0) {
        state.allLoaded = true;
        state.isLoading = false;
        
        if (state.loadingIndicator) {
          state.loadingIndicator.style.display = 'none';
        }
        
        if (state.endMessage) {
          state.endMessage.style.display = 'block';
        }
        
        return;
      }

      // Generate and append project cards
      projectsToLoad.forEach(function(project) {
        const card = createProjectCard(project);
        state.projectsContainer.appendChild(card);
      });

      // Update state
      state.currentIndex += projectsToLoad.length;
      state.isLoading = false;

      // Hide loading indicator
      if (state.loadingIndicator) {
        state.loadingIndicator.style.display = 'none';
      }

      // Check if all projects are loaded
      if (state.currentIndex >= allProjects.length) {
        state.allLoaded = true;
        if (state.endMessage) {
          state.endMessage.style.display = 'block';
        }
      }

      // Trigger fade-in animation for new cards
      const newCards = state.projectsContainer.querySelectorAll('.project-card:not(.fade-in)');
      newCards.forEach(function(card, index) {
        setTimeout(function() {
          card.classList.add('fade-in');
        }, index * 100);
      });

    }, config.loadingDelay);
  }

  // Create project card HTML
  function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'project-card';
    
    card.innerHTML = `
      <div class="project-image-placeholder" style="background: linear-gradient(135deg, ${project.imageColor} 0%, ${project.imageColor}dd 100%);">
        <span>${project.title}</span>
      </div>
      <div class="project-content">
        <h2>${project.title}</h2>
        <p class="project-meta">Concept Project • ${project.year}</p>
        <p>${project.description}</p>
        <div class="project-tech">
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="#" class="btn ghost" onclick="return false;">View Details</a>
        </div>
      </div>
    `;
    
    return card;
  }

  // Setup scroll listener
  function setupScrollListener() {
    let ticking = false;

    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(function() {
          checkScrollPosition();
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // Check scroll position and load more if needed
  function checkScrollPosition() {
    if (state.isLoading || state.allLoaded) return;

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Check if user is near bottom
    if (scrollTop + windowHeight >= documentHeight - config.scrollThreshold) {
      loadProjects(config.loadMore);
    }
  }
})();

