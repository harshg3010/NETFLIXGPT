# 🎬 NETFLIXGPT — AI Powered Movie App

A Netflix-inspired movie streaming app powered by **Google Gemini AI** and **TMDB API**, built with React, Redux, and Firebase.

## ✨ Features

- 🔐 **Authentication** — Sign up / Login with Firebase Auth
- 🎥 **Browse Movies** — Now Playing, Top Rated, Trending, Popular, Upcoming
- 🤖 **GPT Search** — AI powered movie recommendations using Google Gemini
- 🌍 **Multi Language** — Search in English, Hindi, Spanish
- ▶️ **Play Movies** — Click any poster to watch on YouTube

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React 18 | Frontend UI |
| Redux Toolkit | State Management |
| Firebase Auth | Authentication |
| Firebase Hosting | Deployment |
| Google Gemini AI | Movie Recommendations |
| TMDB API | Movie Data & Posters |
| Tailwind CSS | Styling |
| Vite | Build Tool |

---

## 📁 Project Structure

 src/

├── components/

│   ├── Header.jsx          # Navbar with auth

│   ├── Browse.jsx          # Main browse page

│   ├── Login.jsx           # Login/Signup page

│   ├── VideoBackground.jsx # Hero background video

│   ├── VideoTitle.jsx      # Hero title + buttons

│   ├── MovieList.jsx       # Horizontal movie row

│   ├── MovieCard.jsx       # Individual movie poster

│   ├── GPTSearchBar.jsx    # AI search bar

│   └── GPTMovieSuggestions.jsx  # AI results

├── hooks/

│   ├── UseNowPlaying.jsx

│   └── UseTopRated.jsx

└── utils/

├── appStore.js         # Redux store

├── userSlice.js        # Auth state

├── moviesSlice.js      # Movies state

├── GptSlice.js         # GPT state

├── ConfigSlice.js      # Language config

├── Constants.jsx       # Best Practices

└── LanguageConstants.js


## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/harshg3010/NETFLIXGPT
cd NETFLIXGPT

### 2. Install dependencies
```bash
npm install
```

### 3. Create your secrets file

### 4. Run locally
```bash
npm run dev
```

### 5. Build and deploy
```bash
npm run build
firebase deploy --only hosting
```

---
