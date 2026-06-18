const Rating =
require("../models/Rating");

exports.submitRating =
async (req, res) => {

  try {

    const {
      storeId,
      rating
    } = req.body;

    const userId =
      req.user.id;

   const existingRating =
  await Rating.findOne({
    where: {
      UserId: userId,
      StoreId: storeId
    }
  });

    if (
      existingRating
    ) {

      existingRating.rating =
        rating;

      await existingRating.save();

      return res.status(200)
      .json({
        message:
          "Rating Updated"
      });
    }

  await Rating.create({
  UserId: userId,
  StoreId: storeId,
  rating
});

    res.status(201).json({
      message:
        "Rating Submitted"
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }
};