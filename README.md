Task-Buddy
Task-Buddy is a premium, accessibility-focused task management application built with Vue 3 and Vite.

Backend and Database Configuration
The Spring Boot API reads its MongoDB connection string from the `MONGODB_URI` environment variable.
For local development, it falls back to `mongodb://localhost:27017/task-buddy`.

For MongoDB Atlas, set these environment variables before starting or deploying the API:
`MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/task-buddy?retryWrites=true&w=majority&appName=Cluster0`
`CORS_ALLOWED_ORIGINS=http://localhost:5173,https://<your-frontend-domain>`

Frontend API Configuration
The Vue frontend reads its backend URL from the `VITE_API_BASE_URL` environment variable.
For local development, it falls back to `http://localhost:8080/api`.
For deployment, set:
`VITE_API_BASE_URL=https://<your-api-domain>/api`

Azure Deployment Artifacts
The repository now includes Azure deployment scaffolding for a split deployment model:
- `azure.yaml` defines the Azure Developer CLI project and the Java backend service.
- `infra/main.bicep` provisions an Azure App Service Plan, a Linux Web App for the Spring Boot API, an Azure Static Web App for the Vue frontend, and Application Insights backed by Log Analytics.
- `infra/main.parameters.json` provides a starter parameter file for the target region and runtime settings.
- `.github/workflows/deploy-backend-appservice.yml` deploys the Spring Boot jar to Azure App Service.
- `.github/workflows/deploy-frontend-static-web-app.yml` deploys the Vue app to Azure Static Web Apps.
- `my-taskbuddy/public/staticwebapp.config.json` enables SPA routing and common security headers on Azure Static Web Apps.

Before deploying to Azure, set these repository or Azure values:
- Backend App Settings: `MONGODB_URI`, `CORS_ALLOWED_ORIGINS`, `SPRING_PROFILES_ACTIVE=prod`
- GitHub Repository Variable: `AZURE_WEBAPP_NAME`
- GitHub Repository Secret: `AZUREAPPSERVICE_PUBLISH_PROFILE`
- GitHub Repository Secret: `AZURE_STATIC_WEB_APPS_API_TOKEN`
- GitHub Repository Variable: `VITE_API_BASE_URL`

Example environment files are included at `taskbuddy-api/.env.azure.example` and `my-taskbuddy/.env.production.example`.

Live Demo
Check out the live application here: https://taskbuddypros.netlify.app/

Features
Smart Task Management: Create, categorize, and prioritize tasks with ease.
Dynamic Collaboration: Register new users and share tasks instantly with teammate-specific permissions (View/Edit).
Privacy First: Tasks are private by default—only visible to the owner or authorized collaborators.
Inclusive Design: Built following WCAG 2.1 AA standards for maximum accessibility.
Modern Aesthetics: Sleek, high-contrast UI with smooth transitions and responsive layouts.
Tech Stack
Frontend: Vue 3 (Composition API)
State Management: Pinia
Styling: Tailwind CSS
Build Tool: Vite
Deployment: Netlify
Development Setup
# Clone the repository
git clone https://github.com/Faisalshingiro/TaskBuddyProject.git

# Navigate to the project directory
cd my-taskbuddy

# Install dependencies
npm install

# Run development server
npm run dev
