const express = require("express");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const { reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const router = express.Router({ mergeParams: true });
const { isLoggedIn } = require("../middleware.js");

const reviewController = require("../controllers/review.js");

const validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(errMsg, 400);
  } else {
    next();
  }
};

// Review route
router.post(
  "/",
  (req, res, next) => {
    console.log(req.body); // 👈 ADD HERE
    next();
  },
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview),
);

router.delete("/:reviewId", wrapAsync(reviewController.destroyReview));

module.exports = router;
