import { getAllProducts, getProductById, createProduct } from "../models/productModel.js";

export const listProducts = async () => {
  return await getAllProducts();
};

export const findProduct = async (id) => {
  return await getProductById(id);
};

export const addProduct = async (product) => {
  return await createProduct(product);
};