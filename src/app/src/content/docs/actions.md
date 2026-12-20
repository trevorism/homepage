---
title: Schedule calls, check thresholds, send email and prompt models
nav: Actions
section: Tasks
order: 7
description: Call any endpoint on a schedule, compare metrics with stored thresholds, send email, and prompt Claude or OpenAI models through one route.
updated: "2026-12-20"
services:
  - name: Schedule
    baseUrl: https://schedule.action.trevorism.com
    swagger: https://schedule.action.trevorism.com/help
    source: https://github.com/trevorism/schedule
  - name: Threshold
    baseUrl: https://threshold.action.trevorism.com
    swagger: https://threshold.action.trevorism.com/help
    source: https://github.com/trevorism/threshold
  - name: Email
    baseUrl: https://email.action.trevorism.com
    swagger: https://email.action.trevorism.com/help
    source: https://github.com/trevorism/email
  - name: Alert
    baseUrl: https://alert.action.trevorism.com
    swagger: https://alert.action.trevorism.com/help
    source: https://github.com/trevorism/alert
  - name: Chat
    baseUrl: https://chat.action.trevorism.com
    swagger: https://chat.action.trevorism.com/help
    source: https://github.com/trevorism/chat
---

The action services act for you. They can call an endpoint later or on repeat, compare a value with stored
thresholds, send email, and answer prompts with a language model. Each route takes a token from [Auth](/docs/auth) with
the `user` role.

## Schedule a call

```sh
curl -s https://schedule.action.trevorism.com/api/schedule \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"name":"nightly-report","type":"daily","startDate":"2026-12-21T06:00:00Z","enabled":true,"endpoint":"https://reports.example.com/run","httpMethod":"post","requestJson":"{\"scope\":\"all\"}"}'
```

| Field | Meaning |
|---|---|
| `name` | Required, stored in lowercase |
| `type` | `immediate`, `hourly`, `daily` or `weekly`. Left out, `immediate` |
| `startDate` | The first run. Later runs follow at the type's interval |
| `enabled` | Only enabled schedules run |
| `endpoint` | The URL to call |
| `httpMethod` | `get`, `post`, `put`, `patch` or `delete`. Left out, `post` |
| `requestJson` | The body for `post`, `put` and `patch`, as a string |

An `immediate` schedule runs once, at its start date. Each call carries a token for the tenant that created the
schedule, so a scheduled call can reach that tenant's records
([source on GitHub](https://github.com/trevorism/schedule/blob/master/src/main/groovy/com/trevorism/gcloud/service/DefaultScheduleService.groovy)).
`GET /api/schedule` lists schedules, and `GET`, `PUT` and `DELETE` on `/api/schedule/{id}` read, replace and remove one.

## Check a value against thresholds

A threshold pairs a name with an operator and a value:

```sh
curl -s https://threshold.action.trevorism.com/threshold \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"name":"queue-depth","operator":">","value":100,"description":"Backlog is growing"}'
```

The operator is one of `=`, `==`, `!=`, `<>`, `<`, `<=`, `>` or `>=`. Several thresholds can share a name. Evaluate a
value against all of them:

```sh
curl -s https://threshold.action.trevorism.com/evaluation/queue-depth/150 \
  -H "Authorization: Bearer $TOKEN"
```

The answer is an array of the thresholds the value crosses. `POST /evaluation/{name}` with `{"metricValue":150}` does
the same. `/threshold` and `/threshold/{id}` create, list, read, replace and delete thresholds.

## Send email

```sh
curl -s https://email.action.trevorism.com/mail \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"recipients":["ada@example.com"],"subject":"Your report is ready","body":"<p>Open it from your dashboard.</p>"}'
```

The body is sent as HTML from `noreply@trevorism.com`.

`POST https://alert.action.trevorism.com/alert` with a `subject` and `body` emails the platform's alerts inbox. It
needs the `E` permission.

## Prompt a model

```sh
curl -s https://chat.action.trevorism.com/api/chat \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"model":"claude-haiku-4-5","context":"Answer in one short sentence.","message":"What is a multi-tenant application?"}'
```

```json
{"message":"A multi-tenant application is software where a single instance serves multiple customers (tenants) simultaneously, with each tenant's data isolated and kept separate from others.","model":"claude-haiku-4-5-20251001"}
```

| Field | Meaning |
|---|---|
| `message` | The prompt |
| `context` | System instructions |
| `previousMessages` | Earlier turns, oldest first, alternating user and assistant |
| `model` | `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-fable-5-1`, `claude-haiku-4-5`, `gpt-6.1-sol`, `gpt-6-astra` or `gpt-6-luna`. Left out, `gpt-6.1-sol` |
| `effort` | `low`, `medium`, `high`, `xhigh` or `max`. Left out, `low` |
