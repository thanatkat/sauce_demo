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
  6  |     
  7  |   });
> 8  |   expect(response.status()).toBe(200);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  9  |   expect(await response.json()).toContainEqual(expect.objectContaining({
  10 |     "data": {
  11 |     "id": 2,
  12 |     "email": "janet.weaver@reqres.in",
  13 |     "first_name": "Janet",
  14 |     "last_name": "Weaver",
  15 |     "avatar": "https://reqres.in/img/faces/2-image.jpg"
  16 |   },
  17 |   "support": {
  18 |     "url": "https://benhowdle.im/first-cto-playbook?utm_source=reqres&utm_medium=json&utm_campaign=referral",
  19 |     "text": "Become a better CTO. A playbook of painful stories and practical advice from a two-time startup CTO."
  20 |   },
  21 |   "_meta": {
  22 |     "powered_by": "ReqRes",
  23 |     "docs_url": "https://app.reqres.in/documentation",
  24 |     "upgrade_url": "https://app.reqres.in/upgrade",
  25 |     "example_url": "https://app.reqres.in/examples/notes-app",
  26 |     "variant": "v1_a",
  27 |     "message": "Your data persists here. Add auth, logs, and custom schemas to build a real backend.",
  28 |     "cta": {
  29 |       "label": "See example app",
  30 |       "url": "https://app.reqres.in/examples/notes-app"
  31 |     },
  32 |     "context": "legacy_success"
  33 |   }
  34 |   }));
  35 | });
```