# jenkins-auto-test (smartcalc-service)

This repository contains a tiny Python app `smartcalc-service` and a Jenkins Pipeline (in `Jenkinsfile`) that runs unit tests automatically.

What is included
- `smartcalc_service/` — simple Python module with `smartcalc.py` and `test_smartcalc.py` (pytest tests).
- `Jenkinsfile` — Pipeline that uses the `python:3.11-slim` docker image to install dependencies and run pytest, publishing JUnit results.
- `docker-compose.yml` — spins up a local Jenkins container (binds port 8080). The container mounts the Docker socket so Jenkins can run Docker-based agents.

Quick local test (run tests locally before using Jenkins)

Open PowerShell and run:

```powershell
cd "C:\Users\megha\DepOps Practical\jenkins-auto-test\smartcalc_service"
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m pytest -q
```

Run Jenkins locally with Docker Compose

Prerequisites: Docker and Docker Compose installed on the Jenkins host (the machine running Docker). On Windows, run Docker Desktop.

1. Start Jenkins:

```powershell
cd "C:\Users\megha\DepOps Practical\jenkins-auto-test"
docker-compose up -d
```

2. Open http://localhost:8080 and follow the initial Jenkins setup. You will likely need these plugins for smooth operation:
   - Pipeline
   - Git
   - GitHub Integration / GitHub plugin
   - Docker Pipeline (if you want Jenkins to run Docker agents)

Create a Multibranch Pipeline (recommended)

1. In Jenkins, create a new item -> Multibranch Pipeline.
2. Point it to your repository (public GitHub or a local Git server). Configure credentials if needed.
3. Branch sources: configure GitHub and ensure Jenkins has permission to read the repo.
4. Set scan repository triggers or webhooks.

Triggering builds on merge to `dev`

- Create a GitHub webhook that sends push events to Jenkins (Manage Jenkins -> Configure System -> GitHub Webhook -> or install "GitHub" plugin and follow docs). When a PR is merged to `dev` or a direct push to `dev` occurs, Jenkins will scan and pick up the `dev` branch and run the `Jenkinsfile`.

Notes and assumptions
- The `Jenkinsfile` uses a Docker agent `python:3.11-slim`. For this to work, the Jenkins instance must be able to run Docker (i.e., Docker installed on host and Docker socket mounted into the Jenkins container) and the Docker Pipeline plugin must be installed.
- If you cannot use Docker-in-Docker, you can change the `agent` to `any` and install Python in the Jenkins executor or use a Kubernetes agent.

What I validated locally
- The unit tests run locally with pytest. See the `smartcalc_service/test_smartcalc.py` tests.

Next steps (optional)
- Create a GitHub repo and push this project.
- Configure GitHub webhook to your Jenkins server.
- Install the recommended Jenkins plugins and create a Multibranch Pipeline pointing at the repo.
