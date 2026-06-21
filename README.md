# AsaPhAI

**AI-Powered Development Environment**

A complete frontend UI for an AI coding interface. Zero backend connected — all integration points are marked with `// TODO` comments for easy backend wiring.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS 4** (styling)
- **shadcn/ui** (components)
- **motion** (animations)
- **lucide-react** (icons)
- **zustand** (state management)
- **react-router-dom v7** (routing)

## Pages

| Route | Page |
|-------|------|
| `/` | Landing page |
| `/about` | About page |
| `/contact` | Contact page |
| `/login` | Login |
| `/signup` | Sign Up |
| `/forgot-password` | Forgot Password |
| `/dashboard` | Dashboard |
| `/chat` | AI Chat Interface |
| `/projects` | Projects |
| `/settings` | Settings |
| `/profile` | Profile |

## Getting Started

```bash
npm install
npm run dev
```

## Connecting Your Backend

Search for `// TODO:` comments throughout the codebase. Each one marks an exact integration point:

- `POST /api/auth/login` — Login
- `POST /api/auth/register` — Sign up
- `POST /api/auth/forgot-password` — Password reset
- `GET /api/projects` — Fetch projects
- `POST /api/chat/message` — AI chat response
- `GET /api/user/profile` — User profile
- `PATCH /api/user/profile` — Update profile
- `GET /api/user/api-keys` — API keys
- `POST /api/user/api-keys` — Create API key
- `DELETE /api/user/api-keys/:id` — Delete API key

## License

MIT
