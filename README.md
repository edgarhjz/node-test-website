# node-test-website

Small Express site used in the Harness course.

- `npm install` then `npm start` serves on http://localhost:3000
- `npm test` runs the tests
- `docker build -t node-test-website .` builds the image
- Endpoints: `/`, `/health`, `/version`

Next: a Harness pipeline to build, push and deploy it.
