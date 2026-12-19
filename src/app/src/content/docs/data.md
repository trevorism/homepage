---
title: Store and query JSON over HTTP
nav: Data
section: Tasks
order: 5
description: Create, read, replace and delete JSON records by kind, then filter, sort and page through them. The tenant in your token decides which records you see.
updated: "2026-12-18"
task: Store and query JSON records
firstCall: "POST https://datastore.data.trevorism.com/object/{kind}"
services:
  - name: Storage
    baseUrl: https://datastore.data.trevorism.com
    swagger: https://datastore.data.trevorism.com/help
    source: https://github.com/trevorism/datastore
  - name: Data
    baseUrl: https://data.trevorism.com
    swagger: https://data.trevorism.com/help
    source: https://github.com/trevorism/data
---

The storage service keeps JSON records for you. You choose a kind, such as `note`, and post records to it. Each record
gets a numeric `id`, and you can read, replace or delete it, or filter, sort and page through the kind. The tenant in
your token decides which records you see. Storage: [Swagger](https://datastore.data.trevorism.com/help),
[source on GitHub](https://github.com/trevorism/datastore).

`https://data.trevorism.com` takes the same `/object` requests and passes them on to the storage service with your
token. It reports a missing record as `500` instead of `404`, and its `/filter`, `/sort` and `/page` routes take a
different body, so I document the storage service directly. Data: [Swagger](https://data.trevorism.com/help),
[source on GitHub](https://github.com/trevorism/data).

## Create a record

```sh
curl -s https://datastore.data.trevorism.com/object/note \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"text":"Buy milk","done":false,"due":"2026-12-24T17:00:00Z"}'
```

```text
{"id":<record-id>,"done":false,"due":"2026-12-24T17:00:00Z","text":"Buy milk"}
```

The answer is `201` with the stored record, including the numeric `id` it was given.

## Routes

| Method | Path | Needs | Returns |
|---|---|---|---|
| `POST` | `/object/{kind}` | `C` | The new record, with `201` |
| `GET` | `/object/{kind}` | `R` | Every record of the kind, as an array |
| `GET` | `/object/{kind}/{id}` | `R` | The record, or `404` |
| `PUT` | `/object/{kind}/{id}` | `U` | The record as replaced, or `404` |
| `DELETE` | `/object/{kind}/{id}` | `D` | The deleted record, or `404` |
| `GET` | `/object` | `R` | The names of your kinds |
| `POST` | `/filter/{kind}` | `R` | The records that match |
| `POST` | `/sort/{kind}` | `R` | The records, in order |
| `POST` | `/page/{kind}` | `R` | One page of records |

Each route takes a token with the `user` role or higher, and the permission letter in the Needs column
([Concepts](/docs/concepts)).

## Replace a record

`PUT` replaces the whole record. A field you leave out is gone afterwards:

```sh
curl -s -X PUT "https://datastore.data.trevorism.com/object/note/<record-id>" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"text":"Buy milk","done":true}'
```

```text
{"id":<record-id>,"done":true,"text":"Buy milk"}
```

## Filter

This finds the notes due in December:

```sh
curl -s https://datastore.data.trevorism.com/filter/note \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"type":"and","simpleFilters":[{"field":"due","operator":">=","value":"2026-12-01T00:00:00Z","type":"date"},{"field":"due","operator":"<","value":"2027-01-01T00:00:00Z","type":"date"}]}'
```

The answer is an array of the matching records.

- Each simple filter has a `field`, an `operator` (`=`, `<`, `<=`, `>` or `>=`), a `value` written as a string, and a
  `type`: `string` (the default), `number`, `date` or `boolean`.
- `"type":"and"` on the outer object returns records that pass every filter. Without it, only the first filter counts.
- `date` values use the stored form, `2026-12-24T17:00:00Z`. `number` values are compared as decimals.
- A filter on `id` matches the record with that id.
- The code is in the filter service
  ([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/webapi/service/DatastoreFilterService.groovy)).

## Sort and page

```sh
curl -s https://datastore.data.trevorism.com/sort/note \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"sorts":[{"field":"due","descending":true}]}'
```

```sh
curl -s https://datastore.data.trevorism.com/page/note \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"page":2,"pageSize":20}'
```

Pages start at 1, and records come in `id` order. `{"limit":10}` returns the first ten records instead. Both routes
answer with a plain array, without a total count.

## What gets stored

- Kind and field names are stored in lowercase, so `dueDate` comes back as `duedate`. The `/object` routes lowercase
  the kind for you, but `/filter`, `/sort` and `/page` use it as written, so name your kinds in lowercase.
- A string in the form `2026-12-24T17:00:00Z` is stored as a date and comes back in the same form.
- Nested objects and arrays are stored as JSON text and come back as strings.
- A numeric `id` in a `POST` body stores the record under that id, replacing any record already there. A non-numeric
  `id`, or a field named `key`, gets `400`
  ([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/webapi/service/CrudDatastoreRepository.groovy)).

## Kinds you can't use

`user`, `app`, `handoffcode` and `forgotpasswordlink` hold sign-in credentials. Requests on them with a `user` or
`tenant_admin` token get `403`
([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/bean/CredentialKindRule.groovy)).

## How records stay in your tenant

The storage service reads the `tenant` claim from your token and keeps each tenant's records in a separate namespace.
Nothing in a request can point it at another tenant
([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/bean/DatastoreProvider.groovy)).
Tokens from accounts on trevorism.com itself have no tenant, and their records share one namespace with the site's own.

## Limits

- One person builds and runs these services, and there is no SLA. The first request after an idle period can be slow.
- A browser page on your own domain can't call the storage service, because it sends no CORS headers. Call it from your
  server.
- A request can filter, sort or page, but not two of those at once.
- `GET /object/{kind}`, `/filter` and `/sort` return every matching record in one response. Use `/page` for large kinds.
- Filters can't use `!=` or `"type":"or"`. Both get `500`.
- Queries use single-field indexes only. That means one sort field, and in an `and` filter, either `=` on any number of
  fields or `<`, `<=`, `>` and `>=` on a single field, but not both. Anything else gets `500`.
- Records that lack the field you filter or sort on are left out. So are values that can't be queried: nested objects,
  arrays, and strings longer than 1500 bytes.
