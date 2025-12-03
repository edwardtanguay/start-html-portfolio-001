import { projects } from './data.js';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
});

/**
 * Renders all projects to the DOM
 */
function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  
  if (!projectsGrid) {
    console.error('Projects grid element not found');
    return;
  }
  
  // Clear existing content
  projectsGrid.innerHTML = '';
  
  // Check if we have projects
  if (!projects || projects.length === 0) {
    projectsGrid.innerHTML = '<p class="loading">No projects available</p>';
    return;
  }
  
  // Create and append project cards
  projects.forEach(project => {
    const card = createProjectCard(project);
    projectsGrid.appendChild(card);
  });
}

/**
 * Creates a project card element
 * @param {Object} project - Project data object
 * @returns {HTMLElement} Project card element
 */
function createProjectCard(project) {
  const { slug, title, description } = project;
  
  // Create card container
  const card = document.createElement('a');
  card.className = 'project-card';
  card.href = `#${slug}`;
  card.setAttribute('aria-label', `View ${title} project`);
  
  // Add click handler
  card.addEventListener('click', (e) => {
    e.preventDefault();
    handleProjectClick(project);
  });
  
  // Create image wrapper
  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'project-image-wrapper';
  
  // Create image element
  const image = document.createElement('img');
  image.className = 'project-image';
  image.src = `/images/${slug}.jpg`;
  image.alt = title;
  image.loading = 'lazy';
  
  // Handle image load error
  image.addEventListener('error', () => {
    handleImageError(image, slug);
  });
  
  imageWrapper.appendChild(image);
  
  // Create content container
  const content = document.createElement('div');
  content.className = 'project-content';
  
  // Create title with icon
  const titleElement = document.createElement('h3');
  titleElement.className = 'project-title';
  titleElement.innerHTML = `
    <svg class="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
    </svg>
    ${escapeHtml(title)}
  `;
  
  // Create description
  const descriptionElement = document.createElement('p');
  descriptionElement.className = 'project-description';
  descriptionElement.textContent = description;
  
  // Create link indicator
  const linkElement = document.createElement('span');
  linkElement.className = 'project-link';
  linkElement.innerHTML = `
    View Project
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  `;
  
  // Assemble the card
  content.appendChild(titleElement);
  content.appendChild(descriptionElement);
  content.appendChild(linkElement);
  
  card.appendChild(imageWrapper);
  card.appendChild(content);
  
  return card;
}

/**
 * Handles project card click
 * @param {Object} project - Project data object
 */
function handleProjectClick(project) {
  console.log('Project clicked:', project);
  
  // In a real application, this would navigate to the project page
  // For now, we'll just show an alert
  alert(`Opening project: ${project.title}\n\nIn a real application, this would navigate to the project page.`);
  
  // You could also do:
  // window.location.href = `/projects/${project.slug}`;
  // or open in a new tab:
  // window.open(`/projects/${project.slug}`, '_blank');
}

/**
 * Handles image loading errors by showing a placeholder
 * @param {HTMLImageElement} img - Image element
 * @param {string} slug - Project slug
 */
function handleImageError(img, slug) {
  // Create a placeholder SVG
  const placeholderSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter, sans-serif' font-size='18' fill='%239ca3af'%3E${slug}%3C/text%3E%3C/svg%3E`;
  
  img.src = placeholderSvg;
  img.alt = `Placeholder for ${slug}`;
}

/**
 * Escapes HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
