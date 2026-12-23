const Card = require('../models/card');

const FORBIDDEN = 403;

module.exports.getCards = (req, res, next) => Card.find({})
  .then((cards) => res.json(cards))
  .catch(next);
module.exports.createCard = (req, res, next) => {
  const { name, link } = req.body;
  return Card.create({ name, link, owner: req.user._id })
    .then((card) => res.status(201).json(card))
    .catch(next);
};

module.exports.deleteCard = (req, res, next) => Card.findById(req.params.cardId)
  .orFail()
  .then((card) => {
    if (card.owner.toString() !== req.user._id) {
      const err = new Error(
        'Você não tem permissão para excluir este cartão',
      );
      err.statusCode = FORBIDDEN;
      return next(err);
    }
    return card.deleteOne().then(() => res.json(card));
  })
  .catch(next);

module.exports.likeCard = (req, res, next) => Card.findByIdAndUpdate(
  req.params.cardId,
  { $addToSet: { likes: req.user._id } },
  { new: true },
)
  .orFail()
  .then((card) => res.json(card))
  .catch(next);
module.exports.dislikeCard = (req, res, next) => Card.findByIdAndUpdate(
  req.params.cardId,
  { $pull: { likes: req.user._id } },
  { new: true },
)
  .orFail()
  .then((card) => res.json(card))
  .catch(next);
