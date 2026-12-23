require('dotenv').config({ quiet: true });
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const { celebrate } = require('celebrate');
const winston = require('winston');
const expressWinston = require('express-winston');
const usersRouter = require('./routes/users');
const cardsRouter = require('./routes/cards');
const auth = require('./middlewares/auth');
const errorHandler = require('./middlewares/error');
const { login, createUser } = require('./controllers/users');
const { signinSchema, signupSchema } = require('./middlewares/validation');

const requestLogger = expressWinston.logger({
  transports: [new winston.transports.File({ filename: 'request.log' })],
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  requestWhitelist: ['method', 'path'],
  responseWhitelist: ['statusCode'],
  msg: 'HTTP {{req.method}} {{req.path}}',
});

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET não definido');
}

const app = express();
const port = process.env.PORT || 3000;
const NOT_FOUND = 404;

mongoose
  .connect('mongodb://localhost:27017/aroundb')
  .catch((err) => console.error(err));

app.use(requestLogger);
app.use(cors());
app.options('*', cors());

app.use(express.json());

app.get('/crash-test', () => {
  setTimeout(() => {
    throw new Error('O servidor travará agora');
  }, 0);
});

app.post('/signin', celebrate({ body: signinSchema }), login);
app.post('/signup', celebrate({ body: signupSchema }), createUser);

app.use(auth);

app.use('/users', usersRouter);
app.use('/cards', cardsRouter);

app.use((req, res, next) => {
  const err = new Error('Recurso requisitado não encontrado');
  err.statusCode = NOT_FOUND;
  next(err);
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
});
