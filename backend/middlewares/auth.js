const jwt = require('jsonwebtoken');

const { NODE_ENV, JWT_SECRET } = process.env;

const jwtSecret = NODE_ENV === 'production' ? JWT_SECRET : 'dev-secret';
const FORBIDDEN = 403;
const UNAUTHORIZED = 401;

module.exports = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    const err = new Error('Autorização necessária');
    err.statusCode = FORBIDDEN;
    return next(err);
  }

  if (!authorization.startsWith('Bearer ')) {
    const err = new Error('Autorização necessária');
    err.statusCode = UNAUTHORIZED;
    return next(err);
  }

  const token = authorization.replace('Bearer ', '');

  try {
    req.user = jwt.verify(token, jwtSecret);
  } catch (error) {
    const err = new Error('Autorização necessária');
    err.statusCode = UNAUTHORIZED;
    return next(err);
  }

  return next();
};
