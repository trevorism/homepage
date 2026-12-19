---
title: How the platform is built
nav: Architecture
section: Start here
order: 1
description: The services behind Trevorism, what every service has in common, how requests are secured, and the pipeline that takes each change to production.
updated: "2026-12-19"
---

Trevorism is a set of small web services, each in its own repository, that together make a platform. Every service is
built the same way, secured the same way and shipped through the same pipeline. This page walks through each of those,
with links to the code.

## The services

Services are grouped by what they do, and the group usually shows in the hostname:
`<service>.<group>.trevorism.com`.

| Group | What it covers | Services |
|---|---|---|
| auth | Sign-in, tokens, accounts and tenants | [auth](https://github.com/trevorism/auth-provider), [login](https://github.com/trevorism/login), [tenant](https://github.com/trevorism/tenant), [admin](https://github.com/trevorism/admin) |
| data | JSON records, files, events and queries | [datastore](https://github.com/trevorism/datastore), [data](https://github.com/trevorism/data), [bucket](https://github.com/trevorism/bucket), [event](https://github.com/trevorism/event), [bigquery](https://github.com/trevorism/bigquery), [memory](https://github.com/trevorism/memory) |
| action | Schedules, thresholds, alerts, email and language models | [schedule](https://github.com/trevorism/schedule), [threshold](https://github.com/trevorism/threshold), [alert](https://github.com/trevorism/alert), [email](https://github.com/trevorism/email), [chat](https://github.com/trevorism/chat) |
| project | The registry, deployment and AI-agent access | [active](https://github.com/trevorism/active), [deploy](https://github.com/trevorism/deploy), [mcp](https://github.com/trevorism/mcp) |
| testing | Test suites, monitors and health | [testing](https://github.com/trevorism/testing), [monitor](https://github.com/trevorism/monitor), [health-dash](https://github.com/trevorism/health-dash) |

The full list, with each service's URL and source, comes from the registry, which anyone can read:

```sh
curl -s https://active.project.trevorism.com/api/active/service
```

## What every service has in common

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

Every service built from the template answers the same three routes:

| Route | Answer |
|---|---|
| `GET /ping` | `pong`, for health checks |
| `GET /version` | The deployed version |
| `GET /help` | A redirect to the service's Swagger UI, generated from its controllers |

## How requests are secured

[Auth](/docs/auth) issues a signed token that carries an account's role, permissions and tenant. Every service checks
it with the same library,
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

A route without `@Secure` is public, so every new route needs a decision. [Concepts](/docs/concepts) explains the roles
and permission letters and the order the checks run in.

When one service calls another, it signs in as an app with its own client id and secret and sends that token.
[secure-http-utils](https://github.com/trevorism/secure-http-utils) handles getting and attaching the token. Browser
front ends keep the token out of JavaScript: [ui-auth](https://github.com/trevorism/ui-auth) talks only to the app's own
backend, which holds the session.

## From pull request to production

One set of shared GitHub Actions workflows,
[actions-workflows](https://github.com/trevorism/actions-workflows), builds and ships every repository:

1. **Pull request.** The pipeline runs the unit tests and the coverage check, deploys the change as its own App Engine
   version named `pr-<number>`, and runs the Cucumber acceptance tests against that version. Closing the pull request
   deletes the version.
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

- [testing](https://github.com/trevorism/testing) registers test suites and runs them on request.
- [monitor](https://github.com/trevorism/monitor) runs acceptance suites on a schedule, so a service that breaks
  between deploys still gets caught.
- Test runs report their results back as events, whether they're Cucumber, Cypress or Vitest suites
  ([vitest-test-result-events](https://github.com/trevorism/vitest-test-result-events)).
- The [health dashboard](https://health-dash.testing.trevorism.com) shows the status of each service.

## AI agents

The [mcp](https://github.com/trevorism/mcp) service is an MCP server at `https://mcp.project.trevorism.com/mcp`. An AI
agent connects with a user's token, and its tools call the other services with that token, so the agent can do only
what the user can.

## Limits

- One person builds and runs the platform, and there is no SLA.
- Services scale to zero when idle, so the first request after a quiet period can be slow.
- The repositories carry no license. The source is public to read.
