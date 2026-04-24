# MediCare NGO — Patient Support Portal

Mini healthcare support web app built for NGO internship assignment.

## 🌐 Live Demo
Deploy on Vercel — drag `/dist` folder or connect GitHub repo.

## 🛠 Tech Stack
- **React 18** + **Vite**
- **Vanilla CSS** — custom light blue design system
- **Google Fonts** — Playfair Display + Plus Jakarta Sans

## 🤖 AI / Automation Features

### 1. MediBot Chatbot (Live in app)
- FAQ chatbot answers common questions about registration, volunteering, costs, location
- Quick-reply pills for instant answers
- Typing indicator for natural UX

### 2. AI Auto-Triage (Concept)
When a patient submits the form, an AI model:
1. Reads condition description
2. **Classifies urgency** — Low / Medium / High
3. **Suggests specialist** (e.g. Cardiologist, Pediatrician)
4. **Generates coordinator summary email** automatically
5. **Sends auto-reply** to patient with timeline

Saves 2–3 hours/day of manual admin for small NGO teams.

## 🏥 NGO Use-Case
MediCare NGO provides free healthcare to underserved communities in Maharashtra. This portal digitizes:
- Patient support requests
- Volunteer registrations
- General contact/enquiries

## 🚀 Run Locally
```bash
npm install
npm run dev
```

## 📦 Deploy
```bash
npm run build
# Upload dist/ to Vercel or Netlify
```
