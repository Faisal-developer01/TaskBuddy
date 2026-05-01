# Azure Deployment Plan

Status: Ready for Validation

## Project
- Name: TaskBuddy
- Workspace: d:\TaskBuddyProject
- Mode: Modify existing full-stack application for Azure deployment

## Current Application
- Frontend: Vue 3 + Vite single-page app in `my-taskbuddy`
- Backend: Spring Boot 3 / Java 17 REST API in `taskbuddy-api`
- Database: External MongoDB Atlas cluster `cluster0.htcspkl.mongodb.net`
- Current runtime validation: frontend and backend run locally, backend connects to Atlas successfully

## Selected Azure Context
- Subscription: `tfS - SpatialWorld` (`8201ccd9-2871-4bf9-bad5-a5f8e7a9c98b`)
- Region: `West Europe`

## Target Architecture
- Frontend hosting: Azure Static Web Apps
- Backend hosting: Azure App Service (Linux, Java)
- Database: Keep MongoDB Atlas external to Azure
- Configuration model:
	- Frontend uses `VITE_API_BASE_URL`
	- Backend uses `MONGODB_URI`
	- Backend uses `CORS_ALLOWED_ORIGINS`

## Proposed Azure Resources
- Resource group: `rg-taskbuddy-prod`
- Static Web App: `taskbuddy-web-prod`
- App Service plan: `asp-taskbuddy-api-prod`
- Web App: `taskbuddy-api-prod`
- Application Insights: `appi-taskbuddy-api-prod`

## Required App Changes
1. Add Azure deployment configuration for the Vue frontend
2. Add Azure deployment configuration for the Spring Boot backend
3. Add infrastructure-as-code and Azure project metadata
4. Configure production environment variables for frontend and backend
5. Keep MongoDB Atlas credentials out of source control and set them in Azure app settings only

## Validation Plan
1. Validate local builds still pass after Azure configuration changes
2. Validate Azure configuration for Static Web Apps and App Service
3. Confirm Atlas connectivity settings are represented as environment variables only
4. Hand off to Azure validation before deployment execution

## Deployment Sequence
1. Prepare Azure artifacts in the repo
2. Validate Azure readiness
3. Execute Azure deployment
4. Set production app settings
5. Smoke test frontend, backend, and Atlas-backed task creation

## Generated Artifacts
- `azure.yaml` for Azure Developer CLI project metadata and backend service definition
- `infra/main.bicep` and `infra/main.parameters.json` for Azure resource provisioning
- `.github/workflows/deploy-backend-appservice.yml` for backend deployment
- `.github/workflows/deploy-frontend-static-web-app.yml` for frontend deployment
- `my-taskbuddy/public/staticwebapp.config.json` for SPA routing and security headers
- Example environment files for frontend and backend Azure settings
