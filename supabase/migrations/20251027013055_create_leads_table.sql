/*
  # Create Leads Table for Ecalié Website

  1. New Tables
    - `leads`
      - `id` (uuid, primary key) - Unique identifier for each lead
      - `full_name` (text) - Full name of the contact person
      - `company_name` (text) - Name of the company
      - `email` (text) - Contact email address
      - `phone` (text) - Contact phone number
      - `created_at` (timestamptz) - Timestamp when the lead was created
  
  2. Security
    - Enable RLS on `leads` table
    - Add policy for inserting leads (public access for form submissions)
    - Add policy for reading leads (authenticated users only)
  
  3. Notes
    - This table stores contact information from the "Hablemos de Café" form
    - Public insert policy allows form submissions without authentication
    - Only authenticated admin users can view the leads
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit lead form"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);