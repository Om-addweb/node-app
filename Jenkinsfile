pipeline {
    agent any

    environment {
        APP_NAME = 'devops-app'
        IMAGE_NAME = 'devops-app:latest'
        CONTAINER_PORT = '3000'
        HOST_PORT = '3000'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'git@github.com:Om-addweb/node-app.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f $APP_NAME || true
                    docker run -d \
                        --name $APP_NAME \
                        --restart unless-stopped \
                        -p $HOST_PORT:$CONTAINER_PORT \
                        $IMAGE_NAME
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'sleep 3'
                sh 'curl -f http://127.0.0.1:$HOST_PORT/health'
            }
        }
    }
}

