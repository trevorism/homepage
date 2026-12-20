export const SOURCE_URL = 'https://github.com/trevorism'
export const STATUS_URL = 'https://health-dash.testing.trevorism.com'
export const REGISTRY_URL = 'https://active.project.trevorism.com'

export const stack = ['Groovy', 'Micronaut', 'Vue', 'Google App Engine', 'GitHub Actions', 'Cucumber']

export const services = [
  { name: 'Identity', summary: 'Sign-in, roles, permissions and a separate tenant for each customer.', to: '/docs/auth' },
  { name: 'Data', summary: 'JSON records, files and events behind simple HTTP APIs.', to: '/docs/data' },
  { name: 'Automation', summary: 'Scheduled calls, threshold alerts, email and language models.', to: '/docs/architecture#the-services' },
  { name: 'AI agents', summary: 'An MCP server that lets AI agents act with a user’s permissions.', to: '/docs/architecture#ai-agents' },
  { name: 'Delivery', summary: 'One pipeline that tests every change in its own environment.', to: '/docs/architecture#from-pull-request-to-production' },
  { name: 'Monitoring', summary: 'Scheduled acceptance tests and a live health dashboard.', to: '/docs/architecture#watching-production' }
]

export const paths = [
  { name: 'Study it', summary: 'See how a production microservice platform fits together, from template to deploy.', action: 'Architecture', to: '/docs/architecture' },
  { name: 'Build on it', summary: 'Your own users, roles and isolated data on the live platform, for $10 a month.', action: 'Quickstart', to: '/docs/quickstart' },
  { name: 'Have it built', summary: 'Tell us what your business needs, and we’ll build it on the platform.', action: 'Work with us', to: '/work-with-us' }
]
