## 3.8.1

Type-check the classes that call Apache HttpClient 5 at compile time, so an upgrade that removes or renames a method there
fails the build instead of failing at runtime. No runtime change.

## 3.8.0

Use micronaut-utility-beans 3.0.3 (micronaut-security-utils 4.1.0): a request whose token arrives while a cold instance
is still loading the published key set waits for it instead of being rejected with 401. Start from a JDK AOT cache
trained at deploy time and compile with C1 only, so a cold instance is ready in about half the time without a burst of
compilation memory.

## 3.7.0

Fetch one app token per instance with micronaut-utility-beans 3.0.2 (secure-http-utils 3.4.0): concurrent callers share
it and it is refreshed a minute before it expires, instead of one token per concurrent request. Each instance accepts up
to 20 concurrent requests, up from App Engine's default of 10, so a normal page load stays on one instance instead of
starting new ones.

## 3.6.0

Upgrade to Micronaut platform 5.2.11 and Gradle 9.9.4, and run controllers on virtual threads
(`thread-selection: AUTO`), so a slow downstream call no longer holds up other requests on the instance. Libraries
aligned with the platform: micronaut-utility-beans 3.0.1 and micronaut-ui-auth 2.0.1. Frontend: @shikijs/markdown-it
4.8.2, axios 1.23.0, eslint-plugin-vue 10.14.0 and vite 8.4.5.

## 3.5.0

Trust only auth's published key set for access and session tokens (micronaut-utility-beans 3.0.0 and micronaut-ui-auth
2.0.0): tokens signed with the former shared HS512 key are refused, and the key set loads at startup and refreshes in
the background, so requests never fetch keys themselves.

## 3.4.0

Verify access and session tokens with the shared `TokenVerifier` (micronaut-utility-beans 2.3.0 and micronaut-ui-auth
1.3.0): RS256 tokens signed by a key in auth's published key set are accepted alongside legacy HS512 tokens, which
still need `signingKey`.

## 3.3.0

Bring back the donate form on the about page, paid through Stripe.

## 3.2.2

Say the AI page uses "the leading models" instead of naming vendors.

## 3.2.1

Refer to "your AI assistant" instead of naming Claude, and describe the apps built on the platform instead of listing them.

## 3.2.0

Turn the homepage into the consulting offer: new home, services, no lock-in, AI and about pages, and a free assessment
form that needs only an email, stores each request and emails the owner. The contact page redirects to the assessment,
and every page gets a footer linking the offer.

## 3.1.0

Prerender the public pages so every crawler and link preview can read them, give each page its own title, description
and share card, return real 404s, redirect trevorism.com to www.trevorism.com, and publish a sitemap. Link the header
bar's stylesheet (ui-header-bar 6.3.0) so the bar is laid out before JavaScript runs.

## 3.0.0

Complete migration to new ui-auth and micronaut-ui-auth libraries. Remove all references to mixpanel.

## 2.10.0

Create a wizard for tenant subscriptions.

## 2.9.0

Improve user profile and change password for tenant users.

## 2.8.0

Allow for self service tenant registration.

## 2.7.0

Bump ui header bar, routing to the latest admin page.

## 2.6.0

Move to versioning plugin and fix an issue with stripe

## 2.5.0

Upgrade to Micronaut 5, Java 25. Update Gradle wrapper, shadow plugin, reactor-core, gson, and micronaut-utility-beans dependencies.

## 2.4.0

Update all dependencies; gradle, micronaut, java, node.

## 2.3.0

Getting instances minimum to one to work properly.

## 2.2.0

Update dependencies of micronaut and the header bar. Adding the candlebot app.

## 2.1.0

Add image profiles to homepage account.

## 2.0.0

Evaluating the cost/benefit of always on. Update dependencies.

## 1.9.0

Update js dependencies. Local vite setup has a proxy which obtains a token for faster development.

## 1.8.0

Add a payment controller. This allows for server side handling of payments prior to invoking the stripe API.

## 1.7.0

Update dependencies. Add auth warmup call to splash page.

## 1.6.0

Add a funding form to the contact page.

## 1.5.0

Update dependencies and add test/deploy events

## 1.4.0

Add mixpanel tracking

## 1.3.0

Remove login from this app. It has been moved to https://login.auth.trevorism.com

## 1.1.0

Update node dependencies; add prompt app

## 1.0.0

Upgrade to micronaut 4, node LTS.

## 0.9.0

Upgrade to java 17, micronaut 

## 0.8.0

Move site to github actions. Update for dependencies.

## 0.7.0

Attempting several optimizations to improve performance with logins.

## 0.6.0

Allows for login/change password/logout in addition to content
