import Order from "../models/orderModel.js";
import Food from "../models/foodmodel.js";

const placeOrder = async (req, res) => {
    try {
        const { foodId, quantity } = req.body;

        if (!foodId || !quantity) {
            return res.status(400).json({
                message: "Food ID and quantity are required"
            });
        }

        const food = await Food.findById(foodId);

        if (!food) {
            return res.status(404).json({
                message: "Food not found"
            });
        }

        const total = food.price * quantity;

        const order = new Order({
            user: req.user._id,
            food: foodId,
            quantity,
            total
        });

        await order.save();

        return res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};