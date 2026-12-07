# Books Catalogue

SIT725 Task 5.1P, based on the Week 5 MVC practical. The page shows the titles and authors of the five books provided in the task.

## Run the app

From the `5.1P` folder, run:

```bash
npm install
npm start
```

Open http://localhost:3000.

## How it works

The page requests the books from the Express server. Routes pass the request to the controller, which gets the data from the service. The books are stored in an array in `services/books.service.js`.

- `/api/books` shows all five books.
- `/api/books/b1` shows one book. You can change `b1` to `b2`, `b3`, `b4` or `b5`.
