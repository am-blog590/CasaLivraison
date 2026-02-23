const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const MenuItem = sequelize.define('MenuItem', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        imageUrl: {
            type: DataTypes.STRING,
            allowNull: true
        },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        restaurantId: {
            type: DataTypes.UUID,
            allowNull: false
        }
    }, {
        timestamps: true
    });

    return MenuItem;
};
