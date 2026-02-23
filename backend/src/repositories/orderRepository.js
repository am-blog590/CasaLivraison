const { Order, OrderItem, MenuItem, Restaurant, DeliveryAgent } = require('../models');

class OrderRepository {
    async create(orderData, transaction) {
        return await Order.create(orderData, { transaction });
    }

    async createItems(itemsData, transaction) {
        return await OrderItem.bulkCreate(itemsData, { transaction });
    }

    async findById(id) {
        return await Order.findByPk(id, {
            include: [
                { model: OrderItem, as: 'items', include: [{ model: MenuItem, as: 'menuItem' }] },
                { model: Restaurant, as: 'restaurant' },
                { model: DeliveryAgent, as: 'deliveryAgent' }
            ]
        });
    }

    async findByUser(userId) {
        return await Order.findAll({
            where: { userId },
            include: [
                { model: Restaurant, as: 'restaurant' }
            ],
            order: [['createdAt', 'DESC']]
        });
    }

    async updateStatus(id, status, deliveryAgentId = null) {
        const data = { status };
        if (deliveryAgentId) {
            data.deliveryAgentId = deliveryAgentId;
        }
        return await Order.update(data, { where: { id } });
    }
}

module.exports = new OrderRepository();
