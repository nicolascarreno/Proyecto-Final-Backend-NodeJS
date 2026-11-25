import { getAllProducts } from "../models/productModel.js";

export const listProducts = async () => {
  return await getAllProducts();
};