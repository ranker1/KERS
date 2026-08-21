-- CREATE TEST USERS FOR KERS
-- Run this in Supabase SQL Editor after users sign up

-- IMPORTANT: 
-- 1. First, create accounts in Supabase Auth UI or have users sign up
-- 2. Then run this script to assign roles

-- METHOD 1: Create users directly via Supabase Dashboard
-- Go to Authentication > Users > Add User
-- Create these accounts:
-- - dispatcher@kers.test (password: dispatcher123)
-- - responder@kers.test (password: responder123)  
-- - hospital@kers.test (password: hospital123)

-- METHOD 2: After users exist in auth.users, assign them roles:

-- Get the user IDs first:
SELECT id, email FROM auth.users;

-- Then insert into users table with roles (replace the UUIDs with actual IDs):

-- Example (you'll need to replace with real UUIDs from above query):
-- INSERT INTO users (id, email, role, full_name, phone) VALUES
-- ('uuid-from-auth-users', 'dispatcher@kers.test', 'dispatcher', 'Test Dispatcher', '+254700000001'),
-- ('uuid-from-auth-users', 'responder@kers.test', 'responder', 'Test Responder', '+254700000002'),
-- ('uuid-from-auth-users', 'hospital@kers.test', 'hospital', 'Test Hospital Staff', '+254700000003');

-- OR use this automated approach:
-- This will automatically create entries in users table for any auth.users that don't have one yet

INSERT INTO users (id, email, role, full_name, phone)
SELECT 
  au.id,
  au.email,
  CASE 
    WHEN au.email LIKE '%dispatcher%' THEN 'dispatcher'
    WHEN au.email LIKE '%responder%' THEN 'responder'
    WHEN au.email LIKE '%hospital%' THEN 'hospital'
    ELSE 'dispatcher' -- default role
  END as role,
  split_part(au.email, '@', 1) as full_name,
  NULL as phone
FROM auth.users au
LEFT JOIN users u ON u.id = au.id
WHERE u.id IS NULL;

-- Verify the users were created:
SELECT u.email, u.role, u.full_name 
FROM users u
ORDER BY u.created_at DESC;
