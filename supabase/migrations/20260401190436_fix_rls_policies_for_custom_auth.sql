/*
  # Fix RLS Policies for Custom Authentication

  1. Changes
    - Update RLS policies to allow anonymous access for all operations
    - This is needed because the app uses custom localStorage-based authentication
    - Remove restrictive authenticated-only policies

  2. Security Note
    - In production, you should implement proper Supabase authentication
    - Current setup allows public access to all product operations
*/

DROP POLICY IF EXISTS "Anyone can view products" ON products;
DROP POLICY IF EXISTS "Authenticated users can insert products" ON products;
DROP POLICY IF EXISTS "Authenticated users can update products" ON products;
DROP POLICY IF EXISTS "Authenticated users can delete products" ON products;

CREATE POLICY "Public can view products"
  ON products
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can insert products"
  ON products
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can update products"
  ON products
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete products"
  ON products
  FOR DELETE
  TO anon, authenticated
  USING (true);
