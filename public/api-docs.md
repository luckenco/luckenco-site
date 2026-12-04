# Constantin Luckenbach Public API

A small, read-only API for agents that need public profile, selected work, FAQ, writing, or availability information.

Base URL: `https://luckenbach.io`

No authentication is required. Do not send credentials.

## Get profile

```http
GET /api/profile
Accept: application/json
```

Returns a public biography, location, languages, selected results, ventures, and canonical links for hiring, work, writing, scheduling, GitHub, and LinkedIn.

## List work

```http
GET /api/work
Accept: application/json
```

Returns client & production systems, open-source projects & products, ventures & partners, and network entries.

## Get FAQ

```http
GET /api/faq
Accept: application/json
```

Returns FAQ entries for `/hire-me` and `/fractional-head-of-ai`.

## List writing

```http
GET /api/writing
Accept: application/json
```

Returns featured external writing/podcast links, published articles with Markdown twin URLs, and the RSS feed URL.

## Check status

```http
GET /api/status
Accept: application/json
```

Returns the current service status and API version.

## Machine-readable description

The OpenAPI 3.1 description is available at [`/openapi.json`](/openapi.json).
