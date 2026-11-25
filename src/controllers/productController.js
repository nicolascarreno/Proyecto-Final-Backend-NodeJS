import { listProducts, findProduct } from "../services/productService.js";

export const getProducts = async (req, res) => {
  try {
    const products = await listProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await findProduct(req.params.id);
    if(!product) {
        res.status(404).json({ error: "No se encontró el producto"});
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};