const restaurantRepository = require("../repositories/restaurantRepository");
const AppError = require("../utils/appError");

class RestaurantService {
  async getAllRestaurants(query) {
    const filters = {};
    if (query.categoryId) {
      filters.categoryId = query.categoryId;
    }
    if (query.isActive) {
      filters.isActive = query.isActive === "true";
    }

    if (filters.isActive === undefined) {
      filters.isActive = true;
    }

    return await restaurantRepository.findAll(filters);
  }

  async getRestaurantById(id) {
    const restaurant = await restaurantRepository.findById(id);
    if (!restaurant) {
      throw new AppError("Restaurant not found", 404);
    }
    return restaurant;
  }

  async createRestaurant(data) {
    return await restaurantRepository.create(data);
  }
}

module.exports = new RestaurantService();
