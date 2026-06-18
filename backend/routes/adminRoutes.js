const express =
require("express");

const router =
express.Router();

const {
  getDashboard,
  createStore
} =
require("../controllers/adminController");

const { getStoreOwners } = require("../controllers/adminController");

const auth =
require("../middleware/authMiddleware");

const role =
require("../middleware/roleMiddleware");

router.get(
  "/dashboard",
  auth,
  role("ADMIN"),
  getDashboard
);

router.post(
  "/create-store",
  auth,
  role("ADMIN"),
  createStore
);

router.get(
  "/store-owners",
  auth,
  role("ADMIN"),
  getStoreOwners
);

module.exports =
router;