-- Create tables for the Ghana Lab System
-- This script sets up the necessary tables for cloud synchronization.

-- 1. Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  receipt_no TEXT NOT NULL UNIQUE,
  date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  staff_name TEXT NOT NULL,
  client_name TEXT NOT NULL,
  items JSONB NOT NULL, -- Array of {name, price}
  total DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Inventory table
CREATE TABLE IF NOT EXISTS inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Staff table
CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  role TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Lab Profile table
CREATE TABLE IF NOT EXISTS lab_profile (
  id INTEGER PRIMARY KEY CHECK (id = 1), -- Single row for the lab config
  name TEXT NOT NULL,
  address TEXT,
  phone TEXT,
  passcode TEXT DEFAULT '1234',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE lab_profile ENABLE ROW LEVEL SECURITY;

-- Create policies for authenticated access (simplified for v0 integration)
CREATE POLICY "Allow all access" ON transactions FOR ALL USING (true);
CREATE POLICY "Allow all access" ON inventory FOR ALL USING (true);
CREATE POLICY "Allow all access" ON staff FOR ALL USING (true);
CREATE POLICY "Allow all access" ON lab_profile FOR ALL USING (true);
