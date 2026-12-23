const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const { NODE_ENV, JWT_SECRET } = process.env;

const jwtSecret = NODE_ENV === 'production' ? JWT_SECRET : 'dev-secret';
const UNAUTHORIZED = 401;

module.exports.login = (req, res, next) => {
  const { email, password } = req.body;

  return User.findOne({ email })
    .select('+password')
    .then((user) => {
      if (!user) {
        const err = new Error('E-mail ou senha incorretos');
        err.statusCode = UNAUTHORIZED;
        return next(err);
      }

      return bcrypt.compare(password, user.password).then((matched) => {
        if (!matched) {
          const err = new Error('E-mail ou senha incorretos');
          err.statusCode = UNAUTHORIZED;
          return next(err);
        }

        const token = jwt.sign({ _id: user._id }, jwtSecret, {
          expiresIn: '7d',
        });

        return res.json({ token });
      });
    })
    .catch(next);
};

module.exports.getCurrentUser = (req, res, next) => User.findById(req.user._id)
  .orFail()
  .then((user) => res.json(user))
  .catch(next);

module.exports.getUsers = (req, res, next) => User.find({})
  .then((users) => res.json(users))
  .catch(next);

module.exports.getUser = (req, res, next) => User.findById(req.params.userId)
  .orFail()
  .then((user) => res.json(user))
  .catch(next);
module.exports.createUser = (req, res, next) => {
  const {
    name, about, avatar, email, password,
  } = req.body;

  return bcrypt
    .hash(password, 10)
    .then((hash) => User.create({
      name,
      about,
      avatar,
      email,
      password: hash,
    }))
    .then((user) => res.status(201).json({
      _id: user._id,
      name: user.name,
      about: user.about,
      avatar: user.avatar,
      email: user.email,
    }))
    .catch(next);
};

module.exports.updateUser = (req, res, next) => {
  const { name, about } = req.body;
  return User.findByIdAndUpdate(
    req.user._id,
    { name, about },
    { new: true, runValidators: true },
  )
    .orFail()
    .then((user) => res.json(user))
    .catch(next);
};

module.exports.updateAvatar = (req, res, next) => {
  const { avatar } = req.body;
  return User.findByIdAndUpdate(
    req.user._id,
    { avatar },
    { new: true, runValidators: true },
  )
    .orFail()
    .then((user) => res.json(user))
    .catch(next);
};
