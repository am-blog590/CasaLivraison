const orderRepository = require("../repositories/orderRepository");
const { sequelize, MenuItem } = require("../models");
const deliverySimulation = require("../jobs/deliverySimulation");
const AppError = require("../utils/appError");

class OrderService {
  async createOrder(userId, orderData) {
    const { restaurantId, items, deliveryAddress } = orderData;

    const t = await sequelize.transaction();

    try {
      let totalAmount = 0;
      const orderItemsData = [];

      for (const item of items) {
        const menuItem = await MenuItem.findByPk(item.menuItemId);
        if (!menuItem) {
          throw new AppError(`Menu item ${item.menuItemId} not found`, 404);
        }
        const itemTotal = parseFloat(menuItem.price) * item.quantity;
        totalAmount += itemTotal;

        orderItemsData.push({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          priceAtTime: menuItem.price,
        });
      }

      const deliveryFee = 15.0;
      totalAmount += deliveryFee;

      const newOrder = await orderRepository.create(
        {
          userId,
          restaurantId,
          totalAmount,
          deliveryFee,
          deliveryAddress,
          status: "Pending",
        },
        t,
      );

      const itemsWithOrderId = orderItemsData.map((item) => ({
        ...item,
        orderId: newOrder.id,
      }));
      await orderRepository.createItems(itemsWithOrderId, t);

      await t.commit();

      deliverySimulation.startSimulation(newOrder.id);

      return newOrder;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async getOrderById(id, userId) {
    const order = await orderRepository.findById(id);
    if (!order) {
      throw new AppError("Order not found", 404);
    }
    if (order.userId !== userId) {
      // throw new AppError('Unauthorized', 403);
    }
    return order;
  }

  async getUserHistory(userId) {
    return await orderRepository.findByUser(userId);
  }
}

module.exports = new OrderService();
