import { Router } from "express";
import { getProducts, getProduct, postProduct } from "../controllers/productController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProduct)
router.post("/", verifyToken, postProduct);
export default router;