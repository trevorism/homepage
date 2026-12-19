---
title: Tokens, roles, permissions and tenants
nav: Concepts
section: Start here
order: 2
description: What a token carries, which roles each route accepts, how the C R U D E permission letters are checked, and how a tenant keeps accounts and records apart.
updated: "2026-12-18"
---

Each service on these pages decides a request by the token it carries: whose token it is, its role, its permissions
and its tenant. This page explains each part and links to the code that checks it.

## Tokens

Auth issues three kinds of token
([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/service/AccessTokenService.groovy)):

| Token | Comes from | Lasts | Used for |
|---|---|---|---|
| Access | `POST /token`, or redeeming a refresh token | 15 minutes | Every call to every service |
| Refresh | `POST /token/refresh`, for user accounts only | 1 day | A new access token without the password |
| Internal | `POST /token/internal`, called with an app's token | 2 hours | Acting for a named subject. Most routes refuse it |

Send the access token in a header on each request:

```text
Authorization: Bearer eyJ...
```

A token is a signed JSON Web Token. Two details matter if you want to look inside one. Its payload is compressed (the
header says `"zip":"GZIP"`), so a generic decoder shows bytes instead of claims. And it is signed with a key that only
my services hold, so your server can't verify it locally. [Auth](/docs/auth) shows how to ask auth instead.

Decoded and decompressed, a user's access token carries these claims:

```json
{
  "sub": "ada",
  "iss": "https://trevorism.com",
  "iat": 1797600000,
  "exp": 1797600900,
  "aud": ["trevorism.com"],
  "role": "user",
  "dbId": "<user-id>",
  "entityType": "user",
  "tenant": "<tenant-guid>",
  "permissions": "CR"
}
```

| Claim | Holds |
|---|---|
| `sub` | The username, or an app's client id |
| `role` | One of the roles below |
| `permissions` | Permission letters. Missing when the account has none set |
| `tenant` | The tenant id. Missing for accounts on trevorism.com itself |
| `dbId` | The id of the account or app |
| `entityType` | `user` or `app` |
| `aud` | `trevorism.com`, unless the token request set `audience` |
| `iat`, `exp` | When the token was issued and when it expires, in seconds since 1970 |

## Roles

| Role | Who has it |
|---|---|
| `user` | Any account that signs in |
| `tenant_admin` | An admin account inside a tenant. Creating a tenant makes one for you |
| `admin` | Admin accounts on trevorism.com itself, for running the platform |
| `system` | Every app's token |
| `internal` | Internal tokens |

A route names the lowest role it accepts, and higher roles pass too:

| The route requires | Tokens with these roles pass |
|---|---|
| `user` | `user`, `tenant_admin`, `system`, `admin` |
| `tenant_admin` | `tenant_admin`, `system`, `admin` |
| `system` | `system`, `admin` |
| `admin` | `admin` |

An `internal` token passes only routes that opt in to internal tokens. The data routes do. Most auth routes don't.

Because `system` passes `tenant_admin` routes, your app's token can manage your users the way your tenant admin can.
Auth still refuses to let an app register other apps or issue their secrets. The role check is in one class that every
service on these pages uses
([source on GitHub](https://github.com/trevorism/micronaut-security-utils/blob/master/src/main/java/com/trevorism/micronaut/TrevorismSecurityRule.java)).

## Permissions

Permissions are letters: `C` create, `R` read, `U` update, `D` delete and `E` execute. A route can require letters on
top of its role. The data routes need `C` to create, `R` to read or query, `U` to replace and `D` to delete. No route on
these pages needs `E`.

The check runs in this order, in the same class as the role check:

1. An `admin` token passes.
2. A route that requires no letters passes.
3. A token with no `permissions` claim passes. An account with no permissions set has full access within its role.
   That is intended.
4. Otherwise the token needs every letter the route requires.

So to limit an account, give it only the letters it needs. An empty string doesn't take everything away: the token of
an account with empty permissions has no `permissions` claim, so it has full access. To stop an account, deactivate it.

What each kind of account starts with:

| Account | Permissions when created |
|---|---|
| Your tenant's admin | `CRUDE` |
| A user your tenant admin or app registers | Whatever the request sets. None means full access |
| A user who registers without a token | None. Once activated, that means full access |
| An app | Whatever `POST /app` sets. None means full access |

Tenant admins and apps change them with `POST /user/permissions`, described in [Auth](/docs/auth).

## Tenants

A tenant is a separate set of accounts, apps and records. Its id is a GUID, and every token issued inside it carries
the id in the `tenant` claim.

- Sign-in looks up the account in the tenant named by `tenantGuid` in the token request. Without `tenantGuid`, auth
  looks among trevorism.com's own accounts.
- Usernames and emails are unique within a tenant. The same username in two tenants belongs to two unrelated accounts.
- Tenant admins and apps can activate, deactivate and set permissions only for accounts in their own tenant, and can
  register apps only there
  ([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/service/TenantAwareUserService.groovy)).
- The data routes take the tenant from the token to decide where records live. Nothing in a request can point them at
  another tenant
  ([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/bean/DatastoreProvider.groovy)).
- Accounts on trevorism.com itself have no tenant. Their records share one space with the site's own records, so build
  on a tenant.

[Tenants](/docs/tenants) covers creating one.

## Status codes

| Status | Meaning |
|---|---|
| `401` | No token, or one that has expired or wasn't signed by auth |
| `403` | A valid token without the role or permission the route needs |
| `400` | The request was refused, and the body says why. Auth answers a failed sign-in this way, not with `401` |
