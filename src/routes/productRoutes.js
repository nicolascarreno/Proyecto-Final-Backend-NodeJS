import { Router } from "express";
import { getProducts, getProduct, postProduct, removeProductById } from "../controllers/productController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProduct)
router.post("/", verifyToken, postProduct);
router.delete("/:id", verifyToken, removeProductById);
export default router;