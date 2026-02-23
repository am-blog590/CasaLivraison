const express = require("express");
const restaurantController = require("../controllers/restaurantController");
const { protect, restrictTo } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", restaurantController.getAll);
router.get("/:id", restaurantController.getOne);

router.post("/", protect, restrictTo("admin"), restaurantController.create);

module.exports = router;
