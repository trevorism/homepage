---
title: Trevorism docs
metaTitle: "Trevorism docs"
nav: Overview
section: Start here
order: 0
description: How the Trevorism platform is built, and how to call its sign-in, tenant, data, action and testing services from your app, with real requests.
updated: "2026-12-20"
---

Trevorism is a microservice platform that brings pluggable enterprise functionality to small businesses and
creators. More than 30 services work in concert, so common functionality like management of identities, data, and testing are already built. Each service defines a REST interface and ships a default implementation: use it as is, or plugin your own.

To see how the platform fits together, start with the architecture. To call it from your app, start with the
quickstart.

## Study the platform

- [Architecture](/docs/architecture): the services, how their interfaces are layered, and the practices they share,
  including monitoring, built-in security and scalability.

## Build on it

- [Quickstart](/docs/quickstart): create a tenant, get a token and store your first record.
- [Auth](/docs/auth): sign users in, manage their roles and permissions, and give your apps identities.
- [Tenants](/docs/tenants): give your app its own users and its own data, apart from every other tenant.
- [Data](/docs/data): store JSON records, then read, replace, filter, sort and page through them.
- [Actions](/docs/actions): call endpoints on a schedule, send email and prompt language models.
- [Testing](/docs/testing): register test suites, run them on demand or on a schedule, and track their results.
- [MCP](/docs/mcp): connect an AI agent that calls the platform with a user's token.

## How every service behaves

- Requests carry a bearer token from `https://auth.trevorism.com` in the `Authorization` header.
- A missing or invalid token gets `401`. A valid token without the role or permission a route needs gets `403`.
- Each service these pages cover answers `GET /ping` with `pong`, and its `GET /help` opens its Swagger UI.
