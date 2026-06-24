import express from "express";
import {
    createFood,
    getAllFoods,
    getFoodById,
    updateFood,
    deleteFood,
    searchFoods,
    filterByCategory,
    addReview
} from "../controllers/foodController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getAllFoods);

router.get("/search", searchFoods);

router.get("/category", filterByCategory);


// Protected Routes (Admin only)
router.post("/", authMiddleware, adminMiddleware, createFood);
router.put("/:id", authMiddleware, adminMiddleware, updateFood);
router.delete("/:id", authMiddleware, adminMiddleware, deleteFood);

// Review (User)
router.post("/:id/review", authMiddleware, addReview);

router.get("/:id", getFoodById);

export default router;