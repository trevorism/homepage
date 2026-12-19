const GITHUB = 'https://github.com/trevorism'

const repo = (name, label = name) => ({ name: label, href: `${GITHUB}/${name}` })

export const SOURCE_URL = GITHUB
export const STATUS_URL = 'https://health-dash.testing.trevorism.com'
export const REGISTRY_URL = 'https://active.project.trevorism.com'

export const stack = ['Groovy', 'Micronaut', 'Gradle', 'Vue', 'Vite', 'Google App Engine', 'Cloud Datastore', 'GitHub Actions', 'Cucumber']

export const layers = [
  {
    name: 'Identity',
    summary: 'Sign-in, tokens, roles and permissions, and a separate tenant of users and data for each customer.',
    docs: '/docs/auth',
    services: [repo('auth-provider', 'auth'), repo('login'), repo('tenant'), repo('admin')]
  },
  {
    name: 'Data',
    summary: 'JSON records, files and events, each behind an HTTP API. Datastore keeps every tenant’s records apart.',
    docs: '/docs/data',
    services: [repo('datastore'), repo('data'), repo('bucket'), repo('event'), repo('bigquery'), repo('memory')]
  },
  {
    name: 'Actions',
    summary: 'Call a URL on a schedule, act when a value crosses a threshold, send email and alerts, ask a language model.',
    services: [repo('schedule'), repo('threshold'), repo('alert'), repo('email'), repo('chat')]
  },
  {
    name: 'AI agents',
    summary: 'An MCP server lets an AI agent call the platform with a user’s token, so it can do only what that user can.',
    services: [repo('mcp')]
  },
  {
    name: 'Delivery',
    summary: 'One shared pipeline builds, deploys and tests every repo, and a registry lists every service with its source.',
    services: [repo('actions-workflows'), repo('deploy'), repo('active')]
  },
  {
    name: 'Testing',
    summary: 'Test suites are registered and run as a service. Monitors re-run them on a schedule, and a dashboard shows health.',
    services: [repo('testing'), repo('monitor'), repo('health-dash'), repo('endpoint-tester'), repo('event-tester')]
  }
]

export const requestSteps = [
  {
    title: 'Sign in',
    request: 'POST auth.trevorism.com/token',
    detail: 'Auth checks the password and returns a signed token carrying the account’s role, permissions and tenant.'
  },
  {
    title: 'Call any service',
    request: 'Authorization: Bearer <token>',
    detail: 'Every service checks the token with the same shared security library before a route runs.'
  },
  {
    title: 'Data stays in its tenant',
    request: 'POST /object/note',
    detail: 'Datastore reads the tenant from the token and stores the record in that tenant’s namespace.'
  },
  {
    title: 'Watched in production',
    request: 'GET /ping',
    detail: 'Each service answers a ping, and monitors re-run its acceptance tests on a schedule.'
  }
]

export const practices = [
  {
    title: 'Every service starts from a template',
    detail: 'New services copy one layout: controllers, unit tests, Cucumber acceptance tests, an OpenAPI spec and App Engine config. Front ends get the same from a Vue template.',
    sources: [repo('template-webapi'), repo('template-vue3')]
  },
  {
    title: 'The hard parts are shared libraries',
    detail: 'Token checks, authenticated HTTP clients, data and event clients, and browser sessions are libraries, so every service behaves the same way.',
    sources: [repo('micronaut-security-utils'), repo('secure-http-utils'), repo('datastore-client'), repo('ui-auth')]
  },
  {
    title: 'Every pull request gets its own environment',
    detail: 'The shared pipeline builds the change, deploys it as its own version, runs the acceptance tests against it, and deletes it when the pull request closes.',
    sources: [repo('actions-workflows'), repo('gradle-acceptance-plugin')]
  },
  {
    title: 'Merging deploys to production',
    detail: 'A merge to master builds, deploys and runs the same acceptance tests against production. One property sets each app’s version.',
    sources: [repo('gradle-trevorism-versioning-plugin')]
  }
]
