# Run the private assessment experiment

Use Node 24.12 or later in the 24.x series, npm and Google Chrome. Open a terminal in the repository root. Use synthetic inputs only. The Mac shortcut requires Apple silicon, npm registry access or a warm cache, OpenSSL and free loopback ports 55468 and 4326.

```sh
npm ci
npm run check
cd docs/pa2/poc
npm ci
bash local.sh
bash local.sh demo
```

The first two commands run the original type check and domain tests. local.sh downloads PostgreSQL 17.12 binaries into a fresh temporary directory, initialises a private password-protected cluster and runs the five HTTP, three PostgreSQL and one Chrome test. The demo option repeats those checks and starts the same server with new synthetic sessions. Stop with Ctrl+C. The script stops and removes only its temporary cluster. No system database or Docker is needed.

## Manual alternative with a dedicated PostgreSQL installation

In this directory run npm ci. Provision a new empty database called pa2_demo on a disposable local PostgreSQL 17 server. Use a local login with permission to create schemas in that database. Substitute its user and port below and supply authentication through your local PostgreSQL environment. No connection parameters or remote hosts. The tests create and drop a random schema. The demo creates tables in the default schema and leaves them there.

```sh
export PA2_DATABASE_URL=postgres://pa2@127.0.0.1:55468/pa2_demo
npm test
npm run test:postgres
npm run test:browser
npm start
```

Set PA2_CHROMIUM to an absolute Chrome executable if Playwright cannot locate the chrome channel. The two database scenarios with forced errors add temporary CHECK constraints only to their own generated schemas. A missing database or browser fails the corresponding command.

## Live check

Visit http://127.0.0.1:4326 and paste the printed teacher-a token. Load the form, select all nine answers and three confidence levels. Press Save / retry unchanged twice. Compare the ID after Saved with Existing save confirmed. Changing an answer starts a different request. Try the admin-a token on a fresh page and expect 403. Keep tokens off screen when sharing. The automated browser test covers the forced failure. Do not refresh during retry.

The three TypeScript files match src/domain and src/content at fcd97ce. The Node HTTP service has an in-memory session registry and PostgreSQL persistence. No production passwords, account provisioning, persistent browser drafts or Next.js application are included. See [results](../F.md).
