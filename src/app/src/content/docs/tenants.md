---
title: Give your app its own users and data
nav: Tenants
section: Tasks
order: 4
description: A tenant gives your app its own accounts, server credentials and records, kept apart from every other tenant. How to create one and what it contains.
updated: "2026-12-18"
task: Give your app its own users, apps and data
firstCall: "POST https://tenant.auth.trevorism.com/subscribedtenant"
services:
  - name: Tenant
    baseUrl: https://tenant.auth.trevorism.com
    swagger: https://tenant.auth.trevorism.com/help
    source: https://github.com/trevorism/tenant
  - name: Admin console
    baseUrl: https://admin.auth.trevorism.com
    swagger: https://admin.auth.trevorism.com/api/help
    source: https://github.com/trevorism/admin
---

A tenant is your own part of the platform: accounts that sign in only to it, credentials for your servers, and records
that only its tokens can reach. Every API in these docs works inside one. A tenant costs $10 a month
([Pricing](/pricing)). The tenant service: [Swagger](https://tenant.auth.trevorism.com/help),
[source on GitHub](https://github.com/trevorism/tenant).

## Create a tenant

1. Register a trevorism.com account at [/register](/register). I approve accounts by hand.
2. Sign in and open [/tenant](/tenant). Choose a name and, if you have one, a domain.
3. Pay on the checkout page. Once the subscription is active, the page creates the tenant.

The name needs 3 to 64 characters and can't already be taken. The domain is optional. It must be a valid domain name,
not one under trevorism.com, and not used by another tenant. Auth puts it in the password-reset and activation emails it
sends your users.

## What you get

Creating the tenant makes these changes, in order
([source on GitHub](https://github.com/trevorism/tenant/blob/master/src/main/groovy/com/trevorism/service/DefaultTenantProvisioningService.groovy)):

1. The tenant is stored with a new id, a GUID.
2. An account is registered inside it with your trevorism.com username and email, and permissions `CRUDE`.
3. The account is activated as the tenant's admin.
4. Its password is reset, which emails you a temporary password that lasts a day.
5. A second email gives you the tenant id and your tenant's sign-in page, `https://login.auth.trevorism.com/<tenant-guid>`.

The admin account is not your trevorism.com account. It shares the username, but it has its own password and signs in
only to your tenant.

## Manage users and apps

Sign in on your tenant's sign-in page, then open the admin console at
[https://admin.auth.trevorism.com](https://admin.auth.trevorism.com). It lists your users and apps. From it you can add,
approve, deactivate and delete users, set their permissions, register apps and issue their secrets. Each of those is an
auth request you can also send yourself, and [Auth](/docs/auth) lists them.

## Find your tenant from a token

Any token from inside your tenant can read the tenant's record:

```sh
curl -s https://tenant.auth.trevorism.com/tenant/me \
  -H "Authorization: Bearer $TOKEN"
```

```json
{"billingMode":"SUBSCRIPTION","domain":"notes.example.com","guid":"<tenant-guid>","id":"<tenant-record-id>","name":"Example Notes","status":"ACTIVE"}
```

A token from an account on trevorism.com itself, which has no tenant, gets `204` with no body.

## What the tenant page calls

The [/tenant](/tenant) page sends these requests with your trevorism.com account's token. Each one needs the `user`
role.

| Method | Path | What it does |
|---|---|---|
| `POST` | `/subscribedtenant/availability` | Says whether a name and domain are free |
| `POST` | `/subscribedtenant` | Reserves the name and domain for you until you pay |
| `POST` | `/subscribedtenant/{requestId}/session` | Starts a checkout and returns its URL |
| `POST` | `/subscribedtenant/{requestId}/tenant` | Creates the tenant once the subscription is active |
| `GET` | `/subscribedtenant/me` | Your request and its status |
| `GET` | `/subscribedtenant/subscription` | The state of your subscription |
| `POST` | `/subscribedtenant/portal` | Opens billing, where you change your card or cancel |

The first request reserves the name and answers `201`:

```sh
curl -s https://tenant.auth.trevorism.com/subscribedtenant \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"name":"Example Notes","domain":"notes.example.com"}'
```

```json
{"dateCreated":"2026-12-18T15:20:41.000Z","domain":"notes.example.com","id":"<request-id>","name":"Example Notes","status":"PENDING_PAYMENT"}
```

## Billing and suspension

The subscription renews monthly. Change your card or cancel from [/tenant](/tenant). If the subscription stops, because
a payment fails or you cancel, the tenant keeps running for seven days, with a reminder email two days before the end.
Then the tenant is marked suspended and its admin account is deactivated. Your records are kept, and restarting the
subscription brings the admin account back.

## How tenants stay apart

Each of these is enforced in code:

- Sign-in finds an account only in the tenant that the token request names, and the token carries that tenant.
- Tenant admins and apps can activate, deactivate and set permissions only for accounts in their own tenant, and can
  register apps only there
  ([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/service/TenantAwareUserService.groovy)).
- An app's internal tokens are always for its own tenant
  ([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/controller/TokenController.groovy)).
- The data routes choose where records live from the token's tenant, and nothing in a request can point them elsewhere
  ([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/bean/DatastoreProvider.groovy)).

I have checked these for sign-in and data. Other services stay out of these docs until I have checked them too.

## Limits

- One person builds and runs these services, and there is no SLA. The first request after an idle period can be slow.
- A trevorism.com account can own one tenant. A second tenant needs a second account and a second subscription.
- There are no tenants inside a tenant. All of your app's users share it, so an app that serves several customers has
  to keep their records apart itself.
- Creating a tenant needs a trevorism.com account, and I approve those by hand.
- Tenant names and domains are unique across the platform. A name or domain held by another account's unpaid
  reservation isn't available either.
