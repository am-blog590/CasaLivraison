const orderService = require('../services/orderService');

class OrderController {
    createOrder = async (req, res, next) => {
        try {
            const order = await orderService.createOrder(req.user.id, req.body);
            res.status(201).json({
                status: 'success',
                data: { order }
            });
        } catch (error) {
            next(error);
        }
    };

    getOrder = async (req, res, next) => {
        try {
            const order = await orderService.getOrderById(req.params.id, req.user.id);
            res.status(200).json({
                status: 'success',
                data: { order }
            });
        } catch (error) {
            next(error);
        }
    };

    getMyOrders = async (req, res, next) => {
        try {
            const orders = await orderService.getUserHistory(req.user.id);
            res.status(200).json({
                status: 'success',
                results: orders.length,
                data: { orders }
            });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = new OrderController();
