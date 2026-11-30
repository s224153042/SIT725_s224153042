const express = require('express');
const { mongoose, Lolly, connectDatabase } = require('./database');
const app = express();
app.use(express.static(__dirname + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/api/lollies', async (req, res) => {
  try {
    const lollies = await Lolly.find({}).sort({ createdAt: 1, _id: 1 });
    res.json({ statusCode: 200, data: lollies, message: 'Success' });
  } catch (error) {
    console.error('Loading lollies failed:', error.message);
    res.status(500).json({ statusCode: 500, message: 'Unable to load lollies.' });
  }
});

app.post('/api/lollies', async (req, res) => {
  try {
    const { name, flavour, price, bagWeight, image, description } = req.body;
    const lolly = await Lolly.create({ name, flavour, price, bagWeight, image, description });
    res.status(201).json({ statusCode: 201, data: lolly, message: 'Lolly saved successfully.' });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ statusCode: 400, message: error.message });
    }
    console.error('Saving lolly failed:', error.message);
    res.status(500).json({ statusCode: 500, message: 'Unable to save this lolly.' });
  }
});

async function startServer() {
  await connectDatabase();
  console.log('Connected to MongoDB: ' + mongoose.connection.name);
  const port = process.env.PORT || process.env.port || 3000;
  const server = app.listen(port, () => {
    console.log('Oz Lolly Shop is listening on http://localhost:' + port);
  });
  server.on('error', async error => {
    console.error('Server failed:', error.message);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
  return server;
}
if (require.main === module) {
  startServer().catch(error => {
    console.error('Startup failed. Check MongoDB and MONGO_URI:', error.message);
    process.exitCode = 1;
  });
}
module.exports = { app, startServer };
