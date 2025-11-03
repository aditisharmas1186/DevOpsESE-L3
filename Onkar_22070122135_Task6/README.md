# Kubernetes Basic Deployment - Newsfeed App

This repository demonstrates a basic Kubernetes deployment of a Node.js newsfeed application using deployment and service resources.

![Newsfeed App Screenshot](screenshots/website.png)

## Project Structure
```
k8s-basic-deploy/
├── newsfeed-app/
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   └── public/
├── deployment.yaml
├── service.yaml
└── README.md
```

## Step-by-Step Guide

### 1. Create the Node.js Application
- Created a simple newsfeed application using Node.js and Express
- Application fetches news from NewsAPI
- Serves a modern UI with news cards and category filtering

### 2. Dockerize the Application
```bash
# Navigate to the app directory
cd newsfeed-app

# Build the Docker image
docker build -t newsfeed-app:latest .

# Tag the image for Docker Hub
docker tag newsfeed-app:latest battlemachine/newsfeed-app:latest

# Push to Docker Hub
docker push battlemachine/newsfeed-app:latest
```

### 3. Create Kubernetes Deployment
Create `deployment.yaml`:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: newsfeed-deployment
spec:
  replicas: 1
  selector:
    matchLabels:
      app: newsfeed-app
  template:
    metadata:
      labels:
        app: newsfeed-app
    spec:
      containers:
      - name: newsfeed-app
        image: battlemachine/newsfeed-app:latest
        ports:
        - containerPort: 3000
```

### 4. Create Kubernetes Service
Create `service.yaml`:
```yaml
apiVersion: v1
kind: Service
metadata:
  name: newsfeed-service
spec:
  type: NodePort
  selector:
    app: newsfeed-app
  ports:
  - port: 3000
    targetPort: 3000
    nodePort: 30007
```

### 5. Deploy to Kubernetes
```bash
# Start Minikube if not already running
minikube start

# Apply the Kubernetes configurations
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

# Verify the deployment
kubectl get deployments
kubectl get pods
kubectl get services

# Get the Minikube IP
minikube ip
```

### 6. Access the Application
- The application will be accessible at `http://<minikube-ip>:30007`
- Replace `<minikube-ip>` with the IP address obtained from `minikube ip` command

### 7. Verify Deployment
```bash
# Check pod status
kubectl get pods

# Check service status
kubectl get services

# Check pod logs
kubectl logs <pod-name>
```

## Cleanup
To remove all created resources:
```bash
kubectl delete -f deployment.yaml
kubectl delete -f service.yaml
```

## Requirements
- Docker
- Kubernetes (Minikube)
- kubectl
- Node.js (for local development)