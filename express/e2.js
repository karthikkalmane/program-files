// 2. Create an Express.js application that manages a catalog of products. Start with a
// predefined array of products, each having the properties id, name, price, and stock.
// Implement a PUT route at /products/:id that updates an existing product’s details. The
// request body may contain any combination of the three updatable fields: name, price, and
// stock. Your application should update only the fields provided in the request and leave the
// rest unchanged. If a product with the given ID is not found, return a 404 status with a
// message indicating that the product does not exist. Ensure the use of express.json()
// middleware to process JSON bodies and return structured JSON responses that confirm
// the update and show the latest state of the product. Keep the application implementation
// in a single JavaScript file, without using a database or external files.



const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Laptop", price: 75000, stock: 10 },
  { id: 2, name: "Smartphone", price: 25000, stock: 25 },
  { id: 3, name: "Headphones", price: 1500, stock: 50 }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.put('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const { name, price, stock } = req.body;

  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;

  return res.json({
    message: "Product updated successfully",
    product
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
