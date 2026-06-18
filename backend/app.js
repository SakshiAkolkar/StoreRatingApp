const storeRoutes = require("./routes/storeRoutes");

const ratingRoutes = require("./routes/ratingRoutes");

const adminRoutes = require("./routes/adminRoutes");

const express =
require("express");

const cors =
require("cors");

const dotenv =
require("dotenv");

const sequelize =
require("./config/db");

const authRoutes =
require("./routes/authRoutes");

const User =
require("./models/User");

const Store =
require("./models/Store");

const Rating =
require("./models/Rating");

User.hasMany(Rating, {
  foreignKey: "userId"
});

Rating.belongsTo(User, {
  foreignKey: "userId"
});

Store.hasMany(Rating, {
  foreignKey: "storeId"
});

Rating.belongsTo(Store, {
  foreignKey: "storeId"
});

dotenv.config();

const app =
express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/stores",
  storeRoutes
);

app.use(
  "/api/ratings",
  ratingRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

// Database Sync
sequelize.sync({
  alter: true
})
.then(() => {

  console.log(
    "Database Synced"
  );

})
.catch((err) => {

  console.log(err);

});

app.listen(
  process.env.PORT,
  () => {

    console.log(
      `Server running on port ${process.env.PORT}`
    );

  }
);