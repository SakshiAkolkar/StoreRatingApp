const express = require("express");

const router = express.Router();
const { ownerDashboard } = require("../controllers/storeController");
const storeController =
require("../controllers/storeController");

const authMiddleware =
require("../middleware/authMiddleware");

router.get(
  "/",
  storeController.getStores
);

router.post(
  "/",
  authMiddleware,
  storeController.addStore
);

router.delete(
  "/:id",
  authMiddleware,
  storeController.deleteStore
);
router.get(
  "/owner-dashboard",
  authMiddleware,
  roleMiddleware("STORE_OWNER"),
  ownerDashboard
);
module.exports = router;