# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-api.spec.ts >> @get get
- Location: tests/test-api.spec.ts:4:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1  | import { request } from '@playwright/test';
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test('@get get', async ({ request }) => {
  5  |   const response = await request.get(`/api/users/2`, {
  6  |     headers: {
  7  |       'x-api-key': 'free_user_3DDU8Ojl0pVlolLXijLhDBifCwT'
  8  |     }
  9  |   });
> 10 |   expect(response.status()).toBe(200);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  11 |   expect(await response.json()).toContainEqual(expect.objectContaining({
  12 |     "data": {
  13 |     "id": 2,
  14 |     "email": "janet.weaver@reqres.in",
  15 |     "first_name": "Janet",
  16 |     "last_name": "Weaver",
  17 |     "avatar": "https://reqres.in/img/faces/2-image.jpg"
  18 |   },
  19 |   "support": {
  20 |     "url": "https://benhowdle.im/first-cto-playbook?utm_source=reqres&utm_medium=json&utm_campaign=referral",
  21 |     "text": "Become a better CTO. A playbook of painful stories and practical advice from a two-time startup CTO."
  22 |   },
  23 |   "_meta": {
  24 |     "powered_by": "ReqRes",
  25 |     "docs_url": "https://app.reqres.in/documentation",
  26 |     "upgrade_url": "https://app.reqres.in/upgrade",
  27 |     "example_url": "https://app.reqres.in/examples/notes-app",
  28 |     "variant": "v1_a",
  29 |     "message": "Your data persists here. Add auth, logs, and custom schemas to build a real backend.",
  30 |     "cta": {
  31 |       "label": "See example app",
  32 |       "url": "https://app.reqres.in/examples/notes-app"
  33 |     },
  34 |     "context": "legacy_success"
  35 |   }
  36 |   }));
  37 | });
```