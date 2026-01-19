# AIDME - Crowdfunding Platform

A modern crowdfunding platform built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## Features

- **User Authentication** - Email/password signup, sign in, and secure session management
- **Campaign Creation** - Create fundraising campaigns with images and YouTube videos
- **Browse & Search** - Explore campaigns with search and category filters
- **Donations** - Support campaigns with optional messages and anonymous donations
- **Progress Tracking** - Real-time campaign progress bars and donation counts
- **User Dashboard** - Manage campaigns, view donations, and track achievements
- **Badges & Rewards** - Automated badge system for user achievements
- **Admin Panel** - Platform moderation, user management, and analytics
- **Donor Lists** - View all campaign donors with messages (like GoFundMe)
- **Video Integration** - Embed YouTube videos in campaigns

## Tech Stack

- **Frontend:** Next.js 16, React, TypeScript, Tailwind CSS
- **Backend/Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Docker (for local Supabase)

### Setup Local Supabase

The application is configured to use a local Supabase instance:

1. Start Supabase locally:
   ```bash
   supabase start
   ```

2. Apply database schema:
   ```bash
   psql postgresql://postgres:postgres@localhost:54322/postgres -f supabase/schema.sql
   psql postgresql://postgres:postgres@localhost:54322/postgres -f supabase/admin_schema.sql
   ```

### Environment Variables

The `.env.local` file is already configured:

```env
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
```

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── manage/         # Admin management page
│   │   └── page.tsx       # Admin dashboard
│   ├── campaigns/
│   │   ├── [id]/          # Campaign detail page
│   │   └── page.tsx       # Campaign listing page
│   ├── create-campaign/      # Create new campaign
│   ├── dashboard/          # User dashboard
│   ├── login/             # Sign in page
│   └── signup/            # Sign up page
├── components/
│   ├── DeleteCampaignButton.tsx
│   ├── Navbar.tsx
│   └── YouTubeVideo.tsx
└── lib/supabase/
    ├── client.ts
    └── server.ts
```

## Database Schema

### Core Tables

**campaigns**
- Basic campaign info, goals, progress, images, videos

**donations**
- Donation records with donor info, messages, anonymous option

**admin_users**
- Grant admin privileges to specific users

**badges**
- Badge definitions (First Donation, Super Supporter, etc.)

**user_badges**
- Track which badges users have earned

### Badge System

Users automatically earn badges when:
- Making first donation
- Making 5, 10+ donations
- Creating first/5+ campaigns
- Raising $1,000, $10,000+
- Donating $500+ total

## Admin Setup

### Become an Admin

1. Create an account at `/signup`
2. Get your user ID from database:
   ```bash
   psql postgresql://postgres:postgres@localhost:54322/postgres -c "SELECT id, email FROM auth.users"
   ```
3. Make yourself admin:
   ```bash
   psql postgresql://postgres:postgres@localhost:54322/postgres -c "SELECT make_admin('YOUR-USER-ID')"
   ```
4. Refresh - you'll see "Admin" link in navbar

### Admin Features

- View all platform statistics
- Manage/delete any campaign
- View all donations
- Manage admin users at `/admin/manage`
- Grant or revoke admin privileges

## Campaign Categories

- Medical
- Education
- Emergency
- Nonprofit
- Other

## Security

- Row Level Security (RLS) on all tables
- Users can only modify their own campaigns
- Public read access for campaigns/donations
- Authenticated users can create campaigns/donations
- Admin-only access to management features

## Production Deployment

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run all SQL schema files in Supabase SQL editor
3. Update environment variables with your project credentials
4. Deploy to Vercel, Netlify, or any Next.js hosting

## Future Enhancements

- Payment integration (Stripe/PayPal)
- Email notifications
- Social sharing features
- Campaign updates/comments
- Multi-currency support
- Real-time donation feeds

## License

MIT

---

**AIDME** - Helping people help people.
