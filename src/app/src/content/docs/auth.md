---
title: Add sign-in, roles and permissions to your app
nav: Auth
section: Tasks
order: 4
description: Sign users in with one request, keep them signed in with refresh tokens, register and manage accounts in your tenant, and give your servers credentials.
updated: "2026-12-20"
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

Auth holds the accounts in your tenant and issues the tokens every other service checks. Your app trades a username and
password for a token, then sends that token with each call. Auth: [Swagger](https://auth.trevorism.com/help),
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
| `type` | `user` for accounts, `app` for apps. Defaults to `app` |
| `tenantGuid` | Your tenant id. Defaults to trevorism.com |
| `audience` | Optional `aud` claim for the token |

The response body is the token in plain text, valid for 15 minutes. Failed sign-ins return `400` without saying which
detail was wrong.

## Check a token from your server

The signing key never leaves auth, so your server checks a token by asking auth for its account:

```sh
curl -s https://auth.trevorism.com/user/me \
  -H "Authorization: Bearer $TOKEN"
```

```json
{"active":true,"admin":false,"dateCreated":"2026-12-18T15:04:11.000Z","dateExpired":"2027-12-18T15:04:11.000Z","email":"ada@example.com","id":"<user-id>","identifer":"ada","permissions":"CR","tenantGuid":"<tenant-guid>","username":"ada"}
```

A valid token returns the account, and `admin` is `true` for your tenant's admins. A missing, expired or forged token
returns `401`.

## Keep a user signed in

`POST /token/refresh` takes the same body as `/token` and returns a refresh token that lasts a day:

```sh
curl -s https://auth.trevorism.com/token/refresh \
  -H 'Content-Type: application/json' \
  -d '{"id":"ada","password":"<password>","type":"user","tenantGuid":"<tenant-guid>"}'
```

When the access token expires, redeem the refresh token for a new one:

```sh
curl -s https://auth.trevorism.com/token/refresh/redeem \
  -H 'Content-Type: application/json' \
  -d '{"refreshToken":"eyJ..."}'
```

A refresh token can be redeemed as often as needed within its day, as long as the account stays active. Apps sign in
again with their secret instead.

## Register users

`POST /user` creates an account in a tenant. Who sends it decides whether the account can sign in right away:

| Sent by | Result |
|---|---|
| Your tenant admin or your app, with `"autoRegister":true` | An active account with the requested permissions |
| Anyone else | An inactive account that a tenant admin activates |

```sh
curl -s https://auth.trevorism.com/user \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"username":"ada","password":"<password>","email":"ada@example.com","tenantGuid":"<tenant-guid>","autoRegister":true,"permissions":"CR","doNotNotifySiteAdminOfRegistration":true}'
```

The response is the new account, in the same form as `/user/me`. Usernames are at least three characters and passwords
at least six. Usernames and emails are stored in lowercase and are unique within the tenant. Auth emails the site
administrator about each registration unless `doNotNotifySiteAdminOfRegistration` is `true`.

## Activate users and set permissions

Your tenant admin or your app manages the accounts in your tenant:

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
| `POST /user/deactivate` | `username`, `tenantGuid` | The account can no longer sign in or refresh |
| `POST /user/permissions` | `username`, `tenantGuid`, `permissions` | Replaces the account's permissions |
| `GET /user` | None | Lists the accounts in your tenant |
| `DELETE /user/{username}` | None | Deletes the account |

- Activation sets the account's `admin` flag from `isAdmin`, which defaults to `false`. Your app's token can grant
  admin; a tenant admin's token can't.
- `"doNotSendWelcomeEmail":false` emails the user a link to your tenant's sign-in page.
- Permissions are the letters C, R, U, D and E. An empty string grants full access.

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

Then issues its secret:

```sh
curl -s -X PUT "https://auth.trevorism.com/app/<client-id>/secret" \
  -H "Authorization: Bearer $TOKEN"
```

```text
<client-secret>
```

Auth stores only a hash, so this is the one time the secret is shown. Calling the route again issues a new one.

The app signs in with `type` set to `app`:

```sh
curl -s https://auth.trevorism.com/token \
  -H 'Content-Type: application/json' \
  -d '{"id":"<client-id>","password":"<client-secret>","type":"app","tenantGuid":"<tenant-guid>"}'
```

Its token carries the `system` role within your tenant, and `permissions` set at registration narrow what it can do. An
app can also request a two-hour internal token for a subject it names, through `POST /token/internal`
([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/controller/TokenController.groovy)).

## OAuth 2.0 sign-in

Your tenant's sign-in page, `https://login.auth.trevorism.com/<tenant-guid>`, supports OAuth 2.0 providers such as
Google and Microsoft. A person signs in with their provider and lands in the active account in your tenant that matches
their email address
([source on GitHub](https://github.com/trevorism/auth-provider/blob/master/src/main/groovy/com/trevorism/auth/service/AccessTokenService.groovy)).

## Password reset

Passwords and app secrets expire a year after they're set, following security best practice, so credentials rotate on
their own. People reset a password at `https://login.auth.trevorism.com/forgot/<tenant-guid>`, or your app can start
the reset for them:

```sh
curl -s https://login.auth.trevorism.com/api/login/forgot \
  -H 'Content-Type: application/json' \
  -d '{"email":"ada@example.com","tenantId":"<tenant-guid>"}'
```

```text
true
```

The person receives a one-hour link, which sends them a temporary password and a link to choose a new one. Login:
[Swagger](https://login.auth.trevorism.com/api/help), [source on GitHub](https://github.com/trevorism/login).

To change a password, send the current one:

```sh
curl -s https://auth.trevorism.com/user/change \
  -H 'Content-Type: application/json' \
  -d '{"username":"ada","currentPassword":"<password>","desiredPassword":"<new-password>","tenantGuid":"<tenant-guid>"}'
```

The answer is `true` when the change succeeds. Apps get a fresh secret from the same route that issued the first.
