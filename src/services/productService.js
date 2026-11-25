import { getAllProducts, getProductById, createProduct, deleteProduct } from "../models/productModel.js";

export const listProducts = async () => {
  return await getAllProducts();
};

export const findProduct = async (id) => {
  return await getProductById(id);
};

export const addProduct = async (product) => {
  return await createProduct(product);
};

export const removeProduct = async (id) => {
  return await deleteProduct(id);
}