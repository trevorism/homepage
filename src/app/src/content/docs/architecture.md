---
title: How the platform is built
nav: Architecture
section: Start here
order: 1
description: The services behind Trevorism, what every service has in common, how requests are secured, and the pipeline that takes each change to production.
updated: "2026-12-20"
---

Trevorism is a set of REST microservices, each in its own repository. They share a template, a security library and a
deployment pipeline. This page covers them, with links to the code.

## The services

Services are grouped by what they do, and the group usually shows in the hostname:
`<service>.<group>.trevorism.com`.

![Trevorism services by group: auth, action, project, testing and data](../../assets/architecture-services.svg)

| Group | What it covers | Services |
|---|---|---|
| auth | Sign-in, tokens, accounts and tenants | [auth](https://github.com/trevorism/auth-provider), [login](https://github.com/trevorism/login), [tenant](https://github.com/trevorism/tenant), [admin](https://github.com/trevorism/admin) |
| data | JSON records, files, events and queries | [datastore](https://github.com/trevorism/datastore), [data](https://github.com/trevorism/data), [bucket](https://github.com/trevorism/bucket), [event](https://github.com/trevorism/event), [bigquery](https://github.com/trevorism/bigquery), [memory](https://github.com/trevorism/memory) |
| action | Schedules, email and language models | [schedule](https://github.com/trevorism/schedule), [email](https://github.com/trevorism/email), [chat](https://github.com/trevorism/chat) |
| project | The registry, deployment and AI-agent access | [active](https://github.com/trevorism/active), [deploy](https://github.com/trevorism/deploy), [mcp](https://github.com/trevorism/mcp) |
| testing | Test suites, monitors and health | [testing](https://github.com/trevorism/testing), [monitor](https://github.com/trevorism/monitor), [health-dash](https://github.com/trevorism/health-dash) |

The full list, with each service's URL and source, comes from the registry, which anyone can read:

```sh
curl -s https://active.project.trevorism.com/api/active/service
```

## Interfaces and implementations

Services expose REST interfaces. The services already built are the default
implementations of those interfaces. A new service seamlessly plugs in to the platform if it implements an existing interface.

Interfaces are layered, general over specific, to keep them small, simple, and focused. For example, Datastore, BigQuery, Memory and Bucket share one
object interface over different kinds of storage. Data implements it once more across all of them, choosing a
store with `datasource`, and adds what spans stores, such as joins and aggregations:

```text
data            one interface over every store, plus joins and aggregations
├── datastore   JSON records
├── bigquery    tables for analysis
├── memory      records held in memory
└── bucket      files
```

The same request reaches a store directly or through data:

```sh
curl -s https://datastore.data.trevorism.com/object/note -H "Authorization: Bearer $TOKEN"
curl -s "https://data.trevorism.com/object/note?datasource=datastore" -H "Authorization: Bearer $TOKEN"
```

## What the services share

New services start from [template-webapi](https://github.com/trevorism/template-webapi), a Groovy service on Micronaut
that deploys to Google App Engine. A service with a browser front end adds a Vue app under `src/app`, from
[template-vue3](https://github.com/trevorism/template-vue3).

```text
src/main/groovy/com/trevorism/controller/        routes
src/main/resources/application.yml               configuration
src/main/appengine/app.yaml                      App Engine settings
src/test/groovy/                                 unit tests
src/acceptance/resources/features/               Cucumber features
src/acceptance/groovy/com/trevorism/gcloud/      Cucumber step definitions
src/app/                                         Vue front end, when there is one
```

Services built from the template answer three routes:

| Route | Answer |
|---|---|
| `GET /ping` | `pong`, for health checks |
| `GET /version` | The deployed version |
| `GET /help` | A redirect to the service's Swagger UI, generated from its controllers |

## How requests are secured

[Auth](/docs/auth) issues a signed JWT that carries an account's role, permissions and tenant. Each service checks
it with one library,
[micronaut-security-utils](https://github.com/trevorism/micronaut-security-utils). A route states what it needs in one
annotation. This is datastore's route for creating a record
([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/webapi/controller/ObjectController.groovy)):

```groovy
@Post(value = "{kind}", produces = MediaType.APPLICATION_JSON, consumes = MediaType.APPLICATION_JSON)
@Secure(value = Roles.USER, allowInternal = true, permissions = Permissions.CREATE)
Map<String, Object> create(String kind, @Body Map<String, Object> data) {
    return dao.create(kind, data)
}
```

Public routes, such as `GET /ping`, leave the annotation off.

A service calling another signs in as an app with its own client id and secret.
[secure-http-utils](https://github.com/trevorism/secure-http-utils) gets and attaches that token. Browser
front ends keep the token out of JavaScript: [ui-auth](https://github.com/trevorism/ui-auth) talks only to the app's own
backend, which holds the session.

## From pull request to production

One set of shared GitHub Actions workflows,
[actions-workflows](https://github.com/trevorism/actions-workflows), builds and ships every repository:

1. **Pull request.** The pipeline runs the unit tests and coverage check, deploys the change as an App Engine version
   named `pr-<number>`, and runs the Cucumber acceptance tests against it. Closing the pull request deletes the version.
2. **Merge to master.** The pipeline builds again, deploys to production, and runs the same acceptance tests against
   production.

The version comes from one `appVersion` property, through
[gradle-trevorism-versioning-plugin](https://github.com/trevorism/gradle-trevorism-versioning-plugin). The acceptance
tests run through [gradle-acceptance-plugin](https://github.com/trevorism/gradle-acceptance-plugin), and their step
definitions read the base URL to test from `ACCEPTANCE_BASE_URL`, so the same features run against a pull request's
version and against production.

Shared libraries are released the same way and published as packages: Groovy libraries to GitHub Packages, and
front-end ones to npm under `@trevorism`.

## Watching production

Acceptance suites run on a schedule between deploys, every test run reports its result as an event, and the
[health dashboard](https://health-dash.testing.trevorism.com) shows the status of each service. [Testing](/docs/testing)
covers how.

## AI agents

An MCP server lets AI agents call the platform with a user's token, so an agent can do what its user can.
[MCP](/docs/mcp) covers connecting one.
