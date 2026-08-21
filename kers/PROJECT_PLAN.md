# KERS Development Plan

## Overview
Building KERS in 5 phases following Agile methodology

## Phase 1: Foundation & Setup ✅ COMPLETED

**Timeline**: Day 1
**Status**: ✅ Complete

### Completed:
- [x] React + Vite project setup
- [x] Install dependencies (Supabase, Google Maps, React Router)
- [x] Create folder structure
- [x] Configure Supabase client
- [x] Create AuthContext
- [x] Set up basic routing
- [x] Create .env template
- [x] Write README with setup instructions

### Files Created:
- `src/services/supabase.js` - Supabase client configuration
- `src/contexts/AuthContext.jsx` - Authentication context
- `src/App.jsx` - Main app with routing
- `src/App.css` - Base styles
- `.env.example` - Environment template
- `README.md` - Project documentation

---

## Phase 2: Database Schema & Authentication

**Timeline**: Days 2-3
**Status**: 🔄 Next

### Tasks:
- [ ] Design and create Supabase database schema
  - [ ] `users` table (id, email, role, created_at, etc.)
  - [ ] `emergencies` table (id, caller_phone, location, status, threat_level, etc.)
  - [ ] `units` table (id, name, type, status, current_location, etc.)
  - [ ] `hospitals` table (id, name, location, contact, etc.)
  - [ ] Set up Row Level Security (RLS) policies
  
- [ ] Build authentication pages
  - [ ] Login form
  - [ ] Registration form (admin only initially)
  - [ ] Protected route wrapper
  
- [ ] Create user role management
  - [ ] Dispatcher role
  - [ ] First Responder role
  - [ ] Hospital Staff role

### Database Schema Design:

```sql
-- Users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('dispatcher', 'responder', 'hospital')),
  full_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Hospitals table
CREATE TABLE hospitals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  address TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Units (Ambulances/Response vehicles)
CREATE TABLE units (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  unit_name TEXT NOT NULL,
  unit_type TEXT DEFAULT 'ambulance',
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'dispatched', 'on_scene', 'en_route_hospital', 'offline')),
  current_latitude DECIMAL(10, 8),
  current_longitude DECIMAL(11, 8),
  assigned_responder_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Emergencies table
CREATE TABLE emergencies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caller_phone TEXT NOT NULL,
  caller_name TEXT,
  location_latitude DECIMAL(10, 8) NOT NULL,
  location_longitude DECIMAL(11, 8) NOT NULL,
  location_description TEXT,
  emergency_description TEXT,
  threat_level TEXT DEFAULT 'yellow' CHECK (threat_level IN ('green', 'yellow', 'red', 'black')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'assigned', 'en_route', 'on_scene', 'resolved', 'cancelled')),
  assigned_unit_id UUID REFERENCES units(id),
  assigned_hospital_id UUID REFERENCES hospitals(id),
  dispatcher_id UUID REFERENCES users(id),
  tracking_link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Emergency status history (for tracking)
CREATE TABLE emergency_status_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  emergency_id UUID REFERENCES emergencies(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  notes TEXT,
  changed_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## Phase 3: Emergency Submission & Dispatcher Dashboard

**Timeline**: Days 4-6
**Status**: ⏳ Upcoming

### Tasks:
- [ ] Emergency logging form (dispatcher creates emergency from call)
- [ ] GPS coordinate input/capture
- [ ] Real-time map view with all emergencies
- [ ] Unit assignment interface
- [ ] Threat level classification UI
- [ ] SMS tracking link generation
- [ ] Emergency status updates

---

## Phase 4: First Responder Interface

**Timeline**: Days 7-9
**Status**: ⏳ Upcoming

### Tasks:
- [ ] Responder dashboard
- [ ] Assigned emergency details view
- [ ] Google Maps turn-by-turn navigation
- [ ] Status update controls
- [ ] Real-time location tracking

---

## Phase 5: Hospital Coordination

**Timeline**: Days 10-12
**Status**: ⏳ Upcoming

### Tasks:
- [ ] Hospital staff dashboard
- [ ] Incoming cases view
- [ ] ETA tracking display
- [ ] Case details view

---

## Phase 6: Testing & Polish

**Timeline**: Days 13-15
**Status**: ⏳ Upcoming

### Tasks:
- [ ] End-to-end testing
- [ ] Mobile responsiveness testing
- [ ] Bug fixes
- [ ] Performance optimization
- [ ] Documentation updates

---

## Technical Decisions

### Why Google Maps over Mapbox?
- More familiar to Kenyan users
- Better coverage in Kenya
- Easier integration for first-time use

### Why Supabase?
- Real-time capabilities for live tracking
- Built-in authentication
- Free tier sufficient for MVP
- PostgreSQL reliability

### Why Web App over Native?
- Budget constraints
- Faster development
- Works on any device with browser
- No app store approval needed

---

## Budget Tracking

Total: 12,000 KES

- Hosting (Vercel/Netlify): 3,000 KES
- Google Maps API: 4,000 KES (usage-based)
- Miscellaneous: 5,000 KES
- Supabase: Free tier

---

## Notes

- Focus on core functionality first
- Optimize for mobile (first responders use phones)
- High-contrast UI for stress situations
- Keep forms simple and quick
- Real-time updates are critical
