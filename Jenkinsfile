pipeline {
  agent any

  environment {
    OPENAI_API_KEY = credentials('OPENAI_API_KEY') // Use Jenkins credentials store
  }

  stages {
    stage('Checkout') {
      steps {
        git 'https://your-repo-url.git'  // 👈 Replace with your repo
      }
    }

    stage('Build Docker Images') {
      steps {
        script {
          sh 'docker-compose build'
        }
      }
    }

    stage('Run Tests') {
      steps {
        echo "Running basic lint/test checks..."
        // Add backend test script here if needed
      }
    }

    stage('Deploy') {
      steps {
        script {
          sh 'docker-compose down'
          sh 'docker-compose up -d'
        }
      }
    }
  }
}
