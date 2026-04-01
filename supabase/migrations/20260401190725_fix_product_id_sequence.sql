/*
  # Fix Product ID Sequence

  1. Issue
    - The products_id_seq sequence is out of sync with actual data
    - Current max ID is 6 but sequence is at 1
    - This causes "duplicate key" errors when inserting new products

  2. Solution
    - Reset the sequence to start from the correct value
    - Set it to MAX(id) + 1 to ensure new inserts get proper IDs
*/

SELECT setval('products_id_seq', (SELECT MAX(id) FROM products) + 1, false);
