/*
  # Add Description Field to Products Table

  1. Changes
    - Add `description` column (text) to store product description
    - This replaces the conceptual "Aroma" field with a more useful description

  2. Important Notes
    - Migration adds description column with NULL default for existing products
    - New products will require a description value
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'description'
  ) THEN
    ALTER TABLE products ADD COLUMN description text;
  END IF;
END $$;
