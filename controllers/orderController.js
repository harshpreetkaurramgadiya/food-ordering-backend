// import Order from "../models/orderModel.js";

// // CREATE ORDER
// const createOrder = async (req, res) => {
//   try {
//     console.log("BODY =", req.body);
//     console.log("USER =", req.user);

//     const { items, totalAmount } = req.body;

//     if (!items || items.length === 0) {
//       return res.status(400).json({
//         message: "No items found",
//       });
//     }

//     const order = new Order({
//       user: req.user._id,
//       items,
//       totalAmount,
//     });

//     await order.save();

//     return res.status(201).json({
//       message: "Order placed successfully",
//       order,
//     });
//   } catch (error) {
//     console.log("ERROR MESSAGE =", error.message);
//     console.log("FULL ERROR =", error);

//     return res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// // GET MY ORDERS
// const getMyOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       user: req.user._id,
//     }).populate("items.food");

//     return res.status(200).json({
//       orders,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// // GET ALL ORDERS
// const getAllOrders = async (req, res) => {
//   try {
//     const orders = await Order.find()
//       .populate("user", "name email")
//       .populate("items.food");

//     return res.status(200).json({
//       orders,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// // UPDATE ORDER STATUS
// const updateOrderStatus = async (req, res) => {
//   try {
//     const { status } = req.body;

//     const order = await Order.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!order) {
//       return res.status(404).json({
//         message: "Order not found",
//       });
//     }

//     return res.status(200).json({
//       message: "Order status updated successfully",
//       order,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// export {
//   createOrder,
//   getMyOrders,
//   getAllOrders,
//   updateOrderStatus,
// };

import Order from "../models/orderModel.js";

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "No items found",
      });
    }

    const order = new Order({
      user: req.user._id,
      items,
      totalAmount,
    });

    await order.save();

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    });

    return res.status(200).json({
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL ORDERS
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email");

    return res.status(200).json({
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    return res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// CANCEL ORDER
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    await Order.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: "Order cancelled successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
};