# Mushfiqur Rahman - Personal Portfolio Website

A modern, production-ready personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Beautiful UI**: shadcn/ui components with custom styling
- **Smooth Animations**: Framer Motion for engaging user interactions
- **Responsive Design**: Mobile-first approach with perfect responsiveness
- **Dark/Light Mode**: Theme toggle with system preference detection
- **SEO Optimized**: Complete meta tags and Open Graph support
- **Accessible**: Semantic HTML, ARIA roles, and keyboard navigation
- **Performance**: Optimized images, lazy loading, and fast loading times

## 📋 Sections

- **Hero**: Eye-catching introduction with CTA buttons
- **About**: Personal information with profile picture
- **Skills**: Interactive skills grid with hover effects
- **Projects**: Showcase of featured work with live demos
- **Experience**: Professional timeline with animations
- **Contact**: Working contact form with validation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **SEO**: next-seo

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

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   ├── sections/        # Page sections
│   └── ui/              # shadcn/ui components
├── data/                # Static data
├── lib/                 # Utilities
└── types/               # TypeScript types
```

## 🎨 Customization

### Personal Information

Update the following files with your information:

1. **Profile Data** (`src/data/`):
   - `skills.ts` - Your technical skills
   - `projects.ts` - Your projects and work
   - `experience.ts` - Your work experience

2. **SEO & Metadata** (`src/app/layout.tsx`):
   - Update title, description, and social links
   - Add your Open Graph and Twitter card data

3. **Images**:
   - Replace `public/profile.jpg` with your profile picture
   - Replace `public/CV.pdf` with your resume
   - Add project images to `public/images/`

### Styling

- **Colors**: Modify CSS variables in `src/app/globals.css`
- **Components**: Customize shadcn/ui components in `src/components/ui/`
- **Animations**: Adjust Framer Motion animations in section components

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📝 Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Contact Form (Optional)
RESEND_API_KEY=your_resend_api_key
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide](https://lucide.dev/) for beautiful icons

---

Built with ❤️ by [Mushfiqur Rahman](https://mushfiqur-rahman.vercel.app)