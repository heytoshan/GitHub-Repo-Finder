# 🔍 GitFinder - Modern GitHub Profile Explorer

A sleek, modern, and highly responsive web application built with **React 19** and **Tailwind CSS 4** that allows users to search for GitHub profiles and explore their repositories with ease.

![GitFinder Mockup](https://images.unsplash.com/photo-1618401471353-b98aadebc25b?q=80&w=1000&auto=format&fit=crop) *(Note: Replace this with an actual screenshot of your app once deployed!)*

## ✨ Features

- 👤 **Instant Profile Search**: Search for any GitHub user by their username.
- 📂 **Repository Overview**: View top 10 most recently updated repositories for any user.
- 🌓 **Dark/Light Mode**: Fully responsive theme switching that persists via LocalStorage.
- 📜 **Search History**: Keeps track of your last 5 searches for quick access.
- ⚡ **Real-time Search**: Debounced search functionality that updates as you type.
- 🎨 **Premium UI**: Glassmorphic design with smooth animations powered by Framer Motion.
- 📱 **Responsive Design**: Works perfectly on desktops, tablets, and mobile devices.

## 🛠️ Tech Stack

- **Core**: React 19 (Functional Components & Hooks)
- **Styling**: Tailwind CSS 4 (Modern utility-first styling)
- **Animations**: Framer Motion
- **Routing**: React Router 7
- **Feedback**: React Hot Toast
- **Build Tool**: Vite 8
- **API**: GitHub REST API

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/git-finder.git
   ```

2. Navigate to the project directory:
   ```bash
   cd git-finder
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```text
├── public/               # Static assets (favicons, etc.)
│   └── _redirects        # Netlify routing configuration
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── SearchBar.jsx # Search input field
│   │   ├── ProfileCard.js# User profile display
│   │   └── RepoList.jsx  # Repositories listing
│   ├── services/         # API integration logic (GitHub API)
│   ├── utils/            # Custom hooks (e.g., hooks.js)
│   ├── App.jsx           # Main application logic
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles (Tailwind 4)
├── .gitignore            # Files excluded from Git
├── netlify.toml          # Netlify build configuration
├── package.json          # Dependencies and scripts
└── vite.config.js        # Vite configuration
```

## 🚀 Deployment

### Deploy to Netlify (Recommended)

This project is pre-configured for Netlify. To deploy your own version:

1. **Connect to GitHub**: Log in to [Netlify](https://app.netlify.com/) and click "Add new site".
2. **Authorize Repository**: Select this repository from your GitHub account.
3. **Configure Settings**:
   - **Build Command**: `npm run build`
   - **Publish directory**: `dist`
4. **Deploy**: Netlify will automatically build and deploy your site on every push to the `main` branch.

#### Handling GitHub API Limits
If your site experiences high traffic, you may hit the GitHub API rate limit (60 requests/hour for unauthenticated users). To increase this, you can:
1. Generate a [GitHub Personal Access Token](https://github.com/settings/tokens).
2. Add it as an environment variable in Netlify (`VITE_GITHUB_TOKEN`).
3. Update `src/services/api.js` to include the token in the request headers.

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Built with ❤️ by [Toshan](https://github.com/your-username)
