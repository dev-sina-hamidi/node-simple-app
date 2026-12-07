```groovy
pipeline {
    agent {
        label 'build-agent'
    }

    tools {
        nodejs 'NodeJS-24'
    }

    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code downloaded successfully'
            }
        }

        stage('Check Node.js') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'node --check app.js'
                echo 'Application test passed!'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    buildah \
                    --storage-driver vfs \
                    --storage-opt vfs.ignore_chown_errors=true \
                    bud \
                    --network=host \
                    --pid=host \
                    -t node-simple-app:${BUILD_NUMBER} .
                '''
            }
        }

        stage('Push Image to Docker') {
            steps {
                sh '''
                    buildah \
                    --storage-driver vfs \
                    --storage-opt vfs.ignore_chown_errors=true \
                    push \
                    localhost/node-simple-app:${BUILD_NUMBER} \
                    docker-daemon:node-simple-app:${BUILD_NUMBER}
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f node-simple-app || true

                    docker run -d \
                    --name node-simple-app \
                    --restart unless-stopped \
                    -p 3001:3000 \
                    node-simple-app:${BUILD_NUMBER}
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    sleep 3
                    docker ps --filter name=node-simple-app
                    curl --fail http://localhost:3001/health
                '''
                echo 'Deployment completed successfully!'
            }
        }
    }
}
```
