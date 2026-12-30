# Project Fair — Client

Frontend application for **Project Fair**, a full-stack MERN platform where developers can showcase, manage, and browse projects.

> **Status:** Active Development — Core UI layout, pages, and reusable components are in place. Backend API integration (`project-fair-server`) and authentication are next.

## Features
- **Home (`Home`):** Landing page and project showcase preview.
- **Authentication (`Auth`):** User registration and login screens.
- **Dashboard (`Dashboard`):** Workspace to add, edit, and manage personal projects along with profile details.
- **Projects (`Project`):** Browse and explore submitted projects.

## Tech Stack
- **Frontend:** React (Vite)
- **Routing:** React Router
- **Styling:** Bootstrap / React-Bootstrap
- **Backend (Planned):** Node.js, Express, MongoDB, Mongoose, JWT, Multer

## Project Structure
```text
src/
├── components/
│   ├── AddProject.jsx
│   ├── EditProject.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── MyProject.jsx
│   ├── Profile.jsx
│   └── ProjectCard.jsx
├── pages/
│   ├── Auth.jsx
│   ├── Dashboard.jsx
│   ├── Home.jsx
│   └── Project.jsx
├── App.jsx
└── main.jsx
```

## Run Locally
1. Clone the repository:
   ```bash
   git clone [https://github.com/kevinvagz/project-fair-client.git](https://github.com/kevinvagz/project-fair-client.git)
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
