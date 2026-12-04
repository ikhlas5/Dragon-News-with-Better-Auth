# 🐉 Dragon News — Modern News Portal

**Dragon News** is a responsive, full-stack news portal web application built with **Next.js** and **Tailwind CSS**. It allows users to browse breaking news, filter articles by category, read detailed news reports, and securely authenticate using **Better Auth**.

---

## 🚀 Live Demo
*(Add your live deployment link here, e.g., Vercel)*
- **Live Site:** [https://dragon-news-with-better-auth-tqdl.vercel.app](https://dragon-news-with-better-auth-tqdl.vercel.app)

---

## ✨ Key Features
- **Category-Based News Browsing:** Filter news dynamically across multiple categories (Breaking News, Sports, Entertainment, Culture, etc.).
- **Detailed News View:** Read full articles on dedicated `/details/[id]` pages with clean typography and responsive layouts.
- **Secure Authentication:** User registration and login powered by **Better Auth** (supporting Email/Password and social logins like Google & GitHub).
- **Dark & Light Mode:** Seamless theme switching built with **DaisyUI** and **Tailwind CSS**.
- **Responsive Design:** Fully optimized for desktop, tablet, and mobile devices with sticky sidebars and dynamic promo banners.

---

## 🛠️ Tech Stack
- **Frontend:** React, Next.js (App Router), JavaScript (ES6+)
- **Styling:** Tailwind CSS, DaisyUI
- **Authentication:** Better Auth
- **Database:** MongoDB
- **API & Data Source:** Programming Hero News API

---

## ⚙️ Getting Started (Run Locally)

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/ikhlas5/dragon-news.git](https://github.com/ikhlas5/dragon-news.git)
   cd dragon-news
1. Install dependencies:
    Bash
    npm install
2. Set up environment variables:
    Create a .env.local file in the root directory and add your credentials:

    Code snippet
    MONGODB_URI=your_mongodb_connection_string
    BETTER_AUTH_SECRET=your_better_auth_secret
    BETTER_AUTH_URL=http://localhost:3000
3. Run the development server:

    Bash
    npm run dev
## Folder Structure
src/
├── app/                # Next.js App Router pages (Home, Category, Details)
├── assets/             # Static images and banners
├── components/         # Reusable UI components (Navbar, Sidebars, Gallary)
└── lib/                # API helpers, database config, and static data