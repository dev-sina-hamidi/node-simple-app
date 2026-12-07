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
    }
}
