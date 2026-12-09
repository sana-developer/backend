const express = require('express')
const app = express()
const port = 3000;

const products_routes = require('./routes/products');

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// set routes
app.use('/api/products', products_routes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
