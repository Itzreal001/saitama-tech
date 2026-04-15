# SaitamaTech Architecture & Design Document

## Overview

**SaitamaTech** is a bold, Brutalist-designed AI Tools & SaaS platform offering a suite of productivity tools under a freemium monetization model. The platform combines industrial aesthetic with cutting-edge AI capabilities, delivering streaming responses for a dynamic user experience.

## Design Philosophy: Brutalist Aesthetic

The visual identity embraces raw, industrial form with no ornamentation:

- **Color Palette**: Stark black background (#000000) as the dominant canvas, pure white (#FFFFFF) for typography and UI elements, vivid red (#FF0000) for structural dividers and accents
- **Typography**: Oversized, white, condensed sans-serif (e.g., Courier New, IBM Plex Mono, or similar monospace/condensed fonts) for a technical, industrial feel
- **Layout**: Rigorously centered, minimalist compositions with full-width red horizontal dividers as structural elements
- **Interaction**: Minimal animations, direct feedback, no unnecessary ornamentation
- **Spacing**: Generous whitespace (black space) to emphasize content and hierarchy

## Database Schema

### Core Tables

**users**
- `id` (PK, auto-increment)
- `openId` (unique, from Manus OAuth)
- `name`, `email`, `loginMethod`
- `role` (enum: 'user' | 'admin')
- `subscriptionTier` (enum: 'free' | 'pro' | 'enterprise', default: 'free')
- `creditsBalance` (integer, default: 100 for free tier)
- `createdAt`, `updatedAt`, `lastSignedIn`

**subscriptions**
- `id` (PK)
- `userId` (FK → users)
- `tier` (enum: 'free' | 'pro' | 'enterprise')
- `monthlyCredits` (integer)
- `status` (enum: 'active' | 'paused' | 'cancelled')
- `startDate`, `renewalDate`, `endDate`
- `createdAt`, `updatedAt`

**creditTransactions**
- `id` (PK)
- `userId` (FK → users)
- `toolType` (enum: 'readme_generator' | 'resume_builder' | 'birthday_message' | 'password_checker' | 'markdown_editor')
- `creditsUsed` (integer)
- `balanceBefore`, `balanceAfter` (integers)
- `transactionType` (enum: 'usage' | 'purchase' | 'bonus' | 'refund')
- `createdAt`

**toolUsageHistory**
- `id` (PK)
- `userId` (FK → users)
- `toolType` (enum: 'readme_generator' | 'resume_builder' | 'birthday_message' | 'password_checker' | 'markdown_editor')
- `inputData` (JSON, encrypted for sensitive data)
- `outputData` (JSON, truncated for storage)
- `creditsUsed` (integer)
- `completedAt` (timestamp)

## Freemium Model

### Tier Structure

| Feature | Free | Pro | Enterprise |
|---------|------|-----|------------|
| Monthly Credits | 100 | 500 | Unlimited |
| README Generator | Yes (10 credits) | Yes (5 credits) | Yes (2 credits) |
| Resume Builder | Yes (20 credits) | Yes (10 credits) | Yes (5 credits) |
| Birthday Message | Yes (5 credits) | Yes (2 credits) | Yes (1 credit) |
| Password Checker | Unlimited | Unlimited | Unlimited |
| Markdown Editor | Unlimited | Unlimited | Unlimited |
| Export Formats | TXT | PDF, DOCX, MD | All + Custom |
| Priority Support | No | Yes | Yes |
| API Access | No | No | Yes |

### Credit Costs

- **README Generator**: 10 credits (free), 5 credits (pro)
- **Resume Builder**: 20 credits (free), 10 credits (pro)
- **Birthday Message**: 5 credits (free), 2 credits (pro)
- **Password Checker**: Free (unlimited)
- **Markdown Editor**: Free (unlimited)

## API Routes & tRPC Procedures

### Authentication
- `auth.me` → Get current user
- `auth.logout` → Clear session

### User Management
- `user.getProfile` → Fetch user details and subscription info
- `user.updateProfile` → Update name, email
- `user.getUsageHistory` → Fetch credit transactions and tool usage

### Subscription & Credits
- `subscription.getCurrentPlan` → Get active subscription tier
- `subscription.upgradePlan` → Upgrade to pro/enterprise
- `subscription.cancelPlan` → Cancel subscription
- `subscription.purchaseCredits` → Buy additional credits
- `subscription.getAvailableCredits` → Check remaining credits

### AI Tools (All with Streaming)
- `tools.generateReadme` → Stream README generation
- `tools.generateResume` → Stream resume generation
- `tools.generateCoverLetter` → Stream cover letter generation
- `tools.generateBirthdayMessage` → Stream birthday message generation
- `tools.checkPasswordStrength` → Real-time password analysis (no streaming needed)
- `tools.validateToolAccess` → Check if user has enough credits

### System & Notifications
- `system.notifyOwner` → Notify owner of signups/upgrades (internal)

## Frontend Architecture

### Pages
- **Landing** (`/`) → Public landing page with brand showcase and CTAs
- **Home** (`/home`) → Authenticated dashboard with tool navigation
- **Tool Pages** (`/tools/*`) → Individual tool interfaces
  - `/tools/readme-generator`
  - `/tools/resume-builder`
  - `/tools/birthday-message`
  - `/tools/password-checker`
  - `/tools/markdown-editor`
- **Profile** (`/profile`) → User account and subscription management
- **Upgrade** (`/upgrade`) → Subscription tier selection

### Components
- **Brutalist Layout System**: Centered container, full-width red dividers, stark typography
- **DashboardLayout**: Sidebar navigation for authenticated users
- **ToolCard**: Reusable card for tool display with credit cost and CTA
- **StreamingOutput**: Real-time text rendering for LLM responses
- **CreditsDisplay**: Current balance and usage indicators
- **SubscriptionCard**: Tier display with upgrade/downgrade options

## Key Implementation Details

### Streaming LLM Responses
All AI generation tools use server-sent events (SSE) or WebSocket to stream responses word-by-word:
1. Frontend sends request with tool parameters
2. Backend invokes LLM with streaming enabled
3. Response chunks are sent to frontend in real-time
4. Frontend renders text incrementally for dynamic effect
5. Credits are deducted only after successful completion

### Owner Notifications
- **Signup Trigger**: When new user completes OAuth login for the first time
- **Upgrade Trigger**: When user upgrades from free to pro/enterprise
- **Notification Method**: Built-in `notifyOwner()` helper from Manus platform
- **Automatic**: No manual intervention required

### Credit Deduction Flow
1. User initiates tool usage
2. System validates credit availability
3. LLM generation begins (credits reserved)
4. On success: credits deducted, transaction logged
5. On failure: credits refunded, error shown to user

## Security Considerations

- All sensitive data (passwords, personal info) encrypted before storage
- Credit transactions immutable and logged
- Tool usage history kept for analytics and abuse prevention
- Manus OAuth handles authentication securely
- API routes protected with `protectedProcedure` where applicable

## Performance Targets

- Landing page: < 2s load time
- Dashboard: < 1s load time
- Tool generation: Streaming starts within 500ms
- Database queries: < 100ms for user operations

## Monetization Strategy

1. **Freemium**: Free tier with 100 monthly credits
2. **Subscription**: Pro ($9.99/mo, 500 credits) and Enterprise (custom)
3. **Pay-per-use**: Users can purchase additional credits
4. **Upgrade Incentives**: Limited-time bonuses, referral credits

## Future Enhancements

- API access for enterprise tier
- Batch processing for bulk tool usage
- Custom templates for README and resume
- Integration with GitHub, LinkedIn
- Team collaboration features
- Advanced analytics dashboard
