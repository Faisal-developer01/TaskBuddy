@description('Azure region for all resources.')
param location string = resourceGroup().location

@description('Prefix used to build globally unique resource names.')
param namePrefix string = 'taskbuddy'

@secure()
@description('MongoDB Atlas connection string injected into the backend app settings.')
param mongoDbUri string

@description('Comma-separated list of allowed frontend origins for the backend CORS policy.')
param corsAllowedOrigins string = 'http://localhost:5173'

@description('App Service Plan SKU for the Java API.')
param appServicePlanSkuName string = 'B1'

@allowed([
  'Free'
  'Standard'
])
@description('Static Web App SKU.')
param staticWebAppSku string = 'Free'

var suffix = toLower(take(uniqueString(resourceGroup().id), 6))
var backendAppName = '${namePrefix}-api-${suffix}'
var frontendAppName = '${namePrefix}-web-${suffix}'
var appServicePlanName = '${namePrefix}-plan-${suffix}'
var logAnalyticsName = '${namePrefix}-law-${suffix}'
var appInsightsName = '${namePrefix}-appi-${suffix}'

resource logAnalytics 'Microsoft.OperationalInsights/workspaces@2023-09-01' = {
  name: logAnalyticsName
  location: location
  properties: {
    sku: {
      name: 'PerGB2018'
    }
    retentionInDays: 30
    features: {
      searchVersion: 1
    }
  }
}

resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: appInsightsName
  location: location
  kind: 'web'
  properties: {
    Application_Type: 'web'
    WorkspaceResourceId: logAnalytics.id
  }
}

resource appServicePlan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: appServicePlanName
  location: location
  sku: {
    name: appServicePlanSkuName
    tier: 'Basic'
    size: appServicePlanSkuName
    capacity: 1
  }
  kind: 'linux'
  properties: {
    reserved: true
  }
}

resource backendApp 'Microsoft.Web/sites@2023-12-01' = {
  name: backendAppName
  location: location
  kind: 'app,linux'
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: appServicePlan.id
    siteConfig: {
      linuxFxVersion: 'JAVA|17-java17'
      alwaysOn: true
      ftpsState: 'Disabled'
      minTlsVersion: '1.2'
      appCommandLine: 'java -jar /home/site/wwwroot/taskbuddy-api-0.0.1-SNAPSHOT.jar'
      appSettings: [
        {
          name: 'MONGODB_URI'
          value: mongoDbUri
        }
        {
          name: 'CORS_ALLOWED_ORIGINS'
          value: corsAllowedOrigins
        }
        {
          name: 'APPLICATIONINSIGHTS_CONNECTION_STRING'
          value: appInsights.properties.ConnectionString
        }
        {
          name: 'SPRING_PROFILES_ACTIVE'
          value: 'prod'
        }
        {
          name: 'PORT'
          value: '8080'
        }
      ]
    }
    httpsOnly: true
  }
}

resource staticWebApp 'Microsoft.Web/staticSites@2022-09-01' = {
  name: frontendAppName
  location: location
  sku: {
    name: staticWebAppSku
    tier: staticWebAppSku
  }
  properties: {}
}

output backendAppName string = backendApp.name
output backendUrl string = 'https://${backendApp.properties.defaultHostName}'
output frontendStaticWebAppName string = staticWebApp.name
output frontendDefaultHostname string = staticWebApp.properties.defaultHostname
output applicationInsightsName string = appInsights.name
