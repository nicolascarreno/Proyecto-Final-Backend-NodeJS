import { type } from "firebase/firestore/pipelines";
import { listProducts, findProduct, addProduct, removeProduct } from "../services/productService.js";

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

export const postProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, categoria } = req.body ?? {};

    if (
      typeof nombre !== "string" ||
      !nombre.trim() ||
      typeof precio !== "number" ||
      precio <= 0 ||
      (typeof descripcion !== "string" && typeof descripcion !== undefined) ||
      (typeof categoria !== "string" && typeof categoria !== undefined)
    ) {
      return res.status(400).json({
        error: "Nombre y precio válidos son obligatorios. Descripcion y categoria deben texto si se envian",
      });
    }

    const product = await addProduct({ nombre, precio, descripcion, categoria });

    res.status(201).json({ message: "Producto creado correctamente", product });
  } catch (error) {
    res.status(500).json({
      error: "Error al crear producto",
    });
  }
};

export const removeProductById = async (req, res) => {
  try {
    const product = await removeProduct(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: "Producto no encontrado",
      });
    }

    res.json({
      message: "Producto eliminado",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error al eliminar producto",
    });
  }
};
