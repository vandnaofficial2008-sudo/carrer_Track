# Kanban Pro 🗂️

A full-stack Kanban task management application built with **React (Vite)**, **Node.js**, and **MongoDB**, fully containerized with **Docker** and **Docker Compose**.

---
## 🐳 Run with Docker (Quick Start)

You do not need Node.js or MongoDB installed locally, only **Docker Desktop**.

### 1. Create a `docker_compose.yaml` file
Save the `kanban.yaml` configuration into a `docker_compose.yaml` file on your machine.

### 2. Start the application
Open your terminal in the same folder as `docker_compose.yaml` and run:

```bash
docker compose -f docker_compose.yaml up -d
```

### 3. Open the app
* **Frontend:** [http://localhost:5173](http://localhost:5173)
* **Backend API:** [http://localhost:3000](http://localhost:3000)

### 4. Stop the application
```bash
docker compose -f docker_compose.yaml down
```

---

---

## 📦 Docker Hub Images
* **Backend:** `vandnarajput24/kanban_pro_backend`
* **Frontend:** `vandnarajput24/kanban_pro_frontend`
