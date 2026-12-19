---
title: Add sign-in, roles and permissions to your app
nav: Auth
section: Tasks
order: 3
description: Sign users in with one request, keep them signed in with refresh tokens, register and manage accounts in your tenant, and give your servers credentials.
updated: "2026-12-18"
task: Sign users in and check their roles and permissions
firstCall: "POST https://auth.trevorism.com/token"
services:
  - name: Auth
    baseUrl: https://auth.trevorism.com
    swagger: https://auth.trevorism.com/help
    source: https://github.com/trevorism/auth-provider
  - name: Login
    baseUrl: https://login.auth.trevorism.com
    swagger: https://login.auth.trevorism.com/api/help
    source: https://github.com/trevorism/login
---

Auth holds the accounts in your tenant and issues the tokens every other service checks. Your app sends a username and
password, gets a token back, and sends the token with each call. Roles, permissions and tenants are explained in
[Concepts](/docs/concepts). This page covers the requests. Auth: [Swagger](https://auth.trevorism.com/help),
[source on GitHub](https://github.com/trevorism/auth-provider).

## Sign a user in

```sh
curl -s https://auth.trevorism.com/token \
  -H 'Content-Type: application/json' \
  -d '{"id":"ada","password":"<password>","type":"user","tenantGuid":"<tenant-guid>"}'
```

```text
eyJ...
```

| Field | Meaning |
|---|---|
| `id` | The username, or an app's client id |
| `password` | The password, or an app's client secret |
| `type` | `user` for accounts, `app` for apps. Left out, it means `app` |
| `tenantGuid` | Your tenant id. Left out, auth looks for the account on trevorism.com |
| `audience` | Optional. Sets the token's `aud` claim. Nothing on these pages needs it |

The response body is the token, as plain text. It lasts 15 minutes. A wrong password, an unknown username and an
inactive account all get the same `400`, rather than `401`.

## Check a token from your server

Your server can't check a token's signature, because the signing key stays inside my services. Ask auth instead:

```sh
curl -s https://auth.trevorism.com/user/me \
  -H "Authorization: Bearer $TOKEN"
```

```json
{"active":true,"admin":false,"dateCreated":"2026-12-18T15:04:11.000Z","dateExpired":"2027-12-18T15:04:11.000Z","email":"ada@example.com","id":"<user-id>","identifer":"ada","permissions":"CR","tenantGuid":"<tenant-guid>","username":"ada"}
```

`200` returns the account without its password hash. `admin` is `true` for your tenant's admins. `401` means the token
is missing, expired or not signed by auth. The route requires `R`, so an account whose permissions leave out `R` gets
`403` here even with a good token.

## Keep a user signed in

Ask for a refresh token at sign-in. `POST /token/refresh` takes the same body as `/token`, and the refresh token it
returns lasts a day:

```sh
curl -s https://auth.trevorism.com/token/refresh \
  -H 'Content-Type: application/json' \
  -d '{"id":"ada","password":"<password>","type":"user","tenantGuid":"<tenant-guid>"}'
```

When the access token expires, trade the refresh token for a new one:

```sh
curl -s https://auth.trevorism.com/token/refresh/redeem \
  -H 'Content-Type: application/json' \
  -d '{"refreshToken":"eyJ..."}'
```

Both answers are a token in plain text. A refresh token can be redeemed any number of times until its day is up, and it
stops working once the account is deactivated. Apps can't get refresh tokens. They sign in again with their secret.

## Register users

`POST /user` creates an account in a tenant. Who sends it decides whether the account can sign in:

| Sent by | Result |
|---|---|
| Your tenant admin or your app, with `"autoRegister":true` | An active account with the permissions in the request |
| Anyone else, with or without a token | An inactive account with no permissions, until a tenant admin activates it |
| Anyone, naming a tenant that doesn't exist | `400`, and nothing is stored |

```sh
curl -s https://auth.trevorism.com/user \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"username":"ada","password":"<password>","email":"ada@example.com","tenantGuid":"<tenant-guid>","autoRegister":true,"permissions":"CR","doNotNotifySiteAdminOfRegistration":true}'
```

The response is the new account, in the same form as `/user/me`. Usernames need at least three characters and passwords
at least six. Usernames and emails are stored in lowercase and must be unique in the tenant. A duplicate gets `400`.
Unless the request sets `doNotNotifySiteAdminOfRegistration` to `true`, auth emails me the new username and email.

## Activate users and set permissions

These take a token from your tenant admin or your app, and `tenantGuid` must name your own tenant:

```sh
curl -s https://auth.trevorism.com/user/activate \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"username":"ada","tenantGuid":"<tenant-guid>"}'
```

```text
true
```

| Request | Body | Effect |
|---|---|---|
| `POST /user/activate` | `username`, `tenantGuid` | The account can sign in |
| `POST /user/deactivate` | `username`, `tenantGuid` | The account can't sign in or redeem refresh tokens |
| `POST /user/permissions` | `username`, `tenantGuid`, `permissions` | Replaces the account's letters and returns the account |
| `GET /user` | None | Lists the accounts in your tenant |
| `DELETE /user/{username}` | None | Deletes the account |

- Activation also sets the account's `admin` flag to the request's `isAdmin`, which defaults to `false`. Activating an
  admin without `"isAdmin":true` takes their admin role away.
- Only your app's token can set `"isAdmin":true`. A tenant admin's token can't.
- `"doNotSendWelcomeEmail":false` emails the user a link to your tenant's sign-in page. By default, activation sends
  nothing.
- Permission letters are stored in upper case, and anything other than C, R, U, D and E is dropped. An empty string
  means no permissions, which means full access.

## Give your server its own credentials

An app is a client id and secret for one of your servers. Your tenant admin registers it:

```sh
curl -s https://auth.trevorism.com/app \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"appName":"billing-worker","tenantGuid":"<tenant-guid>"}'
```

```json
{"active":true,"appName":"billing-worker","clientId":"<client-id>","dateCreated":"2026-12-18T15:10:02.000Z","dateExpired":"2027-12-18T15:10:02.000Z","id":"<app-id>","identifer":"<client-id>","tenantGuid":"<tenant-guid>"}
```

Then issue its secret:

```sh
curl -s -X PUT "https://auth.trevorism.com/app/<client-id>/secret" \
  -H "Authorization: Bearer $TOKEN"
```

```text
<client-secret>
```

Auth keeps only a hash of the secret, so this response is the one time you see it. Calling the route again replaces the
secret. A secret works for a year from the day it was issued.

The app signs in with `type` set to `app`:

```sh
curl -s https://auth.trevorism.com/token \
  -H 'Content-Type: application/json' \
  -d '{"id":"<client-id>","password":"<client-secret>","type":"app","tenantGuid":"<tenant-guid>"}'
```

Its token has role `system` inside your tenant. That passes every route on this page that a tenant admin can call,
except registering apps and issuing secrets. To limit what an app can do, set `permissions` when you register it. An app
can also ask `POST /token/internal` for a two-hour internal token for a subject it names. That token is always for your
tenant, and only routes that accept internal tokens take it
([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/controller/TokenController.groovy)).

## Google and Microsoft sign-in

Your tenant's sign-in page, `https://login.auth.trevorism.com/<tenant-guid>`, has buttons for Google and Microsoft. They
never create accounts. They sign a person in only when your tenant has exactly one account with that email address and
the account is active. For Google, the address must also be one Google reports as verified
([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/service/AccessTokenService.groovy)).
The page sends people back only to addresses I have allowed. See the limits below.

## Password reset

Send people who forgot their password to `https://login.auth.trevorism.com/forgot/<tenant-guid>`, or post their email
from your app. Here the field is `tenantId`, not `tenantGuid`:

```sh
curl -s https://login.auth.trevorism.com/api/login/forgot \
  -H 'Content-Type: application/json' \
  -d '{"email":"ada@example.com","tenantId":"<tenant-guid>"}'
```

```text
true
```

The person gets an email with a link that works for an hour. Opening it emails them a temporary password that works for
a day, with a link to change it. Inactive accounts get no email. Login: [Swagger](https://login.auth.trevorism.com/api/help),
[source on GitHub](https://github.com/trevorism/login).

Changing a password needs the current one, and no token:

```sh
curl -s https://auth.trevorism.com/user/change \
  -H 'Content-Type: application/json' \
  -d '{"username":"ada","currentPassword":"<password>","desiredPassword":"<new-password>","tenantGuid":"<tenant-guid>"}'
```

It answers `true`, or `false` when the current password doesn't match.

## Routes

| Method | Path | Who can call it |
|---|---|---|
| `POST` | `/token` | Anyone with credentials |
| `POST` | `/token/refresh` | Anyone with a user's credentials |
| `POST` | `/token/refresh/redeem` | Anyone with a refresh token |
| `POST` | `/token/internal` | `system` |
| `POST` | `/user` | Anyone. The caller decides the result, as above |
| `POST` | `/user/change` | Anyone with the current password |
| `GET` | `/user/me` | `user` with `R` |
| `GET` | `/user/{id}` | `user` with `R` |
| `GET` | `/user` | `tenant_admin` |
| `POST` | `/user/activate` | `tenant_admin` |
| `POST` | `/user/deactivate` | `tenant_admin` |
| `POST` | `/user/permissions` | `tenant_admin` |
| `DELETE` | `/user/{username}` | `tenant_admin` |
| `POST` | `/app` | `tenant_admin`, but not apps |
| `PUT` | `/app/{clientId}/secret` | `tenant_admin`, but not apps |
| `GET` | `/app` | `tenant_admin` |
| `GET` | `/app/{id}` | `tenant_admin` |
| `DELETE` | `/app/{id}` | `tenant_admin` |

Each role is the lowest that passes, and higher roles pass too. The other routes in Swagger serve my sign-in page.

## Limits

- One person builds and runs these services, and there is no SLA. The first request after an idle period can be slow.
- A password stops working a year after the account was activated or the password was last changed. A reset fixes it.
- An app's secret stops working a year after it was issued. Issue a new one before then.
- Deactivating an account doesn't revoke tokens it already has. They run out within 15 minutes.
- Registration refuses an email address with more than four periods.
- Google and Microsoft sign-in work only on your tenant's sign-in page, and that page sends people back only to
  addresses on an allowlist in auth's configuration
  ([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/service/DefaultRedirectUriPolicy.groovy)).
  Using it from your own domain needs a change from me.
