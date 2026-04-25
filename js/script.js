// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
  if (html.getAttribute('data-theme') === 'dark') {
    html.setAttribute('data-theme', 'light');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    html.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
});

// Sample Projects
const projects = [
  {
    title: "E-Commerce Platform",
    description: "Modern online store built with Next.js and Stripe payment integration.",
    tags: ["Next.js", "Tailwind", "Stripe"],
    image: "https://picsum.photos/id/20/600/400"
  },
  {
    title: "Task Management App",
    description: "Beautiful and intuitive todo application with drag & drop functionality.",
    tags: ["React", "TypeScript", "Firebase"],
    image: "https://picsum.photos/id/201/600/400"
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather application with beautiful animations and forecasts.",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    image: "https://picsum.photos/id/251/600/400"
  }
];

// Render Projects
function renderProjects() {
  const container = document.getElementById('projects-grid');
  container.innerHTML = '';

  projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <img src="${project.image}" alt="${project.title}">
      <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Contact Form Submission (Demo)
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been received. (This is a demo)");
  this.reset();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
});