// Declarative Jenkins Pipeline — Team Five Nines (NSTP Pulse)
// Mirrors .github/workflows/ci.yml for self-hosted Docker Jenkins demos.
pipeline {
  agent {
    docker {
      image 'node:22-alpine'
    }
  }

  environment {
    PORT = '3000'
    PLATFORM_NAME = 'Jenkins Local CI'
    APP_VERSION = 'v1.0'
  }

  stages {
    stage('Install Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Typecheck') {
      steps {
        sh 'npm run typecheck'
      }
    }

    stage('Smoke Test') {
      steps {
        sh '''
          npm start &
          SERVER_PID=$!
          trap "kill $SERVER_PID 2>/dev/null || true" EXIT

          for i in $(seq 1 20); do
            if wget -q -O - http://127.0.0.1:3000/api/health > /dev/null 2>&1; then
              break
            fi
            sleep 0.5
          done

          BASE_URL=http://127.0.0.1:3000 node scripts/smoke-test.mjs
        '''
      }
    }
  }
}
