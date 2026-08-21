-- KERS Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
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
  unit_name TEXT NOT NULL UNIQUE,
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

-- Row Level Security (RLS) Policies

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_status_history ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Hospitals policies (readable by all authenticated users)
CREATE POLICY "Hospitals are viewable by authenticated users" ON hospitals
  FOR SELECT TO authenticated USING (true);

-- Units policies
CREATE POLICY "Units viewable by authenticated users" ON units
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Dispatchers can manage units" ON units
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'dispatcher'
    )
  );

CREATE POLICY "Responders can update their assigned unit" ON units
  FOR UPDATE TO authenticated
  USING (assigned_responder_id = auth.uid());

-- Emergencies policies
CREATE POLICY "Emergencies viewable by authenticated users" ON emergencies
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Dispatchers can create emergencies" ON emergencies
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'dispatcher'
    )
  );

CREATE POLICY "Dispatchers can update emergencies" ON emergencies
  FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'dispatcher'
    )
  );

CREATE POLICY "Responders can update their assigned emergencies" ON emergencies
  FOR UPDATE TO authenticated
  USING (
    assigned_unit_id IN (
      SELECT id FROM units WHERE assigned_responder_id = auth.uid()
    )
  );

-- Emergency status history policies
CREATE POLICY "Status history viewable by authenticated users" ON emergency_status_history
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can insert status history" ON emergency_status_history
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = changed_by);

-- Indexes for better performance
CREATE INDEX idx_emergencies_status ON emergencies(status);
CREATE INDEX idx_emergencies_created_at ON emergencies(created_at DESC);
CREATE INDEX idx_units_status ON units(status);
CREATE INDEX idx_emergency_history_emergency_id ON emergency_status_history(emergency_id);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_units_updated_at BEFORE UPDATE ON units
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_emergencies_updated_at BEFORE UPDATE ON emergencies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample data for testing

-- Sample hospitals
INSERT INTO hospitals (name, latitude, longitude, address, contact_phone) VALUES
('Kenyatta National Hospital', -1.3006, 36.8066, 'Hospital Road, Nairobi', '+254-20-2726300'),
('Nairobi Hospital', -1.2889, 36.8078, 'Argwings Kodhek Road, Nairobi', '+254-20-2845000'),
('Aga Khan University Hospital', -1.2695, 36.8079, 'Third Parklands Avenue, Nairobi', '+254-20-3662000');

-- Sample units (ambulances)
INSERT INTO units (unit_name, unit_type, status) VALUES
('AMB-001', 'ambulance', 'available'),
('AMB-002', 'ambulance', 'available'),
('AMB-003', 'ambulance', 'available'),
('AMB-004', 'ambulance', 'offline');
