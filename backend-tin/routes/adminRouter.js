var express = require('express');
var router = express.Router();

const usersController = require('../controllers/usersController')
const eventsController = require('../controllers/eventController')
const giftsController = require('../controllers/giftController')
//todo: by id
router.get('/users/detailed',usersController.paginatedUsersDetailed);
// router.get('/events/detailed',eventsController.paginatedUsersDetailed);
router.get('/gifts/detailed',giftsController.paginatedGiftsDetailed);
router.get('/users',usersController.paginatedUsers);
router.get('/events',eventsController.paginatedEvents);
router.get('/gifts',giftsController.paginatedGifts);


module.exports = router;