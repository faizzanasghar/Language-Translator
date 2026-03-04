# Language Translator App

This repository contains a complete full-stack language translation application built with React (Vite) on the frontend and an Express backend. The app translates text between multiple languages using the free Yandex Translate API (with a MyMemory fallback) and provides a sleek, polished user interface.

## 🚀 Features

- Translate text between 12 languages (English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Chinese, Urdu, Arabic, Hindi).
- Swap source/target languages with one click.
- Copy translated text to clipboard.
- Character counter with limit indicator.
- Dark/light theme toggle with smooth transitions.
- Responsive, mobile-friendly layout.
- Animated gradient background, glass-morphic card, and professional color palette.
- Backend proxy avoids CORS issues and handles fallback logic.

## 🧱 Tech Stack

- **Frontend:** React 19, Vite, CSS, react-icons
- **Backend:** Node.js, Express
- **Translation APIs:** Yandex Translate (primary), MyMemory (fallback)

## 🛠 Getting Started

1. Clone the repository:
   ```bash
   git clone <repo-url> translator-app
   cd translator-app
   ```

2. Install dependencies:
   ```bash
   cd server && npm install
   cd ../ && npm install
   ```

3. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

4. Start the frontend:
   ```bash
   cd ../
   npm run dev
   ```

5. Open [http://localhost:5174](http://localhost:5174) in your browser.

## 📦 Deployment

- Frontend: deploy to Netlify, Vercel, or any static host.
- Backend: deploy to Heroku, Render, or any Node-capable service.
- Update `App.jsx` API URL if backend is hosted remotely.

## 🤝 Contributing

Feel free to open issues or submit pull requests. Ideas include:
- Additional languages
- API key support for premium services
- User authentication & history
- Mobile/desktop app versions

## 📝 License

This project is licensed under the MIT License.
