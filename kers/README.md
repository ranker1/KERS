# Kenya Emergency Response System (KERS)

A centralized, mobile-responsive web platform for emergency medical services coordination in Kenya.

## 🚀 Features (Planned)

### Phase 1: Core Infrastructure ✅
- Project setup with React + Vite
- Supabase authentication
- Google Maps integration
- Basic routing

### Phase 2: Emergency Submission (Next)
- Call-based emergency logging by dispatchers
- GPS coordinate capture
- SMS tracking link generation

### Phase 3: Dispatcher Dashboard
- Real-time emergency map view
- Unit assignment
- Threat level classification (Green/Yellow/Red/Black)
- Status updates

### Phase 4: First Responder Interface
- Emergency details view
- Turn-by-turn navigation
- Status updates

### Phase 5: Hospital Coordination
- Incoming case monitoring
- ETA tracking
- Resource preparation

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)
- **Maps**: Google Maps API
- **Routing**: React Router DOM
- **Styling**: CSS (will add Tailwind/Material-UI later)

## 📁 Project Structure

```
kers/
├── src/
│   ├── components/
│   │   ├── dispatcher/     # Dispatcher dashboard components
│   │   ├── responder/      # First responder interface components
│   │   ├── hospital/       # Hospital staff components
│   │   ├── patient/        # Patient/caller components
│   │   └── common/         # Shared components
│   ├── pages/              # Page-level components
│   ├── services/           # API services (Supabase, Maps)
│   ├── contexts/           # React contexts (Auth, etc.)
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   └── App.jsx             # Main app component
├── .env                    # Environment variables (not in git)
└── package.json
```

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

#### Getting Supabase Credentials:
1. Go to [supabase.com](https://supabase.com)
2. Sign in and create a new project (or use existing)
3. Go to Project Settings > API
4. Copy the `Project URL` and `anon/public` key

#### Getting Google Maps API Key:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API
   - Directions API
4. Create credentials > API Key
5. Restrict the key to your domain (optional but recommended)

### 3. Set Up Supabase Database

We'll create the database schema in the next phase. For now, ensure your Supabase project is ready.

### 4. Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📊 Database Schema (Coming Soon)

We'll set up these tables in Phase 2:
- `users` - User accounts with roles
- `emergencies` - Emergency records
- `units` - Response units (ambulances)
- `hospitals` - Hospital information

## 🎯 Current Status

**Phase 1: Setup Complete ✅**
- ✅ Project initialized
- ✅ Dependencies installed
- ✅ Folder structure created
- ✅ Supabase client configured
- ✅ Auth context created
- ✅ Environment setup

**Next Steps:**
- Set up Supabase database schema
- Create login/authentication pages
- Build emergency logging interface

## 📝 Development Notes

- This is an academic project for KCA University
- Budget: 12,000 KES
- Timeline: June - August 2026
- Using Agile methodology with weekly sprints

## 📄 License

Academic Project - KCA University, 2026
