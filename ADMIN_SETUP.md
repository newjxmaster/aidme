# Admin Setup Guide - AIDME

## How to Make Yourself an Admin

### Step 1: Create an Account

1. Go to `/signup` and create a regular user account
2. Verify your email (if email verification is enabled)

### Step 2: Get Your User ID

You can find your user ID in one of these ways:

#### Option A: Using SQL
Connect to your Supabase database and run:
```sql
SELECT id, email FROM auth.users;
```

#### Option B: Using Browser DevTools
1. Sign in to your account
2. Open browser DevTools (F12)
3. Go to Application/Storage → Local Storage
4. Look for your user ID in the Supabase auth token

#### Option C: Using a Simple Test Page
Visit this URL in your browser (you'll need to create it):
```
http://localhost:3000/debug-user
```

### Step 3: Make Yourself Admin

Connect to your Supabase database using psql or the SQL editor:

```bash
psql postgresql://postgres:postgres@localhost:54322/postgres
```

Then run:
```sql
SELECT make_admin('YOUR-USER-ID-HERE');
```

Replace `YOUR-USER-ID-HERE` with your actual user ID (it's a UUID like `550e8400-e29b-41d4-a716-446655440000`).

### Step 4: Verify Admin Access

1. Refresh your browser
2. You should now see an "Admin" link in the navbar
3. Click it to access the admin dashboard

## Admin Features

### Admin Dashboard (`/admin`)

Once you have admin access, you can:

1. **View Platform Statistics**
   - Total campaigns
   - Total users
   - Total donations
   - Total amount raised

2. **Manage All Campaigns**
   - View all campaigns regardless of who created them
   - See campaign progress and donation counts
   - Delete any campaign (moderation)
   - Click on campaigns to view details

3. **View Recent Donations**
   - See all donations across the platform
   - View donor information (or anonymous status)
   - Track which campaigns received donations

### Admin Functions Available in Database

```sql
-- Check if a user is admin
SELECT is_admin('user-id');

-- Make a user admin
SELECT make_admin('user-id');

-- Remove admin status
SELECT remove_admin('user-id');

-- View all admin users
SELECT * FROM admin_users;
```

## Common Issues

### "Admin" link not showing
- Make sure you ran `SELECT make_admin('your-user-id')` in the database
- Refresh your browser to clear the cached auth state
- Check that you're signed in with the correct account

### Can't access admin page
- Ensure you've been added to the `admin_users` table
- Check the browser console for any errors
- Try signing out and signing back in

### Need to add another admin
Run in database:
```sql
SELECT make_admin('their-user-id');
```

### Need to remove admin access
Run in database:
```sql
SELECT remove_admin('their-user-id');
```

## Database Schema Reference

### admin_users table
- `user_id` (UUID, primary key) - Links to auth.users
- `created_at` (timestamp) - When admin status was granted

### Functions
- `is_admin(user_id UUID)` → BOOLEAN - Check if user is admin
- `make_admin(user_id UUID)` → VOID - Grant admin privileges
- `remove_admin(user_id UUID)` → VOID - Revoke admin privileges
