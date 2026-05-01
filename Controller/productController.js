

// CREATE Product
export const createProduct = (req, res) => {
    res.send('Created product success ...');
};

// Get all products
export const getAllProducts = (req, res) => {
    res.send('Getted all products ...');
};

// Get a single product by ID
export const getProductById = (req, res) => {
    res.send(`Getted product with ID: ${req.params.id}`);
};

// Update a product
export const updateProduct = (req, res) => {
    res.send(`Updated product with ID: ${req.params.id}`);
};

// Delete a product
export const deleteProduct = (req, res) => {
    res.send(`Deleted product with ID: ${req.params.id}`);
};
