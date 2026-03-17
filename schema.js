const Joi = require("joi");

const listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required().min(0),
    location: Joi.string().required(),
    country: Joi.string().required(),
    image: Joi.string().allow("", null),
    category: Joi.string()
      .valid(
        "trending",
        "room",
        "city",
        "mountain",
        "castle",
        "pool",
        "camping",
        "farm",
        "arctic",
        "dome",
        "boats"
      )
      .required(),
  }).required(),
});

module.exports.listingSchema = listingSchema;

//server side validation for reviews
module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().trim().min(1).required(),
  }).required(),
});
