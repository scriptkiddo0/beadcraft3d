# Supabase setup for Haylo BeadCraft 3D

This branch adds the first customer-account layer while keeping the existing Three.js bracelet editor as the rendering and editing engine.

## 1. Create a Supabase project

Create a project at https://supabase.com. In **Project Settings → API**, copy:
- Project URL
- Publishable key (starts with `sb_publishable_`)

Do not use a secret key or legacy `service_role` key in the app.

## 2. Create the database tables and security policies

Open **SQL Editor** in the Supabase dashboard and run the complete contents of `supabase/schema.sql`.

The script creates:
- `customer_profiles`
- `customer_designs`
- `customer_orders`
- Row Level Security (RLS) policies that restrict customer records to their own account
- A profile trigger for new email signups

Customers can create their own orders, but the customer-side policy only permits the initial `pending_payment` status. Order status changes must be performed by a trusted admin/server workflow, not by the customer app.

## 3. Configure email authentication

In **Authentication → Sign In / Providers**, enable Email. For production, keep email confirmation enabled and configure a trusted SMTP provider.

In **Authentication → URL Configuration**, add the app origins that you use, for example:
- `http://localhost:5173/**` for local Vite development
- `https://localhost/**` for the default Capacitor Android web origin
- Your production website origin, if deployed

Use the exact origin configured by your app. Email confirmation and password-recovery links must return to an allowed redirect URL.

## 4. Add local environment values

Copy `.env.example` to `.env.local` in the repository root and replace the placeholders:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

Never commit `.env.local`. Never put a Supabase secret key in a Vite variable; Vite variables are included in the client app.\n\nFor APK builds through GitHub Actions, add two repository Actions secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. The Android workflow passes those values into Vite during the build. The publishable key is intended for client apps; RLS remains responsible for protecting customer data.

## 5. Install and build

```bash
npm install
npm run build
```

For Android:

```bash
npx cap sync android
```

Then run the existing Android build workflow.

## Current first-stage behavior

- Email signup, email/password sign-in, sign-out, and password-reset request
- Saved designs are stored per account in `customer_designs`
- A saved design can be reopened in the existing Three.js editor
- Customers can create an order from a saved design
- Customers can view their order history and current status

## Important MVP limitations

- Prices are estimates based on the current per-bead price setting. A trusted server-side catalog and price calculation must be added before accepting online payment.
- Order creation currently collects delivery details through simple prompts. A polished checkout form, payment gateway, and admin order-management screen are later steps.
- Imported image data is currently kept in the design JSON. A private Supabase Storage bucket should be added before large-scale use.
- The customer UI is a first functional layer; responsive and Android-device testing is still required.
