import express from "express";

// create the application
const app = express();

//middlewares
app.use(express.json());

let products = [];

// routes
app.post("/products", (req, res) => {
  const { name, description, price, stock, category } = req.body;

  // check that required properties are given

  if (!name || !price || !category) {
    return res.status(400).json({
      error: {
        message: "required parameters are not provided",
      },
    });
  }

  // create product

  const product = {
    id: crypto.randomUUID(),
    name,
    description: description ?? "",
    category,
    price,
    stock: stock ?? 0,
    created_at: new Date(),
    updated_at: new Date(),
  };

  console.log(product);

  // add product
  products.push(product);

  console.log(products);

  res.json({
    status: "success",
    data: product,
    message: "product has been added",
  });
});

app.get("/products/:id", (req, res) => {
  const { id } = req.params;

  console.log(id);

  // check if product exists
  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(401).json({
      error: {
        message: "product does not exist",
      },
    });
  }
  res.json({
    status: "success",
    data: product,
    message: "product has been retrieved",
  });
});

app.delete("/products/:id", (req, res) => {
  const { id } = req.params;

  console.log(id);

  // check if product exists
  const product = products.find((product) => product.id === id);
  console.log("find product", product);
  if (!product) {
    return res.status(401).json({
      error: {
        message: "product does not exist",
      },
    });
  }

  // filter products
  const filteredProducts = products.filter((product) => product.id !== id);

  products = filteredProducts;

  console.log("filteredProducts", filteredProducts);

  res.json({
    status: "success",
    data: product,
    message: "product has been deleted",
  });
});

app.get("/products", (req, res) => {
  if (products.length <= 0) {
    return res.status(400).json({
      error: {
        message: "no products available",
      },
    });
  }
  res.json({
    status: "success",
    data: products,
  });
});

app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, description, price, stock, category } = req.body;

  console.log(id);

  // check if product exists
  const product = products.find((product) => product.id === id);
  const productIndex = products.findIndex((product) => product.id === id);

  if (!product) {
    return res.status(401).json({
      error: {
        message: "product does not exist",
      },
    });
  }

  // update product
  const updatedProduct = {
    ...product,
    name,
    description: description ?? "",
    category,
    price,
    stock: stock ?? 0,
    updated_at: new Date(),
  };

  // replace old product
  products[productIndex] = updatedProduct;

  console.log("updated products", products);

  res.json({
    status: "success",
    data: updatedProduct,
    message: "succesfully updated product",
  });
});

// start application
app.listen(5001, () => {
  console.log("server is listening at 5001");
});
