# Manufacturing Excellence Advisory Website

A React + Vite frontend, Express API and PostgreSQL database for a manufacturing consultancy website.

## What is included

- Responsive Home, About, Services, Why Choose Me and Contact pages.
- Shared navigation and footer with mobile navigation.
- Contact form connected to an Express API.
- Server-side form validation with Zod.
- PostgreSQL persistence for contact enquiries.
- Helmet security headers, CORS allow-list, JSON body size limit, contact-form rate limiting and parameterized SQL.
- Liveness and database-readiness endpoints.

> The project is a solid development foundation, not a claim that the site is fully production-certified. Before going live, configure real contact details, production hosting, HTTPS, database backups, email notifications, monitoring, tests and a privacy notice suitable for your business.

## 1. Required software

- Node.js 22.12 or newer (use a current LTS release).
- VS Code.
- Docker Desktop with Docker Compose (recommended for the local PostgreSQL database).
- Git (recommended).

Check Node and npm in the VS Code terminal:

```powershell
node -v
npm -v
```

## 2. Open the project in VS Code

1. Extract the ZIP file.
2. In VS Code, choose **File → Open Folder**.
3. Select the extracted `manufacturing-consulting-website` folder.
4. Open **Terminal → New Terminal**. Run all commands below from this root folder unless instructed otherwise.

## 3. Install packages

```powershell
npm install
```

This installs the root development tool and both workspace packages.

## 4. Create the backend environment file

In PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
```

The example settings match the Docker Compose database below. Do not commit `backend/.env`; it is ignored by Git. Change the development password before using any shared or hosted environment.

## 5. Start PostgreSQL

Make sure Docker Desktop is running, then run:

```powershell
docker compose up -d db
```

The first start creates the `production_consulting` database and runs `database/init.sql`, which creates the `contact_inquiries` table. Check the container:

```powershell
docker compose ps
```

If you already had the database volume before adding or changing `database/init.sql`, run the SQL manually:

```powershell
Get-Content database/init.sql | docker compose exec -T db psql -U consulting_user -d production_consulting
```

## 6. Start the frontend and backend

From the root folder:

```powershell
npm run dev
```

You should see two processes:

- Frontend: `http://127.0.0.1:5173`
- Backend API: port `4000`

Open `http://127.0.0.1:5173` in your browser. Keep the terminal open while developing. Press `Ctrl + C` to stop both processes.

## 7. Check the backend

Open these URLs in a browser:

- `http://127.0.0.1:4000/api/health` — confirms the API process is running.
- `http://127.0.0.1:4000/api/ready` — confirms the API can connect to PostgreSQL.

The readiness endpoint should return `{"status":"ready","database":"connected"}`.

## 8. Test the contact form

1. Open the website and select **Contact**.
2. Enter a name, work email, company (optional), consultancy area and a message of at least 20 characters.
3. Submit the form.
4. The page should show a success message.

To confirm that the enquiry was stored in PostgreSQL:

```powershell
docker compose exec db psql -U consulting_user -d production_consulting -c "SELECT id, name, email, company, service, status, created_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 10;"
```

## 9. Production build check

```powershell
npm run build
```

The compiled frontend is written to `frontend/dist/`. The API is started with:

```powershell
npm start
```

For a real deployment, host the frontend and API over HTTPS, set `CLIENT_ORIGIN` to the exact public frontend origin, set `DATABASE_URL` to a managed PostgreSQL connection string, and use a strong secret/password. If the database provider requires TLS, follow its `pg` SSL connection instructions. Never use the development database password in production.

## Folder guide

```text
manufacturing-consulting-website/
├── frontend/
│   ├── src/
│   │   ├── components/       # Shared navigation, footer and reusable cards
│   │   ├── pages/            # Home, About, Services, Why Choose Me, Contact
│   │   ├── lib/              # Frontend API helpers
│   │   ├── App.jsx           # Page routes
│   │   └── styles.css        # Responsive site design
│   └── vite.config.js        # Local /api proxy
├── backend/
│   ├── src/
│   │   ├── config/           # Environment and database connection
│   │   ├── routes/           # Health and contact endpoints
│   │   ├── app.js            # Express middleware and routes
│   │   └── server.js         # API startup and graceful shutdown
│   └── .env.example
├── database/
│   └── init.sql              # Contact enquiry table and index
└── docker-compose.yml        # Local PostgreSQL service
```

## Important customizations before publishing

Search the project for and replace:

- `Manufacturing Excellence Advisory` with the final business/consultant brand name.
- `parveenrai@secureconnects.in` with the real professional email address.
- `+91 9870108461` with the real business phone number.
- The generic consultant identity and stock imagery with the consultant's approved portrait and genuine manufacturing photographs.
- Any service wording that does not accurately describe the consultant's experience or actual scope of work.

Do not add client logos, testimonials, certifications, quantified savings or specific results unless they are verified and permission has been obtained.
