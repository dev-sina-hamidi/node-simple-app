pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Source code is available in workspace'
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
                echo 'Application syntax check passed!'
            }
        }
    }
}
