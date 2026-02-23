const Sequelize = require("sequelize");
const config =
  require("../config/database")[process.env.NODE_ENV || "development"];

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config,
);

const User = require("./User")(sequelize);
const Restaurant = require("./Restaurant")(sequelize);
const Category = require("./Category")(sequelize);
const MenuItem = require("./MenuItem")(sequelize);
const Order = require("./Order")(sequelize);
const OrderItem = require("./OrderItem")(sequelize);
const DeliveryAgent = require("./DeliveryAgent")(sequelize);

Restaurant.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
Category.hasMany(Restaurant, { foreignKey: "categoryId", as: "restaurants" });

Restaurant.hasMany(MenuItem, { foreignKey: "restaurantId", as: "menuItems" });
MenuItem.belongsTo(Restaurant, {
  foreignKey: "restaurantId",
  as: "restaurant",
});

User.hasMany(Order, { foreignKey: "userId", as: "orders" });
Order.belongsTo(User, { foreignKey: "userId", as: "user" });

Restaurant.hasMany(Order, { foreignKey: "restaurantId", as: "orders" });
Order.belongsTo(Restaurant, { foreignKey: "restaurantId", as: "restaurant" });

Order.hasMany(OrderItem, { foreignKey: "orderId", as: "items" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

MenuItem.hasMany(OrderItem, { foreignKey: "menuItemId" });
OrderItem.belongsTo(MenuItem, { foreignKey: "menuItemId", as: "menuItem" });

DeliveryAgent.hasMany(Order, { foreignKey: "deliveryAgentId", as: "orders" });
Order.belongsTo(DeliveryAgent, {
  foreignKey: "deliveryAgentId",
  as: "deliveryAgent",
});

module.exports = {
  sequelize,
  User,
  Restaurant,
  Category,
  MenuItem,
  Order,
  OrderItem,
  DeliveryAgent,
};
