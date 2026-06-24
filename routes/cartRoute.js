import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", authMiddleware, addToCart);

router.get("/", authMiddleware, getCart);

router.put("/:foodId",authMiddleware,updateCartItem);

router.delete("/:foodId",authMiddleware,removeCartItem);

router.delete("/",authMiddleware,clearCart);

export default router;