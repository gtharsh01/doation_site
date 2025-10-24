/*
  # Donation Platform Database Schema

  ## New Tables
  
  ### `profiles`
  - `id` (uuid, primary key, references auth.users)
  - `email` (text, not null)
  - `full_name` (text)
  - `avatar_url` (text)
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
  
  ### `campaigns`
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `description` (text, not null)
  - `image_url` (text, not null)
  - `goal_amount` (numeric, not null)
  - `current_amount` (numeric, default 0)
  - `category` (text, not null)
  - `status` (text, default 'active')
  - `created_by` (uuid, references profiles)
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
  
  ### `donations`
  - `id` (uuid, primary key)
  - `campaign_id` (uuid, references campaigns)
  - `donor_id` (uuid, references profiles, nullable for anonymous)
  - `amount` (numeric, not null)
  - `donor_name` (text)
  - `donor_email` (text)
  - `message` (text)
  - `payment_id` (text)
  - `payment_status` (text, default 'pending')
  - `is_anonymous` (boolean, default false)
  - `created_at` (timestamptz, default now())

  ## Security
  
  1. Enable RLS on all tables
  2. Profiles:
     - Users can read all profiles
     - Users can update only their own profile
  3. Campaigns:
     - Anyone can read active campaigns
     - Authenticated users can create campaigns
     - Only campaign creators can update their campaigns
  4. Donations:
     - Users can read their own donations
     - Campaign owners can read donations for their campaigns
     - Authenticated users can create donations
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create campaigns table
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  goal_amount numeric NOT NULL,
  current_amount numeric DEFAULT 0,
  category text NOT NULL,
  status text DEFAULT 'active',
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active campaigns"
  ON campaigns FOR SELECT
  USING (status = 'active' OR auth.uid() = created_by);

CREATE POLICY "Authenticated users can create campaigns"
  ON campaigns FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Campaign creators can update their campaigns"
  ON campaigns FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by)
  WITH CHECK (auth.uid() = created_by);

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES campaigns(id) ON DELETE CASCADE,
  donor_id uuid REFERENCES profiles(id),
  amount numeric NOT NULL,
  donor_name text,
  donor_email text,
  message text,
  payment_id text,
  payment_status text DEFAULT 'pending',
  is_anonymous boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own donations"
  ON donations FOR SELECT
  TO authenticated
  USING (auth.uid() = donor_id OR NOT is_anonymous);

CREATE POLICY "Anonymous can view non-anonymous donations"
  ON donations FOR SELECT
  USING (NOT is_anonymous);

CREATE POLICY "Campaign owners can view donations for their campaigns"
  ON donations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM campaigns
      WHERE campaigns.id = donations.campaign_id
      AND campaigns.created_by = auth.uid()
    )
  );

CREATE POLICY "Anyone can create donations"
  ON donations FOR INSERT
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaigns_category ON campaigns(category);
CREATE INDEX IF NOT EXISTS idx_donations_campaign_id ON donations(campaign_id);
CREATE INDEX IF NOT EXISTS idx_donations_donor_id ON donations(donor_id);

-- Function to update campaign amount when donation is made
CREATE OR REPLACE FUNCTION update_campaign_amount()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.payment_status = 'completed' THEN
    UPDATE campaigns
    SET current_amount = current_amount + NEW.amount
    WHERE id = NEW.campaign_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_campaign_amount_trigger
AFTER INSERT OR UPDATE OF payment_status ON donations
FOR EACH ROW
EXECUTE FUNCTION update_campaign_amount();