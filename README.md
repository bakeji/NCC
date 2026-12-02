# New Covenant Church, Ifako — Website

The official website for **New Covenant Church, Ifako (Lagos, Nigeria)**. It gives members and visitors a place to learn about the church, watch services live, read devotionals, see upcoming events, and reach the church through prayer request, testimony, and contact forms.

**Live site:** [ncc-ifako](https://nccifako.org)

---

## Features

- **Animated hero** with a *Watch Live* button that redirects to the church's YouTube live stream during service hours (Africa/Lagos timezone), and shows a friendly "not live" modal outside those hours
- **Our Location** modal with an embedded map and a directions link
- **Scroll-aware header** with a slide-out mobile navigation
- **Blog** with dynamic `[slug]` routes for devotionals and teachings
- **Events** and **Programs** pages
- **Prayer Request, Testimony, and Contact forms** with schema validation (Zod + React Hook Form)
- **Newsletter subscribe** section with toast feedback
- **Authentication** with Firebase Authentication, including password reset
- **Fully responsive** layout across mobile, tablet, and desktop

---

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Forms & validation | React Hook Form + Zod |
| Backend / Auth / Database | Firebase (Authentication, Firestore) |
| Icons | lucide-react |
| Hosting | Netlify |

---

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- pnpm (or yarn / npm)
- A Firebase project with **Authentication** and **Firestore** enabled

### Installation

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd <project-folder>

# 2. Install dependencies
pnpm install


# 3. Start the development server
pnpm dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create a `.env.local` file in the project root and add your Firebase project credentials (found in **Firebase Console → Project settings → Your apps**):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

> Never commit `.env.local` to version control.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm  build` | Create a production build |
| `pnpm start` | Run the production build locally |
---

## Project Structure

```
app/
├── page.tsx              # Home
├── aboutUs/              # About page
├── prayer/               # Prayer request form
├── testimony/            # Testimony form
├── contact-us/           # Contact form
├── events/               # Events listing
├── blog/                 # Blog listing
│   └── [slug]/           # Individual blog post
├── reset-password/       # Firebase password reset action page
components/               # Header, Footer, hero sections, Subscribe, etc.
lib/                      # Firebase config and shared helpers
public/                   # Static assets (logo, event images, icons)
```

---

## Firebase Setup Notes

- **Authorized domains:** add your production domain (e.g. `ncc-ifako.netlify.app`) under **Authentication → Settings → Authorized domains**. Firebase rejects action URLs on domains that aren't listed.
- **Password reset:** the custom action URL under **Authentication → Templates → Password reset** should point to `https://<your-domain>/reset-password`.
- **Firestore:** the site reads blog posts, events, and related content from Firestore collections managed through the admin dashboard.

---


---

## Admin Dashboard

Content (blogs, events, sermons, and gallery) is managed through a separate companion admin dashboard backed by the same Firebase project. Images are uploaded through Cloudinary.

---

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m "Add your feature"`
3. Push the branch: `git push origin feature/your-feature`
4. Open a pull request

---

## Contact

**New Covenant Church, Ifako**
67/69 Oyemekun Street, Ogba, Lagos State, Nigeria
Email: info@nccifako.org
Facebook: [NCCIfako](https://web.facebook.com/NCCIfako) · Instagram: [@nccifako](https://www.instagram.com/nccifako/) · YouTube: [@nccifakochurch](https://www.youtube.com/@nccifakochurch)

---

© 2025 New Covenant Church, Ifako. All rights reserved.