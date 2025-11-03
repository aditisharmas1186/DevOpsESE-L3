// This is the final, correct Jenkinsfile for the CI/CD task.
pipeline {
    // This pipeline can run on any available Jenkins agent.
    agent any

    // These are global variables available to all stages.
    environment {
        // This securely loads the Docker Hub credential you will create in Jenkins.
        // The ID 'dockerhub-credentials' MUST match the ID you give the credential.
        DOCKERHUB_CREDENTIALS = credentials('dockerhub-credentials')
        
        // This is the name of the image that will be built and pushed.
        // IMPORTANT: You MUST change 'your-dockerhub-username' to your actual Docker Hub username.
        DOCKER_IMAGE_NAME     = "your-dockerhub-username/student-dashboard"
    }

    stages {
        stage('1. Build Docker Image') {
            steps {
                script {
                    // We create a unique tag for each build. For example:
                    // A push to 'dev' branch, build #5 -> 'dev-build-5'
                    // A push to 'main' branch, build #2 -> 'main-build-2'
                    env.BUILD_TAG = "${env.BRANCH_NAME}-build-${env.BUILD_NUMBER}"
                    
                    echo "Building Docker image: ${DOCKER_IMAGE_NAME}:${BUILD_TAG}"
                    
                    // This command builds the image using the Dockerfile in the current directory.
                    sh "docker build -t ${DOCKER_IMAGE_NAME}:${BUILD_TAG} ."
                }
            }
        }

        stage('2. Push to DockerHub') {
            steps {
                script {
                    // This block handles the secure login to Docker Hub.
                    docker.withRegistry('https://registry.hub.docker.com', DOCKERHUB_CREDENTIALS) {
                        echo "Pushing Docker image: ${DOCKER_IMAGE_NAME}:${BUILD_TAG}"
                        
                        // This pushes the newly built image to your Docker Hub repository.
                        docker.image("${DOCKER_IMAGE_NAME}:${BUILD_TAG}").push()
                    }
                }
            }
        }

        stage('3. Deploy to Test Environment') {
            // This 'when' block ensures this stage ONLY runs for the 'dev' branch.
            when {
                branch 'dev'
            }
            steps {
                script {
                    echo "Deploying branch '${env.BRANCH_NAME}' to Test environment..."
                    
                    // Step 3a: Apply the base configuration from the correct YAML file.
                    // This creates the deployment/service if they don't exist, or updates them if they do.
                    sh "kubectl apply -f k8s/deployment-dev.yaml"
                    
                    // Step 3b: Update the image of the running deployment to the new version we just pushed.
                    // This command does NOT change the YAML file. It tells Kubernetes directly to update the image.
                    // 'deployment/student-dashboard-dev' matches the name in k8s/deployment-dev.yaml
                    // 'student-dashboard=' matches the container name in that same file.
                    sh "kubectl set image deployment/student-dashboard-dev student-dashboard=${DOCKER_IMAGE_NAME}:${BUILD_TAG}"
                }
            }
        }
        
        stage('4. Deploy to Production Environment') {
            // This 'when' block ensures this stage ONLY runs for the 'main' branch.
            when {
                branch 'main'
            }
            steps {
                script {
                    echo "Deploying branch '${env.BRANCH_NAME}' to Production environment..."

                    // Step 4a: Apply the base configuration from the production YAML file.
                    sh "kubectl apply -f k8s/deployment-prod.yaml"

                    // Step 4b: Update the image for the production deployment.
                    // 'deployment/student-dashboard-prod' matches the name in k8s/deployment-prod.yaml
                    sh "kubectl set image deployment/student-dashboard-prod student-dashboard=${DOCKER_IMAGE_NAME}:${BUILD_TAG}"
                }
            }
        }
    }
}