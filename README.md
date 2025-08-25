# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This project showcases a professional portfolio with smooth animations, interactive components, and a clean design.

## 🚀 Features

- **Modern Design**: Clean and professional layout with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Dark Mode**: Built-in dark mode support
- **Interactive Components**: Smooth scrolling navigation, animated hero section, and interactive project filters
- **Contact Form**: Functional contact form with validation
- **Performance Optimized**: Built with Next.js for optimal performance
- **SEO Friendly**: Proper meta tags and structured data

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (Google Fonts)
- **Icons**: Heroicons (SVG)
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   └── lib/
├── public/
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.tsx`):
   - Change "Your Name" to your actual name
   - Update the rotating text array
   - Modify the description

2. **About Section** (`src/components/About.tsx`):
   - Update the statistics
   - Modify the personal description
   - Change the services offered

3. **Skills Section** (`src/components/Skills.tsx`):
   - Update skill categories and proficiency levels
   - Add/remove technologies
   - Update certifications

4. **Projects Section** (`src/components/Projects.tsx`):
   - Add your actual projects
   - Update project descriptions and technologies
   - Add real project links

5. **Contact Section** (`src/components/Contact.tsx`):
   - Update contact information
   - Add your social media links
   - Configure the contact form

### Styling

The project uses Tailwind CSS for styling. You can customize:

- **Colors**: Update the color palette in `tailwind.config.js`
- **Fonts**: Change the font family in the config
- **Spacing**: Modify the spacing and layout as needed

### Images

Replace placeholder images with your actual images:

1. Add your images to the `public/` directory
2. Update image paths in the components
3. Consider using Next.js Image component for optimization

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The project can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## 📱 Responsive Design

The portfolio is fully responsive and includes:

- Mobile-first design approach
- Responsive navigation with hamburger menu
- Adaptive grid layouts
- Touch-friendly interactions
- Optimized typography for all screen sizes

## 🎨 Design Features

- **Smooth Animations**: CSS transitions and hover effects
- **Gradient Backgrounds**: Modern gradient overlays
- **Card-based Layout**: Clean card components
- **Interactive Elements**: Hover states and micro-interactions
- **Professional Typography**: Consistent font hierarchy

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Component-based architecture

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

Made with ❤️ using Next.js and Tailwind CSS
