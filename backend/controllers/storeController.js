const { Op } = require("sequelize");
const Store = require("../models/Store");

exports.getStores = async (req, res) => {
  try {
    const userId = req.user?.id;

    const { search } = req.query;

    const stores = await Store.findAll({
      where: search
        ? {
            [Op.or]: [
              { name: { [Op.like]: `%${search}%` } },
              { address: { [Op.like]: `%${search}%` } }
            ]
          }
        : {},

      attributes: {
        include: [
          [
            Sequelize.fn("AVG", Sequelize.col("Ratings.rating")),
            "averageRating"
          ]
        ]
      },

      include: [
        {
          model: Rating,
          attributes: []
        }
      ],

      group: ["Store.id"]
    });

    // 🔥 Add "My Rating"
    const ratings = await Rating.findAll({
      where: { userId }
    });

    const ratingMap = {};
    ratings.forEach(r => {
      ratingMap[r.storeId] = r.rating;
    });

    const result = stores.map(store => ({
      ...store.toJSON(),
      myRating: ratingMap[store.id] || null
    }));

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addStore = async (req, res) => {
  try {
    const { name, email, address } = req.body;

    const store = await Store.create({
      name,
      email,
      address
    });

    res.status(201).json({
      message: "Store Added Successfully",
      store
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteStore = async (req, res) => {
  try {

    await Store.destroy({
      where: {
        id: req.params.id
      }
    });

    res.status(200).json({
      message: "Store Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};