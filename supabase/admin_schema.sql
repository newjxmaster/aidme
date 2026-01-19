-- Add is_admin column to user profiles
-- We'll use a separate table for admin users since auth.users is read-only

CREATE TABLE IF NOT EXISTS admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_users 
    WHERE user_id = is_admin.user_id
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create admin user function (call this manually to make someone admin)
CREATE OR REPLACE FUNCTION make_admin(user_id UUID)
RETURNS VOID AS $$
BEGIN
  INSERT INTO admin_users (user_id) 
  VALUES (make_admin.user_id)
  ON CONFLICT (user_id) DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Remove admin function
CREATE OR REPLACE FUNCTION remove_admin(user_id UUID)
RETURNS VOID AS $$
BEGIN
  DELETE FROM admin_users 
  WHERE user_id = remove_admin.user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Example: To make a user admin, run:
-- SELECT make_admin('your-user-id-here');

-- Example: To get a user's ID from their email:
-- SELECT id FROM auth.users WHERE email = 'admin@example.com';
