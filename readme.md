# Lukas Juranek - Portfolio Website

This is an Astro-based portfolio website.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
/
├── public/
│   ├── docs/         # CV
│   ├── img/          # Favicon and logos served as-is
│   └── og.jpg        # Social preview image (1200x630)
├── src/
│   ├── assets/img/   # Images optimized at build time
│   ├── components/   # Astro components
│   │   ├── Navigation.astro
│   │   ├── ProjectCard.astro   # Featured project card
│   │   ├── ProjectList.astro   # Compact "More projects" list
│   │   └── StartupCard.astro
│   ├── data/
│   │   └── projects.ts # All project content: edit this to add/reorder projects
│   ├── layouts/      # Page layouts
│   │   └── BaseLayout.astro
│   └── pages/        # Pages (file-based routing)
│       └── index.astro
├── astro.config.mjs  # Astro configuration
└── tailwind.config.mjs # Tailwind CSS configuration
```

## 🛠️ Technologies

- [Astro](https://astro.build/) - Web framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework