# Personal Portfolio — Editorial Edition

Single-page portfolio built with React, Vite, Tailwind CSS v4, and an Express + MongoDB contact API.

## Project Structure

```text
portfolio/
├── package.json        # Root concurrently scripts (dev, build, start, lint)
├── README.md
├── client/             # React + Vite + Tailwind CSS v4
│   ├── src/
│   │   ├── data/content.js
│   │   ├── components/
│   │   ├── sections/
│   │   ├── hooks/
│   │   └── lib/
└── server/             # Express + Mongoose + Nodemailer API
    └── src/
        ├── config/
        ├── models/
        ├── middleware/
        ├── routes/
        └── utils/
```

## Setup

### 1. Install dependencies

```bash
npm install
npm install --prefix client
npm install --prefix server
```

### 2. Configure environment variables

Copy the example files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Fill in `server/.env`:
- `PORT`: `5000`
- `MONGODB_URI`: MongoDB Atlas connection string
- `CLIENT_ORIGIN`: `http://localhost:5173` (or your deployed frontend URL)
- `ADMIN_TOKEN`: long random secret for `/api/admin/messages`
- `IP_HASH_SALT`: random string used when hashing client IPs with SHA-256
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`: SMTP credentials for email alerts (optional during local dev; if omitted or failing, messages are still saved to MongoDB)

In development, Vite proxies `/api` to `http://localhost:5000`, so `VITE_API_URL` can be left empty locally. Set `VITE_API_URL` in production if the API is hosted on a separate origin.

### 3. Run locally

```bash
npm run dev
```

This starts both `client` (`http://localhost:5173`) and `server` (`http://localhost:5000`) concurrently.

Other root scripts:
- `npm run dev:client` — Vite dev server only
- `npm run dev:server` — Express API with `--watch`
- `npm run build` — Production build for `client`
- `npm run start` — Production start for `server`
- `npm run lint` — ESLint check for `client`

---

## Editing Content

All portfolio copy and data live in **`client/src/data/content.js`**:
- `profile`: name, role, supporting line, status, college, CES link, bio, and `currently` list.
- `socials`: email, GitHub, LinkedIn, and resume PDF link.
- `skills`: grouped skill lists.
- `projects`: 3 featured case studies (`featured: true`) and compact index items (`featured: false`).
- `achievements`: hackathon ledger entries (automatically sorted newest first).

You do not need to edit any `.jsx` files to update your content.

---

## Deployment

### Database: MongoDB Atlas (Free Tier)
1. Create an M0 cluster on MongoDB Atlas.
2. Create a database user with read/write permissions.
3. Under **Network Access**, add your Render/Railway outbound IPs—or `0.0.0.0/0` if your host uses dynamic IPs—and keep `ADMIN_TOKEN` + strong DB credentials.
4. Copy the connection string into `MONGODB_URI`.

### API: Render or Railway
- **Root directory**: `server`
- **Build command**: `npm install`
- **Start command**: `npm start`
- **Environment variables**:
  - `NODE_ENV=production`
  - `PORT=5000` (or platform default)
  - `MONGODB_URI`
  - `CLIENT_ORIGIN=https://your-portfolio-domain.vercel.app`
  - `ADMIN_TOKEN`
  - `IP_HASH_SALT`
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`

### Client: Vercel or Netlify
- **Root directory**: `client`
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Environment variables**:
  - `VITE_API_URL=https://your-api-domain.onrender.com`

### Testing End-to-End After Deploying
1. Visit `https://your-api-domain/api/health` and confirm `{ "ok": true }`.
2. Submit a test message through the deployed portfolio Contact form.
3. Verify you receive the email notification and can query the saved message:
   ```bash
   curl -H "x-admin-token: YOUR_ADMIN_TOKEN" "https://your-api-domain/api/admin/messages?status=unread"
   ```

---

## `[PLACEHOLDER]` Checklist

Search for `[` across `client/src/data/content.js` and `client/index.html` and replace:

- [ ] `[YOUR-DOMAIN]` Open Graph URL in `client/index.html`
- [ ] `[EMAIL]`, `[GITHUB URL]`, `[LINKEDIN URL]`, `[RESUME URL OR /resume.pdf]` in `socials`
- [ ] `[PROJECT NAME 1..3]`, `[SHORT DESCRIPTION...]`, `[GITHUB REPO URL]`, `[LIVE DEMO URL]` in `projects`
- [ ] `[HACKATHON NAME 1..3]`, `[ORGANIZER / INSTITUTION]`, `[WINNING PROJECT 1]`, `[PROJECT NAME 2..3]`, `[YOUR ROLE...]`, `[TEAM SIZE...]`, optional `image` paths, and `links` in `achievements`
