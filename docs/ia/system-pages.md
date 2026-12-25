# System pages

The error pages in the **System Pages** section in Sanity (`systemPage`). All eight are built and published. They share the design of the live 404 page: the code in large pale figures, one heading and a link home.

| Page | Heading | On the live site | When it shows |
|---|---|---|---|
| 400 Bad request | Bad request. | No | See "When they show" |
| 401 Sign in required | Please sign in first. | No | See "When they show" |
| 403 Access denied | Access denied. | No | See "When they show" |
| 404 Page not found | Page not found. | Yes | Any address that does not exist |
| 410 Page removed | This page has been removed. | No | See "When they show" |
| 429 Too many requests | Too many requests. | No | See "When they show" |
| 500 Server error | Something went wrong. | No | A page fails to load, for example when Sanity cannot be reached |
| 503 Service unavailable | We'll be back soon. | No | See "When they show" |

## When they show

- **404 and 500** show by themselves.
- **The other six** are ready, but nothing on the site sends those codes today. As soon as a page answers with one of them and no content of its own, the matching page shows.
- Errors that Vercel raises before a request reaches the site show Vercel's own page.
- API addresses (`/api/...`) keep their own short answers.

## What editors can change

Heading, link label, link and header colour. The code is fixed, and there is one document per code.

If Sanity cannot be reached, or a document is missing, the page shows the standard text above.

## To preview

Open `/400`, `/401`, `/403`, `/404`, `/410`, `/429`, `/500` or `/503` on the site.
