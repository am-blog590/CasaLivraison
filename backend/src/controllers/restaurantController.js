const restaurantService = require("../services/restaurantService");

class RestaurantController {
  getAll = async (req, res, next) => {
    try {
      const restaurants = await restaurantService.getAllRestaurants(req.query);
      res.status(200).json({
        status: "success",
        results: restaurants.length,
        data: { restaurants },
      });
    } catch (error) {
      next(error);
    }
  };

  getOne = async (req, res, next) => {
    try {
      const restaurant = await restaurantService.getRestaurantById(
        req.params.id,
      );
      res.status(200).json({
        status: "success",
        data: { restaurant },
      });
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const restaurant = await restaurantService.createRestaurant(req.body);
      res.status(201).json({
        status: "success",
        data: { restaurant },
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = new RestaurantController();
