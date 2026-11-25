import { Router } from "express";
import { getProducts, getProduct, postProduct } from "../controllers/productController.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProduct)
router.post("/", postProduct);
export default router;