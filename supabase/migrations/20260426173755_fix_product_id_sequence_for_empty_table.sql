/*
  # Fix Product ID Sequence for Empty Table

  1. Issue
    - When all products are deleted, `SELECT MAX(id) FROM products` returns NULL
    - `NULL + 1` evaluates to NULL in SQL
    - `setval('products_id_seq', NULL, false)` puts the sequence in an invalid state
    - Subsequent INSERT operations fail because the sequence cannot generate a valid ID

  2. Solution
    - Use COALESCE to default MAX(id) to 0 when the table is empty
    - This ensures the sequence resets to 1 (0 + 1 = 1) when no rows exist
    - When rows exist, it correctly sets to MAX(id) + 1

  3. Important Notes
    - This migration is safe to run at any time
    - It will correctly handle both empty and non-empty table states
    - The `false` parameter in setval means the next value will be the set value itself (not set value + 1)
*/

SELECT setval('products_id_seq', COALESCE((SELECT MAX(id) FROM products), 0) + 1, false);
