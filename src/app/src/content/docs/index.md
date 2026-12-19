---
title: Trevorism docs
metaTitle: "Trevorism docs: a reference platform for sign-in, tenants and data"
nav: Overview
section: Start here
order: 0
description: How the Trevorism platform is built, and how to call its sign-in, tenant and data services from your own app, with real requests.
updated: "2026-12-19"
---

Trevorism is a live reference implementation of a microservice platform that brings pluggable enterprise
functionality to small businesses and creators. Sign-in, tenants, data, events, schedules, testing and deployment are
each a separate service. The platform has run in production since 2017, and every service publishes an OpenAPI spec
and has its source on GitHub.

These docs serve two kinds of reader. If you want to see how a production platform fits together, start with the
architecture. If you want to call it from your own app, start with the quickstart.

## Study the platform

- [Architecture](/docs/architecture): the services, what every service has in common, and the pipeline each change
  goes through on its way to production.
- [Concepts](/docs/concepts): tokens, roles, permissions and tenants, and the code that checks each one.

## Build on it

- [Quickstart](/docs/quickstart): create a tenant, get a token and store your first record.
- [Auth](/docs/auth): sign users in, keep them signed in, manage their roles and permissions, and give your servers
  credentials of their own.
- [Tenants](/docs/tenants): give your app its own users and its own data, apart from every other tenant.
- [Data](/docs/data): store JSON records, then read, replace, filter, sort and page through them.

The other services are live and their source is public. Each gets a page here once I've checked that it keeps tenants
apart.

## How every service behaves

- Requests carry a bearer token from `https://auth.trevorism.com` in the `Authorization` header.
- A missing or invalid token gets `401`. A valid token without the role or permission a route needs gets `403`.
- Each service these pages cover answers `GET /ping` with `pong`, and its `GET /help` opens its Swagger UI.

## Limits

One person builds and runs these services, and there is no SLA. The first request to a service that has been idle can
be slow.
