---
title: Create a tenant, get a token, make your first call
nav: Quickstart
section: Start here
order: 1
description: Go from no account to a stored JSON record. Create a tenant, sign in to it with one request, and use the token to save a record and read it back.
updated: "2026-12-18"
---

This page takes you from no account to a record stored in a tenant of your own. You need an email address, a card for
the tenant subscription, and `curl`.

## Get a trevorism.com account

Register at [/register](/register). I approve new accounts by hand, so you can't sign in until I have. You use this
account to create and pay for a tenant. Your apps never use it.

## Create a tenant

Sign in, open [/tenant](/tenant) and choose a name. A domain is optional. The page reserves the name, sends you to a
checkout page for the subscription, and creates the tenant once the payment goes through. [Pricing](/pricing) has the
price.

When it's done, you have the two values every request below needs:

- Your tenant id, a GUID. The examples write it as `<tenant-guid>`.
- Your tenant's sign-in page, `https://login.auth.trevorism.com/<tenant-guid>`.

Creating the tenant also creates its admin account. It has your trevorism.com username and email, but it's a separate
account with its own password, and it signs in only to your tenant. Its first password arrives by email and expires
after a day. Use the link in that email to set your own. [Tenants](/docs/tenants) lists every step, with the source.

## Get a token

Send the admin account's username and password to auth, with your tenant id:

```sh
TOKEN=$(curl -s https://auth.trevorism.com/token \
  -H 'Content-Type: application/json' \
  -d '{"id":"<username>","password":"<password>","type":"user","tenantGuid":"<tenant-guid>"}')
echo "$TOKEN"
```

```text
eyJ...
```

The response is the token itself, as plain text. It lasts 15 minutes. Leave out `"type":"user"` and auth reads the id
as an app's client id, so the request fails with `400`, just as a wrong password does. Leave out `tenantGuid` and auth
looks on trevorism.com instead, where your username belongs to your trevorism.com account. Records stored with that
account's token don't go to your tenant. Auth: [Swagger](https://auth.trevorism.com/help),
[source on GitHub](https://github.com/trevorism/auth-provider).

## Store a record

Post a JSON object to a kind. A kind is a name you choose for a set of records, here `note`:

```sh
curl -s https://datastore.data.trevorism.com/object/note \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"text":"hello"}'
```

```text
{"id":<record-id>,"text":"hello"}
```

The storage service answers `201` with the record and the numeric `id` it gave it. The tenant in your token decides
where the record lives, so only tokens from your tenant can read it. Storage:
[Swagger](https://datastore.data.trevorism.com/help), [source on GitHub](https://github.com/trevorism/datastore).

## Read it back

```sh
curl -s "https://datastore.data.trevorism.com/object/note/<record-id>" \
  -H "Authorization: Bearer $TOKEN"
```

```text
{"id":<record-id>,"text":"hello"}
```

## The same calls from your server

The storage service sends no CORS headers, so these calls belong on your server, not in a browser page on your own
domain.

```js
const tokenResponse = await fetch('https://auth.trevorism.com/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: '<username>', password: '<password>', type: 'user', tenantGuid: '<tenant-guid>' })
})
const token = await tokenResponse.text()

const noteResponse = await fetch('https://datastore.data.trevorism.com/object/note', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  body: JSON.stringify({ text: 'hello' })
})
const note = await noteResponse.json()
```

## Where to go next

The token above belongs to your tenant's admin, which has every permission. Give your users and your servers accounts
of their own before you ship anything.

- [Concepts](/docs/concepts): what a token carries, and how roles, permissions and tenants decide each request.
- [Auth](/docs/auth): accounts for your users and credentials for your servers.
- [Data](/docs/data): replace, delete, filter, sort and page through records.
