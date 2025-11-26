# Next.js Portfolio Website

A modern, fully functional portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. This project demonstrates server-side rendering, file-based routing, optimized images, and responsive design.

## 🚀 Features

- **Modern Stack**: Built with Next.js 16, TypeScript, and Tailwind CSS
- **File-based Routing**: Clean App Router structure with multiple pages
- **Server-Side Rendering**: Optimized performance with static generation
- **Responsive Design**: Mobile-first approach with beautiful UI
- **SEO Optimized**: Proper metadata and Open Graph tags
- **Image Optimization**: Next.js Image component for optimized loading
- **Reusable Components**: Modular component architecture
- **Dark Mode Support**: Automatic dark mode based on system preferences

## 📁 Project Structure

```
next-js/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page with skills and experience
│   ├── contact/
│   │   ├── layout.tsx        # Contact page metadata
│   │   └── page.tsx          # Contact form page
│   ├── projects/
│   │   └── page.tsx          # Projects showcase page
│   ├── layout.tsx            # Root layout with Navbar and Footer
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.tsx            # Navigation component
│   ├── Footer.tsx            # Footer component
│   └── ProjectCard.tsx       # Reusable project card component
├── public/                   # Static assets
└── package.json
```

## 🛠️ Technologies Used

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Next.js Image**: Optimized image loading
- **React Server Components**: Server-side rendering

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd next-js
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

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📄 Pages

### Home (`/`)
- Hero section with introduction
- Skills preview
- Featured projects showcase
- Call-to-action section

### About (`/about`)
- Personal biography
- Skills and technologies
- Work experience timeline
- Profile image

### Projects (`/projects`)
- Project showcase with cards
- Technology tags
- Live demo and GitHub links
- Server-side data fetching

### Contact (`/contact`)
- Contact form with validation
- Contact information
- Social media links
- Form submission handling

## 🎨 Customization

### Update Personal Information
1. Edit `app/about/page.tsx` to update your biography and experience
2. Update contact information in `app/contact/page.tsx`
3. Modify social links in `components/Footer.tsx`

### Add Projects
Edit `app/projects/page.tsx` and update the `getProjects()` function with your project data.

### Change Images
Replace images in the `public/` folder or update image URLs in the respective components. The project uses Unsplash images as placeholders.

### Styling
The project uses Tailwind CSS. Customize colors and styles in:
- `app/globals.css` for global styles
- Component files for component-specific styles

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Your site will be live!

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder or connect your GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `.next`

### Deploy to AWS Amplify

1. Connect your repository to AWS Amplify
2. Set build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
3. Deploy!

## 🔧 Configuration

### Image Domains
The project is configured to load images from Unsplash. To add more domains, update `next.config.ts`:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
    },
    // Add more domains here
  ],
}
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or inquiries, please use the contact form on the website or reach out through the provided contact information.

---

Built with ❤️ using Next.js
