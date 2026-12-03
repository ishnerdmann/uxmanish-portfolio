# Manish Joshi — Senior Product Designer & Design Architect Portfolio

A world-class personal portfolio website inspired by [apoorvgupta.com](https://www.apoorvgupta.com/), crafted with senior engineering standards, interactive micro-animations, physical vector character eye-tracking, and full multi-stack server support.

---

## 📁 Project Structure & Code Files

All code files are physically saved in this project directory:

```
portfolio/
├── README.md                      # Complete documentation & run guide
├── index.html                     # Main HTML5 entry point (Google Fonts, meta tags)
├── package.json                   # Dependencies & build scripts (Vite, React, Tailwind, Framer Motion)
├── tailwind.config.js             # Design tokens, custom colors, dark/light theme classes
├── vite.config.js                 # Vite build configuration
├── server.py                      # Production Python 3 HTTP Server + /api/status endpoint
├── PortfolioServer.java           # Production Java HTTP Server (Java SE standard library)
│
├── public/
│   ├── character.svg              # User vector character illustration
│   ├── test_character.html        # Interactive avatar diagnostic testbench
│   └── test_eye_move.html         # Pupil motion trajectory test
│
├── dist/                          # Production build output (ready to deploy)
│   ├── index.html
│   ├── character.svg
│   └── assets/
│       ├── index-[hash].js        # Optimized JavaScript bundle
│       └── index-[hash].css       # Compiled Tailwind CSS bundle
│
└── src/
    ├── main.jsx                   # React root mount point
    ├── App.jsx                    # Core application layout, theme state, audio wiring
    ├── index.css                  # Global styles, typography, scanlines, animations
    │
    ├── data/
    │   └── portfolioData.js       # Central data store (metrics, projects, blog, bio)
    │
    ├── utils/
    │   └── audioSystem.js         # Zero-dependency Web Audio API sound synthesizer
    │
    └── components/
        ├── CharacterAvatar.jsx    # Real-time cursor eye tracking + 3D tilt + speech bubble
        ├── LeverSwitch.jsx        # Vintage skeuomorphic toggle switch with audio click
        ├── Navbar.jsx             # Floating glassmorphic pill navbar + reading progress
        ├── Hero.jsx               # Multilingual typewriter ("Hello", "नमस्ते", etc.)
        ├── AboutSection.jsx       # 4 metric cards + strategic pillars
        ├── WorkSection.jsx        # Case studies grid with tag filters & hover effects
        ├── ProjectModal.jsx       # Slide-over deep-dive case study modal
        ├── AISection.jsx          # "Career Survival" canvas game + Web Audio FM radio
        ├── VideosSection.jsx      # Video gallery with modal player & stats
        ├── PatentsSection.jsx     # Official USPTO patent credentials & verification links
        ├── BlogSection.jsx        # Thought leadership articles & reading time tags
        └── ContactFooter.jsx      # Interactive contact form, social links, copyright
```

---

## 🚀 How to Run the Project

You can run the portfolio using any of the following options:

### Option 1: Vite + React Development Server (Recommended for Editing)
```bash
npm install
npm run dev
```
Open **http://localhost:3000** in your browser. Supports Hot Module Replacement (HMR).

---

### Option 2: Python 3 Server (Zero external dependencies)
Serves the production build and provides the live `/api/status` endpoint:
```bash
python3 server.py
```
- Website: **http://localhost:8000**
- Live API: **http://localhost:8000/api/status**

---

### Option 3: Java Server (Zero external libraries)
Built using standard Java SE `com.sun.net.httpserver`:
```bash
javac PortfolioServer.java
java PortfolioServer
```
- Website: **http://localhost:8080**
- Live API: **http://localhost:8080/api/status**

---

## 🎨 Key Features & Technical Highlights

1. **Physical Vector Character Eye-Tracking (`CharacterAvatar.jsx`)**:
   - Uses your custom vector illustration (`character.svg`).
   - Eyes mathematically calculate mouse angle & distance relative to head center.
   - Smooth pupil movement with boundary constraints (`max 6.5px`).
   - 3D card tilt effect based on cursor position (`transform: perspective(600px)`).
   - Dynamic speech bubble on hover.
   - Click activity cycler (switches through design modes).
   - Real-time IST clock indicator (displays `Resting 🌙` between 10 PM and 9 AM IST, `Designing ⚡` during day).

2. **Vintage Skeuomorphic Lever Switch (`LeverSwitch.jsx`)**:
   - Recreates the iconic mechanical switch from the reference site.
   - Brushed metal faceplate with engraved screw accents.
   - Amber pilot LED indicator with realistic glow.
   - Spring physics toggle animation.
   - Dual-stage mechanical click audio generated via Web Audio API.

3. **Multilingual Typewriter Greeting (`Hero.jsx`)**:
   - Smoothly cycles through greetings: *"Hello"*, *"Bonjour"*, *"Hola"*, *"नमस्ते"*, *"Nín hǎo"*, *"Konnichiwa"*, *"Ciao"*, *"Hei"*, *"Hej"*.
   - Realistic typing and backspacing delays with blinking amber cursor.

4. **Interactive AI & Retro Playground (`AISection.jsx`)**:
   - **Career Survival Mini-Game**: Playable canvas arcade game with keyboard controls (Arrow keys / WASD) and collision detection.
   - **World Radio Synthesizer**: Interactive FM radio tuner generating real-time ambient frequencies using Web Audio API oscillators.

5. **Accessibility & Performance**:
   - WCAG 2.1 AA compliant color contrast across both Light & Dark modes.
   - 60fps GPU-accelerated transforms.
   - Full keyboard navigation and ARIA attributes.
