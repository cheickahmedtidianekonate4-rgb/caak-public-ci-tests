# C&A&K Public CI Tests

Standalone examples of generic automated tests using fictional data only.

## Scope and safety
- Contains fictional demonstration data only.
- Does not contain C&A&K application source code, production data, credentials, or database exports.
- Does not connect to or validate the private C&A&K repository.
- Passing these tests does not validate the private platform.

## Requirements
- Node.js 20 or later

## Run locally
```bash
npm test
```

## Continuous integration
GitHub Actions runs the tests on pushes and pull requests targeting `main`, and by manual dispatch.
