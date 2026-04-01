/*
  # Create Products Table for Gülen Doğa

  1. New Tables
    - `products`
      - `id` (integer, primary key, auto-increment)
      - `name` (text, product name in Turkish)
      - `price` (numeric, product price in TL)
      - `weight` (text, product weight/size)
      - `flavor` (text, flavor type)
      - `color` (text, hex color for UI)
      - `image` (text, base64 encoded image)
      - `in_stock` (boolean, stock availability)
      - `created_at` (timestamp with timezone)
      - `updated_at` (timestamp with timezone)
  
  2. Security
    - Enable RLS on `products` table
    - Add policy for public read access (website visitors)
    - Add policy for authenticated admin write access (future expansion)
  
  3. Important Notes
    - Products are publicly readable for the website
    - Admin operations will be managed through the application layer
    - Base64 images stored directly in database for simplicity
*/

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name text NOT NULL,
  price numeric NOT NULL,
  weight text NOT NULL DEFAULT '500g',
  flavor text NOT NULL,
  color text NOT NULL,
  image text,
  in_stock boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert initial products from the existing data
INSERT INTO products (id, name, price, weight, flavor, color, in_stock) VALUES
  (1, 'Çilek Reçeli', 85, '500g', 'strawberry', '#DC2626', true),
  (2, 'Kayısı Reçeli', 90, '500g', 'apricot', '#EA580C', true),
  (3, 'Vişne Reçeli', 95, '500g', 'cherry', '#BE123C', true),
  (4, 'İncir Reçeli', 100, '500g', 'fig', '#7C2D12', true),
  (5, 'Böğürtlen Reçeli', 110, '500g', 'blackberry', '#581C87', true),
  (6, 'Ayva Reçeli', 85, '500g', 'quince', '#CA8A04', true)
ON CONFLICT (id) DO NOTHING;