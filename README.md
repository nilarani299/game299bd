# game299bd — Admin Login UI included

This package includes an Admin Login UI (Next.js) and backend auth routes (Express) using JWT stored in httpOnly cookie.

## Key points
- Auth uses JWT stored in an httpOnly cookie set by backend (/api/auth/login).
- Frontend proxies login through /api/admin/login to backend so cookie is set correctly in dev.
- Admin dashboard at /admin/dashboard fetches /api/me to verify auth.
- AdminJS panel remains at backend /admin (if AdminJS is installed and configured).

## Quick steps
1. Start docker-compose (recommended) or run services separately.
2. Run prisma migrations and seed to create admin user.
3. Open http://localhost:3000/admin/login and login with admin credentials.
