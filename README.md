# HackSphere

**A full-stack hackathon management system.** HackSphere runs a hackathon from start to finish: organizers create hackathons and challenges, participants register and form teams, teams submit their projects, judges score them, and a live leaderboard ranks the results.

It has three separate roles (**Admin**, **Participant**, **Judge**), each with its own dashboard, on top of a relational SQL Server database.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?logo=three.js&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-T--SQL-CC2927?logo=microsoftsqlserver&logoColor=white)

---

## Features

### Admin
- **Dashboard** with live counts: hackathons, challenges, teams, submissions, judges, participants, scores and pending team requests
- **Hackathons:** create, edit and delete, with theme, start/end dates and status (Upcoming / Active / Completed)
- **Challenges:** add problem statements to each hackathon with a category, difficulty and description
- **Teams and submissions:** view and manage every team and project
- **Judges:** add judges, set their area of expertise, and manage them
- **Scores:** review all scores given by judges

### Participant
- **Register and log in** as a participant
- **Browse hackathons** and their challenges
- **Create a team** for a hackathon and challenge (the creator becomes team leader)
- **Invite members** by sending team member requests. The rules are checked on the server:
  - a team can have at most **4 members**
  - you cannot invite yourself
  - no duplicate invites and no adding someone who is already a member
- **Accept or reject** invitations from other teams
- **Submit a project** with a title, description, GitHub link and demo link
- View **my teams** and **my submissions**

### Judge
- See all **submissions** with their GitHub and demo links
- **Score** each submission on three criteria, each out of 10:
  **Innovation**, **Technical** and **Presentation**, plus written feedback
- The total score (out of 30) is computed by the database itself

### Leaderboard
- Public page, no login needed
- Ranks teams by their **average total score** across all judges

### UI
- 3D hero and animated cards built with **Three.js / React Three Fiber**
- Glassmorphism cards, animated background, custom cursor and scroll reveal animations (**Framer Motion**)
- Charts on dashboards (**Recharts**), count-up stats and toast notifications

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router 7, Axios |
| UI / animation | Three.js, @react-three/fiber, @react-three/drei, Framer Motion, OGL, Recharts, React Icons |
| Backend | Node.js, Express 5, `mssql` driver, CORS, dotenv |
| Database | Microsoft SQL Server (T-SQL) |

---

## How it works

```
React (Vite) frontend  ──Axios──▶  Express REST API (port 5000)  ──mssql──▶  SQL Server (HackSphereDB)
     │
     └─ role-based routes: /admin/*, /participant/*, /judge/*
```

After login, the user is stored in the browser and a `ProtectedRoute` sends each role to its own dashboard. Every database call uses parameterized queries through `mssql`.

---

## Database design

Ten core tables (see [`database/schema.sql`](database/schema.sql)), plus a `TeamMemberRequests` table for invites:

| Table | Purpose |
|---|---|
| `Users` | Everyone in the system, with role `Admin`, `Participant` or `Judge` |
| `Hackathons` | Event title, theme, dates and status |
| `Challenges` | Problem statements, each linked to one hackathon |
| `Teams` | Team name, hackathon, chosen challenge and team leader |
| `TeamMembers` | Members of each team and their role in it |
| `TeamMemberRequests` | Pending / accepted / rejected team invitations |
| `Judges` | Judge profiles and expertise, linked to `Users` |
| `Submissions` | Project title, description, GitHub and demo links |
| `Scores` | Innovation, technical and presentation scores (0–10), feedback, and a computed `total_score` |
| `Sponsors` | Sponsor name, type and contribution |
| `Awards` | Prizes given to teams in a hackathon |

Sample data is in [`database/seed.sql`](database/seed.sql) and example queries (joins, aggregates, leaderboard) are in [`database/queries.sql`](database/queries.sql). Screenshots of the queries running in SSMS are in [`screenshots/`](screenshots).

---

