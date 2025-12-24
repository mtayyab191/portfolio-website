# 🌟 Portfolio Website

A modern, responsive portfolio website built with React and Vite, featuring dark/light theme toggle, multi-page routing, and premium UI/UX design. Perfect for showcasing web development services and projects.

![Portfolio Website](https://img.shields.io/badge/React-18.3.1-blue?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?style=flat&logo=vite)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Technologies Used](#-technologies-used)
- [Installation](#-installation)
- [Usage](#-usage)
- [Folder Structure](#-folder-structure)
- [Pages](#-pages)
- [Components](#-components)
- [Deployment](#-deployment)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## ✨ Features

### Core Features
- 🎨 **Dark/Light Theme Toggle** - Seamless theme switching with localStorage persistence
- 🌐 **Multi-Page Routing** - React Router v6 for smooth navigation
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds
- 🎭 **Modern UI/UX** - Glassmorphic effects, smooth animations, and premium design

### Design Features
- 💎 Glassmorphic navbar with backdrop blur
- ✨ Particle background animation
- 🎯 Smooth scroll animations
- 🔄 Staggered grid animations
- 💫 Interactive hover effects
- 🎨 Gradient text and buttons
- 📊 Custom scrollbar styling

### Pages
- 🏠 **Home** - Hero section, About, Services, Portfolio showcase
- 🔄 **Process** - 5-step workflow visualization with timeline
- 💰 **Packages** - 3 pricing tiers with USD/PKR currency toggle
- 💬 **Testimonials** - Client reviews and ratings
- 📧 **Contact** - Contact form with social links

### Additional Features
- 💬 WhatsApp floating button
- 🎯 SEO optimized
- ♿ Accessible (WCAG compliant)
- 🔍 Focus states for keyboard navigation
- 🎨 Custom text selection styling

---

## 🚀 Demo

**Live Demo:** [Coming Soon]

**Repository:** [https://github.com/mtayyab191/portfolio-website](https://github.com/mtayyab191/portfolio-website)

---

## 🛠️ Technologies Used

### Frontend
- **React** (18.3.1) - JavaScript library for building user interfaces
- **React Router DOM** (6.x) - Declarative routing for React
- **Vite** (6.0.3) - Next-generation frontend tooling

### Styling
- **CSS3** - Custom CSS with CSS Variables for theming
- **Glassmorphism** - Modern UI design trend
- **CSS Animations** - Smooth transitions and effects

### Development Tools
- **ESLint** - Code linting and quality
- **Git** - Version control
- **npm** - Package management

### Browser APIs
- **Intersection Observer** - Scroll-triggered animations
- **localStorage** - Theme persistence
- **Canvas API** - Particle background

---

## 📦 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git**

### Steps

1. **Clone the repository:**
```bash
git clone https://github.com/mtayyab191/portfolio-website.git
cd portfolio-website
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Open in browser:**
```
http://localhost:5173
```

---

## 🎮 Usage

### Development

**Start development server:**
```bash
npm run dev
```
- Runs on `http://localhost:5173`
- Hot Module Replacement (HMR) enabled
- Fast refresh on file changes

**Build for production:**
```bash
npm run build
```
- Creates optimized production build in `/dist`
- Minified and optimized assets
- Ready for deployment

**Preview production build:**
```bash
npm run preview
```
- Preview the production build locally
- Runs on `http://localhost:4173`

**Lint code:**
```bash
npm run lint
```
- Checks code quality with ESLint
- Reports errors and warnings

---

## 📁 Folder Structure

```
portfolio-website/
├── public/                 # Static assets
│   └── vite.svg           # Vite logo
├── src/
│   ├── components/        # Reusable components
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Packages.jsx
│   │   ├── Packages.css
│   │   ├── ParticleBackground.jsx
│   │   ├── ParticleBackground.css
│   │   ├── Portfolio.jsx
│   │   ├── Portfolio.css
│   │   ├── Process.jsx
│   │   ├── Process.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── Testimonials.jsx
│   │   ├── Testimonials.css
│   │   ├── ThemeToggle.jsx
│   │   ├── ThemeToggle.css
│   │   ├── WhatsAppButton.jsx
│   │   └── WhatsAppButton.css
│   ├── context/           # React Context
│   │   └── ThemeContext.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── ProcessPage.jsx
│   │   ├── PackagesPage.jsx
│   │   ├── TestimonialsPage.jsx
│   │   └── ContactPage.jsx
│   ├── App.jsx            # Main App component
│   ├── App.css            # App styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── .gitignore             # Git ignore file
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── package-lock.json      # Dependency lock file
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

---

## 📄 Pages

### 1. Home (`/`)
**Sections:**
- **Hero** - Eye-catching introduction with CTA buttons
- **About** - Professional background and expertise
- **Services** - Web development services offered
- **Portfolio** - Project showcase with filtering

### 2. Process (`/process`)
**Features:**
- 5-step development workflow
- Interactive timeline visualization
- Tech stack badges
- Deliverables for each phase

### 3. Packages (`/packages`)
**Features:**
- 3 pricing tiers (Basic, Professional, Enterprise)
- Currency toggle (USD/PKR)
- "Most Popular" badge
- Feature comparison

### 4. Testimonials (`/testimonials`)
**Features:**
- Client reviews
- Star ratings
- Client information

### 5. Contact (`/contact`)
**Features:**
- Contact form
- Email and phone details
- Social media links
- Location information

---

## 🧩 Components

### Core Components

**Navbar**
- Fixed position with glassmorphic effect
- Responsive mobile menu
- Theme toggle integration
- Active page indicator

**Footer**
- Quick links
- Social media icons
- Copyright information
- Newsletter signup (optional)

**ThemeToggle**
- Sun/Moon icon toggle
- Smooth theme transitions
- localStorage persistence

**ParticleBackground**
- Animated network background
- Canvas-based rendering
- Performance optimized

**WhatsAppButton**
- Floating action button
- Direct WhatsApp link
- Pulse animation

---

## 🌐 Deployment

### Deploy to Netlify

1. **Connect GitHub repository:**
   - Go to [Netlify](https://www.netlify.com/)
   - Click "New site from Git"
   - Select your repository

2. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Deploy:**
   - Click "Deploy site"
   - Get your live URL

### Deploy to Vercel

1. **Import project:**
   - Go to [Vercel](https://vercel.com/)
   - Click "Import Project"
   - Select your repository

2. **Configure:**
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

3. **Deploy:**
   - Click "Deploy"
   - Get your live URL

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

---

## 📸 Screenshots

### Dark Mode
![Homepage Dark Mode](./screenshots/homepage-dark.png)
*Modern dark theme with glassmorphic navbar*

### Light Mode
![Homepage Light Mode](./screenshots/homepage-light.png)
*Clean light theme with excellent readability*

### Mobile View
![Mobile Menu](./screenshots/mobile-menu.png)
*Responsive mobile navigation*

### Packages Page
![Pricing Packages](./screenshots/packages.png)
*Professional pricing tiers with currency toggle*

### Process Page
![Development Process](./screenshots/process.png)
*Interactive workflow visualization*

---

## 🎨 Customization

### Change Theme Colors

Edit `src/index.css`:

```css
:root {
  --color-primary: #00f2fe;
  --color-primary-dark: #00d4e0;
  --color-primary-light: #4dffff;
  /* Add your custom colors */
}
```

### Update Personal Information

**Navbar & Footer:**
- Edit `src/components/Navbar.jsx`
- Edit `src/components/Footer.jsx`

**Contact Details:**
- Edit `src/components/Contact.jsx`

**WhatsApp Number:**
- Edit `src/components/WhatsAppButton.jsx`

### Add New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Navbar.jsx`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes:**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch:**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Contact

**Tayyab Younas**

- **GitHub:** [@mtayyab191](https://github.com/mtayyab191)
- **Email:** your.email@example.com
- **LinkedIn:** [Your LinkedIn](https://linkedin.com/in/yourprofile)
- **Portfolio:** [Your Website](https://yourwebsite.com)

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [React Router](https://reactrouter.com/) - Routing library
- Icons from various sources
- Inspiration from modern web design trends

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/mtayyab191/portfolio-website?style=social)
![GitHub forks](https://img.shields.io/github/forks/mtayyab191/portfolio-website?style=social)
![GitHub issues](https://img.shields.io/github/issues/mtayyab191/portfolio-website)
![GitHub pull requests](https://img.shields.io/github/issues-pr/mtayyab191/portfolio-website)

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

Made with ❤️ by [Tayyab Younas](https://github.com/mtayyab191)

</div>
