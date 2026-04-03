# VectorShip Pricing Spec

> Model: Credit-based, no freemium, subscription later

## Core Unit

1 credit = 1 session

### A session includes

- 1 initial generation (5-6 AI-generated SVG elements)
- 3 regeneration rounds (included)
- Unlimited canvas editing (recolor, reposition, resize, layers)
- Unlimited exports in all formats (iOS, Android, Web, SVG, PNG, OG)
- Permanent session storage (return anytime, re-export anytime)
- Additional regeneration rounds beyond 3: 1 credit each

## Pricing Tiers (MVP Launch)

| Tier | Price | Sessions | Per-session | Notes |
|------|-------|----------|-------------|-------|
| Starter | $9 | 3 | $3.00 | Entry point, impulse buy |
| Pro | $29 | 15 | $1.93 | Price anchor, bulk discount |

- Credits never expire
- No free tier, no freemium
- Refund: unused credits refundable within 24h of purchase

## User Flow

```
Landing page ("Create Your Logo" CTA)
    ↓
Auth wall (Auth.js — Google OAuth / email)
    ↓
No credits → Pricing page (Starter $9 / Pro $29)
    ↓
Polar.sh Checkout → webhook → credit user's DB
    ↓
Has credits → Intake flow → Generate (deduct 1 credit) → Canvas → Export
    ↓
Returning user → Dashboard → open existing session (free) or new session (1 credit)
```

## Gating Rules

| Action | Cost | Gate |
|--------|------|------|
| Sign up / log in | Free | Auth.js |
| View dashboard | Free | Auth required |
| Start new session (generate) | 1 credit | Credit check before generation |
| Regeneration (rounds 1-3) | Free | Included in session |
| Regeneration (round 4+) | 1 credit | Credit check, canvas/export still work if blocked |
| Canvas editing | Free | Always available on owned sessions |
| Export (any format) | Free | Always available on owned sessions |
| Re-export existing session | Free | Always available |

## Zero Credits Behavior

- **New session:** blocked → redirect to pricing page
- **Regen beyond cap:** blocked → "Buy more credits to keep iterating" — canvas and export remain functional
- **Existing sessions:** fully accessible (edit, export, re-export)

## Tech Stack for Billing

| Concern | Tool |
|---------|------|
| Auth | Auth.js (already in place) + Prisma |
| Checkout + billing | Polar.sh |
| Webhook receiver | `/api/webhooks/polar` route |
| Credit ledger | Prisma — `credit_transactions` table |
| Session deduction | Server-side check before calling agent |

## Schema Additions

```
Table: credit_transactions
─────────────────────────
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users(id)
type            TEXT CHECK (type IN ('purchase', 'spend', 'refund'))
amount          INTEGER (positive for purchase/refund, negative for spend)
balance_after   INTEGER
polar_order_id  TEXT (nullable, set on purchase/refund)
session_id      UUID (nullable, set on spend)
description     TEXT
created_at      TIMESTAMPTZ DEFAULT now()
```

User balance derived from: `SUM(amount) FROM credit_transactions WHERE user_id = ?`
Or denormalized as `credits_balance` on the users table for fast reads.

## Post-MVP Subscription

Launches when V1.2 (icon packs) or V2 (team workspaces) ships — whichever comes first.

| Tier | Price | Includes |
|------|-------|---------|
| Pro Monthly | $19/mo | 10 sessions/month + unlimited regens + post-MVP features |
| Pro Annual | $149/yr | Same, ~35% discount |
| Credit packs | Still available | For occasional users |

## Landing Page Placeholders

- Hero section: placeholder for demo video/GIF
- Example gallery: placeholder grid for generated logo showcases
- "What you get" section: static content describing export formats
- Pricing section: two-tier cards (Starter / Pro) with Polar checkout buttons
- Social proof section: placeholder for testimonials
