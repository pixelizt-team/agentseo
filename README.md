# Pixelizt SEO Agent

A dashboard where the Pixelizt team adds clients and uploads their files. Later phases add the AI agent that writes the SEO + AEO handover. See `CLAUDE.md` for the full plan.

## Phase 1 (done in this version)

- Team login (email + password)
- Client list and "Add a client" form
- Client page: details, upload files (any kind, up to 50 MB each), download, delete

## One-time setup

### 1. Supabase (database, logins, file storage)

1. Open your Supabase project.
2. Go to **SQL Editor → New query**, paste everything from `supabase/migrations/0001_init.sql`, and click **Run**.
   This creates the tables, the security rules and a private file bucket called `client-uploads`.
3. Add each teammate's email to the team list (same SQL Editor):
   ```sql
   insert into team_members (email) values ('name@example.com');
   ```
4. Create their login: **Authentication → Users → Add user → Create new user** (email + password).
5. Stop strangers from signing up: **Authentication → Sign In / Providers → turn off "Allow new users to sign up"**.

Only emails in `team_members` can see or change any data, even if someone else gets a login.

### 2. Keys

Copy `.env.example` to `.env.local` and fill in the two values from **Supabase → Project Settings → API**:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

On Vercel, add the same two values in **Project → Settings → Environment Variables**.

### 3. Run it on a computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
