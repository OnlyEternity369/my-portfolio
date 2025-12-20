// Portfolio Infinite Scroll Functionality
(function() {
  'use strict';

  // Project data array with future projects
  const allProjects = [
    {
      title: 'Travel Planning Tool',
      description: 'An innovative application that helps users plan trips, find accommodations, create detailed itineraries, and share travel experiences with friends. Features include real-time flight tracking, hotel recommendations, and collaborative trip planning.',
      technologies: ['Next.js', 'Google Maps API', 'Firebase', 'Tailwind CSS'],
      imageColor: '#4D96FF',
      year: '2027',
      status: 'Coming Soon'
    },
    {
      title: 'Workout Tracking App',
      description: 'A comprehensive mobile application for tracking workouts, nutrition, and fitness goals with personalized recommendations and progress tracking. Features include exercise libraries, meal planning, and social challenges.',
      technologies: ['React Native', 'Firebase', 'Redux', 'HealthKit'],
      imageColor: '#AA96DA',
      year: '2027',
      status: 'Coming Soon'
    }
  ];

  // Configuration
  const config = {
    initialLoad: 1,        // Number of projects to show initially
    loadMore: 1,          // Number of projects to load per scroll
    scrollThreshold: 1000, // Distance from bottom to trigger load (px) - increased for less sensitivity
    loadingDelay: 1000    // Simulated loading delay (ms)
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
    // Wait a bit for page to fully load
    setTimeout(function() {
      state.projectsContainer = document.getElementById('scrollProjectsContainer');
      
      if (!state.projectsContainer) {
        console.warn('Scroll projects container not found. Infinite scroll will not work.');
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
    }, 100);
  });

  // Create loading indicator
  function createLoadingIndicator() {
    const loader = document.createElement('div');
    loader.id = 'scrollProjectsLoader';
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
    endMsg.id = 'scrollProjectsEndMessage';
    endMsg.className = 'projects-end-message';
    endMsg.innerHTML = `
      <p>✨ That's all for now!</p>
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
        }, index * 150);
      });

    }, config.loadingDelay);
  }

  // Create project card HTML
  function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'project-card';
    
    const statusBadge = project.status ? `<span class="coming-soon-badge">${project.status}</span>` : '';
    
    card.innerHTML = `
      <div class="project-image-placeholder" style="background: linear-gradient(135deg, ${project.imageColor} 0%, ${project.imageColor}dd 100%);">
        <span>${project.title}</span>
      </div>
      <div class="project-content">
        ${statusBadge}
        <h2>${project.title}</h2>
        <p class="project-meta">Future Project • ${project.year}</p>
        <p>${project.description}</p>
        <div class="project-tech">
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="#" class="btn ghost" onclick="return false;">Coming Soon</a>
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

