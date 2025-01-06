var express = require('express');
var router = express.Router();

const adminController = require('../controllers/adminController')


router.get('/users',adminController.showUsers)
router.get('/gifts',adminController.showGifts)
router.get('/events',adminController.showEvents)
router.get('/users/detailed',adminController.showUsersDetailed)
router.get('/gifts/detailed',adminController.showGiftsDetailed)
router.get('/events/detailed',adminController.showEventsDetailed)
router.get('/',adminController.showMain)
module.exports = router;