## Getting started

### Requirements
- Node.js 18 or newer
- Microsoft SQL Server (Express or Developer edition) and SSMS

### 1. Create the database

In SSMS:

```sql
CREATE DATABASE HackSphereDB;
```

Then run, in this order:
1. `database/schema.sql`
2. the patch below
3. `database/seed.sql`

> **Schema patch:** the backend also uses a `password` column on `Users` and a `TeamMemberRequests` table, which are not in `schema.sql` yet. Run this after `schema.sql`:
>
> ```sql
> USE HackSphereDB;
> GO
> ALTER TABLE Users ADD password VARCHAR(255) NULL;
>
> CREATE TABLE TeamMemberRequests (
>     request_id INT IDENTITY(1,1) PRIMARY KEY,
>     team_id INT NOT NULL,
>     requested_user_id INT NOT NULL,
>     requested_by_user_id INT NOT NULL,
>     member_role VARCHAR(50),
>     status VARCHAR(20) NOT NULL DEFAULT 'Pending',
>     created_at DATETIME DEFAULT GETDATE(),
>     FOREIGN KEY (team_id) REFERENCES Teams(team_id),
>     FOREIGN KEY (requested_user_id) REFERENCES Users(user_id),
>     FOREIGN KEY (requested_by_user_id) REFERENCES Users(user_id)
> );
> ```

### 2. Start the backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
DB_SERVER=localhost
DB_DATABASE=HackSphereDB
DB_USER=your_sql_user
DB_PASSWORD=your_sql_password
PORT=5000
```

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Open `http://localhost:5000/api/test-db` to check the database connection.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Register an account, or set a password for one of the seeded users, and log in.

---

## API overview

Base URL: `http://localhost:5000/api`

| Area | Endpoints |
|---|---|
| Auth | `POST /register`, `POST /login`, `GET /users` |
| Hackathons | `GET`, `POST /hackathons`, `PUT`, `DELETE /hackathons/:id` |
| Challenges | `GET`, `POST /challenges`, `PUT`, `DELETE /challenges/:id` |
| Teams | `GET`, `POST /teams`, `PUT`, `DELETE /teams/:id` |
| Team members | `GET /team-members`, `DELETE /team-members/:id` |
| Invitations | `POST /team-member-requests`, `GET /member-requests/:userId`, `PUT /member-requests/:id/accept`, `PUT /member-requests/:id/reject` |
| Submissions | `GET`, `POST /submissions`, `PUT`, `DELETE /submissions/:id` |
| Judges | `GET /judges`, `GET /judge-users`, `POST /judges`, `PUT`, `DELETE /judges/:id` |
| Scores | `GET`, `POST /scores`, `PUT`, `DELETE /scores/:id` |
| Stats | `GET /dashboard`, `GET /leaderboard` |

---

## Project structure

```
Hacksphere/
├── backend/
│   ├── server.js        # Express REST API (all routes)
│   └── db.js            # SQL Server connection pool
├── database/
│   ├── schema.sql       # Tables and relationships
│   ├── seed.sql         # Sample data
│   └── queries.sql      # Example queries
├── frontend/
│   └── src/
│       ├── api/         # Axios instance
│       ├── components/  # Layout, UI, 3D (three/) and effects
│       └── pages/       # Admin, Participant, Judge, Auth, Leaderboard pages
└── screenshots/         # SQL query screenshots
```

---

## Roadmap

- [ ] Deploy (frontend on Vercel, API on Railway / Render, Azure SQL)
- [ ] Hash passwords (bcrypt) and use JWT tokens instead of storing the user in the browser
- [ ] Move the API base URL into an environment variable
- [ ] Add sponsors and awards pages to the admin panel
- [ ] Add UI screenshots and a demo GIF to this README

---

## Author

**Muhammad Muzammil Ansari**
GitHub: [@mmuzammilansari](https://github.com/mmuzammilansari)
