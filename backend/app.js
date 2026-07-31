const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const productRouter = require('./routers/productRouter');
const categoryRouter = require('./routers/categoryRouter');

const app = express();

// Middleware
app.use(express.json());

const port = process.env.PORT;

// Connect to MongoDB
async function main() {
    await mongoose.connect(process.env.MONGODB_URL);
}

main()
    .then(() => console.log("DB connected..."))
    .catch((err) => console.log(err));

// Routes
app.use('/products', productRouter);
app.use('/categories', categoryRouter);

// Home Route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Start Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});