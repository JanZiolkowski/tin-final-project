var express = require('express');
var router = express.Router();

const usersController = require('../controllers/usersController')
const eventsController = require('../controllers/eventController')
const giftsController = require('../controllers/giftController')
//todo: by id
router.get('/users/detailed',usersController.paginatedUsersDetailed);
router.get('/events/detailed',eventsController.paginatedEventsDetailed);
router.get('/gifts/detailed',giftsController.paginatedGiftsDetailed);
router.get('/users?id',usersController.respondUserById);
// router.get('/events?id',eventsController.paginatedEvents);

router.get('/users',usersController.paginatedUsers);
router.get('/events',eventsController.paginatedEvents);
router.get('/gifts',giftsController.paginatedGifts);

router.post('users/delete',usersController.respondUserById)
module.exports = router;