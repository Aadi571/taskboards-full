# TaskBoards (Next.js) — Full Stack Assessment

This is the full TaskBoards app built to match the assessment PDF requirements.

## Features
- Next.js (Pages router) frontend + API routes as backend
- Tailwind CSS for UI
- JWT auth stored in httpOnly cookie
- In-memory JSON store (no database)
- Create multiple boards, CRUD tasks inside boards
- Protected API routes & client-side protected pages
- Demo user seeding endpoint: `/api/_init`

## Run locally
1. Install dependencies
```bash
npm install
```

2. (Optional) Set environment variable
```bash
export JWT_SECRET="your_strong_secret"
```

3. Start dev server
```bash
npm run dev
# Open http://localhost:3000
```

4. Seed demo user (optional)
Visit `http://localhost:3000/api/_init` to create demo user:
- Email: demo@taskboard.test
- Password: Demopass123

## Notes
- Data resets on server restart (in-memory store).
- If you see import issues, ensure Node and Next support the used syntax. This project mixes CommonJS for server code and ESM for React pages (compatible with Next.js).
