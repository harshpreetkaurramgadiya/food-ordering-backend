// import express from "express";
// import authMiddleware from "../middleware/authMiddleware.js";
// import adminMiddleware from "../middleware/adminMiddleware.js";

// import {
//     createOrder,
//     getMyOrders,
//     getAllOrders,
//     updateOrderStatus
// } from "../controllers/orderController.js";

// const router = express.Router();

// router.post("/create", authMiddleware, createOrder);

// router.get("/my-orders", authMiddleware, getMyOrders);

// router.put(
//     "/:id",
//     authMiddleware,
//     adminMiddleware,
//     updateOrderStatus
// );

// router.get(
//     "/",
//     authMiddleware,
//     adminMiddleware,
//     getAllOrders
// );

// export default router;

import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
} from "../controllers/orderController.js";

const router = express.Router();

// Create Order
router.post("/create", authMiddleware, createOrder);

// My Orders
router.get("/my-orders", authMiddleware, getMyOrders);

// Cancel Order
router.delete("/:id", authMiddleware, cancelOrder);

// Update Status (Admin)
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus
);

// All Orders (Admin)
router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getAllOrders
);

export default router;