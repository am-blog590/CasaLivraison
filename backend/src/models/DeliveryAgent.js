const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const DeliveryAgent = sequelize.define('DeliveryAgent', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false
        },
        vehicleType: {
            type: DataTypes.ENUM('Bike', 'Scooter', 'Car'),
            defaultValue: 'Scooter'
        },
        currentLat: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        currentLng: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        timestamps: true
    });

    return DeliveryAgent;
};
