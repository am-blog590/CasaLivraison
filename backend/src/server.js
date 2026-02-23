const app = require("./app");
const { sequelize } = require("./models");
const logger = require("./utils/logger");

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    logger.info("Database connection has been established successfully.");

    // Sync Database (In production, use migrations instead of sync)
    await sequelize.sync({ alter: false });
    logger.info("Database synchronized.");

    app.listen(PORT, () => {
      logger.info(
        `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`,
      );
    });
  } catch (err) {
    logger.error("Unable to connect to the database:", err);
    process.exit(1);
  }
};

startServer();
