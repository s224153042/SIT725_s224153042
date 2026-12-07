# Books Catalogue

SIT725 Task 5.1P. A read-only catalogue using Express and vanilla HTML, CSS and JavaScript. The five books are the exact data supplied in the task sheet.

## Run

From the `5.1P` folder:

```bash
npm install
npm start
```

Open http://localhost:3000. If another project is using that port, stop it first or run `PORT=3005 npm start`.

## Structure

- `server.js` serves the public folder and mounts the book routes.
- `routes/books.routes.js` maps GET requests to controller functions.
- `controllers/index.js` exports the books controller, following the practical's folder import pattern.
- `controllers/books.controller.js` calls the service and sends the HTTP response.
- `services/books.service.js` stores the books array and retrieves books.
- `public/index.html` fetches `/api/books` on load and displays each title and author.

The service holds the in-memory data for this task. No MongoDB connection or separate database model is needed.

## API

- `GET /api/books` returns all five books.
- `GET /api/books/b1` returns The Three-Body Problem. IDs run from b1 to b5.
- An unknown ID returns HTTP 404 with `Book not found`.

The catalogue is read-only; there are no create, edit or delete routes.

## Submission evidence

Capture the running terminal, the book list in the browser, the JSON at `/api/books`, and a single book at `/api/books/b1`. Include the project folder structure to show the MVC layers. Add the GitHub folder link to the submission PDF once pushed.

Based on the supplied SIT725 Week 5 MVC practical. Book data is reproduced from the Task 5.1P instructions.
