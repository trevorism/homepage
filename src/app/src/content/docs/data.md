---
title: Store and query JSON over HTTP
nav: Data
section: Tasks
order: 6
description: Create, read, replace and delete JSON records by kind, then filter, sort and page through them. The tenant in your token decides which records you see.
updated: "2026-12-20"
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

Storage is one implementation of the platform's object interface. The data service implements the same interface across
every store and adds joins and aggregations; [the architecture](/docs/architecture#interfaces-and-implementations) shows
how they fit.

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
- `"type":"and"` on the outer object combines the filters, so each record matches all of them.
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

Pages start at 1 and follow `id` order, and `{"limit":10}` returns the first ten records. Both answer with an array of
records.

## How records are stored

Kind and field names are stored in lowercase, so lowercase names read back exactly as you wrote them. Timestamps such
as `2026-12-24T17:00:00Z` are stored as dates, so they filter and sort by time. Nested objects and arrays are kept as
JSON text
([source on GitHub](https://github.com/trevorism/datastore/blob/master/src/main/groovy/com/trevorism/gcloud/webapi/service/CrudDatastoreRepository.groovy)).
