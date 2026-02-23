const { Restaurant, Category, MenuItem } = require('../models');

class RestaurantRepository {
    async findAll(filters = {}) {
        return await Restaurant.findAll({
            where: filters,
            include: [
                { model: Category, as: 'category' }
            ]
        });
    }

    async findById(id) {
        return await Restaurant.findByPk(id, {
            include: [
                { model: Category, as: 'category' },
                { model: MenuItem, as: 'menuItems', where: { isAvailable: true }, required: false }
            ]
        });
    }

    async create(data) {
        return await Restaurant.create(data);
    }
}

module.exports = new RestaurantRepository();
