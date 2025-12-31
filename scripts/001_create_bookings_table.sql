-- Create bookings table for crane rental equipment
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  equipment_type TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  project_location TEXT NOT NULL,
  project_type TEXT,
  special_requirements TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Create policies for bookings
-- Allow anyone to insert bookings (public booking form)
CREATE POLICY "Allow public to insert bookings"
  ON public.bookings
  FOR INSERT
  WITH CHECK (true);

-- Allow anyone to view all bookings (for admin dashboard)
-- In production, you'd want to restrict this to admin users only
CREATE POLICY "Allow public to view bookings"
  ON public.bookings
  FOR SELECT
  USING (true);

-- Allow anyone to update bookings (for status updates)
-- In production, you'd want to restrict this to admin users only
CREATE POLICY "Allow public to update bookings"
  ON public.bookings
  FOR UPDATE
  USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS bookings_status_idx ON public.bookings(status);
CREATE INDEX IF NOT EXISTS bookings_created_at_idx ON public.bookings(created_at DESC);
