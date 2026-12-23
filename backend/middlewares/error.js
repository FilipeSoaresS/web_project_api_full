const { isCelebrateError } = require('celebrate');
const winston = require('winston');

const errorLogger = winston.createLogger({
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.File({ filename: 'error.log' })],
});

const BAD_REQUEST = 400;
const NOT_FOUND = 404;
const CONFLICT = 409;
const SERVER_ERROR = 500;

module.exports = (err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  let statusCode = err.statusCode || err.status || SERVER_ERROR;
  let { message } = err;

  if (isCelebrateError(err)) {
    statusCode = BAD_REQUEST;
    message = 'Dados inválidos';
  } else if (err.name === 'ValidationError' || err.name === 'CastError' || err.type === 'entity.parse.failed') {
    statusCode = BAD_REQUEST;
    message = 'Dados inválidos';
  } else if (err.name === 'DocumentNotFoundError') {
    statusCode = NOT_FOUND;
    message = 'Recurso requisitado não encontrado';
  } else if (err.code === 11000) {
    statusCode = CONFLICT;
    message = 'Este e-mail já está cadastrado';
  } else if (statusCode === SERVER_ERROR) {
    message = 'Ocorreu um erro no servidor';
  }

  errorLogger.error(message, {
    name: err.name,
    statusCode,
    method: req.method,
    path: req.path,
  });

  res.status(statusCode).json({ message });
};
