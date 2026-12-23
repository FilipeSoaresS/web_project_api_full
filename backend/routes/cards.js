const router = require('express').Router();
const { celebrate } = require('celebrate');
const {
  getCards, createCard, deleteCard, likeCard, dislikeCard,
} = require('../controllers/cards');
const { cardSchema, cardIdSchema } = require('../middlewares/validation');

router.get('/', getCards);
router.post('/', celebrate({ body: cardSchema }), createCard);
router.delete('/:cardId', celebrate({ params: cardIdSchema }), deleteCard);
router.put('/:cardId/likes', celebrate({ params: cardIdSchema }), likeCard);
router.delete('/:cardId/likes', celebrate({ params: cardIdSchema }), dislikeCard);

module.exports = router;
