# Oz Lolly Shop

SIT725 Task 4.2P continues my Week 3 lolly shop by adding MongoDB. Products are now saved in a database and displayed on the website.

## Getting started

1. Start MongoDB.
2. Open a terminal in the `4.2P` folder.
3. Run `npm install`.
4. Create a `.env` file with:

```ini
MONGO_URI=mongodb://127.0.0.1:27017/sit725
PORT=3000
```

5. Run `npm run seed` to add the three sample lollies.
6. Run `npm start` and open http://localhost:3000.

An internet connection is needed to load Materialize, jQuery and fonts.

## How it works

The website loads products from MongoDB. The “Add a lolly” form saves a new product with its name, flavour, price, bag weight, photo and description.

- `GET /api/lollies` retrieves the saved products.
- `POST /api/lollies` checks the submitted details and saves a product.

To view the records in Compass, connect to `mongodb://127.0.0.1:27017` and open `sit725` → `lollies`.

## Credits

Based on the supplied SIT725 practical and my Week 3 lolly shop. The original MIT licence is included.

The original lolly photos are from my 3.2P project. 