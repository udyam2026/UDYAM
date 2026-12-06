# Supabase setup for UDYAM 2.0

UDYAM uses Supabase Auth and Postgres for accounts and persistent business data. The application deliberately uses the public anon/publishable key with Row Level Security; never put a Supabase service-role key in the browser or commit it to GitHub.

## 1. Create a Supabase project

1. Create a project at https://supabase.com/dashboard.
2. Open **Project Settings → API**.
3. Copy the Project URL and the publishable/anon key.
4. Add them to your local or deployment environment as:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Use the same two values in the hosting platform's build environment. The public values are embedded in the client bundle at build time.

## 2. Create the database tables

1. Open **SQL Editor** in the Supabase dashboard.
2. Open `supabase/migrations/202612060001_initial_udyam_schema.sql` from this repository.
3. Paste the full SQL into a new query and run it.

The migration creates user profiles, one business profile per account, and persistent UDYAM/KUBER/SETU conversations. Row Level Security policies restrict records to the signed-in owner.

## 3. Configure authentication

In **Authentication → URL Configuration**:
- Set the Site URL to your deployed app URL (for local development, `http://localhost:3000`).
- Add these Redirect URLs:
  - `http://localhost:3000/auth/callback`
  - `https://YOUR-DOMAIN/auth/callback`

In **Authentication → Providers**:
- Enable Email. Configure email confirmation to match your product policy.
- Enable Google and add the Google OAuth Client ID and Client Secret from Google Cloud.
- Enable Azure (Microsoft) and add the Microsoft Entra application credentials. Configure the provider's requested email scope if prompted.

For OAuth providers, copy the callback URL shown by Supabase into the provider's allowed redirect/callback URLs. Supabase's provider setup screen is authoritative for the exact callback URL.

## 4. Run the app

Copy `.env.example` to `.env.local` and fill in the two Supabase values. Keep `.env.local` private.

For Docker Compose, put the same variables in a local `.env` file before building. Compose passes the public Supabase values as Docker build arguments. The Ollama URL defaults to `http://host.docker.internal:11434` inside Docker so a local container can reach Ollama on the host.

## Current AI hosting limitation

The current AI routes call an Ollama-compatible service using `UDYAM_OLLAMA_URL` and `UDYAM_OLLAMA_MODEL`. A local Ollama process is not automatically available to a cloud deployment. For production, deploy Ollama on a reachable private server or replace the model transport with a hosted inference service. Do not expose an unauthenticated Ollama endpoint to the public internet.

## What is persisted

- Authenticated user identity and display name.
- Business profile, current pathway and onboarding transcript.
- KUBER and SETU conversation history.

The app uses the signed-in user's session and Supabase Row Level Security. No service-role key is required by the web application.
