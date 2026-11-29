# Sana Matusala — Developer Portfolio

A full-stack developer portfolio for showcasing projects, technical skills, professional experience, certifications, and writing. The site includes a private content-management dashboard backed by a REST API and PostgreSQL, so portfolio content can be updated without changing the frontend.

**Live portfolio:** [sana-matusala-portfolio.vercel.app](https://sana-matusala-portfolio.vercel.app)

**Developer:** [Sana Matusala](https://github.com/matusalasana)

## Highlights

- Responsive portfolio pages for projects, project details, blog posts, about, and contact.
- Home page sections populated from backend data, including projects, skills, experience, certifications, recent posts, and current work.
- Admin dashboard for creating, editing, and deleting portfolio content.
- Protected write endpoints using cookie-based JWT authentication; public visitors can read published portfolio data.
- Contact form with an admin inbox.
- Markdown blog rendering, downloadable resume, image uploads through Cloudinary, and light, dark, and terminal themes.
- PostgreSQL persistence with Drizzle ORM and Zod request validation.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, React Router, TanStack Query, React Hook Form, Zod, Tailwind CSS 4, daisyUI |
| Backend | Node.js, Express, TypeScript, Drizzle ORM, PostgreSQL, Zod |
| Services | Neon PostgreSQL, Cloudinary |
| Deployment | Vercel (client), Render (API) |

## Repository layout

```text
client/  React + Vite application
  public/  Portfolio photo and downloadable resume
  src/
    api/ components/ context/ hooks/ layouts/
    pages/ routes/ schema/ styles/ types/ utils/
server/  Express API
  src/
    configs/ db/ middleware/ modules/ routes/ templates/ utils/
```

The API is organized by resource under `server/src/modules`. Each resource contains route, controller, service, repository, and validation modules where applicable. Client API hooks live under `client/src/hooks` and use TanStack Query to refresh resource data after changes.

## Run locally

### Requirements

- Node.js 20 or newer and npm
- PostgreSQL database (a [Neon](https://neon.tech) database is supported)
- [Cloudinary](https://cloudinary.com) account for image uploads

### Install

```bash
git clone https://github.com/matusalasana/dev-portfolio.git
cd dev-portfolio
npm --prefix server install
npm --prefix client install
```

### Configure the API

Create `server/.env`:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | — | PostgreSQL connection string |
| `JWT_SECRET` | Yes | — | Secret for signing authentication tokens |
| `ADMIN_EMAIL` | Yes for current-work management | — | Email address authorized to manage the home-page current-work items |
| `CLIENT_ORIGIN` | Yes | — | Allowed frontend origin, such as `http://localhost:5173` |
| `CLOUDINARY_CLOUD_NAME` | Yes | — | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | — | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | — | Cloudinary API secret |
| `PORT` | No | `3000` | API listening port |
| `SERVER_ORIGIN` | No | `http://localhost:3000` | Public API origin |
| `COOKIE_MAX_AGE` | No | 7 days | Authentication cookie lifetime in milliseconds |
| `PWD_SALT_ROUNDS` | No | `12` | bcrypt password-hash cost |

The client uses `/api/v1` in production and `http://localhost:3000/api/v1` in development. Set `VITE_ADMIN_LOGIN_URL` in `client/.env` to choose the login path; the default is not configured in source, so define a path such as `/your-login-path` for local work.

### Initialize the database

From `server/`, push the Drizzle schema to your configured database:

```bash
npm run push
```

Alternatively, generate and apply migrations with `npm run generate` and `npm run migrate`. The schema push includes the `currently_working` table used by the home-page section. `npm run schema:drop` destructively drops and recreates the public database schema; do not run it against data you need.

### Start development servers

Run each command in its own terminal:

```bash
cd server && npm run dev
cd client && npm run dev
```

The API is available at `http://localhost:3000`; Vite serves the client at `http://localhost:5173`.

## Content management and API

All API routes are mounted at `/api/v1`. Resource reads are public. Creating, updating, or deleting content requires a valid authentication cookie.

| Resource | Endpoint |
| --- | --- |
| Authentication | `/auth` |
| Projects | `/projects` |
| Categories | `/categories` |
| Blog posts | `/blogs` |
| Skills | `/skills` |
| Experience | `/experiences` |
| Certifications | `/certifications` |
| Current work | `/currently-working` |
| Contact messages | `/messages` |
| Admin dashboard data | `/admin` |

The admin dashboard is available under `/admin` after authentication. Set `ADMIN_EMAIL` to the administrator account’s email before using **Currently Working** to add, edit, remove, and order items displayed in the home-page section. Read access stays public; create, update, and delete requests are restricted on the API to that configured administrator.

Image uploads use Multer and Cloudinary. The database stores the resulting asset URLs rather than local uploaded files.

## Scripts

### Client

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production client build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Server

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with `tsx watch` |
| `npm run build` | Bundle the API into `dist/` |
| `npm start` | Run the built API |
| `npm run check` | Type-check without emitting files |
| `npm run generate` | Generate Drizzle migrations |
| `npm run migrate` | Apply migrations |
| `npm run push` | Push the Drizzle schema to PostgreSQL |

## Deployment

- Deploy `client/` to Vercel and configure its API rewrite in `client/vercel.json`.
- Deploy `server/` to a Node.js host such as Render with build command `npm run build` and start command `npm start`.
- Configure the API environment variables on the backend host and set `VITE_ADMIN_LOGIN_URL` for the frontend build.
- Use a managed PostgreSQL database such as Neon and configure Cloudinary credentials for media uploads.

## Contact

- Portfolio: [sana-matusala-portfolio.vercel.app](https://sana-matusala-portfolio.vercel.app)
- GitHub: [github.com/matusalasana](https://github.com/matusalasana)
- LinkedIn: [linkedin.com/in/sana-matusala-b111a7366](https://www.linkedin.com/in/sana-matusala-b111a7366)
- Telegram: [t.me/sana1514](https://t.me/sana1514)
