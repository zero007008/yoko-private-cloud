# Yoko Private Cloud

Mobile-first private family file storage, designed for use from a phone browser.

## Architecture
- Cloudflare Worker: same-origin web UI and authenticated API.
- Cloudflare D1: file metadata, rate limits, and audit events. File bytes are never stored in D1.
- Supabase Auth: email/password authentication.
- Supabase Storage: private `family-files` bucket.
- Supabase Postgres: family membership, invite codes, and row-level access control.

## Current features
- Email/password sign-up and sign-in.
- Each new account receives a private family space and Owner role.
- Owners/Admins can create 7-day invite codes for Members or Admins.
- Members can join another family using an invite code.
- Upload, list, download, rename, and delete family files.
- Family members can read files in their family space; owners/admins can delete any family file.
- File size cap: 50 MB.

## Security
- Browser uses only the Supabase publishable key.
- Worker validates access tokens through Supabase Auth's `/auth/v1/user` endpoint.
- Supabase RLS restricts family membership and Storage object access.
- Upload paths are scoped to `family_id/user_id/file`.
- Worker API includes per-user rate limiting, same-origin checks, nonce-based script CSP, and audit events.
- No service-role key, database password, or private API secret is stored in this repository.

## Resources
- Supabase project: `yoko-private-cloud`
- Cloudflare Worker: `yoko-private-cloud`
- Cloudflare D1: `yoko-private-cloud`
- D1 binding: `DB`

## Deployment
The deployed Worker entrypoint is `src/worker.js`. It serves the app at `/` and the health endpoint at `/health`.


## App URL
- https://yoko-private-cloud.fieldjournal.workers.dev
