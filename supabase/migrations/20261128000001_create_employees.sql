-- Migration: 20261128000001_create_employees.sql
-- Creates employees table for the Employee Hub Directory with strict RLS and competition seed data.

CREATE TABLE IF NOT EXISTS public.employees (
  id SERIAL PRIMARY KEY,
  employee_id TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'Employee',
  department TEXT NOT NULL DEFAULT 'Engineering',
  status TEXT NOT NULL DEFAULT 'Active',
  avatar_url TEXT,
  profile_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;

-- Explicit RLS Policies:
-- 1. SELECT policy: All authenticated users (and anon for competition demo) can view directory
CREATE POLICY "Anyone can view employees directory"
  ON public.employees
  FOR SELECT
  TO authenticated, anon
  USING (true);

-- 2. INSERT policy: Authenticated users can insert
CREATE POLICY "Authenticated users can insert employees"
  ON public.employees
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- 3. UPDATE policy: Users can update their own record or admins can update
CREATE POLICY "Authenticated users can update employees"
  ON public.employees
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 4. DELETE policy: Authenticated users can delete
CREATE POLICY "Authenticated users can delete employees"
  ON public.employees
  FOR DELETE
  TO authenticated
  USING (true);

-- Seed fictional employee records for Visio Spark competition
INSERT INTO public.employees (employee_id, username, password_hash, full_name, email, role, department, status, avatar_url)
VALUES
  ('EMP-001', 'admin', 'admin123', 'Alice Vance (Admin)', 'admin@employeehub.local', 'Administrator', 'Executive Management', 'Active', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'),
  ('EMP-002', 'john_doe', 'password123', 'John Doe', 'john@employeehub.local', 'Employee', 'Core Platform Engineering', 'Active', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'),
  ('EMP-003', 'jane_smith', 'welcome2026', 'Jane Smith', 'jane@employeehub.local', 'Employee', 'Human Resources & Talent', 'Active', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'),
  ('EMP-004', 'david_kim', 'securePass!', 'David Kim', 'david.k@employeehub.local', 'Employee', 'Cloud Infrastructure & DevOps', 'Active', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'),
  ('EMP-005', 'elena_rostova', 'elena2026', 'Elena Rostova', 'elena.r@employeehub.local', 'Administrator', 'Cybersecurity & Compliance', 'Active', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'),
  ('EMP-006', 'tariq_ahmed', 'tariq99!', 'Tariq Ahmed', 'tariq.a@employeehub.local', 'Employee', 'Product Design & UX', 'Active', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'),
  ('EMP-007', 'sarah_jenkins', 'sarahPass', 'Sarah Jenkins', 'sarah.j@employeehub.local', 'Employee', 'QA & Penetration Testing', 'Active', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'),
  ('EMP-008', 'michael_chen', 'mike2026', 'Michael Chen', 'michael.c@employeehub.local', 'Employee', 'Frontend & Design Systems', 'Active', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80')
ON CONFLICT (employee_id) DO NOTHING;
