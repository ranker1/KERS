# KERS Quick Start Guide

## 🎯 You Are Here: Phase 1 Complete!

Your project foundation is ready. Here's what we've built:

### ✅ What's Done
- React app with Vite (fast development)
- Supabase client configured
- Google Maps ready to integrate
- Authentication system structure
- Basic routing between pages
- Professional folder structure

---

## 🚀 Next Steps (Phase 2)

### 1. Get Your API Credentials

#### Supabase Setup (5 minutes):
1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in:
   - Name: `kers` or `kers-emergency-system`
   - Database Password: (save this!)
   - Region: Choose closest to Kenya (Singapore or EU)
4. Wait 2 minutes for project creation
5. Go to Settings → API
6. Copy:
   - Project URL → Put in `.env` as `VITE_SUPABASE_URL`
   - `anon` `public` key → Put in `.env` as `VITE_SUPABASE_ANON_KEY`

#### Google Maps API Key (10 minutes):
1. Go to https://console.cloud.google.com
2. Create a new project: "KERS"
3. Go to "APIs & Services" → "Library"
4. Enable these APIs (search and click "Enable"):
   - Maps JavaScript API
   - Geocoding API
   - Directions API
5. Go to "Credentials" → "Create Credentials" → "API Key"
6. Copy the key → Put in `.env` as `VITE_GOOGLE_MAPS_API_KEY`
7. (Optional) Restrict key to your domain for security

### 2. Update Your .env File

Open `kers/.env` and replace the placeholder values:

```env
VITE_SUPABASE_URL=https://xxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc....your_key_here
VITE_GOOGLE_MAPS_API_KEY=AIzaSyC....your_key_here
```

### 3. Set Up Database Schema

We'll do this together in the next session. You'll:
1. Open Supabase SQL Editor
2. Run the SQL schema from `PROJECT_PLAN.md`
3. Create the tables: users, emergencies, units, hospitals

### 4. Test the App

```bash
cd kers
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 📁 Project Structure Explained

```
kers/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── dispatcher/      # Dispatcher-specific components
│   │   ├── responder/       # First responder components
│   │   ├── hospital/        # Hospital staff components
│   │   ├── patient/         # Patient/caller components
│   │   └── common/          # Shared components (buttons, forms, etc.)
│   │
│   ├── pages/               # Full page components (Login, Dashboard, etc.)
│   ├── services/            # External service connections
│   │   └── supabase.js      # ✅ Supabase client (done)
│   │
│   ├── contexts/            # React Context for global state
│   │   └── AuthContext.jsx  # ✅ Authentication context (done)
│   │
│   ├── hooks/               # Custom React hooks (coming soon)
│   ├── utils/               # Helper functions (coming soon)
│   └── App.jsx              # ✅ Main app with routing (done)
│
├── .env                     # 🔧 Your API keys (need to fill)
├── README.md                # ✅ Project documentation
└── PROJECT_PLAN.md          # ✅ Development roadmap
```

---

## 🎓 What Each File Does

### `src/services/supabase.js`
- Connects your app to Supabase backend
- Handles real-time updates
- Manages authentication

### `src/contexts/AuthContext.jsx`
- Manages user login/logout
- Tracks which user is logged in
- Checks user roles (dispatcher, responder, hospital)

### `src/App.jsx`
- Main app component
- Sets up routing between pages
- Wraps everything in AuthProvider

---

## 🐛 Troubleshooting

### "Supabase credentials not found"
→ Check your `.env` file has the correct values
→ Restart the dev server after changing `.env`

### "npm run dev" doesn't work
→ Make sure you're in the `kers` folder
→ Run `npm install` again

### Google Maps not loading
→ Check your API key is correct
→ Make sure Maps JavaScript API is enabled in Google Cloud Console

---

## 💡 Tips

1. **Keep the dev server running** - It auto-reloads when you save files
2. **Check the browser console** (F12) for errors
3. **Commit your code frequently** to avoid losing work (but don't commit `.env`!)
4. **Test on mobile** early and often - responders will use phones

---

## 📞 What's Next?

When you're ready for Phase 2, we'll:
1. Create the database tables in Supabase
2. Build a login page
3. Create the dispatcher's emergency logging form
4. Add the first map view

Take your time getting the API keys set up. Once that's done, we'll move fast! 🚀
