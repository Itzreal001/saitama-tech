# SaitamaTech - AI Tools & SaaS Platform

A bold, industrial Brutalist AI-powered web platform offering a suite of productivity tools under a freemium model.

## 🎨 Design Philosophy

**Brutalist Aesthetic**: Stark black background, oversized white typography, vivid red structural dividers. Raw form meets function with zero ornamentation.

## 🚀 Features

### Authentication
- **Manus OAuth**: Seamless login/signup with automatic user creation
- **Session Management**: Secure cookie-based sessions with automatic logout

### AI Tools (Streaming)
1. **README Generator** (10 credits)
   - Generate professional GitHub README files
   - LLM-powered with project details input
   - Streaming text output

2. **Resume Builder** (20 credits)
   - Create ATS-friendly resumes
   - Professional document generation
   - Streaming output

3. **Birthday Message Generator** (5 credits)
   - Personalized birthday messages
   - Multiple tone options (formal, casual, funny, heartfelt)
   - Real-time generation

### Utility Tools (Free)
4. **Password Strength Checker**
   - Real-time password analysis
   - Character type validation
   - Security recommendations
   - No credits required

5. **Markdown Editor**
   - Live preview editor
   - Export to MD and HTML
   - Syntax guide included

### Freemium System
- **Free Tier**: 100 credits/month
- **Pro Tier**: 500 credits/month ($9/month)
- **Enterprise**: Unlimited credits ($29/month)
- **Pay-Per-Use**: Buy additional credits anytime

### User Features
- **Dashboard**: Tool navigation, credits display, subscription tier
- **Profile Page**: Account info, plan details, sign out
- **Upgrade Page**: Plan selection, credit purchase, pricing
- **Owner Notifications**: Automatic alerts for signups and upgrades

## 🏗️ Architecture

### Frontend
- **React 19** with TypeScript
- **Tailwind CSS 4** for styling
- **Wouter** for routing
- **tRPC** for type-safe API calls
- **Streamdown** for markdown rendering

### Backend
- **Express 4** server
- **tRPC 11** for RPC procedures
- **Drizzle ORM** for database access
- **MySQL/TiDB** database
- **Manus OAuth** for authentication

### Database Schema
- `users`: User accounts with OAuth integration
- `subscriptions`: User subscription tiers and billing
- `creditTransactions`: Credit usage history
- `toolUsageHistory`: Tool usage analytics

## 📁 Project Structure

```
client/
  src/
    pages/
      Landing.tsx           ← Public landing page
      Home.tsx              ← Authenticated dashboard
      Profile.tsx           ← User profile
      Upgrade.tsx           ← Subscription/credit purchase
      ToolReadmeGenerator.tsx
      ToolResumeBuilder.tsx
      ToolBirthdayMessage.tsx
      ToolPasswordChecker.tsx
      ToolMarkdownEditor.tsx
    components/
      StreamingOutput.tsx   ← Real-time text rendering
    lib/trpc.ts            ← tRPC client setup
    index.css              ← Brutalist design tokens

server/
  routers/
    aiTools.ts             ← AI tool procedures
    notifications.ts       ← Owner notification procedures
  db.ts                    ← Database query helpers
  routers.ts               ← Main router setup

drizzle/
  schema.ts                ← Database schema
  migrations/              ← Generated SQL migrations
```

## 🔧 Development

### Setup
```bash
pnpm install
pnpm dev
```

### Build
```bash
pnpm build
pnpm start
```

### Testing
```bash
pnpm test
```

### Database
```bash
pnpm drizzle-kit generate  # Generate migrations
pnpm drizzle-kit migrate   # Apply migrations
```

## 🎯 Key Implementation Details

### Streaming AI Responses
- LLM responses are generated via `invokeLLM` helper
- `StreamingOutput` component renders text character-by-character
- All AI tools validate user credits before generation
- Credits are deducted after successful generation

### Credit System
- Free tier: 100 credits/month
- Each tool costs a fixed number of credits
- Insufficient credits throw FORBIDDEN error
- Credit transactions are logged for analytics

### Owner Notifications
- `notifyOwner` helper sends alerts to platform owner
- Triggered on signup and subscription upgrades
- Uses Manus built-in notification API

### Authentication Flow
1. User clicks "Sign Up" on landing page
2. Redirected to Manus OAuth portal
3. OAuth callback creates/updates user in database
4. Session cookie set automatically
5. Redirected to dashboard

## 🎨 Brutalist Design System

### Colors
- **Background**: Pure black (`#000000`)
- **Foreground**: Pure white (`#FFFFFF`)
- **Primary**: Vivid red (`oklch(0.5 0.3 25)`)
- **Border**: Dark gray (`#222222`)

### Typography
- **Font**: System monospace (SF Mono, Consolas, Monaco)
- **Sizes**: Oversized headings (5xl-7xl), condensed tracking
- **Weight**: Bold uppercase for emphasis

### Layout
- **Dividers**: Full-width red horizontal lines
- **Spacing**: Generous padding and margins
- **Alignment**: Centered, rigorously structured
- **Borders**: 1px solid borders on all cards

## 📊 Testing

### Unit Tests
- 11 passing vitest tests
- AI tools procedures with mocked LLM
- Credit validation and deduction flows
- Error handling for insufficient credits

### Manual Testing Needed
- Streaming response rendering in browser
- End-to-end credit deduction flow
- Authentication with Manus OAuth
- Subscription upgrades and downgrades

## 🚀 Deployment

### Prerequisites
- Manus project with web-db-user features
- MySQL/TiDB database configured
- Environment variables set (OAuth, API keys)

### Deploy Steps
1. Create checkpoint via `webdev_save_checkpoint`
2. Click "Publish" in Manus Management UI
3. Configure custom domain if desired
4. Test all features in production

## 📝 Environment Variables

Auto-injected by Manus:
- `DATABASE_URL`: Database connection string
- `JWT_SECRET`: Session signing secret
- `VITE_APP_ID`: OAuth application ID
- `OAUTH_SERVER_URL`: OAuth backend URL
- `VITE_OAUTH_PORTAL_URL`: OAuth login portal
- `BUILT_IN_FORGE_API_URL`: Manus LLM API endpoint
- `BUILT_IN_FORGE_API_KEY`: Manus LLM API key

## 🔐 Security

- **OAuth Only**: No password storage, Manus OAuth handles auth
- **Session Cookies**: Secure, httpOnly, sameSite=none
- **Credit Validation**: Server-side validation before generation
- **LLM Integration**: API keys stored server-side only
- **Database**: Parameterized queries via Drizzle ORM

## 📚 API Reference

### AI Tools
- `trpc.tools.generateReadme(input)` - Generate README
- `trpc.tools.generateResume(input)` - Generate resume
- `trpc.tools.generateBirthdayMessage(input)` - Generate birthday message

### Notifications
- `trpc.notifications.notifySignup()` - Notify owner of signup
- `trpc.notifications.notifyUpgrade(input)` - Notify owner of upgrade

### Auth
- `trpc.auth.me.useQuery()` - Get current user
- `trpc.auth.logout.useMutation()` - Sign out

## 🎓 Learning Resources

- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

## 📄 License

MIT

## 🙋 Support

For issues or questions, contact the SaitamaTech team.

---

**Built with Manus** - The AI-powered web development platform.
