---
title: Register test suites, run them, and track the results
nav: Testing
section: Tasks
order: 8
description: Register a repository's test suites, run them on demand or on a schedule, and keep each suite's last result and failures in one place.
updated: "2026-12-20"
services:
  - name: Testing
    baseUrl: https://testing.trevorism.com
    swagger: https://testing.trevorism.com/help
    source: https://github.com/trevorism/testing
  - name: Monitor
    baseUrl: https://monitor.testing.trevorism.com
    swagger: https://monitor.testing.trevorism.com/help
    source: https://github.com/trevorism/monitor
---

The testing service keeps a registry of test suites: the repository each one belongs to, its kind, and how its last run
went. It runs a suite on request, and monitor runs one on a schedule. Testing:
[Swagger](https://testing.trevorism.com/help), [source on GitHub](https://github.com/trevorism/testing).

## Register a suite

```sh
curl -s https://testing.trevorism.com/api/suite \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"name":"acceptance_notes","source":"notes","kind":"cucumber"}'
```

| Field | Meaning |
|---|---|
| `name` | The suite's name |
| `source` | The repository the suite lives in |
| `kind` | `unit`, `javascript`, `cucumber`, `cypress`, `powershell` or `web` |

The answer is the suite with its `id`, plus `lastRunSuccess`, `lastRunDate` and `lastRuntimeSeconds`, which runs fill
in.

## Run a suite

```sh
curl -s -X POST https://testing.trevorism.com/api/suite/<suite-id> \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

Most kinds dispatch the repository's GitHub Actions workflow, passing the kind as its `TEST_TYPE` input. A `web` suite
calls `POST https://<source>.testing.trevorism.com/test`, a service that runs its own checks
([source on GitHub](https://github.com/trevorism/testing/blob/master/src/main/groovy/com/trevorism/testing/service/DefaultTestExecutorService.groovy)).

## Results

Results arrive as events. Each kind of test has a reporter that hooks into its runner and, when the run finishes,
sends a `testResult` event with the `service`, `kind`, outcome, test count and duration.

| Kind | Reporter |
|---|---|
| `unit` | [test-result-events](https://github.com/trevorism/test-result-events), a JUnit listener |
| `cucumber` | [gradle-acceptance-plugin](https://github.com/trevorism/gradle-acceptance-plugin), after the acceptance task |
| `javascript` | [vitest-test-result-events](https://github.com/trevorism/vitest-test-result-events), a Vitest reporter |
| `cypress` | [cypress-test-result-events](https://github.com/trevorism/cypress-test-result-events), a Cypress plugin |

Any other runner can report the same way by posting that event to `https://event.data.trevorism.com/event/testResult`.
Testing matches each event to a suite by service and kind, then records the run on the suite. A failed run with tests
in it also records an error, and `GET /api/error` lists them.

## Managing tests over time

### Metadata

Metadata changes how a suite is treated without changing the suite itself. `POST /api/metadata` with
`{"testSuiteId":"<suite-id>","disabled":true}` stops the suite from running, and `"shouldFail":true` keeps a
known-broken suite's failures out of the errors.

### Monitoring

```sh
curl -s https://monitor.testing.trevorism.com/monitor \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"source":"notes","kind":"cucumber","frequency":"daily","startDate":"2026-12-21T06:00:00Z"}'
```

Monitor finds the suite by `source` and `kind`, or by `testSuiteId`. It then creates a [schedule](/docs/actions) that
runs the suite `hourly`, `daily` or `weekly`, catching breakage between deploys. Left out, `kind` is `cucumber`,
`frequency` is `weekly` and `startDate` is now. `POST /monitor/{id}` runs the suite at once, and
`DELETE /monitor/{id}` removes the monitor and its schedule.

The [health dashboard](https://health-dash.testing.trevorism.com) shows the status of each service
([source on GitHub](https://github.com/trevorism/health-dash)).

## Routes

| Method | Path | Needs | Does |
|---|---|---|---|
| `POST` | `/api/suite` | `C` | Registers a suite |
| `GET` | `/api/suite` | `R` | Lists suites |
| `GET` | `/api/suite/{id}` | `R` | Reads one suite |
| `PUT` | `/api/suite/{id}` | `U` | Replaces a suite |
| `DELETE` | `/api/suite/{id}` | `D` | Removes a suite |
| `POST` | `/api/suite/{id}` | `RE` | Runs a suite |
| `GET` | `/api/error` | `R` | Lists failures |
| `POST` | `/api/metadata` | `C` | Disables a suite or marks it as expected to fail |
