const {
  sequelize,
  Restaurant,
  Category,
  MenuItem,
  DeliveryAgent,
} = require("../models");
const logger = require("../utils/logger");

const seedDatabase = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });

    const categories = await Category.bulkCreate([
      { name: "Pizza", imageUrl: "https://img.icons8.com/color/96/pizza.png" },
      { name: "Sushi", imageUrl: "https://img.icons8.com/color/96/sushi.png" },
      {
        name: "Burger",
        imageUrl: "https://img.icons8.com/color/96/hamburger.png",
      },
      {
        name: "Moroccan",
        imageUrl: "https://img.icons8.com/color/96/tajine.png",
      },
      {
        name: "Dessert",
        imageUrl: "https://img.icons8.com/color/96/dessert.png",
      },
    ]);

    const restaurant1 = await Restaurant.create({
      name: "Luigi Glace",
      description: "Authentic Italian pizza and ice cream in Gauthier.",
      address: "Rue Jean Jaures, Gauthier, Casablanca",
      rating: 4.5,
      deliveryTimeMinutes: 25,
      imageUrl:
        "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&q=80&w=800",
      categoryId: categories[0].id,
    });

    const restaurant2 = await Restaurant.create({
      name: "Matsuri",
      description: "Premium Sushi experience in Maarif.",
      address: "Bd Bir Anzarane, Maarif, Casablanca",
      rating: 4.8,
      deliveryTimeMinutes: 40,
      imageUrl:
        "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800",
      categoryId: categories[1].id,
    });

    const restaurant3 = await Restaurant.create({
      name: "Blend Gourmet Burger",
      description: "The best gourmet burgers in town.",
      address: "Anfa, Casablanca",
      rating: 4.6,
      deliveryTimeMinutes: 30,
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
      categoryId: categories[2].id,
    });

    const restaurant4 = await Restaurant.create({
      name: "La Seqala",
      description: "Traditional Moroccan cuisine with a view.",
      address: "Port de Casablanca",
      rating: 4.7,
      deliveryTimeMinutes: 45,
      imageUrl:
        "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=800",
      categoryId: categories[3].id,
    });

    await MenuItem.bulkCreate([
      {
        name: "Pizza Margherita",
        description: "Tomato sauce, mozzarella, basil.",
        price: 70.0,
        imageUrl:
          "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800",
        restaurantId: restaurant1.id,
      },
      {
        name: "Tiramisu",
        description: "Classic Italian dessert.",
        price: 45.0,
        imageUrl:
          "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800",
        restaurantId: restaurant1.id,
      },
      {
        name: "Sushi Platter (12 pcs)",
        description: "Assortment of nigiri and maki.",
        price: 150.0,
        imageUrl:
          "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800",
        restaurantId: restaurant2.id,
      },
      {
        name: "Cheeseburger Classic",
        description: "Beef patty, cheddar, lettuce, tomato, special sauce.",
        price: 95.0,
        imageUrl:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
        restaurantId: restaurant3.id,
      },
      {
        name: "Chicken Tajine",
        description: "With preserved lemons and olives.",
        price: 120.0,
        imageUrl:
          "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=800",
        restaurantId: restaurant4.id,
      },
    ]);

    await DeliveryAgent.bulkCreate([
      {
        name: "Ahmed Rider",
        phone: "0611223344",
        vehicleType: "Scooter",
        isAvailable: true,
      },
      {
        name: "Said Biker",
        phone: "0655667788",
        vehicleType: "Bike",
        isAvailable: true,
      },
    ]);

    logger.info("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    logger.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
