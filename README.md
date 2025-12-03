# HTML Portfolio Website

A professional, responsive portfolio website that displays projects with images, titles, and descriptions. Built with vanilla HTML, CSS, and JavaScript.

## Features

- ✨ **Dynamic Project Loading**: Projects are loaded from `data.js` for easy management
- 🎨 **Professional Design**: Colorful but subtle gradient header with modern aesthetics
- 📱 **Responsive Layout**: Different layouts optimized for desktop and mobile
- 🖼️ **Image Support**: Each project displays an image from `/images/<slug>.jpg`
- 🎯 **Clear CTAs**: Obvious click targets with hover effects and visual feedback
- ⚡ **Smooth Animations**: Subtle micro-animations for enhanced user experience
- 🔍 **SEO Optimized**: Proper meta tags and semantic HTML

## Project Structure

```
start-html-portfolio-001/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript for dynamic project rendering
├── data.js             # Project data (import this to add/edit projects)
├── images/             # Project images folder
│   ├── project-one.jpg
│   ├── project-two.jpg
│   └── ...
└── README.md           # This file
```

## Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser.

### Option 2: Use a Local Server (Recommended)
For better ES6 module support, use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Adding/Editing Projects

Edit the `data.js` file to add or modify projects:

```javascript
export const projects = [
  {
    slug: "my-project",           // Used for image filename and URL
    title: "My Project Title",    // Displayed as the project name
    description: "A brief description of what this project does."
  },
  // Add more projects here...
];
```

### Adding Project Images

1. Add your project image to the `images/` folder
2. Name it `<slug>.jpg` (e.g., `my-project.jpg`)
3. Recommended image size: 800x533px (3:2 aspect ratio)

If an image is missing, a placeholder will be displayed automatically.

## Customization

### Colors
Edit the CSS variables in `styles.css` to change the color scheme:

```css
:root {
  --color-primary: hsl(220, 90%, 56%);      /* Main blue */
  --color-secondary: hsl(280, 70%, 60%);    /* Purple accent */
  --color-accent: hsl(340, 82%, 62%);       /* Pink accent */
  /* ... more variables */
}
```

### Click Behavior
By default, clicking a project shows an alert. To change this behavior, edit the `handleProjectClick()` function in `script.js`:

```javascript
function handleProjectClick(project) {
  // Navigate to project page
  window.location.href = `/projects/${project.slug}`;
  
  // Or open in new tab
  // window.open(`/projects/${project.slug}`, '_blank');
}
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design Features

### Desktop View
- Multi-column grid layout (auto-fills based on screen width)
- Hover effects with card elevation
- Smooth transitions and animations

### Mobile View
- Single column layout for easy scrolling
- Touch-friendly click targets
- Optimized spacing and typography

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+)**: Modules, template literals, arrow functions
- **Google Fonts**: Inter font family

## License

Free to use for personal and commercial projects.
