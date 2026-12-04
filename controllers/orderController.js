const Order = require('../models/orderModel');

// 1. Create Order
const createOrder = async (req, res, next) => {
    try {
        const { userId, products } = req.body;

        if (!userId || !products || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "UserId and products are required",
                data: null
            });
        }

        const totalAmount = products.reduce(
            (total, item) => total + item.price * item.quantity, 0
        );

        const order = await Order.create({
            userId,
            products,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// 2. Get All Orders
const getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find();

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: orders
        });

    } catch (error) {
        next(error);
    }
};

// 3. Update Order Status
const updateOrderStatus = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
                data: null
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated",
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// 4. Delete Order
const deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
                data: null
            });
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// 5. Total Revenue
const getRevenue = async (req, res, next) => {
    try {
        const revenue = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            message: "Revenue calculated",
            data: revenue
        });

    } catch (error) {
        next(error);
    }
};

// 6. Orders Per User
const getOrdersPerUser = async (req, res, next) => {
    try {
        const orders = await Order.aggregate([
            {
                $group: {
                    _id: "$userId",
                    totalOrders: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            message: "Orders grouped by user",
            data: orders
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder,
    getRevenue,
    getOrdersPerUser
};