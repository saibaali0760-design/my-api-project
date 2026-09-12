import express from "express";
import {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();


router.get("/", getAllProducts);


router.get("/:id", getProduct);


router.post("/",authMiddleware, adminMiddleware,  createProduct);


router.put("/:id",authMiddleware, adminMiddleware, updateProduct);


router.delete("/:id",authMiddleware, adminMiddleware, deleteProduct);

export default router;