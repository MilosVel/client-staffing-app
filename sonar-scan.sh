#!/bin/bash

# Load SonarQube token from .env.sonar file
if [ -f .env.sonar ]; then
  export $(cat .env.sonar | xargs)
  echo "✓ Loaded SonarQube token from .env.sonar"
else
  echo "✗ Error: .env.sonar file not found"
  echo "Please create .env.sonar file with: SONAR_TOKEN=your_token"
  exit 1
fi

# Run SonarQube scanner
# Configuration is read from sonar-project.properties
# Only the token is passed via command-line for security
echo "Starting SonarQube scan..."
sonar-scanner -Dsonar.token=${SONAR_TOKEN}

