import Order from "../models/orderModel.js";
import Razorpay from "razorpay";
import crypto from "crypto";
import order from "../models/orderModel.js";

export const createPayment = async (req, res) => {
    try {

        const { orderId } = req.body;

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });

        const options = {
            amount: order.totalAmount * 100,
            currency: "INR",
            receipt: order._id.toString()
        };

        const paymentOrder = await razorpay.orders.create(options);

        return res.status(200).json({
            message: "Payment order created successfully",
            paymentOrder
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderId
        } = req.body;

        const sign = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(sign.toString())
            .digest("hex");

        if (expectedSign !== razorpay_signature) {
            return res.status(400).json({
                message: "Invalid payment signature"
            });
        }

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentId = razorpay_payment_id;

        await order.save();

        return res.status(200).json({
            message: "Payment verified successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

