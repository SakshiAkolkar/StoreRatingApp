const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

exports.getDashboard = async (req, res) => {

  try {

    const totalUsers =
      await User.count();

    const totalStores =
      await Store.count();

    const totalRatings =
      await Rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

exports.createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    const store = await Store.create({
      name,
      email,
      address,
      ownerId
    });

    res.status(201).json({
      message: "Store created successfully",
      store
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getStoreOwners = async (req, res) => {
  try {
    const owners = await User.findAll({
      where: { role: "STORE_OWNER" }
    });

    res.json(owners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};