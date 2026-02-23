const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Order = sequelize.define('Order', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false
        },
        restaurantId: {
            type: DataTypes.UUID,
            allowNull: false
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        deliveryFee: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('Pending', 'Confirmed', 'Preparing', 'OnTheWay', 'Delivered', 'Cancelled'),
            defaultValue: 'Pending'
        },
        deliveryAddress: {
            type: DataTypes.STRING,
            allowNull: false
        },
        deliveryAgentId: {
            type: DataTypes.UUID,
            allowNull: true
        },
        estimatedDeliveryTime: {
            type: DataTypes.DATE,
            allowNull: true
        }
    }, {
        timestamps: true
    });

    return Order;
};
