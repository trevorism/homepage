---
title: Trevorism docs
metaTitle: "Trevorism docs: web APIs for sign-in, tenants and data"
nav: Overview
section: Start here
order: 0
description: Sign users in, give your app a tenant of its own and store JSON with the Trevorism web APIs. Every page shows real requests.
updated: "2026-12-18"
---

Trevorism is a set of small HTTP services that I run in production. These docs cover the ones that are ready for your
own apps: sign-in with roles and permissions, tenants, and JSON storage. Every service has an OpenAPI spec and its
source on GitHub, and every page links to both.

## Start here

- [Quickstart](/docs/quickstart): create a tenant, get a token and store your first record.
- [Concepts](/docs/concepts): tokens, roles, permissions and tenants, and how they fit together.

## Tasks

- [Auth](/docs/auth): sign users in, refresh their tokens, check roles and permissions, and give your servers
  credentials of their own.
- [Tenants](/docs/tenants): give your app its own users and its own data, apart from every other tenant.
- [Data](/docs/data): store JSON records, then read, replace, filter, sort and page through them.

## How every service behaves

- Requests carry a bearer token from `https://auth.trevorism.com` in the `Authorization` header.
- A missing or invalid token gets `401`. A valid token without the role or permission a route needs gets `403`.
- Each service these pages cover answers `GET /ping` with `pong`, and its `GET /help` redirects to its Swagger UI.

## Limits

One person builds and runs these services, and there is no SLA. The first request to a service that has been idle can
be slow.
