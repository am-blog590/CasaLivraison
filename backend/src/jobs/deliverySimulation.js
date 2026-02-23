const orderRepository = require("../repositories/orderRepository");
const { DeliveryAgent } = require("../models");
const logger = require("../utils/logger");

class DeliverySimulation {
  startSimulation(orderId) {
    logger.info(`Starting delivery simulation for order ${orderId}`);

    setTimeout(async () => {
      await this.updateStatus(orderId, "Confirmed");

      setTimeout(async () => {
        await this.updateStatus(orderId, "Preparing");

        setTimeout(async () => {
          const agent = await this.assignAgent();
          await this.updateStatus(orderId, "OnTheWay", agent ? agent.id : null);

          setTimeout(async () => {
            await this.updateStatus(orderId, "Delivered");
          }, 15000);
        }, 10000);
      }, 5000);
    }, 5000);
  }

  async updateStatus(orderId, status, agentId = null) {
    try {
      await orderRepository.updateStatus(orderId, status, agentId);
      logger.info(`Order ${orderId} updated to ${status}`);
    } catch (error) {
      logger.error(`Failed to update order ${orderId} to ${status}`, error);
    }
  }

  async assignAgent() {
    let agent = await DeliveryAgent.findOne({ where: { isAvailable: true } });

    if (!agent) {
      agent = await DeliveryAgent.create({
        name: "Karim Driver",
        phone: "0600000000",
        vehicleType: "Scooter",
        isAvailable: true,
      });
    }

    return agent;
  }
}

module.exports = new DeliverySimulation();
