const { Joi } = require('celebrate');
const validator = require('validator');

const validateURL = (value, helpers) => {
  if (validator.isURL(value, { protocols: ['http', 'https'], require_protocol: true })) {
    return value;
  }
  return helpers.error('string.uri');
};

const urlSchema = Joi.string().custom(validateURL);

const signupSchema = Joi.object({
  name: Joi.string().min(2).max(30),
  about: Joi.string().min(2).max(30),
  avatar: urlSchema,
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const signinSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(30).required(),
  about: Joi.string().min(2).max(30).required(),
});

const updateAvatarSchema = Joi.object({
  avatar: urlSchema.required(),
});

const cardSchema = Joi.object({
  name: Joi.string().min(2).max(30).required(),
  link: urlSchema.required(),
});

const userIdSchema = Joi.object({
  userId: Joi.string().hex().length(24).required(),
});

const cardIdSchema = Joi.object({
  cardId: Joi.string().hex().length(24).required(),
});

module.exports = {
  signupSchema,
  signinSchema,
  updateUserSchema,
  updateAvatarSchema,
  cardSchema,
  userIdSchema,
  cardIdSchema,
};
