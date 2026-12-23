const router = require('express').Router();
const { celebrate } = require('celebrate');
const {
  getUsers,
  getUser,
  getCurrentUser,
  updateUser,
  updateAvatar,
} = require('../controllers/users');
const {
  userIdSchema,
  updateUserSchema,
  updateAvatarSchema,
} = require('../middlewares/validation');

router.get('/', getUsers);
router.get('/me', getCurrentUser);
router.get('/:userId', celebrate({ params: userIdSchema }), getUser);
router.patch('/me', celebrate({ body: updateUserSchema }), updateUser);
router.patch('/me/avatar', celebrate({ body: updateAvatarSchema }), updateAvatar);

module.exports = router;
