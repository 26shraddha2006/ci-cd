# 🚀 CI/CD Pipeline for a Simple Web App

A beginner-friendly DevOps project that demonstrates a complete CI/CD workflow: push code → run tests → build Docker image → deploy automatically.

![Node.js](https://img.shields.io/badge/Node.js-18-green?logo=node.js)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue?logo=docker)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-orange?logo=github-actions)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Running Locally](#-running-locally)
- [Running Tests](#-running-tests)
- [Docker](#-docker)
- [CI/CD Pipeline](#-cicd-pipeline)
- [Deployment](#-deployment)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)

---

## 🎯 Overview

This project is a **learning-focused DevOps project** that covers the fundamentals of:

- Building a simple RESTful API with **Node.js & Express**
- Writing automated tests with **Jest & Supertest**
- Containerizing the app with **Docker** (multi-stage builds)
- Automating the pipeline with **GitHub Actions**
- Deploying to a cloud server (**AWS EC2 / Render / Railway**)

---

## 🏗️ Architecture

```
┌──────────┐      ┌──────────────┐      ┌────────────────┐      ┌──────────────┐
│          │      │              │      │                │      │              │
│   Dev    │─────▶│    GitHub    │─────▶│ GitHub Actions │─────▶│  Docker Hub  │
│  (Push)  │      │   (Repo)    │      │   (CI/CD)      │      │  (Registry)  │
│          │      │              │      │                │      │              │
└──────────┘      └──────────────┘      └───────┬────────┘      └──────┬───────┘
                                                │                      │
                                                │  Tests Pass?         │  Pull Image
                                                │                      │
                                                ▼                      ▼
                                        ┌──────────────┐      ┌──────────────┐
                                        │   ❌ Fail    │      │   Server     │
                                        │   (Notify)   │      │  (EC2/Render)│
                                        └──────────────┘      └──────────────┘
```

---

## 🛠️ Tech Stack

| Technology       | Purpose              |
|-----------------|----------------------|
| Node.js 18      | Runtime Environment  |
| Express.js      | Web Framework        |
| Jest            | Testing Framework    |
| Supertest       | HTTP Testing Library |
| Docker          | Containerization     |
| GitHub Actions  | CI/CD Automation     |
| AWS EC2 / Render| Deployment Platform  |

---

## 📂 Project Structure

```
devops-webapp/
├── src/
│   ├── app.js              # Express application (routes, middleware)
│   └── server.js           # Server entry point (starts listening)
├── tests/
│   └── app.test.js          # Test suite (Jest + Supertest)
├── .github/
│   └── workflows/
│       └── ci-cd.yml        # GitHub Actions CI/CD pipeline
├── .dockerignore            # Files to exclude from Docker image
├── .gitignore               # Files to exclude from Git
├── Dockerfile               # Multi-stage Docker build
├── package.json             # Node.js dependencies & scripts
└── README.md                # This file
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js 18+](https://nodejs.org/) installed
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed
- [Git](https://git-scm.com/) installed
- A [GitHub](https://github.com/) account
- A [Docker Hub](https://hub.docker.com/) account

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/devops-webapp.git
cd devops-webapp

# Install dependencies
npm install
```

---

## 💻 Running Locally

```bash
# Start the development server (auto-restarts on file changes)
npm run dev

# OR start the production server
npm start
```

Visit: `http://localhost:3000`

---

## 🧪 Running Tests

```bash
# Run all tests
npm test
```

Expected output:
```
PASS tests/app.test.js
  DevOps Web App
    GET /
      ✓ should return 200 and a welcome message
      ✓ should return the app version
      ✓ should list available endpoints
    GET /health
      ✓ should return 200 status
      ✓ should return healthy status
      ✓ should include uptime and timestamp
    GET /info
      ✓ should return app info
    GET /nonexistent
      ✓ should return 404 for unknown routes

Tests: 8 passed, 8 total
```

---

## 🐳 Docker

### Build the image

```bash
docker build -t devops-webapp .
```

### Run the container

```bash
docker run -d -p 3000:3000 --name devops-webapp devops-webapp
```

### Useful Docker commands

```bash
# View running containers
docker ps

# View container logs
docker logs devops-webapp

# Stop the container
docker stop devops-webapp

# Remove the container
docker rm devops-webapp
```

---

## ⚙️ CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci-cd.yml`) runs automatically on every push to `main`:

| Stage      | What Happens                                |
|------------|---------------------------------------------|
| 🧪 Test    | Installs dependencies and runs Jest tests   |
| 🐳 Build   | Builds Docker image and pushes to Docker Hub|
| 🚀 Deploy  | SSHs into EC2 and deploys the new container |

### Required GitHub Secrets

Go to your repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret Name       | Description                          |
|-------------------|--------------------------------------|
| `DOCKER_USERNAME` | Your Docker Hub username             |
| `DOCKER_PASSWORD` | Your Docker Hub access token         |
| `EC2_HOST`        | Public IP of your EC2 instance       |
| `EC2_USERNAME`    | SSH username (usually `ubuntu`)      |
| `EC2_SSH_KEY`     | Private SSH key for EC2 access       |

---

## 🌐 Deployment

See the [full deployment guide](docs/DEPLOYMENT.md) for detailed instructions on deploying to:

- **AWS EC2** with Docker
- **Render** (free tier)
- **Railway** (free tier)

---

## 📡 API Endpoints

| Method | Endpoint   | Description              |
|--------|-----------|--------------------------|
| GET    | `/`       | Welcome message & info   |
| GET    | `/health` | Health check status      |
| GET    | `/info`   | App metadata             |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

<p align="center">Built with ❤️ for learning DevOps</p>
