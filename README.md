# FSD Workshop-I Experiments (`25VA351`)

Lab experiments for **Full Stack Development Workshop-I (25VA351)** — B.Tech III Semester (Session 2026–27).

## Tech Stack
- **Backend:** Node.js, Express.js, GraphQL (`express-graphql`)
- **Database:** MongoDB, `mongosh`, Mongoose
- **Frontend:** React (Vite)
- **Tools & Deployment:** Git/GitHub, Postman, Docker, Render

## Repository Structure
- `EXP1/` – `EXP12/`: Individual folders for each lab experiment
- `OUTPUT/`: Output screenshots for all experiments

## List of Experiments

| Folder | Experiment |
| :--- | :--- |
| `EXP1` | Node.js Event-Driven Programming and Event Loop |
| `EXP2` | File and Directory CRUD Operations Using the Node.js `fs` Module |
| `EXP3` | Creating a Basic HTTP Server Using Node.js |
| `EXP4` | Building a Basic GraphQL API |
| `EXP5` | Implementing GET, POST, PUT and DELETE Routes in Node.js |
| `EXP6` | Express Server Serving Multiple HTML Pages |
| `EXP7` | MongoDB Database and Collection Setup |
| `EXP8` | MongoDB CRUD Operations Using `mongosh` |
| `EXP9` | Developing a REST API Using Express and MongoDB |
| `EXP10` | Version Control and GitHub Submission (Modular Student API) |
| `EXP11` | Dockerizing a Node.js and MongoDB Application *(Value Added)* |
| `EXP12` | Student Management System Using MERN, Docker and Render *(Value Added)* |

## Quick Run Guide

1. Navigate into an experiment folder (for example, `cd EXP1` or `cd EXP9`).
2. Install dependencies if `package.json` lists any:
   ```bash
   npm install
   ```
3. For experiments that use environment variables (`EXP9`, `EXP10`, `EXP11`, `EXP12`), copy `.env.example` to `.env` and fill in your local/Atlas values.
4. Run the experiment (e.g., `node event-demo.js`, `node server.js`, `npm start`, or `mongosh --file setup.js`).
