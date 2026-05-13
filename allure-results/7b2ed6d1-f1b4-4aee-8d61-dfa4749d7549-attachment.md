# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-api.spec.ts >> @get get
- Location: tests/test-api.spec.ts:4:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import { request } from '@playwright/test';
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test('@get get', async ({ request }) => {
  5  |   const getData = await request.get(`/api/users/2`, {
  6  |     
  7  |   });
> 8  |   expect(getData.ok()).toBeTruthy();
     |                        ^ Error: expect(received).toBeTruthy()
  9  | 
  10 |   const data = await request.get(`/api/users/2`);
  11 |   expect(data.ok()).toBeTruthy();
  12 |   expect(await data.json()).toContainEqual(expect.objectContaining({
  13 |     "data": {
  14 |     "id": 2,
  15 |     "email": "janet.weaver@reqres.in",
  16 |     "first_name": "Janet",
  17 |     "last_name": "Weaver",
  18 |     "avatar": "https://reqres.in/img/faces/2-image.jpg"
  19 |   },
  20 |   "support": {
  21 |     "url": "https://benhowdle.im/first-cto-playbook?utm_source=reqres&utm_medium=json&utm_campaign=referral",
  22 |     "text": "Become a better CTO. A playbook of painful stories and practical advice from a two-time startup CTO."
  23 |   },
  24 |   "_meta": {
  25 |     "powered_by": "ReqRes",
  26 |     "docs_url": "https://app.reqres.in/documentation",
  27 |     "upgrade_url": "https://app.reqres.in/upgrade",
  28 |     "example_url": "https://app.reqres.in/examples/notes-app",
  29 |     "variant": "v1_a",
  30 |     "message": "Your data persists here. Add auth, logs, and custom schemas to build a real backend.",
  31 |     "cta": {
  32 |       "label": "See example app",
  33 |       "url": "https://app.reqres.in/examples/notes-app"
  34 |     },
  35 |     "context": "legacy_success"
  36 |   }
  37 |   }));
  38 | });
```